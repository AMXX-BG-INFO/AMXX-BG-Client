#include "ExtensionDemoManager.h"

#include <Windows.h>
#include <shellapi.h>
#include <algorithm>
#include <chrono>
#include <cctype>
#include <cstring>
#include <filesystem>
#include <string>
#include <string_view>
#include <vector>

#include <tier2/tier2.h>
#include <FileSystem.h>
#include <GameUi.h>
#include <TaskRun.h>
#include "AcceptedDomains.h"

namespace fs = std::filesystem;

namespace
{
	struct DemoFileEntry
	{
		std::string name;
		std::string folder;
		double size_bytes{};
		double modified_unix{};
	};

	bool IsAllowedDemoFolder(const std::string& folder)
	{
		return folder == "cstrike" || folder == "cstrike_downloads";
	}

	bool IsSafeDemoFileName(const std::string& name)
	{
		if (name.size() <= 4 || name.size() > 128)
			return false;

		if (name.find("..") != std::string::npos)
			return false;

		std::string ext = name.substr(name.size() - 4);
		std::transform(ext.begin(), ext.end(), ext.begin(), [](unsigned char c) { return static_cast<char>(std::tolower(c)); });
		if (ext != ".dem")
			return false;

		for (unsigned char ch : name)
		{
			if (ch < 32 || ch == '/' || ch == '\\' || ch == ':' || ch == '*' || ch == '?' ||
				ch == '"' || ch == '<' || ch == '>' || ch == '|' || ch == ';' || ch == '\n' || ch == '\r')
			{
				return false;
			}
		}

		return true;
	}

	std::string NormalizeDemoName(std::string name)
	{
		while (!name.empty() && std::isspace(static_cast<unsigned char>(name.front())))
			name.erase(name.begin());
		while (!name.empty() && std::isspace(static_cast<unsigned char>(name.back())))
			name.pop_back();

		if (name.size() < 4 || _stricmp(name.c_str() + name.size() - 4, ".dem") != 0)
			name += ".dem";

		return name;
	}

	bool ResolveDemoPath(const std::string& folder, const std::string& name, fs::path& out_path)
	{
		if (!IsAllowedDemoFolder(folder) || !IsSafeDemoFileName(name))
			return false;

		std::error_code ec;
		fs::path base_dir = fs::weakly_canonical(fs::current_path(ec) / folder, ec);
		if (ec)
			return false;

		fs::path candidate = fs::weakly_canonical(
			base_dir / fs::path(std::u8string_view(reinterpret_cast<const char8_t*>(name.data()), name.size())), ec);
		if (ec)
			return false;

		if (candidate.parent_path() != base_dir)
			return false;

		out_path = std::move(candidate);
		return true;
	}

	std::vector<DemoFileEntry> ScanDemoFiles()
	{
		std::vector<DemoFileEntry> entries;
		const char* folders[] = { "cstrike", "cstrike_downloads" };
		std::error_code ec;
		fs::path root = fs::current_path(ec);
		if (ec)
			return entries;

		for (const char* folder : folders)
		{
			fs::path dir = root / folder;
			if (!fs::exists(dir, ec) || !fs::is_directory(dir, ec))
				continue;

			for (const auto& entry : fs::directory_iterator(dir, ec))
			{
				if (ec)
					break;
				if (!entry.is_regular_file(ec))
					continue;

				auto filename_u8 = entry.path().filename().u8string();
				std::string filename(reinterpret_cast<const char*>(filename_u8.data()), filename_u8.size());
				if (!IsSafeDemoFileName(filename))
					continue;

				auto size = entry.file_size(ec);
				if (ec)
					size = 0;

				double mod_unix = 0.0;
				auto ftime = entry.last_write_time(ec);
				if (!ec)
				{
					auto sctp = std::chrono::time_point_cast<std::chrono::system_clock::duration>(
						ftime - fs::file_time_type::clock::now() + std::chrono::system_clock::now());
					mod_unix = static_cast<double>(
						std::chrono::duration_cast<std::chrono::seconds>(sctp.time_since_epoch()).count());
				}

				entries.push_back({ std::move(filename), folder, static_cast<double>(size), mod_unix });
			}
		}

		std::sort(entries.begin(), entries.end(), [](const DemoFileEntry& a, const DemoFileEntry& b) {
			if (a.modified_unix != b.modified_unix)
				return a.modified_unix > b.modified_unix;
			return a.name < b.name;
		});

		return entries;
	}
	struct ScreenshotFileEntry
	{
		std::string name;
		std::string folder;
		double size_bytes{};
		double modified_unix{};
		std::string file_url;
		bool previewable{};
	};

