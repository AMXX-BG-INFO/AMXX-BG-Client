# AMXX-BG.INFO MasterServer (`.vdf`)

Самостоятелен MasterServer пакет за Counter-Strike 1.6, свързващ играта директно с **`master.amxx-bg.info:27010`** (`https://master.amxx-bg.info/`).

## Файлове в пакета

- **`MasterServers.vdf`** — стандартен Valve/GoldSrc формат (за Non-Steam CS 1.6 и класически CS 1.6 инсталации)
- **`MasterServer.vdf`** — формат за **NextClient** / **AMXX-BG Client** (`platform/config/MasterServer.vdf`)
- **`install_masterserver.bat`** — автоматичен скрипт за Windows (прави backup `.bak`, копира файловете и задава `Read-Only` на `MasterServers.vdf`, за да не се презаписва от играта)

## Ръчна инсталация

### За Non-Steam / класически CS 1.6
1. Копирайте `MasterServers.vdf` в:
   - `<CS 1.6 папка>\platform\config\MasterServers.vdf`
   - `<CS 1.6 папка>\config\MasterServers.vdf`
2. Кликнете с десен бутон върху файла → **Properties** → сложете отметка на **Read-only** → **OK**.
3. Стартирайте CS 1.6 и отворете **Find Servers → Internet**.

### За NextClient / AMXX-BG Client
1. Копирайте `MasterServer.vdf` в:
   - `<CS 1.6 папка>\platform\config\MasterServer.vdf`
2. Стартирайте клиента — сървърите от `master.amxx-bg.info:27010` ще се заредят автоматично.

> **Бележка за Steam 25th Anniversary (build 9899+):** Официалният Steam 25th Anniversary клиент използва Steamworks API директно за Internet Server Browser и игнорира локалния `MasterServers.vdf`. За да използвате `master.amxx-bg.info:27010` със Steam, инсталирайте **AMXX-BG Client** (върху Steam `steam_legacy` 8684 — в отделна папка, VAC-safe).
