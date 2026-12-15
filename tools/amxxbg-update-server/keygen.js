'use strict';

const crypto = require('crypto');

const key = crypto.randomBytes(16);
const hexKey = key.toString('hex');
const cmakeKey = Array.from(key).map(b => '0x' + b.toString(16).padStart(2, '0')).join(', ');

console.log('=== AMXX-BG Client Auto-Updater AES-128 Key ===');
console.log('');
console.log('1) For update-server (.env / environment variable):');
console.log('   UPDATER_AES_KEY=' + hexKey);
console.log('');
console.log('2) For GitHub Actions Secret (UPDATER_CIPHER_KEY) / CMake (-DNEXT_LAUNCHER_UPDATER_CIPHER_KEY):');
console.log('   ' + cmakeKey);
console.log('');
console.log('Keep this key private! Both the client build and update-server must use the same key.');
