/* AMXX-BG Client Hub — Strict ES5 for CEF1 (Chrome 17) compatibility */
(function () {
	'use strict';

	var I18N = {
		bg: {
			brandSub: 'master.amxx-bg.info:27010',
			expandHub: 'Отвори Hub',
			tabServers: 'Сървъри',
			tabFavorites: 'Любими',
			tabHistory: 'История',
			tabDemos: 'Медия',
			tabProfiles: 'FPS & Мерник',
			tabCommunity: 'AMXX-BG',
			connect: 'Влез',
			hideHub: 'Скрий',
			statMaster: 'MasterServer:',
			statOnline: 'Онлайн:',
			statPlayers: 'Играчи:',
			statBg: 'BG Сървъри:',
			refresh: 'Обнови',
			classicBrowser: 'Класически списък',
			searchServers: 'Търси сървър, карта или IP...',
			filterBgOnly: 'Само BG',
			filterHasPlayers: 'С играчи',
			filterNotFull: 'Непълни',
			filterNoPass: 'Без парола',
			sortPlayers: 'Сортирай: Играчи',
			sortPing: 'Сортирай: Пинг',
			sortName: 'Сортирай: Име',
			colServer: 'Сървър',
			colMode: 'Мод',
			colMap: 'Карта',
			colPlayers: 'Играчи',
			colPing: 'Пинг',
			loadingServers: 'Зареждане на сървъри от master.amxx-bg.info...',
			noServersMatch: 'Няма сървъри, отговарящи на избраните филтри.',
			favTitle: 'Любими сървъри',
			addFavorite: '+ Добави',
			noFavorites: 'Няма добавени любими сървъри.',
			histTitle: 'Последно играни сървъри',
			noHistory: 'Все още няма история на сървъри.',
			demosTitle: 'Demo Manager — Записани демота (.dem)',
			searchDemos: 'Търси демо...',
			openDemoUi: 'Demo Player',
			colDemoName: 'Файл',
			colDemoFolder: 'Папка',
			colDemoSize: 'Размер',
			colDemoDate: 'Дата',
			colDemoActions: 'Действия',
			loadingDemos: 'Сканиране за .dem файлове...',
			noDemos: 'Няма намерени .dem файлове в cstrike/ или cstrike_downloads/.',
			heroDesc: 'Персонализиран CS 1.6 клиент, базиран на NextClient технологията, оптимизиран за българската CS 1.6 общност и директно свързан с MasterServer-а на AMXX-BG.INFO.',
			cardQuickActions: 'Бързи действия',
			actBrowser: 'Класически Server Browser',
			actCreate: 'Създай локална игра',
			actOptions: 'Настройки на играта',
			actDemo: 'Отвори Demo Player',
			cardFeatures: 'Включено в AMXX-BG Client',
			feat1: 'Директна връзка с AMXX-BG.INFO MasterServer (master.amxx-bg.info:27010)',
			feat2: 'Вграден Demo Manager (Play, ViewDemo, Преименуване, Изтриване)',
			feat3: 'BG Server Browser с автоматични модове (Dust2 Only, Classic, Respawn, Furien, CS:GO Mod)',
			feat4: '100% съвместимост с NextClient AMX Mod X Server API и защита от slowhacking',
			cancel: 'Отказ',
			confirm: 'Потвърди',
			play: 'Play',
			viewdemo: 'View',
			rename: 'Име',
			del: 'Изтрий',
			allModes: 'Всички',
			ready: 'AMXX-BG Client готов.',
			connectingTo: 'Свързване към ',
			loadedServers: 'Заредени сървъри от master.amxx-bg.info: ',
			loadedDemos: 'Намерени демота: ',
			renameTitle: 'Преименуване на демо',
			renamePrompt: 'Въведи ново име за файла:',
			deleteTitle: 'Изтриване на демо',
			deletePrompt: 'Сигурен ли си, че искаш да изтриеш ',
			demoRenamed: 'Демото е преименувано успешно.',
			demoDeleted: 'Демото е изтрито.',
			previewMode: 'Преглед в браузър (демо данни).',
			profilesTitle: 'FPS Оптимизация & Game Профили',
			backupCfg: 'Backup config.cfg',
			restoreCfg: 'Възстанови Backup',
			profilesSection: 'Избери готов профил (автоматично пази backup на config.cfg)',
			tweaksSection: 'Бързи FPS & Визуални настройки (1 клик)',
			twFpsMax: 'FPS Лимит (fps_max)',
			twVsync: 'V-Sync (gl_vsync)',
			twShowFps: 'FPS Брояч (cl_showfps)',
			twNetGraph: 'Net Graph (net_graph)',
			twShadows: 'Сенки (cl_shadows)',
			twWeather: 'Време / Дъжд (cl_weather)',
			twHorPlus: '16:9 Widescreen FOV (fov_horplus)',
			twRadar: 'Радар (hud_radar_mode)',
			twBob: 'Анимация на оръжието (cl_bobstyle)',
			radarClassic: 'Класически',
			radarModern: 'Модерен',
			applyProfile: 'Приложи профил',
			profileActive: 'Активен',
			backupReady: 'Backup готов: ',
			backupMissing: 'Няма backup още',
			profileApplied: 'Приложен профил: ',
			backupSaved: 'Запазен е backup на config.cfg.',
			backupRestored: 'Възстановен е оригиналният config.cfg.',
			restoreTitle: 'Възстановяване на config.cfg',
			restorePrompt: 'Сигурен ли си, че искаш да възстановиш запазения backup на config.cfg?',
			cvarUpdated: 'Обновена настройка: ',
			subDemos: 'Демота (.dem)',
			subScreenshots: 'Снимки (amx_ss)',
			openFolder: 'Папка',
			loadingShots: 'Сканиране за скрийншоти...',
			noShots: 'Няма намерени скрийншоти (.bmp/.tga/.png) в cstrike/.',
			openFile: 'Отвори',
			deleteShotTitle: 'Изтриване на скрийншот',
			shotDeleted: 'Скрийншотът е изтрит.',
			subFpsProfiles: 'Профили & FPS',
			subCrosshair: 'Crosshair Studio',
			chPreviewBg: 'Фон:',
			chBgDark: 'Тъмен',
			chBgSky: 'Небе',
			copyCmds: 'Копирай команди',
			chType: 'Стил (cl_crosshair_type)',
			chSize: 'Размер (cl_crosshair_size)',
			chTrans: 'Прозрачност (translucent)',
			chDyn: 'Динамичен (dynamic)',
			chPalette: 'Бързи цветове',
			applyCrosshair: 'Приложи мерника в играта',
			crosshairApplied: 'Мерникът е приложен успешно.',
			copyIp: 'Копирай IP',
			ipCopied: 'IP адресът е копиран: ',
			cmdsCopied: 'Командите за мерника са копирани.',
			loadingPlayers: 'Зареждане на играчите в сървъра...',
			noPlayersOnline: 'Няма играчи онлайн или сървърът не отговаря на player query.',
			frags: 'фрага'
		},
		en: {
			brandSub: 'master.amxx-bg.info:27010',
			expandHub: 'Open Hub',
			tabServers: 'Servers',
			tabFavorites: 'Favorites',
			tabHistory: 'History',
			tabDemos: 'Media',
			tabProfiles: 'FPS & Crosshair',
			tabCommunity: 'AMXX-BG',
			connect: 'Join',
			hideHub: 'Hide',
			statMaster: 'MasterServer:',
			statOnline: 'Online:',
			statPlayers: 'Players:',
			statBg: 'BG Servers:',
			refresh: 'Refresh',
			classicBrowser: 'Classic Browser',
			searchServers: 'Search server, map or IP...',
			filterBgOnly: 'BG Only',
			filterHasPlayers: 'Has Players',
			filterNotFull: 'Not Full',
			filterNoPass: 'No Password',
			sortPlayers: 'Sort: Players',
			sortPing: 'Sort: Ping',
			sortName: 'Sort: Name',
			colServer: 'Server',
			colMode: 'Mode',
			colMap: 'Map',
			colPlayers: 'Players',
			colPing: 'Ping',
			loadingServers: 'Loading servers from master.amxx-bg.info...',
			noServersMatch: 'No servers match the selected filters.',
			favTitle: 'Favorite Servers',
			addFavorite: '+ Add',
			noFavorites: 'No favorite servers yet.',
			histTitle: 'Recently Played Servers',
			noHistory: 'No server history yet.',
			demosTitle: 'Demo Manager — Recorded Demos (.dem)',
			searchDemos: 'Search demo...',
			openDemoUi: 'Demo Player',
			colDemoName: 'File',
			colDemoFolder: 'Folder',
			colDemoSize: 'Size',
			colDemoDate: 'Modified',
			colDemoActions: 'Actions',
			loadingDemos: 'Scanning for .dem files...',
			noDemos: 'No .dem files found in cstrike/ or cstrike_downloads/.',
			heroDesc: 'Custom Counter-Strike 1.6 client based on NextClient, tailored for the Bulgarian CS 1.6 community and powered by the AMXX-BG.INFO MasterServer.',
			cardQuickActions: 'Quick Actions',
			actBrowser: 'Classic Server Browser',
			actCreate: 'Create Local Game',
			actOptions: 'Game Settings',
			actDemo: 'Open Demo Player',
			cardFeatures: 'Included in AMXX-BG Client',
			feat1: 'Direct AMXX-BG.INFO MasterServer integration (master.amxx-bg.info:27010)',
			feat2: 'Built-in Demo Manager (Play, ViewDemo, Rename, Delete)',
			feat3: 'BG Server Browser with automatic modes (Dust2 Only, Classic, Respawn, Furien, CS:GO Mod)',
			feat4: '100% compatible with NextClient AMX Mod X Server API and slowhack protection',
			cancel: 'Cancel',
			confirm: 'Confirm',
			play: 'Play',
			viewdemo: 'View',
			rename: 'Rename',
			del: 'Delete',
			allModes: 'All',
			ready: 'AMXX-BG Client ready.',
			connectingTo: 'Connecting to ',
			loadedServers: 'Loaded servers from master.amxx-bg.info: ',
			loadedDemos: 'Demos found: ',
			renameTitle: 'Rename Demo',
			renamePrompt: 'Enter a new filename:',
			deleteTitle: 'Delete Demo',
			deletePrompt: 'Are you sure you want to delete ',
			demoRenamed: 'Demo renamed successfully.',
			demoDeleted: 'Demo deleted.',
			previewMode: 'Browser preview mode (sample data).',
			profilesTitle: 'FPS Optimization & Game Profiles',
			backupCfg: 'Backup config.cfg',
			restoreCfg: 'Restore Backup',
			profilesSection: 'Choose a preset profile (auto-backups your config.cfg)',
			tweaksSection: 'Quick FPS & Visual Tweaks (1 click)',
			twFpsMax: 'FPS Cap (fps_max)',
			twVsync: 'V-Sync (gl_vsync)',
			twShowFps: 'FPS Counter (cl_showfps)',
			twNetGraph: 'Net Graph (net_graph)',
			twShadows: 'Shadows (cl_shadows)',
			twWeather: 'Weather / Rain (cl_weather)',
			twHorPlus: '16:9 Widescreen FOV (fov_horplus)',
			twRadar: 'Radar (hud_radar_mode)',
			twBob: 'Weapon Bob (cl_bobstyle)',
			radarClassic: 'Classic',
			radarModern: 'Modern',
			applyProfile: 'Apply Profile',
			profileActive: 'Active',
			backupReady: 'Backup ready: ',
			backupMissing: 'No backup yet',
			profileApplied: 'Applied profile: ',
			backupSaved: 'Saved config.cfg backup.',
			backupRestored: 'Restored backed up config.cfg.',
			restoreTitle: 'Restore config.cfg',
			restorePrompt: 'Are you sure you want to restore your backed up config.cfg?',
			cvarUpdated: 'Updated setting: ',
			subDemos: 'Demos (.dem)',
			subScreenshots: 'Screenshots (amx_ss)',
			openFolder: 'Folder',
			loadingShots: 'Scanning for screenshots...',
			noShots: 'No screenshots (.bmp/.tga/.png) found in cstrike/.',
			openFile: 'Open',
			deleteShotTitle: 'Delete Screenshot',
			shotDeleted: 'Screenshot deleted.',
			subFpsProfiles: 'Profiles & FPS',
			subCrosshair: 'Crosshair Studio',
			chPreviewBg: 'BG:',
			chBgDark: 'Dark',
			chBgSky: 'Sky',
			copyCmds: 'Copy Commands',
			chType: 'Style (cl_crosshair_type)',
			chSize: 'Size (cl_crosshair_size)',
			chTrans: 'Translucent',
			chDyn: 'Dynamic',
			chPalette: 'Quick Colors',
			applyCrosshair: 'Apply Crosshair in Game',
			crosshairApplied: 'Crosshair applied successfully.',
			copyIp: 'Copy IP',
			ipCopied: 'IP copied to clipboard: ',
			cmdsCopied: 'Crosshair commands copied.',
			loadingPlayers: 'Loading online players...',
			noPlayersOnline: 'No players online or server did not respond to player query.',
			frags: 'frags'
		}
	};

	var MODES = [
		{ id: '', labelKey: 'allModes' },
		{ id: 'Dust2Only', label: 'Dust2 Only' },
		{ id: 'Classic', label: 'Classic' },
		{ id: 'Respawn', label: 'Respawn' },
		{ id: 'Public', label: 'Public' },
		{ id: 'Zombie', label: 'Zombie' },
		{ id: 'Deathrun', label: 'Deathrun' },
		{ id: 'Surf', label: 'Surf' },
		{ id: 'JailBreak', label: 'JailBreak' },
		{ id: 'Furien', label: 'Furien' },
		{ id: 'CSGO', label: 'CS:GO Mod' },
		{ id: 'Awp', label: 'AWP' },
		{ id: 'HideAndSeek', label: 'HNS' },
		{ id: 'Kreedz', label: 'KZ/Bhop' },
		{ id: 'GunGame', label: 'GunGame' },
		{ id: 'Warcraft', label: 'War3FT' },
		{ id: 'BaseBuilder', label: 'BaseBuilder' },
		{ id: 'Mix', label: 'CW/MIX' }
	];

	var PROFILES = [
		{
			id: 'competitive',
			titleBg: 'Competitive 5v5',
			titleEn: 'Competitive 5v5',
			descBg: 'Балансирани турнирни настройки: стабилни 100 FPS, оптимални rates (ex_interp 0.01) и модерен радар.',
			descEn: 'Balanced tournament setup: stable 100 FPS, optimal rates (ex_interp 0.01) and modern radar.',
			tags: ['100 FPS', 'ex_interp 0.01', 'Hor+ 16:9', 'CS:GO Bob']
		},
		{
			id: 'high_fps',
			titleBg: 'Max FPS / Слаб PC',
			titleEn: 'Max FPS / Low-End PC',
			descBg: 'Максимален FPS до 300: изключва сенки, дъжд, decals, гилзи и пушек за ултра плавна игра.',
			descEn: 'Maximum FPS up to 300: disables shadows, weather, decals, shells and smoke puffs.',
			tags: ['300 FPS', 'fps_override 1', 'No Shadows', 'No Decals']
		},
		{
			id: 'surf_kz',
			titleBg: 'Surf / KZ / Bhop',
			titleEn: 'Surf / KZ / Bhop',
			descBg: 'Перфектна физика при 100 FPS, широк FOV 95 и чиста видимост за скокове и сърф карти.',
			descEn: 'Optimal 100 FPS jump physics, wide 95 FOV and clean visibility for Surf, KZ and Bhop.',
			tags: ['100 FPS', 'FOV 95', 'Viewmodel 95', 'Clean View']
		},
		{
			id: 'zombie',
			titleBg: 'Zombie / Modded',
			titleEn: 'Zombie / Modded',
			descBg: 'Оптимизиран за тежки Zombie Plague, Furien и CS:GO сървъри с 200 FPS и ускорен FastDL (10 нишки).',
			descEn: 'Tuned for heavy Zombie Plague, Furien and CS:GO servers with 200 FPS and 10-thread FastDL.',
			tags: ['200 FPS', 'FastDL x10', 'FOV 95', 'Low Particles']
		},
		{
			id: 'classic',
			titleBg: 'Classic 1.6',
			titleEn: 'Classic 1.6',
			descBg: 'Автентичното Counter-Strike 1.6 усещане с класически радар, оригинална анимация и добри rates.',
			descEn: 'Authentic Counter-Strike 1.6 feel with classic radar, original weapon bob and clean rates.',
			tags: ['100 FPS', 'Classic Radar', 'CS 1.6 Bob', 'Full FX']
		}
	];

	var state = {
		lang: 'bg',
		activeTab: 'servers',
		selectedMode: '',
		servers: [],
		favorites: [],
		favoriteMap: {},
		history: [],
		demos: [],
		screenshots: [],
		mediaSubTab: 'demos',
		profSubTab: 'fps',
		inspectedServer: null,
		chBg: 'dust2',
		crosshair: {
			type: 0,
			size: 'small',
			r: 50,
			g: 250,
			b: 50,
			translucent: 0,
			dynamic: 0
		},
		profileStatus: {
			activeProfile: 'competitive',
			hasBackup: false,
			backupDateUnix: 0,
			cvars: {
				fps_max: 100,
				fps_override: 0,
				gl_vsync: 0,
				rate: 100000,
				cl_updaterate: 102,
				cl_cmdrate: 105,
				ex_interp: 0.01,
				cl_shadows: 1,
				cl_weather: 0,
				cl_showfps: 1,
				net_graph: 0,
				fov_horplus: 1,
				fov_angle: 90,
				viewmodel_fov: 90,
				hud_radar_mode: 1,
				cl_bobstyle: 2
			}
		},
		collapsed: false,
		modalCallback: null
	};

	var hasNative = (typeof window.nextclient !== 'undefined');

	function $(id) {
		return document.getElementById(id);
	}

	function t(key) {
		var dict = I18N[state.lang] || I18N.bg;
		return dict[key] !== undefined ? dict[key] : key;
	}

	function escapeHtml(str) {
		return String(str || '')
			.replace(/&/g, '&amp;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;')
			.replace(/"/g, '&quot;');
	}

	function setStatus(msg) {
		var el = $('status-message');
		if (el) el.textContent = msg;
	}

	function applyTranslations() {
		var nodes = document.querySelectorAll('[data-i18n]');
		var i;
		for (i = 0; i < nodes.length; i++) {
			nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
		}
		var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
		for (i = 0; i < phNodes.length; i++) {
			phNodes[i].setAttribute('placeholder', t(phNodes[i].getAttribute('data-i18n-placeholder')));
		}
		$('btn-lang-toggle').textContent = state.lang.toUpperCase();
		renderModeChips();
		renderServers();
		renderDemos();
		renderScreenshots();
		renderProfiles();
		renderCrosshairControls();
	}

	function isBgServer(srv) {
		var code = (srv.countryCode || '').toUpperCase();
		if (code === 'BG') return true;
		var name = ((srv.info && srv.info.hostname) || '').toUpperCase();
		return name.indexOf('[BG]') !== -1 || name.indexOf('(BG)') !== -1 ||
			name.indexOf('AMXX-BG') !== -1 || name.indexOf('BULGARIA') !== -1;
	}

	function formatBytes(bytes) {
		if (!bytes || bytes < 1024) return (bytes || 0) + ' B';
		if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
		return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
	}

	function formatDate(unixSec) {
		if (!unixSec) return '-';
		var d = new Date(unixSec * 1000);
		function pad(n) { return n < 10 ? '0' + n : '' + n; }
		return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' +
			pad(d.getHours()) + ':' + pad(d.getMinutes());
	}

	function connectToAddress(addr) {
		var clean = String(addr || '').replace(/^\s+|\s+$/g, '');
		if (!clean || !/^[a-zA-Z0-9.\-:]+$/.test(clean)) return;
		setStatus(t('connectingTo') + clean + '...');
		if (hasNative && nextclient.exec) {
			nextclient.exec('connect ' + clean);
		}
	}

	function renderModeChips() {
		var container = $('mode-chips');
		var html = '';
		var i, m, label, activeCls;
		for (i = 0; i < MODES.length; i++) {
			m = MODES[i];
			label = m.labelKey ? t(m.labelKey) : m.label;
			activeCls = (state.selectedMode === m.id) ? ' active' : '';
			html += '<button type="button" class="mode-chip' + activeCls + '" data-mode="' + escapeHtml(m.id) + '">' +
				escapeHtml(label) + '</button>';
		}
		container.innerHTML = html;

		var chips = container.querySelectorAll('.mode-chip');
		for (i = 0; i < chips.length; i++) {
			chips[i].onclick = function () {
				state.selectedMode = this.getAttribute('data-mode') || '';
				renderModeChips();
				renderServers();
			};
		}
	}

	function buildServerRowHtml(srv, allowRemoveFav) {
		var info = srv.info || {};
		var hostname = info.hostname || srv.address;
		var map = info.map || '-';
		var players = info.playersOnline || 0;
		var maxPlayers = info.playersMax || 0;
		var ping = (typeof info.ping === 'number' && info.ping > 0) ? info.ping : 0;
		var mode = srv.gameMode || 'Public';
		var bg = isBgServer(srv);
		var country = (srv.countryCode || (bg ? 'BG' : '--')).toUpperCase();
		var isFav = !!state.favoriteMap[srv.address];

		var pct = maxPlayers > 0 ? Math.min(100, Math.round((players / maxPlayers) * 100)) : 0;
		var barCls = pct >= 95 ? ' full' : (pct >= 70 ? ' high' : '');
		var pingCls = ping === 0 ? '' : (ping <= 45 ? 'ping-good' : (ping <= 95 ? 'ping-med' : 'ping-bad'));
		var modeCls = '';
		if (mode === 'Dust2Only') modeCls = ' dust2';
		else if (mode === 'Zombie') modeCls = ' zombie';

		var lockIcon = info.isPasswordProtected ? '[LOCK] ' : '';

		return '<div class="server-row" data-addr="' + escapeHtml(srv.address) + '">' +
			'<div class="col-flag"><span class="flag-tag' + (bg ? ' bg' : '') + '">' + escapeHtml(country) + '</span></div>' +
			'<div class="col-name">' +
				'<div class="srv-title">' + escapeHtml(lockIcon + hostname) + '</div>' +
				'<div class="srv-addr">' + escapeHtml(srv.address) + '</div>' +
			'</div>' +
			'<div class="col-mode"><span class="mode-badge' + modeCls + '">' + escapeHtml(mode) + '</span></div>' +
			'<div class="col-map"><span class="map-text">' + escapeHtml(map) + '</span></div>' +
			'<div class="col-players">' +
				'<div class="players-text">' + players + ' / ' + maxPlayers + '</div>' +
				'<div class="players-bar"><div class="players-bar-fill' + barCls + '" style="width:' + pct + '%"></div></div>' +
			'</div>' +
			'<div class="col-ping"><span class="' + pingCls + '">' + (ping ? (ping + ' ms') : '-') + '</span></div>' +
			'<div class="col-act">' +
				'<button type="button" class="btn btn-xs btn-fav' + (isFav ? ' is-fav' : '') + '" data-fav-addr="' + escapeHtml(srv.address) + '" data-fav-remove="' + (allowRemoveFav ? '1' : '0') + '">' + (isFav ? '&#9733;' : '&#9734;') + '</button>' +
				'<button type="button" class="btn btn-accent btn-xs" data-join-addr="' + escapeHtml(srv.address) + '">' + escapeHtml(t('connect')) + '</button>' +
			'</div>' +
		'</div>';
	}

	function bindServerListEvents(container) {
		var joinBtns = container.querySelectorAll('[data-join-addr]');
		var i;
		for (i = 0; i < joinBtns.length; i++) {
			joinBtns[i].onclick = function (e) {
				if (e && e.stopPropagation) e.stopPropagation();
				connectToAddress(this.getAttribute('data-join-addr'));
			};
		}

		var favBtns = container.querySelectorAll('[data-fav-addr]');
		for (i = 0; i < favBtns.length; i++) {
			favBtns[i].onclick = function (e) {
				if (e && e.stopPropagation) e.stopPropagation();
				var addr = this.getAttribute('data-fav-addr');
				toggleFavorite(addr);
			};
		}

		var rows = container.querySelectorAll('.server-row');
		for (i = 0; i < rows.length; i++) {
			rows[i].onclick = function () {
				openServerInspector(this.getAttribute('data-addr'));
			};
			rows[i].ondblclick = function () {
				connectToAddress(this.getAttribute('data-addr'));
			};
		}
	}

	function copyTextToClipboard(text, statusMsg) {
		if (hasNative && nextclient.gameUi && nextclient.gameUi.copyToClipboard) {
			nextclient.gameUi.copyToClipboard(text);
		} else {
			try {
				var ta = document.createElement('textarea');
				ta.value = text;
				document.body.appendChild(ta);
				ta.select();
				document.execCommand('copy');
				document.body.removeChild(ta);
			} catch (e) {}
		}
		if (statusMsg) setStatus(statusMsg);
	}

	function formatPlayTime(sec) {
		var s = Math.max(0, Math.floor(sec || 0));
		var m = Math.floor(s / 60);
		var h = Math.floor(m / 60);
		m = m % 60;
		s = s % 60;
		function p(n) { return n < 10 ? '0' + n : '' + n; }
		return h > 0 ? (h + ':' + p(m) + ':' + p(s)) : (p(m) + ':' + p(s));
	}

	function findServerByAddress(addr) {
		var lists = [state.servers, state.favorites, state.history];
		var l, i;
		for (l = 0; l < lists.length; l++) {
			for (i = 0; i < lists[l].length; i++) {
				if (lists[l][i].address === addr) return lists[l][i];
			}
		}
		return { address: addr, info: { hostname: addr } };
	}

	function openServerInspector(addr) {
		if (!addr) return;
		var srv = findServerByAddress(addr);
		state.inspectedServer = srv;
		var info = srv.info || {};
		$('insp-name').textContent = info.hostname || addr;
		$('insp-meta').textContent = addr + (info.map ? (' | ' + info.map) : '') +
			(info.playersMax ? (' | ' + (info.playersOnline || 0) + '/' + info.playersMax) : '');
		$('insp-players-list').innerHTML = '<div class="empty-state" style="padding:18px;">' + escapeHtml(t('loadingPlayers')) + '</div>';
		$('server-inspector').className = '';

		if (!hasNative || !nextclient.matchmaking || !nextclient.matchmaking.getPlayersInfo) {
			renderInspectorPlayers([
				{ name: 'AMXX-BG | Player1', score: 24, timePlayedSeconds: 1520 },
				{ name: 'BulgarianSniper', score: 19, timePlayedSeconds: 980 },
				{ name: 'Dust2King', score: 11, timePlayedSeconds: 615 }
			]);
			return;
		}

		nextclient.matchmaking.getPlayersInfo(addr).then(function (players) {
			if (!state.inspectedServer || state.inspectedServer.address !== addr) return;
			renderInspectorPlayers(players || []);
		}, function () {
			if (!state.inspectedServer || state.inspectedServer.address !== addr) return;
			renderInspectorPlayers([]);
		});
	}

	function renderInspectorPlayers(players) {
		var wrap = $('insp-players-list');
		if (!players || !players.length) {
			wrap.innerHTML = '<div class="empty-state" style="padding:18px;">' + escapeHtml(t('noPlayersOnline')) + '</div>';
			return;
		}
		players.sort(function (a, b) { return (b.score || 0) - (a.score || 0); });
		var html = '';
		var i, p;
		for (i = 0; i < players.length; i++) {
			p = players[i];
			html += '<div class="insp-player-row">' +
				'<span class="insp-p-idx">' + (i + 1) + '.</span>' +
				'<span class="insp-p-name">' + escapeHtml(p.name || 'Player') + '</span>' +
				'<span class="insp-p-score">' + (p.score || 0) + ' ' + escapeHtml(t('frags')) + '</span>' +
				'<span class="insp-p-time">' + escapeHtml(formatPlayTime(p.timePlayedSeconds)) + '</span>' +
			'</div>';
		}
		wrap.innerHTML = html;
	}

	function closeServerInspector() {
		state.inspectedServer = null;
		$('server-inspector').className = 'hidden';
	}

	function renderServers() {
		var query = ($('server-search').value || '').toLowerCase();
		var bgOnly = $('chk-bg-only').checked;
		var hasPlayers = $('chk-has-players').checked;
		var notFull = $('chk-not-full').checked;
		var noPass = $('chk-no-pass').checked;
		var sortBy = $('server-sort').value;

		var totalPlayers = 0;
		var totalBg = 0;
		var filtered = [];
		var i, srv, info;

		for (i = 0; i < state.servers.length; i++) {
			srv = state.servers[i];
			info = srv.info;
			if (!info) continue;

			totalPlayers += (info.playersOnline || 0);
			if (isBgServer(srv)) totalBg++;

			if (bgOnly && !isBgServer(srv)) continue;
			if (hasPlayers && (info.playersOnline || 0) <= 0) continue;
			if (notFull && info.playersMax > 0 && info.playersOnline >= info.playersMax) continue;
			if (noPass && info.isPasswordProtected) continue;
			if (state.selectedMode && (srv.gameMode || 'Public').toLowerCase() !== state.selectedMode.toLowerCase()) continue;

			if (query) {
				var hay = (info.hostname + ' ' + info.map + ' ' + srv.address + ' ' + (srv.gameMode || '')).toLowerCase();
				if (hay.indexOf(query) === -1) continue;
			}
			filtered.push(srv);
		}

		filtered.sort(function (a, b) {
			if (sortBy === 'ping') {
				return (a.info.ping || 999) - (b.info.ping || 999);
			}
			if (sortBy === 'name') {
				return (a.info.hostname || '').localeCompare(b.info.hostname || '');
			}
			var diff = (b.info.playersOnline || 0) - (a.info.playersOnline || 0);
			if (diff !== 0) return diff;
			return (a.info.ping || 999) - (b.info.ping || 999);
		});

		$('stat-servers-count').textContent = state.servers.length;
		$('stat-players-count').textContent = totalPlayers;
		$('stat-bg-count').textContent = totalBg;
		$('badge-servers').textContent = filtered.length;

		var container = $('servers-list');
		if (!filtered.length) {
			container.innerHTML = '<div class="empty-state">' + escapeHtml(t('noServersMatch')) + '</div>';
			return;
		}

		var html = '';
		for (i = 0; i < filtered.length; i++) {
			html += buildServerRowHtml(filtered[i], false);
		}
		container.innerHTML = html;
		bindServerListEvents(container);
	}

	function renderSimpleServerList(containerId, list, emptyKey, allowRemoveFav) {
		var container = $(containerId);
		if (!list.length) {
			container.innerHTML = '<div class="empty-state">' + escapeHtml(t(emptyKey)) + '</div>';
			return;
		}
		var html = '';
		var i;
		for (i = 0; i < list.length; i++) {
			html += buildServerRowHtml(list[i], allowRemoveFav);
		}
		container.innerHTML = html;
		bindServerListEvents(container);
	}

	function toggleFavorite(addr) {
		if (!addr) return;
		if (state.favoriteMap[addr]) {
			delete state.favoriteMap[addr];
			if (hasNative && nextclient.matchmaking && nextclient.matchmaking.removeFavoriteServer) {
				nextclient.matchmaking.removeFavoriteServer(addr);
			}
		} else {
			state.favoriteMap[addr] = true;
			if (hasNative && nextclient.matchmaking && nextclient.matchmaking.addFavoriteServer) {
				nextclient.matchmaking.addFavoriteServer(addr);
			}
		}
		renderServers();
		loadFavorites();
	}

	function loadInternetServers() {
		$('servers-list').innerHTML = '<div class="empty-state">' + escapeHtml(t('loadingServers')) + '</div>';
		if (!hasNative || !nextclient.matchmaking || !nextclient.matchmaking.getInternetServers) {
			// Preview data when opened outside the game
			state.servers = [
				{ address: '185.148.145.10:27015', countryCode: 'BG', gameMode: 'Dust2Only', info: { hostname: '[BG] AMXX-BG.INFO #1 | DUST2 ONLY [1000 FPS]', map: 'de_dust2', playersOnline: 28, playersMax: 32, ping: 14, isPasswordProtected: false } },
				{ address: '185.148.145.11:27015', countryCode: 'BG', gameMode: 'Respawn', info: { hostname: '[BG] AMXX-BG.INFO #2 | RESPAWN CSDM', map: 'de_inferno', playersOnline: 21, playersMax: 32, ping: 18, isPasswordProtected: false } },
				{ address: '185.148.145.12:27015', countryCode: 'BG', gameMode: 'Zombie', info: { hostname: '[BG] AMXX-BG.INFO #3 | ZOMBIE PLAGUE 6.2', map: 'zm_dust2_2x2', playersOnline: 24, playersMax: 32, ping: 22, isPasswordProtected: false } },
				{ address: '185.148.145.13:27015', countryCode: 'BG', gameMode: 'Classic', info: { hostname: '[BG] AMXX-BG.INFO #4 | CLASSIC 5v5', map: 'de_nuke', playersOnline: 10, playersMax: 12, ping: 16, isPasswordProtected: false } }
			];
			renderServers();
			setStatus(t('previewMode'));
			return;
		}

		nextclient.matchmaking.getInternetServers().then(function (list) {
			state.servers = list || [];
			renderServers();
			setStatus(t('loadedServers') + state.servers.length);
		}, function () {
			state.servers = [];
			renderServers();
		});
	}

	function loadFavorites() {
		if (!hasNative || !nextclient.matchmaking || !nextclient.matchmaking.getFavoriteServers) {
			$('badge-favorites').textContent = state.favorites.length;
			renderSimpleServerList('favorites-list', state.favorites, 'noFavorites', true);
			return;
		}
		nextclient.matchmaking.getFavoriteServers().then(function (list) {
			state.favorites = list || [];
			state.favoriteMap = {};
			var i;
			for (i = 0; i < state.favorites.length; i++) {
				state.favoriteMap[state.favorites[i].address] = true;
			}
			$('badge-favorites').textContent = state.favorites.length;
			renderSimpleServerList('favorites-list', state.favorites, 'noFavorites', true);
			renderServers();
		}, function () {
			renderSimpleServerList('favorites-list', [], 'noFavorites', true);
		});
	}

	function loadHistory() {
		if (!hasNative || !nextclient.matchmaking || !nextclient.matchmaking.getHistoryServers) {
			renderSimpleServerList('history-list', state.history, 'noHistory', false);
			return;
		}
		nextclient.matchmaking.getHistoryServers().then(function (list) {
			state.history = list || [];
			renderSimpleServerList('history-list', state.history, 'noHistory', false);
		}, function () {
			renderSimpleServerList('history-list', [], 'noHistory', false);
		});
	}

	/* DEMO MANAGER */
	function openModal(title, body, inputValue, onConfirm) {
		$('modal-title').textContent = title;
		$('modal-body').textContent = body;
		var inp = $('modal-input');
		if (inputValue !== null && inputValue !== undefined) {
			inp.value = inputValue;
			inp.className = 'modal-input';
		} else {
			inp.value = '';
			inp.className = 'modal-input hidden';
		}
		state.modalCallback = onConfirm;
		$('modal-backdrop').className = '';
		if (inputValue !== null && inputValue !== undefined) {
			inp.focus();
		}
	}

	function closeModal() {
		$('modal-backdrop').className = 'hidden';
		state.modalCallback = null;
	}

	function renderDemos() {
		var query = ($('demo-search').value || '').toLowerCase();
		var container = $('demos-list');
		var filtered = [];
		var i, d;

		for (i = 0; i < state.demos.length; i++) {
			d = state.demos[i];
			if (query && (d.name + ' ' + d.folder).toLowerCase().indexOf(query) === -1) continue;
			filtered.push(d);
		}

		$('badge-demos').textContent = state.demos.length + state.screenshots.length;
		if ($('badge-sub-demos')) $('badge-sub-demos').textContent = state.demos.length;

		if (!filtered.length) {
			container.innerHTML = '<div class="empty-state">' + escapeHtml(t('noDemos')) + '</div>';
			return;
		}

		var html = '';
		for (i = 0; i < filtered.length; i++) {
			d = filtered[i];
			html += '<div class="demo-row">' +
				'<div class="dcol-name"><span class="demo-name">' + escapeHtml(d.name) + '</span></div>' +
				'<div class="dcol-folder"><span class="folder-tag">' + escapeHtml(d.folder) + '</span></div>' +
				'<div class="dcol-size">' + escapeHtml(formatBytes(d.sizeBytes)) + '</div>' +
				'<div class="dcol-date">' + escapeHtml(formatDate(d.modifiedUnix)) + '</div>' +
				'<div class="dcol-act">' +
					'<button type="button" class="btn btn-accent btn-xs" data-demo-play="' + i + '">' + escapeHtml(t('play')) + '</button>' +
					'<button type="button" class="btn btn-primary btn-xs" data-demo-view="' + i + '">' + escapeHtml(t('viewdemo')) + '</button>' +
					'<button type="button" class="btn btn-ghost btn-xs" data-demo-rename="' + i + '">' + escapeHtml(t('rename')) + '</button>' +
					'<button type="button" class="btn btn-danger btn-xs" data-demo-del="' + i + '">' + escapeHtml(t('del')) + '</button>' +
				'</div>' +
			'</div>';
		}
		container.innerHTML = html;

		var playBtns = container.querySelectorAll('[data-demo-play]');
		for (i = 0; i < playBtns.length; i++) {
			playBtns[i].onclick = function () {
				var item = filtered[parseInt(this.getAttribute('data-demo-play'), 10)];
				if (item && hasNative && nextclient.demos) {
					nextclient.demos.play(item.name, item.folder, false);
				}
			};
		}

		var viewBtns = container.querySelectorAll('[data-demo-view]');
		for (i = 0; i < viewBtns.length; i++) {
			viewBtns[i].onclick = function () {
				var item = filtered[parseInt(this.getAttribute('data-demo-view'), 10)];
				if (item && hasNative && nextclient.demos) {
					nextclient.demos.play(item.name, item.folder, true);
				}
			};
		}

		var renameBtns = container.querySelectorAll('[data-demo-rename]');
		for (i = 0; i < renameBtns.length; i++) {
			renameBtns[i].onclick = function () {
				var item = filtered[parseInt(this.getAttribute('data-demo-rename'), 10)];
				if (!item) return;
				openModal(t('renameTitle'), t('renamePrompt'), item.name, function (newVal) {
					if (!newVal || newVal === item.name) return;
					if (hasNative && nextclient.demos) {
						nextclient.demos.renameDemo(item.name, newVal, item.folder).then(function () {
							setStatus(t('demoRenamed'));
							loadDemos();
						});
					}
				});
			};
		}

		var delBtns = container.querySelectorAll('[data-demo-del]');
		for (i = 0; i < delBtns.length; i++) {
			delBtns[i].onclick = function () {
				var item = filtered[parseInt(this.getAttribute('data-demo-del'), 10)];
				if (!item) return;
				openModal(t('deleteTitle'), t('deletePrompt') + item.name + '?', null, function () {
					if (hasNative && nextclient.demos) {
						nextclient.demos.deleteDemo(item.name, item.folder).then(function () {
							setStatus(t('demoDeleted'));
							loadDemos();
						});
					}
				});
			};
		}
	}

	function loadDemos() {
		if (!hasNative || !nextclient.demos || !nextclient.demos.list) {
			state.demos = [
				{ name: 'amxxbg_dust2_ace.dem', folder: 'cstrike', sizeBytes: 14829102, modifiedUnix: Math.floor(Date.now() / 1000) - 3600 },
				{ name: 'cw_mix_inferno.dem', folder: 'cstrike', sizeBytes: 26391844, modifiedUnix: Math.floor(Date.now() / 1000) - 86400 }
			];
			renderDemos();
			return;
		}
		nextclient.demos.list().then(function (list) {
			state.demos = list || [];
			renderDemos();
			setStatus(t('loadedDemos') + state.demos.length);
		}, function () {
			state.demos = [];
			renderDemos();
		});
	}

	/* SCREENSHOT MANAGER */
	function renderScreenshots() {
		var query = ($('demo-search').value || '').toLowerCase();
		var container = $('screenshots-list');
		if (!container) return;

		var filtered = [];
		var i, s;
		for (i = 0; i < state.screenshots.length; i++) {
			s = state.screenshots[i];
			if (query && (s.name + ' ' + s.folder).toLowerCase().indexOf(query) === -1) continue;
			filtered.push(s);
		}

		$('badge-demos').textContent = state.demos.length + state.screenshots.length;
		if ($('badge-sub-shots')) $('badge-sub-shots').textContent = state.screenshots.length;

		if (!filtered.length) {
			container.innerHTML = '<div class="empty-state">' + escapeHtml(t('noShots')) + '</div>';
			return;
		}

		var html = '';
		for (i = 0; i < filtered.length; i++) {
			s = filtered[i];
			var thumb = s.previewable && s.fileUrl
				? '<img class="shot-thumb-img" src="' + escapeHtml(s.fileUrl) + '" alt="">'
				: '<span class="shot-thumb-tga">TGA</span>';
			html += '<div class="shot-row">' +
				'<div class="scol-thumb">' + thumb + '</div>' +
				'<div class="scol-name"><span class="demo-name">' + escapeHtml(s.name) + '</span></div>' +
				'<div class="scol-folder"><span class="folder-tag">' + escapeHtml(s.folder) + '</span></div>' +
				'<div class="scol-size">' + escapeHtml(formatBytes(s.sizeBytes)) + '</div>' +
				'<div class="scol-date">' + escapeHtml(formatDate(s.modifiedUnix)) + '</div>' +
				'<div class="scol-act">' +
					'<button type="button" class="btn btn-primary btn-xs" data-shot-open="' + i + '">' + escapeHtml(t('openFile')) + '</button>' +
					'<button type="button" class="btn btn-danger btn-xs" data-shot-del="' + i + '">' + escapeHtml(t('del')) + '</button>' +
				'</div>' +
			'</div>';
		}
		container.innerHTML = html;

		var openBtns = container.querySelectorAll('[data-shot-open]');
		for (i = 0; i < openBtns.length; i++) {
			openBtns[i].onclick = function () {
				var item = filtered[parseInt(this.getAttribute('data-shot-open'), 10)];
				if (item && hasNative && nextclient.screenshots) {
					nextclient.screenshots.openFile(item.name, item.folder);
				}
			};
		}

		var delBtns = container.querySelectorAll('[data-shot-del]');
		for (i = 0; i < delBtns.length; i++) {
			delBtns[i].onclick = function () {
				var item = filtered[parseInt(this.getAttribute('data-shot-del'), 10)];
				if (!item) return;
				openModal(t('deleteShotTitle'), t('deletePrompt') + item.name + '?', null, function () {
					if (hasNative && nextclient.screenshots) {
						nextclient.screenshots.deleteScreenshot(item.name, item.folder).then(function () {
							setStatus(t('shotDeleted'));
							loadScreenshots();
						});
					}
				});
			};
		}
	}

	function loadScreenshots() {
		if (!hasNative || !nextclient.screenshots || !nextclient.screenshots.list) {
			state.screenshots = [
				{ name: 'de_dust20000.bmp', folder: 'cstrike', sizeBytes: 2764854, modifiedUnix: Math.floor(Date.now() / 1000) - 900, fileUrl: '', previewable: false },
				{ name: 'amx_ss_inferno.tga', folder: 'cstrike', sizeBytes: 3145772, modifiedUnix: Math.floor(Date.now() / 1000) - 4200, fileUrl: '', previewable: false }
			];
			renderScreenshots();
			return;
		}
		nextclient.screenshots.list().then(function (list) {
			state.screenshots = list || [];
			renderScreenshots();
		}, function () {
			state.screenshots = [];
			renderScreenshots();
		});
	}

	/* CROSSHAIR STUDIO */
	var CH_SWATCHES = [
		{ r: 50,  g: 250, b: 50  },
		{ r: 0,   g: 240, b: 255 },
		{ r: 250, g: 230, b: 30  },
		{ r: 255, g: 255, b: 255 },
		{ r: 255, g: 55,  b: 55  },
		{ r: 255, g: 60,  b: 220 },
		{ r: 245, g: 158, b: 11  },
		{ r: 70,  g: 130, b: 255 }
	];

	function parseCrosshairFromStatus(st) {
		if (!st || !st.crosshair) return;
		var c = st.crosshair;
		state.crosshair.type = parseInt(c.type, 10) || 0;
		state.crosshair.size = c.size || 'auto';
		state.crosshair.translucent = c.translucent ? 1 : 0;
		state.crosshair.dynamic = c.dynamic ? 1 : 0;
		var parts = String(c.color || '50 250 50').split(/\s+/);
		if (parts.length >= 3) {
			state.crosshair.r = Math.max(0, Math.min(255, parseInt(parts[0], 10) || 0));
			state.crosshair.g = Math.max(0, Math.min(255, parseInt(parts[1], 10) || 0));
			state.crosshair.b = Math.max(0, Math.min(255, parseInt(parts[2], 10) || 0));
		}
	}

	function drawCrosshairPreview() {
		var canvas = $('ch-canvas');
		if (!canvas || !canvas.getContext) return;
		var ctx = canvas.getContext('2d');
		var w = canvas.width;
		var h = canvas.height;
		var ch = state.crosshair;

		// Background scene
		var grad = ctx.createLinearGradient(0, 0, 0, h);
		if (state.chBg === 'dark') {
			grad.addColorStop(0, '#10141c');
			grad.addColorStop(1, '#1e2636');
		} else if (state.chBg === 'sky') {
			grad.addColorStop(0, '#4a85c5');
			grad.addColorStop(1, '#9fc7ea');
		} else {
			grad.addColorStop(0, '#c8a978');
			grad.addColorStop(1, '#9d7d52');
		}
		ctx.fillStyle = grad;
		ctx.fillRect(0, 0, w, h);

		// Subtle wall grid for realism
		ctx.strokeStyle = 'rgba(0,0,0,0.08)';
		ctx.lineWidth = 1;
		var g;
		for (g = 24; g < w; g += 24) {
			ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, h); ctx.stroke();
		}
		for (g = 24; g < h; g += 24) {
			ctx.beginPath(); ctx.moveTo(0, g); ctx.lineTo(w, g); ctx.stroke();
		}

		var cx = Math.floor(w / 2);
		var cy = Math.floor(h / 2);
		var len = ch.size === 'small' ? 8 : (ch.size === 'large' ? 16 : 12);
		var gap = ch.size === 'small' ? 4 : (ch.size === 'large' ? 8 : 6);
		if (ch.dynamic) gap += 4;
		var alpha = ch.translucent ? 0.62 : 1.0;

		ctx.strokeStyle = 'rgba(' + ch.r + ',' + ch.g + ',' + ch.b + ',' + alpha + ')';
		ctx.fillStyle = 'rgba(' + ch.r + ',' + ch.g + ',' + ch.b + ',' + alpha + ')';
		ctx.lineWidth = 2;

		if (ch.type === 3) {
			// Dot
			ctx.fillRect(cx - 2, cy - 2, 4, 4);
		} else if (ch.type === 2) {
			// Circle
			ctx.beginPath();
			ctx.arc(cx, cy, gap + Math.floor(len * 0.55), 0, Math.PI * 2, false);
			ctx.stroke();
		} else {
			// 0 = Crosshair, 1 = T-shaped (no top bar)
			ctx.beginPath();
			if (ch.type === 0) {
				ctx.moveTo(cx, cy - gap); ctx.lineTo(cx, cy - gap - len);
			}
			ctx.moveTo(cx, cy + gap); ctx.lineTo(cx, cy + gap + len);
			ctx.moveTo(cx - gap, cy); ctx.lineTo(cx - gap - len, cy);
			ctx.moveTo(cx + gap, cy); ctx.lineTo(cx + gap + len, cy);
			ctx.stroke();
		}
	}

	function getCrosshairCommandString() {
		var ch = state.crosshair;
		return 'cl_crosshair_type ' + ch.type + '; cl_crosshair_size "' + ch.size +
			'"; cl_crosshair_color "' + ch.r + ' ' + ch.g + ' ' + ch.b +
			'"; cl_crosshair_translucent ' + ch.translucent + '; cl_dynamiccrosshair ' + ch.dynamic;
	}

	function renderCrosshairControls() {
		var ch = state.crosshair;
		var i, btns;

		btns = document.querySelectorAll('[data-ch-type]');
		for (i = 0; i < btns.length; i++) {
			btns[i].className = 'btn btn-xs tweak-btn' + (parseInt(btns[i].getAttribute('data-ch-type'), 10) === ch.type ? ' active' : '');
		}
		btns = document.querySelectorAll('[data-ch-size]');
		for (i = 0; i < btns.length; i++) {
			btns[i].className = 'btn btn-xs tweak-btn' + (btns[i].getAttribute('data-ch-size') === ch.size ? ' active' : '');
		}
		btns = document.querySelectorAll('[data-ch-trans]');
		for (i = 0; i < btns.length; i++) {
			btns[i].className = 'btn btn-xs tweak-btn' + (parseInt(btns[i].getAttribute('data-ch-trans'), 10) === ch.translucent ? ' active' : '');
		}
		btns = document.querySelectorAll('[data-ch-dyn]');
		for (i = 0; i < btns.length; i++) {
			btns[i].className = 'btn btn-xs tweak-btn' + (parseInt(btns[i].getAttribute('data-ch-dyn'), 10) === ch.dynamic ? ' active' : '');
		}
		btns = document.querySelectorAll('[data-ch-bg]');
		for (i = 0; i < btns.length; i++) {
			btns[i].className = 'btn btn-xs tweak-btn' + (btns[i].getAttribute('data-ch-bg') === state.chBg ? ' active' : '');
		}

		if ($('ch-r')) { $('ch-r').value = ch.r; $('ch-r-val').textContent = ch.r; }
		if ($('ch-g')) { $('ch-g').value = ch.g; $('ch-g-val').textContent = ch.g; }
		if ($('ch-b')) { $('ch-b').value = ch.b; $('ch-b-val').textContent = ch.b; }
		if ($('ch-cmd-preview')) $('ch-cmd-preview').textContent = getCrosshairCommandString();

		drawCrosshairPreview();
	}

	function applyCrosshairInGame() {
		var ch = state.crosshair;
		var colorStr = ch.r + ' ' + ch.g + ' ' + ch.b;
		if (!hasNative || !nextclient.profiles || !nextclient.profiles.setCrosshair) {
			setStatus(t('crosshairApplied'));
			return;
		}
		nextclient.profiles.setCrosshair(ch.type, ch.size, colorStr, ch.translucent, ch.dynamic).then(function (st) {
			if (st) state.profileStatus = st;
			setStatus(t('crosshairApplied'));
		});
	}

	/* FPS & GAME PROFILES */
	function renderProfiles() {
		var st = state.profileStatus || {};
		var cv = st.cvars || {};
		var backupEl = $('profile-backup-status');
		if (backupEl) {
			if (st.hasBackup) {
				backupEl.className = 'backup-badge';
				backupEl.textContent = t('backupReady') + formatDate(st.backupDateUnix);
			} else {
				backupEl.className = 'backup-badge missing';
				backupEl.textContent = t('backupMissing');
			}
		}

		var restoreBtn = $('btn-restore-cfg');
		if (restoreBtn) {
			restoreBtn.disabled = !st.hasBackup;
		}

		var grid = $('profiles-grid');
		if (grid) {
			var html = '';
			var i, p, isActive, title, desc, tagsHtml, j;
			for (i = 0; i < PROFILES.length; i++) {
				p = PROFILES[i];
				isActive = (st.activeProfile === p.id);
				title = (state.lang === 'bg') ? p.titleBg : p.titleEn;
				desc = (state.lang === 'bg') ? p.descBg : p.descEn;
				tagsHtml = '';
				for (j = 0; j < p.tags.length; j++) {
					tagsHtml += '<span class="ptag">' + escapeHtml(p.tags[j]) + '</span>';
				}
				html += '<div class="profile-card' + ((i % 3 === 2) ? ' third' : '') + (isActive ? ' active' : '') + '">' +
					'<div class="profile-card-head">' +
						(isActive ? '<span class="profile-active-tag">' + escapeHtml(t('profileActive')) + '</span>' : '') +
						'<div class="profile-name">' + escapeHtml(title) + '</div>' +
					'</div>' +
					'<div class="profile-desc">' + escapeHtml(desc) + '</div>' +
					'<div class="profile-tags">' + tagsHtml + '</div>' +
					'<button type="button" class="btn ' + (isActive ? 'btn-accent' : 'btn-primary') + ' btn-sm" data-apply-profile="' + escapeHtml(p.id) + '">' +
						escapeHtml(isActive ? t('profileActive') : t('applyProfile')) +
					'</button>' +
				'</div>';
			}
			grid.innerHTML = html;

			var applyBtns = grid.querySelectorAll('[data-apply-profile]');
			for (i = 0; i < applyBtns.length; i++) {
				applyBtns[i].onclick = function () {
					applyGameProfile(this.getAttribute('data-apply-profile'));
				};
			}
		}

		var fpsBtns = document.querySelectorAll('[data-fps]');
		var curFps = Math.round(cv.fps_max || 100);
		var k;
		for (k = 0; k < fpsBtns.length; k++) {
			var val = parseInt(fpsBtns[k].getAttribute('data-fps'), 10);
			fpsBtns[k].className = 'btn btn-xs tweak-btn' + (curFps === val ? ' active' : '');
		}

		var cvarBtns = document.querySelectorAll('[data-cvar]');
		for (k = 0; k < cvarBtns.length; k++) {
			var cname = cvarBtns[k].getAttribute('data-cvar');
			var cval = parseFloat(cvarBtns[k].getAttribute('data-val'));
			var curVal = (cv[cname] !== undefined) ? parseFloat(cv[cname]) : 0;
			cvarBtns[k].className = 'btn btn-xs tweak-btn' + (Math.abs(curVal - cval) < 0.001 ? ' active' : '');
		}
	}

	function loadProfileStatus() {
		if (!hasNative || !nextclient.profiles || !nextclient.profiles.getStatus) {
			renderProfiles();
			return;
		}
		nextclient.profiles.getStatus().then(function (st) {
			if (st) {
				state.profileStatus = st;
				parseCrosshairFromStatus(st);
			}
			renderProfiles();
			renderCrosshairControls();
		});
	}

	function applyGameProfile(profileId) {
		if (!profileId) return;
		if (!hasNative || !nextclient.profiles || !nextclient.profiles.applyProfile) {
			state.profileStatus.activeProfile = profileId;
			state.profileStatus.hasBackup = true;
			state.profileStatus.backupDateUnix = Math.floor(Date.now() / 1000);
			if (profileId === 'high_fps') {
				state.profileStatus.cvars.fps_max = 300;
				state.profileStatus.cvars.cl_shadows = 0;
			} else if (profileId === 'zombie') {
				state.profileStatus.cvars.fps_max = 200;
			} else {
				state.profileStatus.cvars.fps_max = 100;
			}
			renderProfiles();
			setStatus(t('profileApplied') + profileId);
			return;
		}
		nextclient.profiles.applyProfile(profileId).then(function (st) {
			if (st) state.profileStatus = st;
			renderProfiles();
			setStatus(t('profileApplied') + profileId);
		});
	}

	function setQuickCvar(name, val) {
		if (!hasNative || !nextclient.profiles || !nextclient.profiles.setCvar) {
			state.profileStatus.cvars[name] = parseFloat(val);
			renderProfiles();
			setStatus(t('cvarUpdated') + name + ' = ' + val);
			return;
		}
		nextclient.profiles.setCvar(name, String(val)).then(function (st) {
			if (st) state.profileStatus = st;
			renderProfiles();
			setStatus(t('cvarUpdated') + name + ' = ' + val);
		});
	}

	function switchTab(tabName) {
		state.activeTab = tabName;
		var tabs = document.querySelectorAll('.nav-tab');
		var views = document.querySelectorAll('.tab-view');
		var i;
		for (i = 0; i < tabs.length; i++) {
			tabs[i].className = 'nav-tab' + (tabs[i].getAttribute('data-tab') === tabName ? ' active' : '');
		}
		for (i = 0; i < views.length; i++) {
			views[i].className = 'tab-view' + (views[i].id === ('view-' + tabName) ? ' active' : '');
		}

		if (tabName === 'favorites') loadFavorites();
		else if (tabName === 'history') loadHistory();
		else if (tabName === 'demos') { loadDemos(); loadScreenshots(); }
		else if (tabName === 'profiles') loadProfileStatus();
		if (tabName !== 'servers' && tabName !== 'favorites' && tabName !== 'history') {
			closeServerInspector();
		}
	}

	function switchMediaSubTab(sub) {
		state.mediaSubTab = sub;
		var btns = document.querySelectorAll('[data-media-tab]');
		var i;
		for (i = 0; i < btns.length; i++) {
			btns[i].className = 'sub-tab' + (btns[i].getAttribute('data-media-tab') === sub ? ' active' : '');
		}
		$('media-pane-demos').className = sub === 'demos' ? '' : 'hidden';
		$('media-pane-screenshots').className = sub === 'screenshots' ? '' : 'hidden';
		if (sub === 'screenshots') loadScreenshots();
		else loadDemos();
	}

	function switchProfSubTab(sub) {
		state.profSubTab = sub;
		var btns = document.querySelectorAll('[data-prof-tab]');
		var i;
		for (i = 0; i < btns.length; i++) {
			btns[i].className = 'sub-tab' + (btns[i].getAttribute('data-prof-tab') === sub ? ' active' : '');
		}
		$('prof-pane-fps').className = sub === 'fps' ? 'profiles-scroll' : 'profiles-scroll hidden';
		$('prof-pane-crosshair').className = sub === 'crosshair' ? 'profiles-scroll' : 'profiles-scroll hidden';
		if (sub === 'crosshair') renderCrosshairControls();
	}

	function setCollapsed(collapsed) {
		state.collapsed = !!collapsed;
		$('hub-shell').className = state.collapsed ? 'hidden' : '';
		$('hub-minimized').className = state.collapsed ? '' : 'hidden';
	}

	function syncInLevelState() {
		if (hasNative && nextclient.gameUi) {
			if (nextclient.gameUi.inLevel) {
				setCollapsed(true);
			}
		}
	}

	function initEvents() {
		var tabs = document.querySelectorAll('.nav-tab');
		var i;
		for (i = 0; i < tabs.length; i++) {
			tabs[i].onclick = function () {
				switchTab(this.getAttribute('data-tab'));
			};
		}

		$('btn-quick-connect').onclick = function () {
			connectToAddress($('quick-connect-input').value);
		};
		$('quick-connect-input').onkeydown = function (e) {
			if ((e || window.event).keyCode === 13) {
				connectToAddress(this.value);
			}
		};

		$('btn-lang-toggle').onclick = function () {
			state.lang = (state.lang === 'bg') ? 'en' : 'bg';
			applyTranslations();
		};

		$('btn-collapse-hub').onclick = function () { setCollapsed(true); };
		$('btn-expand-hub').onclick = function () { setCollapsed(false); };

		$('btn-refresh-servers').onclick = loadInternetServers;
		$('btn-refresh-favs').onclick = loadFavorites;
		$('btn-refresh-history').onclick = loadHistory;
		$('btn-refresh-demos').onclick = function () {
			loadDemos();
			loadScreenshots();
		};
		$('btn-open-cstrike-folder').onclick = function () {
			if (hasNative && nextclient.demos && nextclient.demos.openFolder) {
				nextclient.demos.openFolder('cstrike');
			}
		};

		$('btn-add-fav').onclick = function () {
			var ip = ($('add-fav-input').value || '').replace(/^\s+|\s+$/g, '');
			if (ip) {
				$('add-fav-input').value = '';
				if (!state.favoriteMap[ip]) {
					toggleFavorite(ip);
				}
			}
		};

		$('server-search').onkeyup = renderServers;
		$('chk-bg-only').onchange = renderServers;
		$('chk-has-players').onchange = renderServers;
		$('chk-not-full').onchange = renderServers;
		$('chk-no-pass').onchange = renderServers;
		$('server-sort').onchange = renderServers;
		$('demo-search').onkeyup = function () {
			renderDemos();
			renderScreenshots();
		};

		var mediaTabs = document.querySelectorAll('[data-media-tab]');
		for (i = 0; i < mediaTabs.length; i++) {
			mediaTabs[i].onclick = function () {
				switchMediaSubTab(this.getAttribute('data-media-tab'));
			};
		}

		var profTabs = document.querySelectorAll('[data-prof-tab]');
		for (i = 0; i < profTabs.length; i++) {
			profTabs[i].onclick = function () {
				switchProfSubTab(this.getAttribute('data-prof-tab'));
			};
		}

		// Inspector controls
		$('btn-insp-close').onclick = closeServerInspector;
		$('btn-insp-copy').onclick = function () {
			if (state.inspectedServer) {
				copyTextToClipboard(state.inspectedServer.address, t('ipCopied') + state.inspectedServer.address);
			}
		};
		$('btn-insp-join').onclick = function () {
			if (state.inspectedServer) {
				connectToAddress(state.inspectedServer.address);
			}
		};

		// Crosshair Studio controls
		var swWrap = $('ch-swatches');
		if (swWrap) {
			var swHtml = '';
			for (i = 0; i < CH_SWATCHES.length; i++) {
				var sw = CH_SWATCHES[i];
				swHtml += '<span class="ch-swatch" data-sw="' + i + '" style="background:rgb(' + sw.r + ',' + sw.g + ',' + sw.b + ')"></span>';
			}
			swWrap.innerHTML = swHtml;
			var swEls = swWrap.querySelectorAll('.ch-swatch');
			for (i = 0; i < swEls.length; i++) {
				swEls[i].onclick = function () {
					var s = CH_SWATCHES[parseInt(this.getAttribute('data-sw'), 10)];
					state.crosshair.r = s.r;
					state.crosshair.g = s.g;
					state.crosshair.b = s.b;
					renderCrosshairControls();
				};
			}
		}

		var chTypeBtns = document.querySelectorAll('[data-ch-type]');
		for (i = 0; i < chTypeBtns.length; i++) {
			chTypeBtns[i].onclick = function () {
				state.crosshair.type = parseInt(this.getAttribute('data-ch-type'), 10);
				renderCrosshairControls();
			};
		}
		var chSizeBtns = document.querySelectorAll('[data-ch-size]');
		for (i = 0; i < chSizeBtns.length; i++) {
			chSizeBtns[i].onclick = function () {
				state.crosshair.size = this.getAttribute('data-ch-size');
				renderCrosshairControls();
			};
		}
		var chTransBtns = document.querySelectorAll('[data-ch-trans]');
		for (i = 0; i < chTransBtns.length; i++) {
			chTransBtns[i].onclick = function () {
				state.crosshair.translucent = parseInt(this.getAttribute('data-ch-trans'), 10);
				renderCrosshairControls();
			};
		}
		var chDynBtns = document.querySelectorAll('[data-ch-dyn]');
		for (i = 0; i < chDynBtns.length; i++) {
			chDynBtns[i].onclick = function () {
				state.crosshair.dynamic = parseInt(this.getAttribute('data-ch-dyn'), 10);
				renderCrosshairControls();
			};
		}
		var chBgBtns = document.querySelectorAll('[data-ch-bg]');
		for (i = 0; i < chBgBtns.length; i++) {
			chBgBtns[i].onclick = function () {
				state.chBg = this.getAttribute('data-ch-bg');
				renderCrosshairControls();
			};
		}
		var chPresetBtns = document.querySelectorAll('[data-ch-preset]');
		for (i = 0; i < chPresetBtns.length; i++) {
			chPresetBtns[i].onclick = function () {
				var p = this.getAttribute('data-ch-preset');
				if (p === 'green_classic') {
					state.crosshair = { type: 0, size: 'small', r: 50, g: 250, b: 50, translucent: 0, dynamic: 0 };
				} else if (p === 'cyan_t') {
					state.crosshair = { type: 1, size: 'small', r: 0, g: 240, b: 255, translucent: 0, dynamic: 0 };
				} else if (p === 'dot_white') {
					state.crosshair = { type: 3, size: 'small', r: 255, g: 255, b: 255, translucent: 0, dynamic: 0 };
				} else if (p === 'amber_circle') {
					state.crosshair = { type: 2, size: 'medium', r: 245, g: 158, b: 11, translucent: 0, dynamic: 0 };
				}
				renderCrosshairControls();
			};
		}

		function onRgbChange() {
			state.crosshair.r = parseInt($('ch-r').value, 10) || 0;
			state.crosshair.g = parseInt($('ch-g').value, 10) || 0;
			state.crosshair.b = parseInt($('ch-b').value, 10) || 0;
			renderCrosshairControls();
		}
		$('ch-r').onchange = onRgbChange; $('ch-r').oninput = onRgbChange;
		$('ch-g').onchange = onRgbChange; $('ch-g').oninput = onRgbChange;
		$('ch-b').onchange = onRgbChange; $('ch-b').oninput = onRgbChange;

		$('btn-apply-crosshair').onclick = applyCrosshairInGame;
		$('btn-copy-ch').onclick = function () {
			copyTextToClipboard(getCrosshairCommandString(), t('cmdsCopied'));
		};

		$('btn-native-browser').onclick = function () {
			if (hasNative && nextclient.gameUi) nextclient.gameUi.openServerBrowser();
		};
		$('btn-native-demoplayer').onclick = function () {
			if (hasNative && nextclient.gameUi) nextclient.gameUi.openDemoPlayer();
		};
		$('btn-act-browser').onclick = function () {
			if (hasNative && nextclient.gameUi) nextclient.gameUi.openServerBrowser();
		};
		$('btn-act-create').onclick = function () {
			if (hasNative && nextclient.gameUi) nextclient.gameUi.openCreateGame();
		};
		$('btn-act-options').onclick = function () {
			if (hasNative && nextclient.gameUi) nextclient.gameUi.openOptions();
		};
		$('btn-act-demo').onclick = function () {
			if (hasNative && nextclient.gameUi) nextclient.gameUi.openDemoPlayer();
		};

		$('modal-cancel').onclick = closeModal;
		$('modal-confirm').onclick = function () {
			var cb = state.modalCallback;
			var val = $('modal-input').value;
			closeModal();
			if (cb) cb(val);
		};

		$('btn-backup-cfg').onclick = function () {
			if (!hasNative || !nextclient.profiles || !nextclient.profiles.backupConfig) {
				state.profileStatus.hasBackup = true;
				state.profileStatus.backupDateUnix = Math.floor(Date.now() / 1000);
				renderProfiles();
				setStatus(t('backupSaved'));
				return;
			}
			nextclient.profiles.backupConfig().then(function (st) {
				if (st) state.profileStatus = st;
				renderProfiles();
				setStatus(t('backupSaved'));
			});
		};

		$('btn-restore-cfg').onclick = function () {
			if (!state.profileStatus.hasBackup) return;
			openModal(t('restoreTitle'), t('restorePrompt'), null, function () {
				if (!hasNative || !nextclient.profiles || !nextclient.profiles.restoreBackup) {
					state.profileStatus.activeProfile = '';
					renderProfiles();
					setStatus(t('backupRestored'));
					return;
				}
				nextclient.profiles.restoreBackup().then(function (st) {
					if (st) state.profileStatus = st;
					renderProfiles();
					setStatus(t('backupRestored'));
				});
			});
		};

		var fpsBtns = document.querySelectorAll('[data-fps]');
		for (i = 0; i < fpsBtns.length; i++) {
			fpsBtns[i].onclick = function () {
				var fps = parseInt(this.getAttribute('data-fps'), 10);
				setQuickCvar('fps_override', fps > 100 ? '1' : '0');
				setQuickCvar('fps_max', String(fps));
			};
		}

		var cvarBtns = document.querySelectorAll('[data-cvar]');
		for (i = 0; i < cvarBtns.length; i++) {
			cvarBtns[i].onclick = function () {
				setQuickCvar(this.getAttribute('data-cvar'), this.getAttribute('data-val'));
			};
		}

		if (hasNative && nextclient.gameUi && nextclient.gameUi.addEventListener) {
			nextclient.gameUi.addEventListener('show', function () {
				syncInLevelState();
				if (state.activeTab === 'demos') loadDemos();
			});
		}
	}

	window.onload = function () {
		initEvents();
		applyTranslations();
		syncInLevelState();
		loadFavorites();
		loadDemos();
		loadScreenshots();
		loadProfileStatus();
		loadInternetServers();
	};
})();
