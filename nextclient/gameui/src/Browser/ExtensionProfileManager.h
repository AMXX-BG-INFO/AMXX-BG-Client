#pragma once

#include <cef.h>
#include <cef_utils.h>
#include <goldsrc/client_api.h>

/*
	interface ProfileStatus {
		activeProfile: string,
		hasBackup: boolean,
		backupDateUnix: number,
		cvars: {
			fps_max: number,
			fps_override: number,
			gl_vsync: number,
			rate: number,
			cl_updaterate: number,
			cl_cmdrate: number,
			ex_interp: number,
			cl_shadows: number,
			cl_weather: number,
			cl_showfps: number,
			net_graph: number,
			fov_horplus: number,
			fov_angle: number,
			viewmodel_fov: number,
			hud_radar_mode: number,
			cl_bobstyle: number
		}
	}

	nextclient.profiles.getStatus(): Promise<ProfileStatus>
	nextclient.profiles.applyProfile(profileId: string): Promise<ProfileStatus>
	nextclient.profiles.backupConfig(): Promise<ProfileStatus>
	nextclient.profiles.restoreBackup(): Promise<ProfileStatus>
	nextclient.profiles.setCvar(name: string, value: string): Promise<ProfileStatus>
*/

class CExtensionProfileManagerHandler : public CefV8Handler
{
	goldsrc::cl_enginefunc_t* engine_;
	IMPLEMENT_REFCOUNTING(CExtensionProfileManagerHandler);

public:
	explicit CExtensionProfileManagerHandler(goldsrc::cl_enginefunc_t* engine) : engine_(engine) {}

	bool Execute(
		const CefString& name, CefRefPtr<CefV8Value> object,
		const CefV8ValueList& arguments, CefRefPtr<CefV8Value>& retval, CefString& exception) override;
};

void RegisterProfileManagerJsApi(goldsrc::cl_enginefunc_t* engine);
