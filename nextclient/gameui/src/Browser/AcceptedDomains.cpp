#include "AcceptedDomains.h"
#include <algorithm>
#include <cctype>
#include <cstring>
#include <cwchar>
#include <filesystem>
#include <string_view>
#include <set>
#include <fstream>
#include <regex>
#include <windows.h>
#include "cef.h"

namespace
{
	std::string DecodePercentEncoding(const std::string& input)
	{
		std::string out;
		out.reserve(input.size());
		for (size_t i = 0; i < input.size(); ++i)
		{
			if (input[i] == '%' && i + 2 < input.size() &&
				std::isxdigit(static_cast<unsigned char>(input[i + 1])) &&
				std::isxdigit(static_cast<unsigned char>(input[i + 2])))
			{
				int value = std::stoi(input.substr(i + 1, 2), nullptr, 16);
				out.push_back(static_cast<char>(value));
				i += 2;
			}
			else
			{
				out.push_back(input[i]);
			}
		}
		return out;
	}

	bool IsBundledAmxxBgHubFileUrl(const std::string& url)
	{
		constexpr std::string_view kFilePrefix = "file:///";
		if (url.size() <= kFilePrefix.size() || _strnicmp(url.c_str(), kFilePrefix.data(), kFilePrefix.size()) != 0)
			return false;

		std::string raw_path = url.substr(kFilePrefix.size());
		auto query_pos = raw_path.find_first_of("?#");
		if (query_pos != std::string::npos)
			raw_path.resize(query_pos);

		std::string decoded = DecodePercentEncoding(raw_path);
		std::error_code ec;
		auto hub_root = std::filesystem::weakly_canonical(std::filesystem::current_path(ec) / "platform" / "amxxbg_hub", ec);
		if (ec)
			return false;

		auto candidate = std::filesystem::weakly_canonical(
			std::filesystem::path(std::u8string_view(reinterpret_cast<const char8_t*>(decoded.data()), decoded.size())), ec);
		if (ec)
			return false;

		auto hub_str = hub_root.wstring();
		auto cand_str = candidate.wstring();
		if (cand_str.size() < hub_str.size())
			return false;

		if (_wcsnicmp(cand_str.c_str(), hub_str.c_str(), hub_str.size()) != 0)
			return false;

		return cand_str.size() == hub_str.size() || cand_str[hub_str.size()] == L'\\' || cand_str[hub_str.size()] == L'/';
	}
}

std::set<std::string> acceptedDomains;

size_t LoadAcceptedDomainsForJsApiFromDisk(std::string fileName) {
	std::ifstream file(fileName);
	if(!file.is_open()) return 0;

	std::string domain;
	while(file >> domain) {
		acceptedDomains.insert(domain);
	}

	return acceptedDomains.size();
}

bool IsUrlWithAcceptedDomain(std::string url) {
	if (IsBundledAmxxBgHubFileUrl(url))
		return true;

	static auto const regex = std::regex(R"(^(?:https?:\/\/)?(?:[^@\/\n]+@)?(?:www\.)?([^:\/\n]+))");
	std::smatch match;
	if(!std::regex_search(url, match, regex)) return false;

	auto domain = match.str(1);
	return acceptedDomains.find(domain) != acceptedDomains.end();
}

bool IsV8CurrentContextOnAcceptedDomain() {
	auto url = CefV8Context::GetCurrentContext()->GetFrame()->GetURL();
	return IsUrlWithAcceptedDomain(url);
}