	bool HasExtensionCI(const std::string& name, const char* ext)
	{
		size_t ext_len = strlen(ext);
		return name.size() > ext_len && _stricmp(name.c_str() + name.size() - ext_len, ext) == 0;
	}

	bool IsSafeScreenshotFileName(const std::string& name)
	{
		if (name.size() <= 4 || name.size() > 160)
			return false;

		if (name.find("..") != std::string::npos)
			return false;

		bool valid_ext = HasExtensionCI(name, ".bmp") || HasExtensionCI(name, ".tga") ||
			HasExtensionCI(name, ".png") || HasExtensionCI(name, ".jpg") || HasExtensionCI(name, ".jpeg");
		if (!valid_ext)
			return false;

		for (unsigned char ch : name)
		{
			if (ch < 32 || ch == '/' || ch == '\\' || ch == ':' || ch == '*' || ch == '?' ||
				ch == '"' || ch == '<' || ch == '>' || ch == '|' || ch == ';' || ch == '\n' || ch == '\r')
			{
				return false;
			}
		}

		return true;
	}

	std::string PathToFileUrl(const fs::path& p)
	{
		auto u8 = p.generic_u8string();
		std::string s(reinterpret_cast<const char*>(u8.data()), u8.size());
		std::string out = "file:///";
		out.reserve(s.size() + 16);
		for (unsigned char ch : s)
		{
			if (ch == ' ') out += "%20";
			else if (ch == '#') out += "%23";
			else if (ch == '?') out += "%3F";
			else out.push_back(static_cast<char>(ch));
		}
		return out;
	}

	bool ResolveScreenshotPath(const std::string& folder, const std::string& name, fs::path& out_path)
	{
		if (!IsAllowedDemoFolder(folder) || !IsSafeScreenshotFileName(name))
			return false;

		std::error_code ec;
		fs::path base_dir = fs::weakly_canonical(fs::current_path(ec) / folder, ec);
		if (ec)
			return false;

		fs::path candidate = fs::weakly_canonical(
			base_dir / fs::path(std::u8string_view(reinterpret_cast<const char8_t*>(name.data()), name.size())), ec);
		if (ec)
			return false;

		if (candidate.parent_path() != base_dir)
			return false;

		out_path = std::move(candidate);
		return true;
	}

	std::vector<ScreenshotFileEntry> ScanScreenshotFiles()
	{
		std::vector<ScreenshotFileEntry> entries;
		const char* folders[] = { "cstrike", "cstrike_downloads" };
		std::error_code ec;
		fs::path root = fs::current_path(ec);
		if (ec)
			return entries;

		for (const char* folder : folders)
		{
			fs::path dir = root / folder;
			if (!fs::exists(dir, ec) || !fs::is_directory(dir, ec))
				continue;

			for (const auto& entry : fs::directory_iterator(dir, ec))
			{
				if (ec)
					break;
				if (!entry.is_regular_file(ec))
					continue;

				auto filename_u8 = entry.path().filename().u8string();
				std::string filename(reinterpret_cast<const char*>(filename_u8.data()), filename_u8.size());
				if (!IsSafeScreenshotFileName(filename))
					continue;

				auto size = entry.file_size(ec);
				if (ec) size = 0;

				double mod_unix = 0.0;
				auto ftime = entry.last_write_time(ec);
				if (!ec)
				{
					auto sctp = std::chrono::time_point_cast<std::chrono::system_clock::duration>(
						ftime - fs::file_time_type::clock::now() + std::chrono::system_clock::now());
					mod_unix = static_cast<double>(
						std::chrono::duration_cast<std::chrono::seconds>(sctp.time_since_epoch()).count());
				}

				bool previewable = HasExtensionCI(filename, ".bmp") || HasExtensionCI(filename, ".png") ||
					HasExtensionCI(filename, ".jpg") || HasExtensionCI(filename, ".jpeg");

				entries.push_back({
					std::move(filename),
					folder,
					static_cast<double>(size),
					mod_unix,
					PathToFileUrl(entry.path()),
					previewable
				});
			}
		}

		std::sort(entries.begin(), entries.end(), [](const ScreenshotFileEntry& a, const ScreenshotFileEntry& b) {
			if (a.modified_unix != b.modified_unix)
				return a.modified_unix > b.modified_unix;
			return a.name < b.name;
		});

		return entries;
	}

