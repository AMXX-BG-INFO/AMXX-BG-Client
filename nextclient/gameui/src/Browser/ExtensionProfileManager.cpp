#include "ExtensionProfileManager.h"

#include <algorithm>
#include <array>
#include <chrono>
#include <cctype>
#include <filesystem>
#include <fstream>
#include <string>
#include <string_view>
#include <unordered_map>
#include <vector>

#include <GameUi.h>
#include <TaskRun.h>
#include "AcceptedDomains.h"

namespace fs = std::filesystem;

namespace
{
	void CallV8Callback(CefRefPtr<CefV8Value> fn, CefRefPtr<CefV8Value> arg)
	{
		if (!fn.get())
			return;
		CefV8ValueList args;
		args.push_back(arg);
		CefRefPtr<CefV8Value> retval;
		CefRefPtr<CefV8Exception> exception;
		fn->ExecuteFunction(nullptr, args, retval, exception, false);
	}

	struct CvarCommand
	{
		const char* name;
		const char* value;
	};

	struct CrosshairSnapshot
	{
		int type{};
		std::string size;
		std::string color;
		int translucent{};
		int dynamic{};
	};

	struct ProfileSnapshot
	{
		std::string active_profile;
		bool has_backup{};
		double backup_date_unix{};
		std::unordered_map<std::string, double> cvars;
		CrosshairSnapshot crosshair;
	};

	constexpr std::array<const char*, 19> kTrackedCvars = {
		"fps_max",
		"fps_override",
		"gl_vsync",
		"rate",
		"cl_updaterate",
		"cl_cmdrate",
		"ex_interp",
		"cl_shadows",
		"cl_weather",
		"cl_showfps",
		"net_graph",
		"fov_horplus",
		"fov_angle",
		"viewmodel_fov",
		"hud_radar_mode",
		"cl_bobstyle",
		"cl_crosshair_type",
		"cl_crosshair_translucent",
		"cl_dynamiccrosshair"
	};

	bool IsValidCrosshairSize(std::string_view size)
	{
		return size == "small" || size == "medium" || size == "large" || size == "auto";
	}

	bool ParseRgbTriplet(const std::string& color, int& r, int& g, int& b)
	{
		int vals[3] = { -1, -1, -1 };
		int count = 0;
		size_t i = 0;
		while (i < color.size() && count < 3)
		{
			while (i < color.size() && color[i] == ' ') ++i;
			if (i >= color.size()) break;
			if (!std::isdigit(static_cast<unsigned char>(color[i]))) return false;
			int v = 0;
			while (i < color.size() && std::isdigit(static_cast<unsigned char>(color[i])))
			{
				v = v * 10 + (color[i] - '0');
				if (v > 255) return false;
				++i;
			}
			vals[count++] = v;
		}
		while (i < color.size() && color[i] == ' ') ++i;
		if (count != 3 || i != color.size())
			return false;
		r = vals[0]; g = vals[1]; b = vals[2];
		return true;
	}

	bool IsAllowedQuickCvar(std::string_view name)
	{
		for (const char* allowed : kTrackedCvars)
		{
			if (name == allowed)
				return true;
		}
		return false;
	}

	bool IsSafeNumericValue(std::string_view value)
	{
		if (value.empty() || value.size() > 16)
			return false;

		bool seen_dot = false;
		for (size_t i = 0; i < value.size(); ++i)
		{
			unsigned char ch = static_cast<unsigned char>(value[i]);
			if (ch == '-' && i == 0)
				continue;
			if (ch == '.' && !seen_dot)
			{
				seen_dot = true;
				continue;
			}
			if (!std::isdigit(ch))
				return false;
		}
		return true;
	}

	fs::path GetCstrikeDir()
	{
		std::error_code ec;
		return fs::current_path(ec) / "cstrike";
	}

	fs::path GetConfigPath()
	{
		return GetCstrikeDir() / "config.cfg";
	}

	fs::path GetBackupPath()
	{
		return GetCstrikeDir() / "amxxbg_config_backup.cfg";
	}

	fs::path GetProfileStatePath()
	{
		return GetCstrikeDir() / "amxxbg_profile.txt";
	}

	fs::path GetProfileCfgPath()
	{
		return GetCstrikeDir() / "amxxbg_profile.cfg";
	}

	std::string ReadActiveProfileId()
	{
		std::ifstream in(GetProfileStatePath());
		if (!in.is_open())
			return "";

		std::string id;
		std::getline(in, id);
		while (!id.empty() && std::isspace(static_cast<unsigned char>(id.back())))
			id.pop_back();
		return id;
	}

