#include "ExtensionGameUiApi.h"

#include <TaskRun.h>

#include "../GameUi.h"
#include "BasePanel.h"
#include "AcceptedDomains.h"

#include <Windows.h>
#undef SendMessage
#undef PostMessage
#undef MessageBox

CExtensionGameUiApiEvents::CExtensionGameUiApiEvents(CefRefPtr<CefV8Context> context)
	: context_(context) { }

void CExtensionGameUiApiEvents::OnActivateGameUI() {
	CefPostTask(TID_UI, new CefFunctionTask([this] {
		CefV8ContextCapture capture(context_);
		if (!context_->GetFrame().get())
			return;

		context_->GetFrame()->ExecuteJavaScript("nextclient.gameUi.dispatchEvent('show')", "", 0);
	}));
}

void CExtensionGameUiApiEvents::OnHideGameUI() {
	CefPostTask(TID_UI, new CefFunctionTask([this] {
		CefV8ContextCapture capture(context_);
		if (!context_->GetFrame().get())
			return;

		context_->GetFrame()->ExecuteJavaScript("nextclient.gameUi.dispatchEvent('hide')", "", 0);
	}));
}

void ContainerExtensionGameUiApi::OnActivateGameUI() {
	for(auto &handler : events_)
		handler->OnActivateGameUI();
}

void ContainerExtensionGameUiApi::OnHideGameUI() {
	for(auto &handler : events_)
		handler->OnHideGameUI();
}

void ContainerExtensionGameUiApi::RunFrame() {
	if(!options_page_to_open_.empty()) {
		BasePanel()->OnOpenOptionsDialog(options_page_to_open_.c_str());
		options_page_to_open_.clear();
	}

	if(!pending_ui_action_.empty()) {
		std::string action = std::move(pending_ui_action_);
		pending_ui_action_.clear();

		if(action == "server_browser") {
			BasePanel()->OnOpenServerBrowser();
		}
		else if(action == "create_game") {
			BasePanel()->OnOpenCreateMultiplayerGameDialog();
		}
		else if(action == "options") {
			BasePanel()->OnOpenOptionsDialog();
		}
		else if(action == "demo_player") {
			GameUI().ActivateDemoUI();
		}
		else if(action == "quit") {
			BasePanel()->OnOpenQuitConfirmationDialog();
		}
	}
}

