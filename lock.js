/*
 * Delete password for Diamond Hisab.
 *
 * Only a salted PBKDF2-HMAC-SHA256 hash is stored, never the password itself.
 * SHA-256 is implemented here instead of using crypto.subtle because
 * crypto.subtle is missing on plain-http pages (e.g. testing over Wi-Fi),
 * and the app must work the same everywhere.
 *
 * This guards against accidental or casual deletion. It is not protection
 * against someone who controls the phone: clearing the browser's site data
 * removes everything regardless.
 */
(function (global) {
  'use strict';

  const FAIL_KEY = 'diamondHisab.lockFails';
  const MAX_TRIES = 5;

  // The fixed delete password, stored as a hash only. It cannot be changed from the app.
  const RECORD = {
    salt: 'd92b000705a88651c42aec125d5d9345',
    hash: 'a4a8d286e5ae8a5a59460da74844656dc75473d27812390a5f68357d7ad0d1dc',
    iter: 20000
  };

  // ---------- SHA-256 ----------
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);
  const W = new Uint32Array(64);

  function sha256(bytes) {
    const len = bytes.length;
    const padded = ((len + 9 + 63) >> 6) << 6;
    const m = new Uint8Array(padded);
    m.set(bytes);
    m[len] = 0x80;
    const dv = new DataView(m.buffer);
    const bits = len * 8;
    dv.setUint32(padded - 8, Math.floor(bits / 0x100000000));
    dv.setUint32(padded - 4, bits >>> 0);

    const H = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
    for (let off = 0; off < padded; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(off + i * 4);
      for (let i = 16; i < 64; i++) {
        const a = W[i - 15], b = W[i - 2];
        const s0 = ((a >>> 7) | (a << 25)) ^ ((a >>> 18) | (a << 14)) ^ (a >>> 3);
        const s1 = ((b >>> 17) | (b << 15)) ^ ((b >>> 19) | (b << 13)) ^ (b >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) | 0;
      }
      let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) | 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] += a; H[1] += b; H[2] += c; H[3] += d; H[4] += e; H[5] += f; H[6] += g; H[7] += h;
    }
    const out = new Uint8Array(32);
    const odv = new DataView(out.buffer);
    for (let i = 0; i < 8; i++) odv.setUint32(i * 4, H[i]);
    return out;
  }

  function concat(a, b) {
    const r = new Uint8Array(a.length + b.length);
    r.set(a); r.set(b, a.length);
    return r;
  }

  /** PBKDF2-HMAC-SHA256 with a 32-byte output (one block). */
  function pbkdf2(password, salt, iterations) {
    let key = password.length > 64 ? sha256(password) : password;
    const ipad = new Uint8Array(64).fill(0x36);
    const opad = new Uint8Array(64).fill(0x5c);
    for (let i = 0; i < key.length; i++) { ipad[i] ^= key[i]; opad[i] ^= key[i]; }
    const hmac = (msg) => sha256(concat(opad, sha256(concat(ipad, msg))));

    let u = hmac(concat(salt, new Uint8Array([0, 0, 0, 1])));
    const out = u.slice();
    for (let i = 1; i < iterations; i++) {
      u = hmac(u);
      for (let j = 0; j < 32; j++) out[j] ^= u[j];
    }
    return out;
  }

  // ---------- helpers ----------
  const toHex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  const fromHex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
  const utf8 = (s) => new TextEncoder().encode(s);

  function sameHex(a, b) {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }

  function readJson(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
  }
  function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  // ---------- wrong-attempt lockout ----------
  // After MAX_TRIES wrong tries: wait 30s, then each further wrong try doubles the wait (max 15 min).
  function fails() { return readJson(FAIL_KEY) || { count: 0, until: 0 }; }
  const waitLeft = () => Math.max(0, (fails().until || 0) - Date.now());

  function noteFailure() {
    const f = fails();
    f.count = (f.count || 0) + 1;
    if (f.count >= MAX_TRIES) {
      const wait = Math.min(30000 * Math.pow(2, f.count - MAX_TRIES), 15 * 60000);
      f.until = Date.now() + wait;
    }
    writeJson(FAIL_KEY, f);
    return f;
  }

  // ---------- public API ----------
  /** Check a password. Returns { ok, waitMs, triesLeft }. */
  function verify(password) {
    const wait = waitLeft();
    if (wait > 0) return { ok: false, waitMs: wait, triesLeft: 0 };
    const ok = sameHex(toHex(pbkdf2(utf8(String(password)), fromHex(RECORD.salt), RECORD.iter)), RECORD.hash);
    if (ok) {
      try { localStorage.removeItem(FAIL_KEY); } catch (e) { /* ignore */ }
      return { ok: true, waitMs: 0, triesLeft: MAX_TRIES };
    }
    const f = noteFailure();
    return { ok: false, waitMs: waitLeft(), triesLeft: Math.max(0, MAX_TRIES - f.count) };
  }

  global.DHLock = { verify, _pbkdf2Hex: (p, saltHex, it) => toHex(pbkdf2(utf8(p), fromHex(saltHex), it)) };
})(window);