	void WriteActiveProfileId(const std::string& id)
	{
		std::ofstream out(GetProfileStatePath(), std::ios::trunc);
		if (out.is_open())
			out << id;
	}

	bool BackupConfigFile(bool overwrite)
	{
		std::error_code ec;
		fs::path src = GetConfigPath();
		fs::path dst = GetBackupPath();
		if (!fs::exists(src, ec))
			return false;
		if (!overwrite && fs::exists(dst, ec))
			return true;

		return fs::copy_file(src, dst, fs::copy_options::overwrite_existing, ec);
	}

	bool RestoreConfigFile(goldsrc::cl_enginefunc_t* engine)
	{
		std::error_code ec;
		fs::path backup = GetBackupPath();
		fs::path config = GetConfigPath();
		if (!fs::exists(backup, ec))
			return false;

		if (!fs::copy_file(backup, config, fs::copy_options::overwrite_existing, ec))
			return false;

		WriteActiveProfileId("");
		if (engine)
			engine->pfnClientCmd("exec config.cfg\n");
		return true;
	}

	const std::vector<CvarCommand>* GetProfileCommands(std::string_view profile_id)
	{
		static const std::vector<CvarCommand> kCompetitive = {
			{"fps_max", "100"},
			{"fps_override", "0"},
			{"gl_vsync", "0"},
			{"rate", "100000"},
			{"cl_updaterate", "102"},
			{"cl_cmdrate", "105"},
			{"ex_interp", "0.01"},
			{"cl_shadows", "1"},
			{"cl_weather", "0"},
			{"cl_corpsestay", "180"},
			{"r_decals", "120"},
			{"mp_decals", "120"},
			{"fastsprites", "0"},
			{"cl_dynamiccrosshair", "0"},
			{"hud_fastswitch", "1"},
			{"fov_horplus", "1"},
			{"fov_angle", "90"},
			{"viewmodel_fov", "90"},
			{"cl_bobstyle", "2"},
			{"hud_radar_mode", "1"},
			{"cl_showfps", "1"},
			{"net_graph", "0"}
		};

		static const std::vector<CvarCommand> kHighFps = {
			{"fps_max", "300"},
			{"fps_override", "1"},
			{"gl_vsync", "0"},
			{"rate", "100000"},
			{"cl_updaterate", "102"},
			{"cl_cmdrate", "105"},
			{"ex_interp", "0.01"},
			{"cl_shadows", "0"},
			{"cl_weather", "0"},
			{"cl_corpsestay", "0"},
			{"r_decals", "0"},
			{"mp_decals", "0"},
			{"max_shells", "0"},
			{"max_smokepuffs", "0"},
			{"fastsprites", "2"},
			{"gl_picmip", "1"},
			{"r_detailtextures", "0"},
			{"hud_fastswitch", "1"},
			{"fov_horplus", "1"},
			{"cl_showfps", "1"},
			{"net_graph", "0"}
		};

		static const std::vector<CvarCommand> kSurfKz = {
			{"fps_max", "100"},
			{"fps_override", "0"},
			{"gl_vsync", "0"},
			{"rate", "100000"},
			{"cl_updaterate", "102"},
			{"cl_cmdrate", "105"},
			{"ex_interp", "0.01"},
			{"cl_shadows", "0"},
			{"cl_weather", "0"},
			{"r_decals", "60"},
			{"mp_decals", "60"},
			{"hud_fastswitch", "1"},
			{"fov_horplus", "1"},
			{"fov_angle", "95"},
			{"viewmodel_fov", "95"},
			{"cl_bobstyle", "2"},
			{"hud_radar_mode", "1"},
			{"cl_showfps", "1"},
			{"net_graph", "0"}
		};

		static const std::vector<CvarCommand> kZombie = {
			{"fps_max", "200"},
			{"fps_override", "1"},
			{"gl_vsync", "0"},
			{"rate", "100000"},
			{"cl_updaterate", "102"},
			{"cl_cmdrate", "105"},
			{"ex_interp", "0.01"},
			{"cl_shadows", "0"},
			{"cl_weather", "0"},
			{"max_shells", "0"},
			{"r_decals", "30"},
			{"mp_decals", "30"},
			{"fastsprites", "1"},
			{"http_max_active_requests", "10"},
			{"hud_fastswitch", "1"},
			{"fov_horplus", "1"},
			{"fov_angle", "95"},
			{"hud_radar_mode", "1"},
			{"cl_showfps", "1"},
			{"net_graph", "0"}
		};

		static const std::vector<CvarCommand> kClassic = {
			{"fps_max", "100"},
			{"fps_override", "0"},
			{"gl_vsync", "0"},
			{"rate", "100000"},
			{"cl_updaterate", "102"},
			{"cl_cmdrate", "105"},
			{"ex_interp", "0.01"},
			{"cl_shadows", "1"},
			{"cl_weather", "1"},
			{"cl_corpsestay", "600"},
			{"r_decals", "300"},
			{"mp_decals", "300"},
			{"max_shells", "120"},
			{"max_smokepuffs", "120"},
			{"fastsprites", "0"},
			{"gl_picmip", "0"},
			{"fov_horplus", "0"},
			{"fov_angle", "90"},
			{"viewmodel_fov", "90"},
			{"cl_bobstyle", "0"},
			{"hud_radar_mode", "0"},
			{"cl_showfps", "0"},
			{"net_graph", "0"}
		};

		if (profile_id == "competitive") return &kCompetitive;
		if (profile_id == "high_fps") return &kHighFps;
		if (profile_id == "surf_kz") return &kSurfKz;
		if (profile_id == "zombie") return &kZombie;
		if (profile_id == "classic") return &kClassic;
		return nullptr;
	}

