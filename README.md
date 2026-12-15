# AMXX-BG Client — Counter-Strike 1.6

Official community Counter-Strike 1.6 client for **[AMXX-BG.INFO](https://amxx-bg.info)**, based on [NextClient](https://github.com/CS-NextClient/NextClient).

Built on top of the official Steam `steam_legacy` (engine build 8684) copy in an isolated folder (VAC safe, genuine Steam integration, zero Steam emulators).

## Key Features

- **AMXX-BG.INFO MasterServer** — preconfigured with `master.amxx-bg.info:27010` (`https://master.amxx-bg.info/`) and server list caching.
- **AMXX-BG Hub (In-Game HTML/CEF Main Menu)** — modern dark tactical interface (BG/EN) with:
  - Live server list from `master.amxx-bg.info:27010`, quick BG filter, game mode chips, sorting, and Quick Connect.
  - **Live Server Inspector** — view online players, frags, playtime, and 1-click Copy IP before joining.
  - **Media Manager** — built-in **Demo Manager** (`.dem` Play, ViewDemo, Rename, Delete) and **Screenshot Manager** (`amx_ss` `.bmp`/`.tga`/`.png` viewer + Open Folder in Explorer).
  - **FPS Optimization & Game Profiles** — 5 presets (*Competitive 5v5*, *Max FPS*, *Surf/KZ/Bhop*, *Zombie/Modded*, *Classic 1.6*) with automatic `config.cfg` backup/restore and 1-click Quick FPS/Visual tweaks.
  - **Crosshair Studio** — live `<canvas>` preview on Dust2/Dark/Sky backgrounds, 4 crosshair styles (`Cross`, `T-Shape`, `Circle`, `Dot`), RGB controls, Pro presets, and 1-click apply.
- **BG Server Browser Enhancements** — dedicated **BG servers only** filter plus automatic detection for *Dust2 Only*, *Classic*, *Respawn*, *Furien*, and *CS:GO Mod*.
- **AMXX-BG Dark VGUI Theme** — custom `TrackerScheme_AMXXBG.res` enabled by default, custom multi-resolution `AMXX-BG` icon, and branded Discord Rich Presence.
- **Auto-Updater & Branded Windows Installer** — produces `AMXX-BG-Client-<version>-setup.exe` via GitHub Actions and includes the zero-dependency Node.js update server in [`tools/amxxbg-update-server`](tools/amxxbg-update-server/README.md).
- **100% AMX Mod X Compatibility** — full support for [NextClientServerApi](https://github.com/CS-NextClient/NextClientServerApi), protector against slowhacking, multithreaded FastDL, and advanced radar.

## Automated Builds & Releases (GitHub Actions)

- **Push to `main` / Manual Run (`Build AMXX-BG Client`)** — compiles Windows x86 Release, runs C++ & installer unit tests, packages `AMXX-BG-Client-2.6.0-amxxbg.<sha>-setup.exe`, and builds Linux x86 Release.
- **Publishing a GitHub Release (`v1.0.0`, etc.)** — runs the full build, installer smoke verification, build provenance attestation, and attaches all `.exe`, `.zip`, `.tar.gz`, `.sha256`, and `.manifest.json` assets to the release.
- **Enabling Auto-Updater in CI** — generate an AES-128 key via `node tools/amxxbg-update-server/keygen.js` and save the C-array value as the repository secret **`UPDATER_CIPHER_KEY`**.

## Credits

AMXX-BG Client is based on [CS-NextClient/NextClient](https://github.com/CS-NextClient/NextClient) by the Next21 team and contributors. See the upstream documentation in [`docs/`](docs/README.md).