ContainerExtensionGameUiApi::ContainerExtensionGameUiApi() {
	CefRegisterExtension(
		"ncl/gameui-api",

		"if(!nextclient.gameUi) nextclient.gameUi = { optionsDialog: {} };"
		"(function() {"
		"	native function init(); init();"
		"	nextclient.gameUi.__defineGetter__('shown', function() {"
		"		native function getShownStatus();"
		"		return getShownStatus();"
		"	});"
		"	nextclient.gameUi.__defineGetter__('inLevel', function() {"
		"		native function getInLevelStatus();"
		"		return getInLevelStatus();"
		"	});"
		"	nextclient.gameUi.optionsDialog.open = function(tabName) {"
		"		native function openOptionsDialogTab();"
		"		if(typeof tabName == 'string')"
		"			openOptionsDialogTab(tabName);"
		"	};"
		"	nextclient.gameUi.openServerBrowser = function() {"
		"		native function openUiAction();"
		"		openUiAction('server_browser');"
		"	};"
		"	nextclient.gameUi.openCreateGame = function() {"
		"		native function openUiAction();"
		"		openUiAction('create_game');"
		"	};"
		"	nextclient.gameUi.openOptions = function() {"
		"		native function openUiAction();"
		"		openUiAction('options');"
		"	};"
		"	nextclient.gameUi.openDemoPlayer = function() {"
		"		native function openUiAction();"
		"		openUiAction('demo_player');"
		"	};"
		"	nextclient.gameUi.quitGame = function() {"
		"		native function openUiAction();"
		"		openUiAction('quit');"
		"	};"
		"	nextclient.gameUi.getClientInfo = function() {"
		"		native function getClientInfo();"
		"		return getClientInfo();"
		"	};"
		"	nextclient.gameUi.copyToClipboard = function(text) {"
		"		native function copyToClipboard();"
		"		return copyToClipboard(String(text || ''));"
		"	};"
		"	makeAsEventTarget(nextclient.gameUi);"
		"})()",

		new CefFunctionV8Handler(
			[this](const CefString& name, CefRefPtr<CefV8Value> object, const CefV8ValueList& arguments,
					 CefRefPtr<CefV8Value>& retval, CefString& exception) -> bool {
				
				if(name == "init") {
					if (is_initialized_)
						return true;

					auto context = CefV8Context::GetCurrentContext();
					TaskCoro::RunInMainThread([this, context] {
						events_.push_back(std::make_unique<CExtensionGameUiApiEvents>(context));
					});

					is_initialized_ = true;
					return true;
				}
				else if(name == "getShownStatus") {
					auto is_gameui_active = TaskCoro::RunInMainThreadAndWait([this]{
						return GameUI().IsGameUIActive();
					});
					if (is_gameui_active.has_error())
						return false;
					retval = CefV8Value::CreateBool(*is_gameui_active);
					return true;
				}
				else if(name == "getInLevelStatus") {
					auto is_in_level = TaskCoro::RunInMainThreadAndWait([this]{
						return GameUI().IsInLevel();
					});
					if (is_in_level.has_error())
						return false;
					retval = CefV8Value::CreateBool(*is_in_level);
					return true;
				}
				else if(name == "openOptionsDialogTab") {
					if(!IsV8CurrentContextOnAcceptedDomain())
						return false;
					
					const auto tab_name = std::string(arguments[0]->GetStringValue());
					TaskCoro::RunInMainThread([this, tab_name]{
						options_page_to_open_ = tab_name;
					});
					return true;
				}
				else if(name == "openUiAction" && !arguments.empty()) {
					if(!IsV8CurrentContextOnAcceptedDomain())
						return false;

					const auto action = std::string(arguments[0]->GetStringValue());
					TaskCoro::RunInMainThread([this, action]{
						pending_ui_action_ = action;
					});
					return true;
				}
				else if(name == "getClientInfo") {
					if(!IsV8CurrentContextOnAcceptedDomain())
						return false;

					auto constexpr defProperty = V8_PROPERTY_ATTRIBUTE_NONE;
					auto info = CefV8Value::CreateObject(nullptr);
					info->SetValue("name", CefV8Value::CreateString("AMXX-BG Client"), defProperty);
					info->SetValue("community", CefV8Value::CreateString("AMXX-BG.INFO"), defProperty);
					info->SetValue("masterServer", CefV8Value::CreateString("master.amxx-bg.info:27010"), defProperty);
					info->SetValue("site", CefV8Value::CreateString("https://amxx-bg.info"), defProperty);
					info->SetValue("masterSite", CefV8Value::CreateString("https://master.amxx-bg.info/"), defProperty);
					retval = info;
					return true;
				}
				else if(name == "copyToClipboard" && !arguments.empty()) {
					if(!IsV8CurrentContextOnAcceptedDomain())
						return false;

					std::string utf8 = std::string(arguments[0]->GetStringValue());
					if (utf8.size() > 1024)
						utf8.resize(1024);

					bool copied = false;
					int wlen = MultiByteToWideChar(CP_UTF8, 0, utf8.c_str(), -1, nullptr, 0);
					if (wlen > 0 && OpenClipboard(nullptr)) {
						EmptyClipboard();
						HGLOBAL hMem = GlobalAlloc(GMEM_MOVEABLE, static_cast<size_t>(wlen) * sizeof(wchar_t));
						if (hMem) {
							wchar_t* dst = static_cast<wchar_t*>(GlobalLock(hMem));
							if (dst) {
								MultiByteToWideChar(CP_UTF8, 0, utf8.c_str(), -1, dst, wlen);
								GlobalUnlock(hMem);
								copied = (SetClipboardData(CF_UNICODETEXT, hMem) != nullptr);
							}
							if (!copied)
								GlobalFree(hMem);
						}
						CloseClipboard();
					}
					retval = CefV8Value::CreateBool(copied);
					return true;
				}

				return false;
			}
		)
	);
}

ContainerExtensionGameUiApi::~ContainerExtensionGameUiApi() {
}