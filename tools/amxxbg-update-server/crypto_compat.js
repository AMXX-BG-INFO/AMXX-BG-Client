'use strict';

const crypto = require('crypto');

const AES128_KEY_LEN = 16;

function parseAesKey(input) {
	if (!input || typeof input !== 'string') {
		throw new Error('UPDATER_AES_KEY is required');
	}
	const trimmed = input.trim();
	if (/^[0-9a-fA-F]{32}$/.test(trimmed)) {
		return Buffer.from(trimmed, 'hex');
	}
	const parts = trimmed.split(',').map(s => s.trim()).filter(Boolean);
	if (parts.length === AES128_KEY_LEN) {
		const bytes = parts.map(p => {
			const v = Number(p);
			if (!Number.isInteger(v) || v < 0 || v > 255) {
				throw new Error('Invalid byte value in key: ' + p);
			}
			return v;
		});
		return Buffer.from(bytes);
	}
	throw new Error('AES-128 key must be 32 hex chars or 16 comma-separated bytes (0x00..0xFF)');
}

function serializeAes(plaintext, keyBuf) {
	const raw = Buffer.from(String(plaintext), 'utf8');
	const dataLen = raw.length + 1;
	const blocks = Math.floor(dataLen / AES128_KEY_LEN) + (dataLen % AES128_KEY_LEN > 0 ? 1 : 0);
	const cipherLen = blocks * AES128_KEY_LEN;

	const inputBuf = Buffer.alloc(cipherLen, 0);
	raw.copy(inputBuf, 0);

	const iv = crypto.randomBytes(AES128_KEY_LEN);
	const cipher = crypto.createCipheriv('aes-128-cbc', keyBuf, iv);
	cipher.setAutoPadding(false);
	const encrypted = Buffer.concat([cipher.update(inputBuf), cipher.final()]);

	return JSON.stringify({
		iv: iv.toString('base64'),
		data: encrypted.toString('base64')
	});
}

function deserializeAes(jsonStr, keyBuf) {
	let parsed;
	try {
		parsed = JSON.parse(jsonStr);
	} catch {
		return null;
	}
	if (!parsed || typeof parsed.data !== 'string' || typeof parsed.iv !== 'string') {
		return null;
	}
	const data = Buffer.from(parsed.data, 'base64');
	const iv = Buffer.from(parsed.iv, 'base64');
	if (iv.length !== AES128_KEY_LEN || data.length < AES128_KEY_LEN || data.length % AES128_KEY_LEN !== 0) {
		return null;
	}

	const decipher = crypto.createDecipheriv('aes-128-cbc', keyBuf, iv);
	decipher.setAutoPadding(false);
	const decrypted = Buffer.concat([decipher.update(data), decipher.final()]);

	const nulIdx = decrypted.indexOf(0);
	const slice = nulIdx >= 0 ? decrypted.subarray(0, nulIdx) : decrypted;
	return slice.toString('utf8');
}

function md5File(filePath, fs) {
	const hash = crypto.createHash('md5');
	const data = fs.readFileSync(filePath);
	hash.update(data);
	return { hash: hash.digest('hex'), size: data.length };
}

module.exports = {
	AES128_KEY_LEN,
	parseAesKey,
	serializeAes,
	deserializeAes,
	md5File
};