	ProfileSnapshot CollectSnapshot(goldsrc::cl_enginefunc_t* engine,
		const std::unordered_map<std::string, double>* overrides = nullptr,
		const CrosshairSnapshot* crosshair_override = nullptr)
	{
		ProfileSnapshot snap;
		snap.active_profile = ReadActiveProfileId();

		std::error_code ec;
		fs::path backup = GetBackupPath();
		snap.has_backup = fs::exists(backup, ec);
		if (snap.has_backup)
		{
			auto ftime = fs::last_write_time(backup, ec);
			if (!ec)
			{
				auto sctp = std::chrono::time_point_cast<std::chrono::system_clock::duration>(
					ftime - fs::file_time_type::clock::now() + std::chrono::system_clock::now());
				snap.backup_date_unix = static_cast<double>(
					std::chrono::duration_cast<std::chrono::seconds>(sctp.time_since_epoch()).count());
			}
		}

		for (const char* name : kTrackedCvars)
		{
			double val = engine ? static_cast<double>(engine->pfnGetCvarFloat(name)) : 0.0;
			if (overrides)
			{
				auto it = overrides->find(name);
				if (it != overrides->end())
					val = it->second;
			}
			snap.cvars[name] = val;
		}

		if (crosshair_override)
		{
			snap.crosshair = *crosshair_override;
		}
		else
		{
			snap.crosshair.type = static_cast<int>(snap.cvars["cl_crosshair_type"]);
			snap.crosshair.translucent = static_cast<int>(snap.cvars["cl_crosshair_translucent"]);
			snap.crosshair.dynamic = static_cast<int>(snap.cvars["cl_dynamiccrosshair"]);
			const char* sz = (engine && engine->pfnGetCvarString) ? engine->pfnGetCvarString("cl_crosshair_size") : nullptr;
			const char* col = (engine && engine->pfnGetCvarString) ? engine->pfnGetCvarString("cl_crosshair_color") : nullptr;
			snap.crosshair.size = (sz && sz[0]) ? sz : "auto";
			snap.crosshair.color = (col && col[0]) ? col : "50 250 50";
		}

		return snap;
	}

	void ResolveSnapshot(CefRefPtr<CefV8Context> context, CefRefPtr<CefV8Value> resolve, ProfileSnapshot snap)
	{
		CefPostTask(TID_UI, new CefFunctionTask([context, resolve, snap = std::move(snap)] {
			CefV8ContextCapture capture(context);
			constexpr auto defProp = V8_PROPERTY_ATTRIBUTE_NONE;

			auto obj = CefV8Value::CreateObject(nullptr);
			obj->SetValue("activeProfile", CefV8Value::CreateString(snap.active_profile), defProp);
			obj->SetValue("hasBackup", CefV8Value::CreateBool(snap.has_backup), defProp);
			obj->SetValue("backupDateUnix", CefV8Value::CreateDouble(snap.backup_date_unix), defProp);

			auto cvarsObj = CefV8Value::CreateObject(nullptr);
			for (const auto& [k, v] : snap.cvars)
			{
				cvarsObj->SetValue(k, CefV8Value::CreateDouble(v), defProp);
			}
			obj->SetValue("cvars", cvarsObj, defProp);

			auto chObj = CefV8Value::CreateObject(nullptr);
			chObj->SetValue("type", CefV8Value::CreateInt(snap.crosshair.type), defProp);
			chObj->SetValue("size", CefV8Value::CreateString(snap.crosshair.size), defProp);
			chObj->SetValue("color", CefV8Value::CreateString(snap.crosshair.color), defProp);
			chObj->SetValue("translucent", CefV8Value::CreateInt(snap.crosshair.translucent), defProp);
			chObj->SetValue("dynamic", CefV8Value::CreateInt(snap.crosshair.dynamic), defProp);
			obj->SetValue("crosshair", chObj, defProp);

			CallV8Callback(resolve, obj);
		}));
	}
} // namespace

