// A18: hai chế độ. "mr": Miller-Rabin với từng cơ số, dãy a^d, a^(2d), ... theo modulo n.
// "rho": phân tích n; mỗi lần gọi rho, rùa x và thỏ y chạy trên dãy x -> x^2 + c, xem qua modulo
// một ước nguyên tố p dãy có dạng chữ rho: đoạn đuôi rồi vòng lặp.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

const BASES = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];

export interface A18Input {
  n: bigint;
}

export interface MrRow {
  a: string;
  seq: string[];
  verdict: 'qua' | 'hop' | '';
}

export interface A18State {
  mode: 'mr' | 'rho';
  n: string;
  // Miller-Rabin
  d: string;
  s: number;
  rows: MrRow[];
  // Pollard rho
  cur: string;
  c: string;
  x: string;
  y: string;
  g: string;
  p: string;
  /** dãy x_i mod p từ x_0 = 2 đến khi lặp lại, và chỉ số mu bắt đầu vòng (-1 nếu dãy bị cắt) */
  rhoSeq: string[];
  mu: number;
  iter: number;
  found: string[];
  pending: string[];
  done: boolean;
}

const powmod = (a: bigint, e: bigint, m: bigint) => {
  let r = 1n;
  a %= m;
  for (; e > 0n; e >>= 1n, a = (a * a) % m) if (e & 1n) r = (r * a) % m;
  return r;
};
const gcd = (a: bigint, b: bigint): bigint => {
  if (a < 0n) a = -a;
  while (b) [a, b] = [b, a % b];
  return a;
};