	bool OpenFolderInExplorer(const std::string& folder)
	{
		if (!IsAllowedDemoFolder(folder))
			return false;

		std::error_code ec;
		fs::path dir = fs::weakly_canonical(fs::current_path(ec) / folder, ec);
		if (ec || !fs::exists(dir, ec))
			return false;

		HINSTANCE res = ShellExecuteW(nullptr, L"open", dir.wstring().c_str(), nullptr, nullptr, SW_SHOWNORMAL);
		return reinterpret_cast<intptr_t>(res) > 32;
	}
} // namespace

bool CExtensionDemoManagerHandler::Execute(
	const CefString& name, CefRefPtr<CefV8Value> object,
	const CefV8ValueList& arguments, CefRefPtr<CefV8Value>& retval, CefString& exception)
{
	if (!IsV8CurrentContextOnAcceptedDomain())
		return false;

	auto context = CefV8Context::GetCurrentContext();

	if (name == "listDemos" && arguments.size() >= 2)
	{
		auto resolve = arguments[0];
		auto reject = arguments[1];

		TaskCoro::RunInMainThread([context, resolve, reject] {
			auto demos = ScanDemoFiles();
			CefPostTask(TID_UI, new CefFunctionTask([context, resolve, demos = std::move(demos)] {
				CefV8ContextCapture capture(context);
				constexpr auto defProp = V8_PROPERTY_ATTRIBUTE_NONE;
				auto arr = CefV8Value::CreateArray();
				int idx = 0;
				for (const auto& d : demos)
				{
					auto item = CefV8Value::CreateObject(nullptr);
					item->SetValue("name", CefV8Value::CreateString(d.name), defProp);
					item->SetValue("folder", CefV8Value::CreateString(d.folder), defProp);
					item->SetValue("sizeBytes", CefV8Value::CreateDouble(d.size_bytes), defProp);
					item->SetValue("modifiedUnix", CefV8Value::CreateDouble(d.modified_unix), defProp);
					arr->SetValue(idx++, item);
				}
				CefV8ValueList args{ arr };
				resolve->ExecuteFunction(nullptr, args);
			}));
		});
		return true;
	}

	if (name == "playDemo" && arguments.size() >= 5)
	{
		std::string demo_name = arguments[0]->GetStringValue();
		std::string folder = arguments[1]->GetStringValue();
		bool use_viewdemo = arguments[2]->GetBoolValue();
		auto resolve = arguments[3];
		auto reject = arguments[4];

		if (folder.empty())
			folder = "cstrike";

		TaskCoro::RunInMainThread([this, demo_name, folder, use_viewdemo, context, resolve, reject] {
			fs::path target;
			std::error_code ec;
			bool ok = ResolveDemoPath(folder, demo_name, target) && fs::exists(target, ec);
			if (ok && engine_)
			{
				if (folder == "cstrike_downloads" && g_pFullFileSystem)
				{
					g_pFullFileSystem->AddSearchPathNoWrite(target.parent_path().string().c_str(), "GAME");
				}

				std::string cmd = std::string(use_viewdemo ? "viewdemo \"" : "playdemo \"") + demo_name + "\"\n";
				engine_->pfnClientCmd(cmd.c_str());
			}

			CefPostTask(TID_UI, new CefFunctionTask([context, resolve, reject, ok] {
				CefV8ContextCapture capture(context);
				if (ok)
				{
					CefV8ValueList args{ CefV8Value::CreateBool(true) };
					resolve->ExecuteFunction(nullptr, args);
				}
				else
				{
					CefV8ValueList args{ CefV8Value::CreateString("Invalid or missing demo file") };
					reject->ExecuteFunction(nullptr, args);
				}
			}));
		});
		return true;
	}

	if (name == "deleteDemo" && arguments.size() >= 4)
	{
		std::string demo_name = arguments[0]->GetStringValue();
		std::string folder = arguments[1]->GetStringValue();
		auto resolve = arguments[2];
		auto reject = arguments[3];

		TaskCoro::RunInMainThread([demo_name, folder, context, resolve, reject] {
			fs::path target;
			std::error_code ec;
			bool ok = ResolveDemoPath(folder, demo_name, target) && fs::exists(target, ec) && fs::remove(target, ec);

			CefPostTask(TID_UI, new CefFunctionTask([context, resolve, reject, ok] {
				CefV8ContextCapture capture(context);
				if (ok)
				{
					CefV8ValueList args{ CefV8Value::CreateBool(true) };
					resolve->ExecuteFunction(nullptr, args);
				}
				else
				{
					CefV8ValueList args{ CefV8Value::CreateString("Failed to delete demo file") };
					reject->ExecuteFunction(nullptr, args);
				}
			}));
		});
		return true;
	}

	if (name == "renameDemo" && arguments.size() >= 5)
	{
		std::string old_name = arguments[0]->GetStringValue();
		std::string new_name = NormalizeDemoName(arguments[1]->GetStringValue());
		std::string folder = arguments[2]->GetStringValue();
		auto resolve = arguments[3];
		auto reject = arguments[4];

		TaskCoro::RunInMainThread([old_name, new_name, folder, context, resolve, reject] {
			fs::path src_path;
			fs::path dst_path;
			std::error_code ec;
			bool ok = ResolveDemoPath(folder, old_name, src_path) &&
				ResolveDemoPath(folder, new_name, dst_path) &&
				fs::exists(src_path, ec) &&
				!fs::exists(dst_path, ec);

			if (ok)
			{
				fs::rename(src_path, dst_path, ec);
				ok = !ec;
			}

			CefPostTask(TID_UI, new CefFunctionTask([context, resolve, reject, ok, new_name] {
				CefV8ContextCapture capture(context);
				if (ok)
				{
					CefV8ValueList args{ CefV8Value::CreateString(new_name) };
					resolve->ExecuteFunction(nullptr, args);
				}
				else
				{
					CefV8ValueList args{ CefV8Value::CreateString("Failed to rename demo file") };
					reject->ExecuteFunction(nullptr, args);
				}
			}));
		});
		return true;
	}

	if (name == "openDemoFolder" && arguments.size() >= 1)
	{
		std::string folder = arguments[0]->GetStringValue();
		if (folder.empty()) folder = "cstrike";
		TaskCoro::RunInMainThread([folder] {
			OpenFolderInExplorer(folder);
		});
		retval = CefV8Value::CreateBool(true);
		return true;
	}

	if (name == "listScreenshots" && arguments.size() >= 2)
	{
		auto resolve = arguments[0];
		TaskCoro::RunInMainThread([context, resolve] {
			auto shots = ScanScreenshotFiles();
			CefPostTask(TID_UI, new CefFunctionTask([context, resolve, shots = std::move(shots)] {
				CefV8ContextCapture capture(context);
				constexpr auto defProp = V8_PROPERTY_ATTRIBUTE_NONE;
				auto arr = CefV8Value::CreateArray();
				int idx = 0;
				for (const auto& s : shots)
				{
					auto item = CefV8Value::CreateObject(nullptr);
					item->SetValue("name", CefV8Value::CreateString(s.name), defProp);
					item->SetValue("folder", CefV8Value::CreateString(s.folder), defProp);
					item->SetValue("sizeBytes", CefV8Value::CreateDouble(s.size_bytes), defProp);
					item->SetValue("modifiedUnix", CefV8Value::CreateDouble(s.modified_unix), defProp);
					item->SetValue("fileUrl", CefV8Value::CreateString(s.file_url), defProp);
					item->SetValue("previewable", CefV8Value::CreateBool(s.previewable), defProp);
					arr->SetValue(idx++, item);
				}
				CefV8ValueList args{ arr };
				resolve->ExecuteFunction(nullptr, args);
			}));
		});
		return true;
	}

	if (name == "openScreenshotFile" && arguments.size() >= 2)
	{
		std::string shot_name = arguments[0]->GetStringValue();
		std::string folder = arguments[1]->GetStringValue();
		if (folder.empty()) folder = "cstrike";
		TaskCoro::RunInMainThread([shot_name, folder] {
			fs::path target;
			std::error_code ec;
			if (ResolveScreenshotPath(folder, shot_name, target) && fs::exists(target, ec))
			{
				ShellExecuteW(nullptr, L"open", target.wstring().c_str(), nullptr, nullptr, SW_SHOWNORMAL);
			}
		});
		retval = CefV8Value::CreateBool(true);
		return true;
	}

	if (name == "deleteScreenshot" && arguments.size() >= 4)
	{
		std::string shot_name = arguments[0]->GetStringValue();
		std::string folder = arguments[1]->GetStringValue();
		auto resolve = arguments[2];
		auto reject = arguments[3];

		TaskCoro::RunInMainThread([shot_name, folder, context, resolve, reject] {
			fs::path target;
			std::error_code ec;
			bool ok = ResolveScreenshotPath(folder, shot_name, target) && fs::exists(target, ec) && fs::remove(target, ec);
			CefPostTask(TID_UI, new CefFunctionTask([context, resolve, reject, ok] {
				CefV8ContextCapture capture(context);
				if (ok)
				{
					CefV8ValueList args{ CefV8Value::CreateBool(true) };
					resolve->ExecuteFunction(nullptr, args);
				}
				else
				{
					CefV8ValueList args{ CefV8Value::CreateString("Failed to delete screenshot") };
					reject->ExecuteFunction(nullptr, args);
				}
			}));
		});
		return true;
	}

	return false;
}

