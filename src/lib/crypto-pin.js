/**
 * Zero Modulo-Bias 7-Character PIN Code Generator
 * Pure JavaScript implementation (Zero TypeScript)
 */
const ALPHANUMERIC = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

export function generateCryptoPIN(length = 7) {
  let pin = '';
  const array = new Uint8Array(length * 2);

  while (pin.length < length) {
    if (typeof window !== 'undefined' && window.crypto) {
      window.crypto.getRandomValues(array);
    } else {
      const crypto = require('crypto');
      crypto.randomFillSync(array);
    }

    for (let i = 0; i < array.length; i++) {
      if (array[i] < 248) {
        pin += ALPHANUMERIC[array[i] % 62];
        if (pin.length === length) break;
      }
    }
  }

  return pin;
}
