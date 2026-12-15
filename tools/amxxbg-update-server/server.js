'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { parseAesKey, serializeAes, deserializeAes } = require('./crypto_compat');

function sanitizeBranch(raw) {
	const b = String(raw || 'release').trim();
	if (/^[a-zA-Z0-9_-]{1,32}$/.test(b)) return b;
	return 'release';
}

function readRequestBody(req, maxBytes = 64 * 1024) {
	return new Promise((resolve, reject) => {
		const chunks = [];
		let total = 0;
		req.on('data', chunk => {
			total += chunk.length;
			if (total > maxBytes) {
				reject(new Error('Body too large'));
				req.destroy();
				return;
			}
			chunks.push(chunk);
		});
		req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
		req.on('error', reject);
	});
}

function createUpdateServer({ keyBuf, storageDir, publicBaseUrl = '' }) {
	const absStorage = path.resolve(storageDir);

	function loadManifest(branch) {
		const b = sanitizeBranch(branch);
		let manifestPath = path.join(absStorage, b, 'manifest.json');
		if (!fs.existsSync(manifestPath)) {
			manifestPath = path.join(absStorage, 'release', 'manifest.json');
		}
		if (!fs.existsSync(manifestPath)) return null;
		const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
		if (publicBaseUrl) {
			const clean = publicBaseUrl.replace(/\/+$/, '');
			const usedBranch = path.basename(path.dirname(manifestPath));
			parsed.hostname = clean + '/files/' + usedBranch;
			parsed.hostnames = [parsed.hostname];
		}
		return parsed;
	}

	function listBranches() {
		if (!fs.existsSync(absStorage)) return [];
		return fs.readdirSync(absStorage, { withFileTypes: true })
			.filter(d => d.isDirectory() && fs.existsSync(path.join(absStorage, d.name, 'manifest.json')))
			.map(d => ({ name: d.name, description: 'AMXX-BG Client (' + d.name + ')' }));
	}

	const server = http.createServer(async (req, res) => {
		const urlPath = (req.url || '/').split('?')[0];

		if (req.method === 'GET' && (urlPath === '/' || urlPath === '/api' || urlPath === '/health')) {
			res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
			res.end('OK');
			return;
		}

		if (req.method === 'GET' && urlPath.startsWith('/files/')) {
			const parts = urlPath.slice('/files/'.length).split('/').filter(Boolean);
			if (parts.length < 2) {
				res.writeHead(400);
				res.end('Bad file path');
				return;
			}
			const branch = sanitizeBranch(parts[0]);
			const relParts = parts.slice(1).map(p => {
				try { return decodeURIComponent(p); } catch { return p; }
			});
			const branchFilesRoot = path.resolve(absStorage, branch, 'files');
			const targetFile = path.resolve(branchFilesRoot, ...relParts);

			if (!targetFile.startsWith(branchFilesRoot + path.sep) || !fs.existsSync(targetFile) || !fs.statSync(targetFile).isFile()) {
				res.writeHead(404);
				res.end('Not found');
				return;
			}

			const stat = fs.statSync(targetFile);
			res.writeHead(200, {
				'Content-Type': 'application/octet-stream',
				'Content-Length': stat.size,
				'Cache-Control': 'public, max-age=3600'
			});
			fs.createReadStream(targetFile).pipe(res);
			return;
		}

		if (req.method === 'POST' && (urlPath === '/' || urlPath === '/api')) {
			let rawBody;
			try {
				rawBody = await readRequestBody(req);
			} catch {
				res.writeHead(413);
				res.end('Payload too large');
				return;
			}

			const decrypted = deserializeAes(rawBody, keyBuf);
			if (!decrypted) {
				res.writeHead(400);
				res.end('Invalid encrypted payload');
				return;
			}

			let rpc;
			try {
				rpc = JSON.parse(decrypted);
			} catch {
				res.writeHead(400);
				res.end('Invalid RPC JSON');
				return;
			}

			const method = rpc && rpc.method;
			const branch = sanitizeBranch(req.headers['branch']);

			if (method === 'launcher_update') {
				const manifest = loadManifest(branch);
				if (!manifest) {
					res.writeHead(503);
					res.end('No published release');
					return;
				}
				const encryptedResp = serializeAes(JSON.stringify(manifest), keyBuf);
				res.writeHead(200, { 'Content-Type': 'application/json' });
				res.end(encryptedResp);
				return;
			}

			if (method === 'get_branches') {
				const encryptedResp = serializeAes(JSON.stringify(listBranches()), keyBuf);
				res.writeHead(200, { 'Content-Type': 'application/json' });
				res.end(encryptedResp);
				return;
			}

			res.writeHead(200, { 'Content-Type': 'text/plain' });
			res.end('OK');
			return;
		}

		res.writeHead(404);
		res.end('Not found');
	});

	return server;
}

if (require.main === module) {
	const port = parseInt(process.env.PORT || '8787', 10);
	const host = process.env.HOST || '0.0.0.0';
	const storageDir = process.env.STORAGE_DIR || path.join(__dirname, 'storage');
	const publicBaseUrl = process.env.PUBLIC_BASE_URL || '';
	const keyBuf = parseAesKey(process.env.UPDATER_AES_KEY || '');

	const server = createUpdateServer({ keyBuf, storageDir, publicBaseUrl });
	server.listen(port, host, () => {
		console.log('AMXX-BG Client Update Server listening on http://' + host + ':' + port);
		console.log('Storage directory:', path.resolve(storageDir));
	});
}

module.exports = { createUpdateServer };
