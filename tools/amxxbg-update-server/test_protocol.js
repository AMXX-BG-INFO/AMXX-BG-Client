'use strict';

const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');

const { parseAesKey, serializeAes, deserializeAes } = require('./crypto_compat');
const { publishRelease } = require('./publish');
const { createUpdateServer } = require('./server');

function httpRequest(options, body = null) {
	return new Promise((resolve, reject) => {
		const req = http.request(options, res => {
			const chunks = [];
			res.on('data', c => chunks.push(c));
			res.on('end', () => resolve({ statusCode: res.statusCode, body: Buffer.concat(chunks) }));
		});
		req.on('error', reject);
		if (body) req.write(body);
		req.end();
	});
}

async function run() {
	const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'amxxbg-updater-test-'));
	const fakeDist = path.join(tmpRoot, 'dist');
	const storageDir = path.join(tmpRoot, 'storage');
	fs.mkdirSync(path.join(fakeDist, 'cstrike', 'cl_dlls'), { recursive: true });
	fs.writeFileSync(path.join(fakeDist, 'cstrike.exe'), 'FAKE-LAUNCHER-BINARY-V1');
	fs.writeFileSync(path.join(fakeDist, 'cstrike', 'cl_dlls', 'GameUI.dll'), 'FAKE-GAMEUI-DLL');
	fs.writeFileSync(path.join(fakeDist, 'cstrike', 'config.cfg'), 'user_custom_cfg 1');

	const hexKey = '1a2b3c4d5e6f708192a3b4c5d6e7f809';
	const cKey = '0x1a, 0x2b, 0x3c, 0x4d, 0x5e, 0x6f, 0x70, 0x81, 0x92, 0xa3, 0xb4, 0xc5, 0xd6, 0xe7, 0xf8, 0x09';
	const keyBuf = parseAesKey(hexKey);
	assert.deepStrictEqual(keyBuf, parseAesKey(cKey), 'Key formats must match');

	const pub = publishRelease({
		sourceDir: fakeDist,
		storageDir,
		branch: 'release',
		baseUrl: 'http://127.0.0.1'
	});
	assert.strictEqual(pub.fileCount, 2, 'config.cfg must be excluded, cstrike.exe + GameUI.dll included');
	assert.ok(pub.manifest.files.some(f => f.filename === 'cs.exe'), 'cstrike.exe must map to cs.exe');

	const server = createUpdateServer({ keyBuf, storageDir });
	await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
	const port = server.address().port;

	publishRelease({
		sourceDir: fakeDist,
		storageDir,
		branch: 'release',
		baseUrl: 'http://127.0.0.1:' + port
	});

	try {
		const ping = await httpRequest({ hostname: '127.0.0.1', port, path: '/api', method: 'GET' });
		assert.strictEqual(ping.statusCode, 200);
		assert.strictEqual(ping.body.toString('utf8'), 'OK');

		const reqPayload = serializeAes('{"method": "launcher_update", "data": null}', keyBuf);
		const rpcRes = await httpRequest({
			hostname: '127.0.0.1',
			port,
			path: '/api',
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				'Branch': 'release',
				'BuildVersion': '2.6.0',
				'Kind': 'Updater',
				'Content-Length': Buffer.byteLength(reqPayload)
			}
		}, reqPayload);
		assert.strictEqual(rpcRes.statusCode, 200);

		const plainJson = deserializeAes(rpcRes.body.toString('utf8'), keyBuf);
		assert.ok(plainJson, 'Response must decrypt cleanly');
		const updateEntry = JSON.parse(plainJson);
		assert.strictEqual(updateEntry.files.length, 2);
		assert.ok(updateEntry.test && updateEntry.test.filename === '_probe.txt');

		const csEntry = updateEntry.files.find(f => f.filename === 'cs.exe');
		const fileRes = await httpRequest({
			hostname: '127.0.0.1',
			port,
			path: '/files/release/' + csEntry.filename,
			method: 'GET'
		});
		assert.strictEqual(fileRes.statusCode, 200);
		const actualMd5 = crypto.createHash('md5').update(fileRes.body).digest('hex');
		assert.strictEqual(actualMd5, csEntry.hash);
		assert.strictEqual(fileRes.body.length, csEntry.size);

		const trav = await httpRequest({
			hostname: '127.0.0.1',
			port,
			path: '/files/release/..%2Fmanifest.json',
			method: 'GET'
		});
		assert.strictEqual(trav.statusCode, 404);

		console.log('ALL AMXX-BG AUTO-UPDATER PROTOCOL TESTS PASSED!');
	} finally {
		server.close();
		fs.rmSync(tmpRoot, { recursive: true, force: true });
	}
}

run().catch(err => {
	console.error(err);
	process.exit(1);
});
