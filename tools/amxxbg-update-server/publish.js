'use strict';

const fs = require('fs');
const path = require('path');
const { md5File } = require('./crypto_compat');

const EXCLUDED_PATTERNS = [
	/\.cfg$/i,
	/^setting_guard\.ini$/i,
	/^cstrike\/amxxbg_config_backup\.cfg$/i,
	/^cstrike\/amxxbg_profile\.txt$/i,
	/^unins\d+\.(exe|dat)$/i,
	/^\.nextclient\//i,
	/\.log$/i
];

function isExcluded(relPosix) {
	return EXCLUDED_PATTERNS.some(re => re.test(relPosix));
}

function walkFiles(rootDir, currentDir = rootDir, acc = []) {
	for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
		const full = path.join(currentDir, entry.name);
		if (entry.isDirectory()) {
			walkFiles(rootDir, full, acc);
		} else if (entry.isFile()) {
			const relPosix = path.relative(rootDir, full).split(path.sep).join('/');
			acc.push({ full, relPosix });
		}
	}
	return acc;
}

function publishRelease({ sourceDir, storageDir, branch = 'release', baseUrl, extraMirrors = [] }) {
	if (!sourceDir || !fs.existsSync(sourceDir)) {
		throw new Error('Source directory does not exist: ' + sourceDir);
	}
	if (!/^[a-zA-Z0-9_-]{1,32}$/.test(branch)) {
		throw new Error('Invalid branch name: ' + branch);
	}

	const cleanBase = String(baseUrl || 'https://update.amxx-bg.info').replace(/\/+$/, '');
	const branchDir = path.join(storageDir, branch);
	const filesOutDir = path.join(branchDir, 'files');

	fs.rmSync(filesOutDir, { recursive: true, force: true });
	fs.mkdirSync(filesOutDir, { recursive: true });

	const sourceFiles = walkFiles(sourceDir);
	const manifestFiles = [];

	for (const item of sourceFiles) {
		if (isExcluded(item.relPosix)) continue;

		const remoteName = item.relPosix.toLowerCase() === 'cstrike.exe' ? 'cs.exe' : item.relPosix;
		const destPath = path.join(filesOutDir, ...remoteName.split('/'));
		fs.mkdirSync(path.dirname(destPath), { recursive: true });
		fs.copyFileSync(item.full, destPath);

		const { hash, size } = md5File(destPath, fs);
		manifestFiles.push({ filename: remoteName, hash, size });
	}

	manifestFiles.sort((a, b) => a.filename.localeCompare(b.filename));

	const probeContent = Buffer.from('amxxbg-updater-ok\n', 'utf8');
	const probePath = path.join(filesOutDir, '_probe.txt');
	fs.writeFileSync(probePath, probeContent);
	const probeMeta = md5File(probePath, fs);

	const hostnames = [cleanBase + '/files/' + branch]
		.concat(extraMirrors.map(m => String(m).replace(/\/+$/, '') + '/files/' + branch));

	const manifest = {
		hostname: hostnames[0],
		hostnames,
		test: {
			filename: '_probe.txt',
			hash: probeMeta.hash,
			size: probeMeta.size
		},
		files: manifestFiles
	};

	const manifestPath = path.join(branchDir, 'manifest.json');
	fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');

	return { manifestPath, fileCount: manifestFiles.length, manifest };
}

if (require.main === module) {
	const args = process.argv.slice(2);
	const opts = {
		sourceDir: '',
		storageDir: path.join(__dirname, 'storage'),
		branch: 'release',
		baseUrl: process.env.PUBLIC_BASE_URL || 'https://update.amxx-bg.info',
		extraMirrors: []
	};

	for (let i = 0; i < args.length; i++) {
		if (args[i] === '--source' && args[i + 1]) opts.sourceDir = path.resolve(args[++i]);
		else if (args[i] === '--storage' && args[i + 1]) opts.storageDir = path.resolve(args[++i]);
		else if (args[i] === '--branch' && args[i + 1]) opts.branch = args[++i];
		else if (args[i] === '--base-url' && args[i + 1]) opts.baseUrl = args[++i];
		else if (args[i] === '--mirror' && args[i + 1]) opts.extraMirrors.push(args[++i]);
	}

	if (!opts.sourceDir) {
		console.error('Usage: node publish.js --source <dist_dir> [--branch release] [--base-url https://update.amxx-bg.info]');
		process.exit(1);
	}

	const res = publishRelease(opts);
	console.log('Published branch "' + opts.branch + '" with ' + res.fileCount + ' files -> ' + res.manifestPath);
}

module.exports = { publishRelease };