bool CExtensionProfileManagerHandler::Execute(
	const CefString& name, CefRefPtr<CefV8Value> object,
	const CefV8ValueList& arguments, CefRefPtr<CefV8Value>& retval, CefString& exception)
{
	if (!IsV8CurrentContextOnAcceptedDomain())
		return false;

	auto context = CefV8Context::GetCurrentContext();

	if (name == "getProfileStatus" && arguments.size() >= 2)
	{
		auto resolve = arguments[0];
		TaskCoro::RunInMainThread([this, context, resolve] {
			ResolveSnapshot(context, resolve, CollectSnapshot(engine_));
		});
		return true;
	}

	if (name == "applyProfile" && arguments.size() >= 3)
	{
		std::string profile_id = std::string(arguments[0]->GetStringValue());
		auto resolve = arguments[1];
		auto reject = arguments[2];

		TaskCoro::RunInMainThread([this, profile_id, context, resolve, reject] {
			const auto* commands = GetProfileCommands(profile_id);
			if (!commands)
			{
				CefPostTask(TID_UI, new CefFunctionTask([context, reject] {
					CefV8ContextCapture capture(context);
					CallV8Callback(reject, CefV8Value::CreateString("Unknown profile"));
				}));
				return;
			}

			// Preserve user's config before first profile application
			BackupConfigFile(false);

			std::unordered_map<std::string, double> applied_values;
			std::ofstream cfg_out(GetProfileCfgPath(), std::ios::trunc);
			if (cfg_out.is_open())
				cfg_out << "// AMXX-BG Client Game Profile: " << profile_id << "\n";

			std::string batch_cmd;
			for (const auto& cmd : *commands)
			{
				if (cfg_out.is_open())
					cfg_out << cmd.name << " \"" << cmd.value << "\"\n";
				batch_cmd += cmd.name;
				batch_cmd += " \"";
				batch_cmd += cmd.value;
				batch_cmd += "\"; ";

				try { applied_values[cmd.name] = std::stod(cmd.value); } catch (...) {}
			}
			batch_cmd += "\n";

			WriteActiveProfileId(profile_id);
			if (engine_)
				engine_->pfnClientCmd(batch_cmd.c_str());

			// Engine commands are queued, so return the known applied cvar values immediately for coherent UI state.
			ResolveSnapshot(context, resolve, CollectSnapshot(engine_, &applied_values));
		});
		return true;
	}

	if (name == "backupConfig" && arguments.size() >= 2)
	{
		auto resolve = arguments[0];
		auto reject = arguments[1];

		TaskCoro::RunInMainThread([this, context, resolve, reject] {
			if (!BackupConfigFile(true))
			{
				CefPostTask(TID_UI, new CefFunctionTask([context, reject] {
					CefV8ContextCapture capture(context);
					CallV8Callback(reject, CefV8Value::CreateString("Could not backup cstrike/config.cfg"));
				}));
				return;
			}
			ResolveSnapshot(context, resolve, CollectSnapshot(engine_));
		});
		return true;
	}

	if (name == "restoreBackup" && arguments.size() >= 2)
	{
		auto resolve = arguments[0];
		auto reject = arguments[1];

		TaskCoro::RunInMainThread([this, context, resolve, reject] {
			if (!RestoreConfigFile(engine_))
			{
				CefPostTask(TID_UI, new CefFunctionTask([context, reject] {
					CefV8ContextCapture capture(context);
					CallV8Callback(reject, CefV8Value::CreateString("Backup file not found"));
				}));
				return;
			}
			ResolveSnapshot(context, resolve, CollectSnapshot(engine_));
		});
		return true;
	}

	if (name == "setProfileCvar" && arguments.size() >= 4)
	{
		std::string cvar_name = std::string(arguments[0]->GetStringValue());
		std::string cvar_value = std::string(arguments[1]->GetStringValue());
		auto resolve = arguments[2];
		auto reject = arguments[3];

		TaskCoro::RunInMainThread([this, cvar_name, cvar_value, context, resolve, reject] {
			if (!IsAllowedQuickCvar(cvar_name) || !IsSafeNumericValue(cvar_value))
			{
				CefPostTask(TID_UI, new CefFunctionTask([context, reject] {
					CefV8ContextCapture capture(context);
					CallV8Callback(reject, CefV8Value::CreateString("Invalid cvar or value"));
				}));
				return;
			}

			if (engine_)
			{
				std::string cmd = cvar_name + " \"" + cvar_value + "\"\n";
				engine_->pfnClientCmd(cmd.c_str());
			}

			std::unordered_map<std::string, double> overrides;
			try { overrides[cvar_name] = std::stod(cvar_value); } catch (...) {}
			ResolveSnapshot(context, resolve, CollectSnapshot(engine_, &overrides));
		});
		return true;
	}

	if (name == "setCrosshair" && arguments.size() >= 7)
	{
		int ch_type = std::clamp(arguments[0]->GetIntValue(), 0, 3);
		std::string ch_size = std::string(arguments[1]->GetStringValue());
		std::string ch_color = std::string(arguments[2]->GetStringValue());
		int ch_trans = arguments[3]->GetIntValue() ? 1 : 0;
		int ch_dyn = arguments[4]->GetIntValue() ? 1 : 0;
		auto resolve = arguments[5];
		auto reject = arguments[6];

		TaskCoro::RunInMainThread([this, ch_type, ch_size, ch_color, ch_trans, ch_dyn, context, resolve, reject] {
			int r = 50, g = 250, b = 50;
			if (!IsValidCrosshairSize(ch_size) || !ParseRgbTriplet(ch_color, r, g, b))
			{
				CefPostTask(TID_UI, new CefFunctionTask([context, reject] {
					CefV8ContextCapture capture(context);
					CallV8Callback(reject, CefV8Value::CreateString("Invalid crosshair parameters"));
				}));
				return;
			}

			std::string clean_color = std::to_string(r) + " " + std::to_string(g) + " " + std::to_string(b);
			if (engine_)
			{
				std::string cmd =
					"cl_crosshair_type \"" + std::to_string(ch_type) + "\"; " +
					"cl_crosshair_size \"" + ch_size + "\"; " +
					"cl_crosshair_color \"" + clean_color + "\"; " +
					"cl_crosshair_translucent \"" + std::to_string(ch_trans) + "\"; " +
					"cl_dynamiccrosshair \"" + std::to_string(ch_dyn) + "\"\n";
				engine_->pfnClientCmd(cmd.c_str());
			}

			std::unordered_map<std::string, double> overrides;
			overrides["cl_crosshair_type"] = ch_type;
			overrides["cl_crosshair_translucent"] = ch_trans;
			overrides["cl_dynamiccrosshair"] = ch_dyn;
			CrosshairSnapshot ch{ ch_type, ch_size, clean_color, ch_trans, ch_dyn };
			ResolveSnapshot(context, resolve, CollectSnapshot(engine_, &overrides, &ch));
		});
		return true;
	}

	return false;
}

