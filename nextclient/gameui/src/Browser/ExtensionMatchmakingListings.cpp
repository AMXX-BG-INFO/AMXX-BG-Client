#include "ExtensionMatchmakingListings.h"

#include <GameUi.h>
#include <TaskRun.h>
#include <next_engine_mini/MatchmakingServersInterface.h>

#include "AcceptedDomains.h"
#include <nitro_utils/net_utils.h>

CListingsQueryResponseHandler::CListingsQueryResponseHandler(
	CefRefPtr<CefV8Context> context, CefRefPtr<CefV8Value> resolveFunc, CefRefPtr<CefV8Value> rejectFunc
) : CefJsPromiseLike(context, resolveFunc, rejectFunc) {}

void CListingsQueryResponseHandler::Start() {
	queryHandle = StartQuery();
}

void CListingsQueryResponseHandler::FinishQuery() {
	queryHandle = nullptr;
}

void CListingsQueryResponseHandler::ServerResponded(
	HServerListRequest hRequest, int iServer
) {
	if (UseNextEngineMatchmaking() && EngineMini() && EngineMini()->GetSteamMatchmakingServers()) {
		auto mm = EngineMini()->GetSteamMatchmakingServers();
		auto details = mm->GetServerDetails(hRequest, iServer);
		if (!details) return;
		ServerDetailsNext next_details{};
		mm->GetServerDetailsNext(hRequest, iServer, &next_details);
		servers_[iServer] = { true, details->m_NetAdr.GetConnectionAddressString(), *details, next_details };
		return;
	}

	auto details = SteamMatchmakingServers()->GetServerDetails(hRequest, iServer);
	if (!details) return;
	servers_[iServer] = { true, details->m_NetAdr.GetConnectionAddressString(), *details, {} };
}

void CListingsQueryResponseHandler::ServerFailedToRespond(
	HServerListRequest hRequest, int iServer
) {
	if (UseNextEngineMatchmaking() && EngineMini() && EngineMini()->GetSteamMatchmakingServers()) {
		auto mm = EngineMini()->GetSteamMatchmakingServers();
		auto details = mm->GetServerDetails(hRequest, iServer);
		if (!details) return;
		ServerDetailsNext next_details{};
		mm->GetServerDetailsNext(hRequest, iServer, &next_details);
		servers_[iServer] = { false, details->m_NetAdr.GetConnectionAddressString(), *details, next_details };
		return;
	}

	auto details = SteamMatchmakingServers()->GetServerDetails(hRequest, iServer);
	if (!details) return;
	servers_[iServer] = { false, details->m_NetAdr.GetConnectionAddressString(), *details, {} };
}

void CListingsQueryResponseHandler::RefreshComplete(
	HServerListRequest hRequest, EMatchMakingServerResponse response
) {
	CefPostTask(TID_UI, new CefFunctionTask([=] { RefreshCompleteCefTask(hRequest, response); }));
}

void CListingsQueryResponseHandler::RefreshCompleteCefTask(
	HServerListRequest hRequest, EMatchMakingServerResponse response
) {
	CefV8ContextCapture capture(GetContext());
	auto constexpr defProperty = V8_PROPERTY_ATTRIBUTE_NONE;

	if(response != eServerResponded && servers_.empty()) Reject(CefV8Value::CreateUndefined());
	else {
		auto value = CefV8Value::CreateArray();
		int index = 0;

		for(auto &[key, srv] : servers_) {
			auto item = CefV8Value::CreateObject(nullptr);
			item->SetValue("address", CefV8Value::CreateString(srv.address), defProperty);
			item->SetValue("info", srv.responded ? GameServerItemToV8Object(srv.info) :  CefV8Value::CreateNull(), defProperty);
			item->SetValue("countryCode", CefV8Value::CreateString(srv.next_details.country_code), defProperty);
			item->SetValue("countryName", CefV8Value::CreateString(srv.next_details.country_name), defProperty);
			item->SetValue("gameMode", CefV8Value::CreateString(srv.next_details.game_mode), defProperty);

			value->SetValue(index++, item);
		}

		Resolve(value);
	}

	TaskCoro::RunInMainThread([this] {
		FinishQuery();
		delete this;
	});
}

CListingsQueryResponseHandler::~CListingsQueryResponseHandler() {
	if(queryHandle != nullptr) {
		if (UseNextEngineMatchmaking() && EngineMini() && EngineMini()->GetSteamMatchmakingServers()) {
			EngineMini()->GetSteamMatchmakingServers()->CancelQuery(queryHandle);
			EngineMini()->GetSteamMatchmakingServers()->ReleaseRequest(queryHandle);
		} else {
			SteamMatchmakingServers()->CancelQuery(queryHandle);
			SteamMatchmakingServers()->ReleaseRequest(queryHandle);
		}
	}
}