void RegisterDemoManagerJsApi(goldsrc::cl_enginefunc_t* engine)
{
	CefString code =
		"if(!nextclient.demos) nextclient.demos = {};"
		"if(!nextclient.screenshots) nextclient.screenshots = {};"
		"(function() {"
		"	nextclient.demos.list = function() {"
		"		native function listDemos();"
		"		return new Promise(function(resolve, reject) {"
		"			listDemos(resolve, reject);"
		"		});"
		"	};"
		"	nextclient.demos.play = function(name, folder, useViewDemo) {"
		"		native function playDemo();"
		"		return new Promise(function(resolve, reject) {"
		"			playDemo(String(name || ''), String(folder || 'cstrike'), !!useViewDemo, resolve, reject);"
		"		});"
		"	};"
		"	nextclient.demos.deleteDemo = function(name, folder) {"
		"		native function deleteDemo();"
		"		return new Promise(function(resolve, reject) {"
		"			deleteDemo(String(name || ''), String(folder || 'cstrike'), resolve, reject);"
		"		});"
		"	};"
		"	nextclient.demos.renameDemo = function(oldName, newName, folder) {"
		"		native function renameDemo();"
		"		return new Promise(function(resolve, reject) {"
		"			renameDemo(String(oldName || ''), String(newName || ''), String(folder || 'cstrike'), resolve, reject);"
		"		});"
		"	};"
		"	nextclient.demos.openFolder = function(folder) {"
		"		native function openDemoFolder();"
		"		return openDemoFolder(String(folder || 'cstrike'));"
		"	};"
		"	nextclient.screenshots.list = function() {"
		"		native function listScreenshots();"
		"		return new Promise(function(resolve, reject) {"
		"			listScreenshots(resolve, reject);"
		"		});"
		"	};"
		"	nextclient.screenshots.openFile = function(name, folder) {"
		"		native function openScreenshotFile();"
		"		return openScreenshotFile(String(name || ''), String(folder || 'cstrike'));"
		"	};"
		"	nextclient.screenshots.openFolder = function(folder) {"
		"		native function openDemoFolder();"
		"		return openDemoFolder(String(folder || 'cstrike'));"
		"	};"
		"	nextclient.screenshots.deleteScreenshot = function(name, folder) {"
		"		native function deleteScreenshot();"
		"		return new Promise(function(resolve, reject) {"
		"			deleteScreenshot(String(name || ''), String(folder || 'cstrike'), resolve, reject);"
		"		});"
		"	};"
		"})()";

	CefRegisterExtension("ncl/demos", code, new CExtensionDemoManagerHandler(engine));
}