void RegisterProfileManagerJsApi(goldsrc::cl_enginefunc_t* engine)
{
	CefString code =
		"if(!nextclient.profiles) nextclient.profiles = {};"
		"(function() {"
		"	nextclient.profiles.getStatus = function() {"
		"		native function getProfileStatus();"
		"		return new Promise(function(resolve, reject) {"
		"			getProfileStatus(resolve, reject);"
		"		});"
		"	};"
		"	nextclient.profiles.applyProfile = function(profileId) {"
		"		native function applyProfile();"
		"		return new Promise(function(resolve, reject) {"
		"			applyProfile(String(profileId || ''), resolve, reject);"
		"		});"
		"	};"
		"	nextclient.profiles.backupConfig = function() {"
		"		native function backupConfig();"
		"		return new Promise(function(resolve, reject) {"
		"			backupConfig(resolve, reject);"
		"		});"
		"	};"
		"	nextclient.profiles.restoreBackup = function() {"
		"		native function restoreBackup();"
		"		return new Promise(function(resolve, reject) {"
		"			restoreBackup(resolve, reject);"
		"		});"
		"	};"
		"	nextclient.profiles.setCvar = function(name, value) {"
		"		native function setProfileCvar();"
		"		return new Promise(function(resolve, reject) {"
		"			setProfileCvar(String(name || ''), String(value), resolve, reject);"
		"		});"
		"	};"
		"	nextclient.profiles.setCrosshair = function(type, size, color, translucent, dynamic) {"
		"		native function setCrosshair();"
		"		return new Promise(function(resolve, reject) {"
		"			setCrosshair(Number(type || 0), String(size || 'auto'), String(color || '50 250 50'), translucent ? 1 : 0, dynamic ? 1 : 0, resolve, reject);"
		"		});"
		"	};"
		"})()";

	CefRegisterExtension("ncl/profiles", code, new CExtensionProfileManagerHandler(engine));
}
