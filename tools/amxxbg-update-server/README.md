# AMXX-BG Client Auto-Updater Server

Сървър за автоматични ъпдейти (нула външни зависимости, чист Node.js), съвместим 1:1 с вградения C++ `NextUpdater` (AES-128-CBC + MD5 проверка + самообновяване на `cstrike.exe`).

## Бърз старт

### 1. Генериране на AES-128 ключ
```bash
node keygen.js
```
Запази:
- Hex ключа като `UPDATER_AES_KEY` на сървъра.
- C-масива (`0x.., 0x..`) като GitHub Actions Secret **`UPDATER_CIPHER_KEY`** в `AMXX-BG-INFO/AMXX-BG-Client`.

### 2. Публикуване на нова версия на клиента
```bash
node publish.js --source /path/to/AMXX-BG-Client --branch release --base-url https://update.amxx-bg.info
```

### 3. Стартиране с Docker Compose или systemd
- **Docker:** `UPDATER_AES_KEY="<hex>" docker compose up -d --build`
- **systemd:** копирай `amxxbg-updater.service` в `/etc/systemd/system/`, сложи `UPDATER_AES_KEY=...` в `/opt/amxxbg-update-server/.env`, и пусни `systemctl enable --now amxxbg-updater`.

### 4. Тест на протокола
```bash
node test_protocol.js
```
