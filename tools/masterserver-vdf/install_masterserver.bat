@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title AMXX-BG.INFO MasterServer Installer (CS 1.6)

echo ============================================================
echo   AMXX-BG.INFO MasterServer (master.amxx-bg.info:27010)
echo   Counter-Strike 1.6 (Non-Steam / Steam Legacy / NextClient)
echo ============================================================
echo.

set "SRC_DIR=%~dp0"
set "TARGET=%~1"

if "%TARGET%"=="" (
    if exist "C:\Program Files (x86)\Steam\steamapps\common\Half-Life\cstrike" (
        set "DEFAULT_DIR=C:\Program Files (x86)\Steam\steamapps\common\Half-Life"
    ) else if exist "C:\Games\Counter Strike 1.6 AMXX-BG Client\cstrike" (
        set "DEFAULT_DIR=C:\Games\Counter Strike 1.6 AMXX-BG Client"
    ) else (
        set "DEFAULT_DIR="
    )

    if not "!DEFAULT_DIR!"=="" (
        echo Otkritta papka: !DEFAULT_DIR!
        set /p "TARGET=Natisni ENTER za neya ili vavedi drug pat do CS 1.6: "
        if "!TARGET!"=="" set "TARGET=!DEFAULT_DIR!"
    ) else (
        set /p "TARGET=Vavedi patya do papkata na Counter-Strike 1.6 (kudeto e hl.exe / cstrike.exe): "
    )
)

set "TARGET=%TARGET:"=%"

if not exist "%TARGET%\cstrike" (
    echo.
    echo [ERROR] Ne e namerena papka "cstrike" v: %TARGET%
    echo Posochi glavnata papka na CS 1.6 (tam kudeto se namira hl.exe / cstrike.exe).
    pause
    exit /b 1
)

echo.
echo Instalirane v: %TARGET%

rem 1. Standard GoldSrc / Non-Steam / Steam MasterServers.vdf
for %%D in ("config" "platform\config") do (
    if not exist "%TARGET%\%%~D" mkdir "%TARGET%\%%~D" >nul 2>&1
    if exist "%TARGET%\%%~D\MasterServers.vdf" (
        attrib -r "%TARGET%\%%~D\MasterServers.vdf" >nul 2>&1
        if not exist "%TARGET%\%%~D\MasterServers.vdf.bak" (
            copy /y "%TARGET%\%%~D\MasterServers.vdf" "%TARGET%\%%~D\MasterServers.vdf.bak" >nul
        )
    )
    copy /y "%SRC_DIR%MasterServers.vdf" "%TARGET%\%%~D\MasterServers.vdf" >nul
    attrib +r "%TARGET%\%%~D\MasterServers.vdf" >nul 2>&1
    echo   [OK] %%~D\MasterServers.vdf (Read-Only)
)

rem 2. NextClient / AMXX-BG Client format (ako se polzva NextClient)
if exist "%TARGET%\next_engine_mini.dll" (
    if not exist "%TARGET%\platform\config" mkdir "%TARGET%\platform\config" >nul 2>&1
    if exist "%TARGET%\platform\config\MasterServer.vdf" (
        attrib -r "%TARGET%\platform\config\MasterServer.vdf" >nul 2>&1
        if not exist "%TARGET%\platform\config\MasterServer.vdf.bak" (
            copy /y "%TARGET%\platform\config\MasterServer.vdf" "%TARGET%\platform\config\MasterServer.vdf.bak" >nul
        )
    )
    copy /y "%SRC_DIR%MasterServer.vdf" "%TARGET%\platform\config\MasterServer.vdf" >nul
    echo   [OK] platform\config\MasterServer.vdf (NextClient)
)

echo.
echo Gotovo! Startirai CS 1.6 i otvori Find Servers -^> Internet.
echo MasterServer: master.amxx-bg.info:27010 (https://master.amxx-bg.info/)
echo.
pause