HServerListRequest CFavoritesListingQuery::StartQuery() {
	return SteamMatchmakingServers()->RequestFavoritesServerList(SteamUtils()->GetAppID(), nullptr, 0, this);
};

HServerListRequest CHistoryListingQuery::StartQuery() {
	return SteamMatchmakingServers()->RequestHistoryServerList(SteamUtils()->GetAppID(), nullptr, 0, this);
}

HServerListRequest CInternetListingQuery::StartQuery() {
	if (EngineMini() && EngineMini()->GetSteamMatchmakingServers()) {
		return EngineMini()->GetSteamMatchmakingServers()->RequestInternetServerList(SteamUtils()->GetAppID(), nullptr, 0, this);
	}
	return SteamMatchmakingServers()->RequestInternetServerList(SteamUtils()->GetAppID(), nullptr, 0, this);
}

bool CExtensionMatchmakingListingsHandler::Execute(
	const CefString& name, CefRefPtr<CefV8Value> object,
	const CefV8ValueList& arguments, CefRefPtr<CefV8Value>& retval, CefString& exception
) {
	if(!IsV8CurrentContextOnAcceptedDomain()) return false;

	if(arguments.size() > 1) {
		auto context = CefV8Context::GetCurrentContext();
		auto resolve = arguments[0];
		auto reject = arguments[1];
		
		if(name == "getFavoriteServers") {
			TaskCoro::RunInMainThread([context, resolve, reject] {
				(new CFavoritesListingQuery(context, resolve, reject))->Start();
			});
			return true;
		}
		else if(name == "getHistoryServers") {
			TaskCoro::RunInMainThread([context, resolve, reject] {
				(new CHistoryListingQuery(context, resolve, reject))->Start();
			});
			return true;
		}
		else if(name == "getInternetServers") {
			TaskCoro::RunInMainThread([context, resolve, reject] {
				(new CInternetListingQuery(context, resolve, reject))->Start();
			});
			return true;
		}
	}
	else if(arguments.size() > 0) {
		uint32_t ip; uint16_t port;
	
		if(name == "addFavoriteServer") {
			nitro_utils::ParseAddress(arguments[0]->GetStringValue(), ip, port, true);
			TaskCoro::RunInMainThread([ip, port] {
				SteamMatchmaking()->AddFavoriteGame(SteamUtils()->GetAppID(), ip, port, port, k_unFavoriteFlagFavorite, 0);
			});
		}
		else if(name == "removeFavoriteServer") {
			nitro_utils::ParseAddress(arguments[0]->GetStringValue(), ip, port, true);
			TaskCoro::RunInMainThread([ip, port] {
				SteamMatchmaking()->RemoveFavoriteGame(SteamUtils()->GetAppID(), ip, port, port, k_unFavoriteFlagFavorite);
			});
		}
	}

	return false;
}

void RegisterMatchmakingListingsJsApi() {
	CefString code = 
		"if(!nextclient.matchmaking) nextclient.matchmaking = {};"
		"(function() {"
		"	nextclient.matchmaking.getFavoriteServers = function() {"
		"		native function getFavoriteServers();"
		"		return new Promise(function(resolve, reject) {"
		"			getFavoriteServers(resolve, reject);"
		"		});"
		"	};"
		"	nextclient.matchmaking.getHistoryServers = function() {"
		"		native function getHistoryServers();"
		"		return new Promise(function(resolve, reject) {"
		"			getHistoryServers(resolve, reject);"
		"		});"
		"	};"
		"	nextclient.matchmaking.getInternetServers = function() {"
		"		native function getInternetServers();"
		"		return new Promise(function(resolve, reject) {"
		"			getInternetServers(resolve, reject);"
		"		});"
		"	};"
		"	nextclient.matchmaking.addFavoriteServer = function(ip) {"
		"		native function addFavoriteServer();"
		"		return typeof ip == 'string' ? addFavoriteServer(ip) : undefined;"
		"	};"
		"	nextclient.matchmaking.removeFavoriteServer = function(ip) {"
		"		native function removeFavoriteServer();"
		"		return typeof ip == 'string' ? removeFavoriteServer(ip) : undefined;"
		"	};"
		"})()";

	CefRegisterExtension("ncl/matchmaking/listings", code, new CExtensionMatchmakingListingsHandler);
}