export function isPrimeBig(n: bigint): boolean {
  if (n < 2n) return false;
  for (const p of BASES) if (n % p === 0n) return n === p;
  let d = n - 1n;
  let s = 0;
  while (d % 2n === 0n) {
    d /= 2n;
    s++;
  }
  for (const a of BASES) {
    let x = powmod(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    let ok = false;
    for (let r = 1; r < s && !ok; r++) {
      x = (x * x) % n;
      ok = x === n - 1n;
    }
    if (!ok) return false;
  }
  return true;
}

export function parseA18(text: string): ParseResult<A18Input> {
  const t = text.trim().split(/\s+/).filter(Boolean);
  if (t.length !== 1) return { ok: false, error: `Cần đúng một số n, đang có ${t.length} số.` };
  if (!/^\d+$/.test(t[0])) return { ok: false, error: `"${t[0]}" không phải số nguyên dương.` };
  const n = BigInt(t[0]);
  if (n < 2n) return { ok: false, error: `n = ${n}: cần n ≥ 2.` };
  if (n > 10n ** 12n) return { ok: false, error: `n = ${n}: mô phỏng nhận n ≤ 10^12 (lời giải đầy đủ nhận tới 10^18).` };
  return { ok: true, value: { n } };
}

const DUMMY = { anchor: '', state: null as unknown as A18State, marks: [], vars: {}, counters: {}, message: '' } as Step<A18State>;

const blank = (n: bigint): A18State => ({
  mode: 'mr',
  n: String(n),
  d: '',
  s: 0,
  rows: [],
  cur: '',
  c: '',
  x: '',
  y: '',
  g: '',
  p: '',
  rhoSeq: [],
  mu: 0,
  iter: 0,
  found: [],
  pending: [],
  done: false,
});

function* mrTrace(n: bigint): Generator<Step<A18State>, boolean, void> {
  const st = blank(n);
  let compare = 0;
  const mk = (anchor: string, vars: Record<string, string>, message: string, extra: Partial<Step<A18State>> = {}): Step<A18State> => ({
    anchor,
    state: { ...st, rows: st.rows.map((r) => ({ ...r, seq: [...r.seq] })) },
    marks: [],
    vars: { d: st.d || '–', s: st.d ? String(st.s) : '–', a: '–', x: '–', ...vars },
    counters: { compare },
    message,
    ...extra,
  });
  for (const p of BASES) {
    compare++;
    if (n % p === 0n) {
      st.done = true;
      yield mk('mr-nho', {}, n === p ? `n = ${n} là một trong các số nguyên tố nhỏ dùng làm cơ số: nguyên tố.` : `n chia hết cho ${p}: hợp số.`);
      return n === p;
    }
  }
  yield mk('mr-nho', {}, `n không chia hết cho số nguyên tố nào ≤ 37.`);
  let d = n - 1n;
  let s = 0;
  while (d % 2n === 0n) {
    d /= 2n;
    s++;
  }
  st.d = String(d);
  st.s = s;
  yield mk('mr-tach', {}, `n − 1 = ${n - 1n} = 2^${s} · ${d} với ${d} lẻ.`);
  for (const a of BASES) {
    const row: MrRow = { a: String(a), seq: [], verdict: '' };
    st.rows.push(row);
    yield mk('mr-co-so', { a: String(a) }, `Thử cơ số a = ${a}. Nếu n nguyên tố, dãy a^d, a^(2d), …, a^(2^${s}·d) phải bắt đầu bằng 1 hoặc có n − 1 trước khi thành 1.`);
    let x = powmod(a, d, n);
    row.seq.push(String(x));
    yield mk('mr-mu', { a: String(a), x: String(x) }, `x = ${a}^${d} mod ${n} = ${x}.`, {
      ask: { prompt: `x = ${x}. Cơ số ${a} có cho qua ngay không?`, options: ['Qua ngay (x = 1 hoặc x = n − 1)', 'Phải bình phương tiếp'], answer: x === 1n || x === n - 1n ? 0 : 1, explain: 'Qua ngay khi x bằng 1 hoặc n − 1.' },
    });
    compare++;
    if (x === 1n || x === n - 1n) {
      row.verdict = 'qua';
      yield mk('mr-qua', { a: String(a), x: String(x) }, `x = ${x === 1n ? '1' : 'n − 1'}: cơ số ${a} không phát hiện được gì, sang cơ số khác.`);
      continue;
    }
    let ok = false;
    for (let r = 1; r < s && !ok; r++) {
      x = (x * x) % n;
      row.seq.push(String(x));
      compare++;
      ok = x === n - 1n;
      yield mk('mr-binh-phuong', { a: String(a), x: String(x) }, `Bình phương: x = ${x}${ok ? ' = n − 1. Cơ số này cho qua.' : '.'}`);
    }
    if (!ok) {
      row.verdict = 'hop';
      st.done = true;
      yield mk('mr-hop-so', { a: String(a), x: String(x) }, `Không gặp n − 1 trong dãy: nếu n nguyên tố thì điều này không thể xảy ra. ${a} là "nhân chứng": n là hợp số.`);
      return false;
    }
    row.verdict = 'qua';
  }
  st.done = true;
  yield mk('mr-nguyen-to', {}, `Cả ${BASES.length} cơ số đều cho qua. Với n < 3,3·10^24, bộ cơ số này đủ để khẳng định n nguyên tố.`);
  return true;
}

function smallestPrime(n: bigint): bigint {
  for (let d = 2n; d * d <= n; d++) if (n % d === 0n) return d;
  return n;
}

function* rhoFactor(n0: bigint, record: boolean): Generator<Step<A18State>, bigint[], void> {
  const st = { ...blank(n0), mode: 'rho' as const };
  const found: bigint[] = [];
  const pending: bigint[] = [n0];
  let compare = 0;
  const mk = (anchor: string, message: string, extra: Partial<Step<A18State>> = {}): Step<A18State> =>
    record
      ? {
          anchor,
          state: { ...st, rhoSeq: [...st.rhoSeq], found: found.map(String), pending: pending.map(String) },
          marks: [],
          vars: { n: st.cur || '–', c: st.c || '–', x: st.x || '–', y: st.y || '–', 'gcd(|x − y|, n)': st.g || '–' },
          counters: { compare },
          message,
          ...extra,
        }
      : DUMMY;
  while (pending.length) {
    const n = pending.pop() as bigint;
    st.cur = String(n);
    st.c = st.x = st.y = st.g = '';
    st.rhoSeq = [];
    if (n === 1n) continue;
    if (isPrimeBig(n)) {
      found.push(n);
      if (record) yield mk('pt-nt', `${n} nguyên tố (Miller-Rabin): ghi vào kết quả.`);
      continue;
    }
    if (record) yield mk('pt-nt', `${n} là hợp số (Miller-Rabin): tìm một ước bằng Pollard rho.`);
    let d = 1n;
    if (n % 2n === 0n) d = 2n;
    else
      for (let c = 1n; ; c++) {
        st.c = String(c);
        // Dãy x_i mod p để vẽ chữ rho. Chạy thử trước để biết ước d sẽ tìm được, rồi lấy p là ước
        // nguyên tố nhỏ nhất của d: hình vẽ đúng vòng lặp nơi rùa và thỏ gặp nhau (chỉ để minh họa).
        if (record) {
          let tx = 2n;
          let ty = 2n;
          let td = 1n;
          while (td === 1n) {
            tx = (tx * tx + c) % n;
            ty = (ty * ty + c) % n;
            ty = (ty * ty + c) % n;
            td = gcd(tx - ty, n);
          }
          const p = smallestPrime(td === n ? n : td);
          st.p = String(p);
          const seen = new Map<bigint, number>();
          const seq: bigint[] = [];
          for (let v = 2n % p; !seen.has(v) && seq.length < 400; v = (v * v + c) % p) {
            seen.set(v, seq.length);
            seq.push(v);
          }
          const last = seq[seq.length - 1];
          st.mu = seen.get((last * last + c) % p) ?? -1; // -1: dãy quá dài, không vẽ hết
          st.rhoSeq = seq.map(String);
        }
        let x = 2n;
        let y = 2n;
        st.iter = 0;
        st.x = st.y = '2';
        st.g = '';
        if (record) yield mk('rho-chon', `Chọn f(v) = v² + ${c} mod ${n}, rùa x và thỏ y cùng xuất phát từ 2.`);
        d = 1n;
        while (d === 1n) {
          x = (x * x + c) % n;
          y = (y * y + c) % n;
          y = (y * y + c) % n;
          st.iter++;
          st.x = String(x);
          st.y = String(y);
          if (record) yield mk('rho-buoc', `Bước ${st.iter}: rùa x = f(x) = ${x}, thỏ y = f(f(y)) = ${y}. Theo modulo p = ${st.p}: x ≡ ${x % BigInt(st.p)}, y ≡ ${y % BigInt(st.p)}.`);
          d = gcd(x - y, n);
          compare++;
          st.g = String(d);
          if (record)
            yield mk(
              'rho-gcd',
              d === 1n ? `gcd(|x − y|, n) = 1: rùa và thỏ chưa gặp nhau theo modulo ước nào của n.` : d === n ? `gcd = n: hai dãy gặp nhau theo modulo n luôn, không tách được.` : `gcd(|x − y|, n) = ${d}: theo modulo ${d}, thỏ đã đuổi kịp rùa trên vòng lặp.`,
              { ask: { prompt: `|x − y| = ${x > y ? x - y : y - x}, n = ${n}. gcd bằng bao nhiêu?`, ...choices(d, [1n, n, d === 1n ? 2n : d + 1n].filter((v) => v !== d)), explain: `Thuật toán Euclid (bài A7).` } },
            );
        }
        if (d !== n) break;
        if (record) yield mk('rho-tim-thay', `Thất bại với c = ${c}, thử c = ${c + 1n}.`);
      }
    if (record) yield mk('rho-tim-thay', `Tìm được ước ${d}: ${n} = ${d} · ${n / d}.`);
    pending.push(n / d, d);
    if (record) yield mk('pt-chia', `Phân tích tiếp ${d} và ${n / d}.`);
  }
  st.done = true;
  st.cur = '';
  st.rhoSeq = [];
  found.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  if (record) yield mk('in-kq', `Kết quả: ${fmt(found)}.`);
  return found;
}

function fmt(f: bigint[]): string {
  const parts: string[] = [];
  for (let i = 0; i < f.length; ) {
    let j = i;
    while (j < f.length && f[j] === f[i]) j++;
    parts.push(String(f[i]) + (j - i > 1 ? `^${j - i}` : ''));
    i = j;
  }
  return parts.join(' * ');
}

export function* traceA18(input: A18Input, opts: Record<string, string>): Generator<Step<A18State>, string, void> {
  if (opts.mode === 'rho') return fmt(yield* rhoFactor(input.n, true));
  return (yield* mrTrace(input.n)) ? 'nguyên tố' : 'hợp số';
}

export const presetsA18: Preset[] = [
  { label: 'MR: 1000003 nguyên tố', kind: 'thuong', text: '1000003', options: { mode: 'mr' } },
  { label: 'Rho: 8051 = 83 · 97', kind: 'thuong', text: '8051', options: { mode: 'rho' } },
  { label: 'MR: 8321 lừa được cơ số 2', kind: 'bien', text: '8321', options: { mode: 'mr' } },
  { label: 'MR: Carmichael 41 · 61 · 101', kind: 'bien', text: '252601', options: { mode: 'mr' } },
  { label: 'Rho: 1024 = 2^10', kind: 'bien', text: '1024', options: { mode: 'rho' } },
  { label: 'MR: 999999999989 nguyên tố lớn', kind: 'xau-nhat', text: '999999999989', options: { mode: 'mr' } },
  { label: 'Rho: 600851475143', kind: 'xau-nhat', text: '600851475143', options: { mode: 'rho' } },
];

export const coreA18: SimCore<A18Input, A18State> = {
  inputHelp: `Một số n ≥ 2. Mô phỏng nhận n ≤ 10^12 (lời giải đầy đủ nhận tới 10^18).\nChữ rho được vẽ theo modulo ước nguyên tố p mà lần chạy này sẽ tìm ra (thuật toán không biết p, mô phỏng tính riêng để minh họa).`,
  parse: parseA18,
  presets: presetsA18,
  random: () => String(randInt(100, 999) * randInt(100, 999)),
  options: [
    {
      id: 'mode',
      label: 'Chế độ',
      choices: [
        { value: 'mr', label: 'Miller-Rabin: kiểm tra nguyên tố' },
        { value: 'rho', label: 'Pollard rho: phân tích' },
      ],
    },
  ],
  trace: traceA18,
};

/** Giải trọn bài PHANTICHLON bằng generator rho ở trên (Miller-Rabin gọi qua isPrimeBig). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const q = Number(t[0]);
  return (
    t
      .slice(1, 1 + q)
      .map((v) => {
        const n = BigInt(v);
        return n === 1n ? '1' : fmt(runToEnd(rhoFactor(n, false)));
      })
      .join('\n') + '\n'
  );
}
