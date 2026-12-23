// Đăng nhập một tài khoản quản trị duy nhất, chạy hoàn toàn trên trình duyệt (web tĩnh, không có máy chủ).
// Mật khẩu không lưu dạng rõ: chỉ lưu muối + băm SHA-256 lặp nhiều vòng trong localStorage.
// Phiên đăng nhập nằm trong sessionStorage nên đóng thẻ là phải đăng nhập lại.
// Lưu ý: đây là cổng chặn phía trình duyệt, không thay được xác thực trên máy chủ.

import { getItem, setItem } from './storage';

export const ADMIN_USER = 'admin';
export const DEFAULT_PASSWORD = 'Admin@123';
export const MIN_PASSWORD = 6;
const MAX_FAILS = 5;
const LOCK_MS = 30_000;
const ROUNDS = 3000;

const KEY_RECORD = 'ctq-admin';
const KEY_LOCK = 'ctq-admin-lock';
const KEY_SESSION = 'ctq-session';
const DEFAULT_SALT = 'ctq-mac-dinh';

// ---------- SHA-256 thuần JS (crypto.subtle không có khi mở qua http không phải localhost) ----------
const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be,
  0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa,
  0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85,
  0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3,
  0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f,
  0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function sha256(bytes: Uint8Array): Uint8Array {
  const bitLen = bytes.length * 8;
  const total = Math.ceil((bytes.length + 9) / 64) * 64;
  const buf = new Uint8Array(total);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const dv = new DataView(buf.buffer);
  dv.setUint32(total - 8, Math.floor(bitLen / 0x100000000));
  dv.setUint32(total - 4, bitLen >>> 0);
  const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) >>> 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
      hh = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e; h[5] += f; h[6] += g; h[7] += hh; // prettier-ignore
  }
  const out = new Uint8Array(32);
  const ov = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) ov.setUint32(i * 4, h[i]);
  return out;
}

const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');

export function sha256Hex(text: string): string {
  return hex(sha256(new TextEncoder().encode(text)));
}

function hashPassword(password: string, salt: string): string {
  let d = sha256(new TextEncoder().encode(`${salt}:${password}`));
  for (let i = 1; i < ROUNDS; i++) d = sha256(d);
  return hex(d);
}

// ---------- Lưu trữ ----------
interface AdminRecord {
  salt: string;
  hash: string;
  isDefault: boolean;
}

let defaultRecord: AdminRecord | null = null;
function readRecord(): AdminRecord {
  try {
    const r = JSON.parse(getItem(KEY_RECORD) ?? 'null') as AdminRecord | null;
    if (r && typeof r.salt === 'string' && typeof r.hash === 'string') return { ...r, isDefault: !!r.isDefault };
  } catch {
    /* hỏng thì về mặc định */
  }
  defaultRecord ??= { salt: DEFAULT_SALT, hash: hashPassword(DEFAULT_PASSWORD, DEFAULT_SALT), isDefault: true };
  return defaultRecord;
}

const sessionMemory = new Map<string, string>();
function sessionGet(): string | null {
  try {
    return window.sessionStorage.getItem(KEY_SESSION);
  } catch {
    return sessionMemory.get(KEY_SESSION) ?? null;
  }
}
function sessionSet(v: string | null) {
  try {
    if (v === null) window.sessionStorage.removeItem(KEY_SESSION);
    else window.sessionStorage.setItem(KEY_SESSION, v);
  } catch {
    if (v === null) sessionMemory.delete(KEY_SESSION);
    else sessionMemory.set(KEY_SESSION, v);
  }
}

// Mã phiên gắn với băm hiện tại: đổi mật khẩu thì phiên ở các thẻ khác hết hiệu lực.
const tokenOf = (r: AdminRecord) => sha256Hex(`phien:${r.hash}`).slice(0, 32);

// ---------- Theo dõi thay đổi cho React ----------
const listeners = new Set<() => void>();
let version = 0;
function emit() {
  version++;
  listeners.forEach((f) => f());
}
export function subscribe(f: () => void): () => void {
  listeners.add(f);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY_RECORD) emit();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(f);
    window.removeEventListener('storage', onStorage);
  };
}
export const getVersion = () => version;

// ---------- API ----------
export function isLoggedIn(): boolean {
  const s = sessionGet();
  return s !== null && s === tokenOf(readRecord());
}

export function isDefaultPassword(): boolean {
  return readRecord().isDefault;
}

function lockState(): { fails: number; until: number } {
  try {
    const v = JSON.parse(getItem(KEY_LOCK) ?? 'null') as { fails: number; until: number } | null;
    if (v && typeof v.fails === 'number' && typeof v.until === 'number') return v;
  } catch {
    /* bỏ qua */
  }
  return { fails: 0, until: 0 };
}

export type LoginResult = { ok: true } | { ok: false; message: string };

export function login(user: string, password: string, now = Date.now()): LoginResult {
  const lock = lockState();
  if (lock.until > now) {
    const s = Math.ceil((lock.until - now) / 1000);
    return { ok: false, message: `Đã nhập sai ${MAX_FAILS} lần. Thử lại sau ${s} giây.` };
  }
  const r = readRecord();
  if (user.trim().toLowerCase() === ADMIN_USER && hashPassword(password, r.salt) === r.hash) {
    setItem(KEY_LOCK, JSON.stringify({ fails: 0, until: 0 }));
    sessionSet(tokenOf(r));
    emit();
    return { ok: true };
  }
  const fails = (lock.until && lock.until <= now ? 0 : lock.fails) + 1;
  if (fails >= MAX_FAILS) {
    setItem(KEY_LOCK, JSON.stringify({ fails: 0, until: now + LOCK_MS }));
    return { ok: false, message: `Sai tên đăng nhập hoặc mật khẩu ${MAX_FAILS} lần. Thử lại sau ${LOCK_MS / 1000} giây.` };
  }
  setItem(KEY_LOCK, JSON.stringify({ fails, until: 0 }));
  return { ok: false, message: `Sai tên đăng nhập hoặc mật khẩu. Còn ${MAX_FAILS - fails} lần thử trước khi bị khoá tạm.` };
}

export function logout(): void {
  sessionSet(null);
  emit();
}

function randomSalt(): string {
  const b = new Uint8Array(16);
  if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(b);
  else for (let i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
  return hex(b);
}

export function changePassword(current: string, next: string, confirm: string): LoginResult {
  const r = readRecord();
  if (hashPassword(current, r.salt) !== r.hash) return { ok: false, message: 'Mật khẩu hiện tại không đúng.' };
  if (next.length < MIN_PASSWORD) return { ok: false, message: `Mật khẩu mới cần ít nhất ${MIN_PASSWORD} ký tự.` };
  if (next !== confirm) return { ok: false, message: 'Hai lần nhập mật khẩu mới không khớp nhau.' };
  if (next === current) return { ok: false, message: 'Mật khẩu mới phải khác mật khẩu hiện tại.' };
  const salt = randomSalt();
  const rec: AdminRecord = { salt, hash: hashPassword(next, salt), isDefault: false };
  setItem(KEY_RECORD, JSON.stringify(rec));
  sessionSet(tokenOf(rec));
  emit();
  return { ok: true };
}
