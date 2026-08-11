// Secret Salt for cryptographic verification
export const FAUCET_SECRET_SALT = "CryptoFaucet_Secure_Salt_2026_x89!";

/**
 * Synchronous SHA-256 Hashing Algorithm
 */
export function sha256(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const mathPow = Math.pow;
  const maxWord = mathPow(2, 32);
  const lengthProperty = 'length';
  let i, j;
  let result = '';

  let words = [];
  let asciiBitLength = ascii[lengthProperty] * 8;

  let hash = sha256.h = sha256.h || [];
  let k = sha256.k = sha256.k || [];
  let primeCounter = k[lengthProperty];

  let isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 300; i += candidate) {
        isComposite[i] = candidate;
      }
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  ascii += '\x80';
  while (ascii[lengthProperty] % 64 - 56) ascii += '\x00';
  for (i = 0; i < ascii[lengthProperty]; i++) {
    j = ascii.charCodeAt(i);
    if (j >> 8) return '';
    words[i >> 2] |= j << ((3 - i % 4) * 8);
  }
  words[words[lengthProperty]] = ((asciiBitLength / maxWord) | 0);
  words[words[lengthProperty]] = (asciiBitLength | 0);

  for (j = 0; j < words[lengthProperty];) {
    const w = words.slice(j, j += 16);
    const oldHash = hash;
    hash = hash.slice(0, 8);

    for (i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 = hash[7]
        + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
        + ((e & hash[5]) ^ ((~e) & hash[6]))
        + k[i]
        + (w[i] = (i < 16) ? w[i] : (
            w[i - 16]
            + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
            + w[i - 7]
            + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
          ) | 0
        );
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
        + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }

    for (i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (i = 0; i < 8; i++) {
    for (j = 3; j >= 0; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

/**
 * Generate a signed Step Token
 */
export function generateStepSig(sid, step, ts) {
  return sha256(`${sid}:step${step}:${ts}:${FAUCET_SECRET_SALT}`);
}

/**
 * Generate a signed Completion Token
 */
export function generateCompletionSig(sid, ts) {
  return sha256(`${sid}:completed:${ts}:${FAUCET_SECRET_SALT}`);
}

/**
 * Initialize a new verification session and return the redirect parameters
 */
export function initVerificationSession() {
  const sid = 'sid_' + Math.random().toString(36).substring(2, 11);
  const ts = Date.now().toString();
  const sig = generateStepSig(sid, 1, ts);

  sessionStorage.setItem('faucet_session_id', sid);
  sessionStorage.setItem('faucet_session_ts', ts);

  return { sid, ts, sig };
}

/**
 * Verify returned completion token against session & time elapsed
 */
export function verifyCompletionReturn(params) {
  const sid = params.get('sid');
  const ts = params.get('ts');
  const sig = params.get('sig');

  if (!sid || !ts || !sig) return false;

  // 1. Session Binding Check
  const storedSid = sessionStorage.getItem('faucet_session_id');
  const storedTs = sessionStorage.getItem('faucet_session_ts');
  if (storedSid !== sid || storedTs !== ts) {
    console.warn("Security Alert: Invalid session binding or missing session token!");
    return false;
  }

  // 2. Signature Validation
  const expectedSig = generateCompletionSig(sid, ts);
  if (sig !== expectedSig) {
    console.warn("Security Alert: Signature mismatch! URL parameter tampering detected.");
    return false;
  }

  // 3. Minimum Elapsed Time Check (5 steps of 30s = 150s, threshold set to 140s)
  const elapsedMs = Date.now() - parseInt(ts, 10);
  const MIN_ELAPSED_MS = 140 * 1000; // 140 seconds
  if (elapsedMs < MIN_ELAPSED_MS) {
    console.warn(`Security Alert: Time bypass attempt! Only ${Math.round(elapsedMs / 1000)}s elapsed out of required 150s.`);
    return false;
  }

  return true;
}
