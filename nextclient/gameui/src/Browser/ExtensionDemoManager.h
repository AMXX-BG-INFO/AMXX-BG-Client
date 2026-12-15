#pragma once

#include <cef.h>
#include <cef_utils.h>
#include <goldsrc/client_api.h>

/*
	interface DemoEntry {
		name: string,
		folder: string,
		sizeBytes: number,
		modifiedUnix: number
	}

	nextclient.demos.list(): Promise<DemoEntry[]>
	nextclient.demos.play(name: string, folder?: string, useViewDemo?: boolean): Promise<boolean>
	nextclient.demos.deleteDemo(name: string, folder: string): Promise<boolean>
	nextclient.demos.renameDemo(oldName: string, newName: string, folder: string): Promise<string>
*/

class CExtensionDemoManagerHandler : public CefV8Handler
{
	goldsrc::cl_enginefunc_t* engine_;
	IMPLEMENT_REFCOUNTING(CExtensionDemoManagerHandler);

public:
	explicit CExtensionDemoManagerHandler(goldsrc::cl_enginefunc_t* engine) : engine_(engine) {}

	bool Execute(
		const CefString& name, CefRefPtr<CefV8Value> object,
		const CefV8ValueList& arguments, CefRefPtr<CefV8Value>& retval, CefString& exception) override;
};

void RegisterDemoManagerJsApi(goldsrc::cl_enginefunc_t* engine);
