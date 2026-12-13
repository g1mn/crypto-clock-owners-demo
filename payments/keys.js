const { generateKeyPairSync } = require('crypto');

function newMerchantKey() {
  return generateKeyPairSync('rsa', { modulusLength: 2048 });
}

module.exports = { newMerchantKey };
