// A15: mô phỏng hai quy hoạch động cho trực giác (tách dãy ngoặc thành ( A ) B; lưới chia kẹo),
// còn lời giải chính dùng công thức tổ hợp.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

const MOD = 1_000_000_007;
const MODn = BigInt(MOD);
const mul = (a: number, b: number) => Number((BigInt(a) * BigInt(b)) % MODn);

export interface A15Input {
  op: 'cat' | 'keo';
  n: number;
  k: number;
}

export interface A15State {
  op: 'cat' | 'keo';
  n: number;
  k: number;
  cat: number[];
  /** f[j][s], -1 là chưa tính; hàng 0 không dùng */
  f: number[][];
  m: number;
  i: number;
  j: number;
  s: number;
}

const MAX_CAT = 10;
const MAX_KN = 10;
const MAX_KK = 8;

export function parseA15(text: string): ParseResult<A15Input> {
  const t = text.trim().split(/\s+/).filter(Boolean);
  if (t[0] !== 'cat' && t[0] !== 'keo') return { ok: false, error: 'Dòng cần bắt đầu bằng "cat n" hoặc "keo n k".' };
  for (const v of t.slice(1)) if (!/^\d+$/.test(v)) return { ok: false, error: `"${v}" không phải số nguyên không âm.` };
  if (t[0] === 'cat') {
    if (t.length !== 2) return { ok: false, error: 'Dạng "cat n": cần đúng một số n.' };
    const n = Number(t[1]);
    if (n > MAX_CAT) return { ok: false, error: `n = ${n}: mô phỏng nhận n ≤ ${MAX_CAT}.` };
    return { ok: true, value: { op: 'cat', n, k: 0 } };
  }
  if (t.length !== 3) return { ok: false, error: 'Dạng "keo n k": cần đúng hai số n (số kẹo) và k (số em).' };
  const n = Number(t[1]);
  const k = Number(t[2]);
  if (n > MAX_KN) return { ok: false, error: `n = ${n}: mô phỏng nhận n ≤ ${MAX_KN} viên kẹo.` };
  if (k < 1 || k > MAX_KK) return { ok: false, error: `k = ${k}: mô phỏng nhận 1 ≤ k ≤ ${MAX_KK} em.` };
  return { ok: true, value: { op: 'keo', n, k } };
}

const DUMMY = { anchor: '', state: null as unknown as A15State, marks: [], vars: {}, counters: {}, message: '' } as Step<A15State>;

function* catTrace(N: number, record: boolean): Generator<Step<A15State>, number[], void> {
  const cat = new Array<number>(N + 1).fill(-1);
  let assign = 0;
  const mk = (anchor: string, m: number, i: number, message: string, marks: Mark[] = [], extra: Partial<Step<A15State>> = {}): Step<A15State> =>
    record
      ? {
          anchor,
          state: { op: 'cat', n: N, k: 0, cat: [...cat], f: [], m, i, j: -1, s: -1 },
          marks,
          vars: { m: m >= 0 ? m : '–', i: i >= 0 ? i : '–', 'cat[m]': m >= 0 && cat[m] >= 0 ? cat[m] : '–' },
          counters: { assign },
          message,
          ...extra,
        }
      : DUMMY;
  cat[0] = 1;
  assign++;
  if (record) yield mk('c-goc', 0, -1, 'cat[0] = 1: dãy rỗng là dãy ngoặc đúng duy nhất có 0 cặp.', [{ target: 'c:0', role: 'so-sanh' }]);
  for (let m = 1; m <= N; m++) {
    cat[m] = 0;
    if (record) yield mk('c-vong-m', m, -1, `Tính cat[${m}]: dãy ${m} cặp ngoặc. Ngoặc "(" đầu tiên đóng ở đâu thì tách được dãy thành ( A ) B.`, [{ target: `c:${m}`, role: 'so-sanh' }]);
    for (let i = 0; i < m; i++) {
      const add = mul(cat[i], cat[m - 1 - i]);
      const old = cat[m];
      cat[m] = (cat[m] + add) % MOD;
      assign++;
      if (record)
        yield mk(
          'c-cong',
          m,
          i,
          `A có ${i} cặp (${cat[i]} cách), B có ${m - 1 - i} cặp (${cat[m - 1 - i]} cách): thêm ${cat[i]} · ${cat[m - 1 - i]} = ${add}. cat[${m}] = ${old} + ${add} = ${cat[m]}.`,
          [
            { target: `c:${i}`, role: 'dang-xet' },
            { target: `c:${m - 1 - i}`, role: 'dang-xet' },
            { target: `c:${m}`, role: 'so-sanh' },
          ],
          { ask: { prompt: `cat[${i}] = ${cat[i]}, cat[${m - 1 - i}] = ${cat[m - 1 - i]}. Cộng thêm bao nhiêu vào cat[${m}]?`, ...choices(add, [cat[i] + cat[m - 1 - i], add + 1, Math.max(cat[i], cat[m - 1 - i])]), explain: 'Ghép mọi A với mọi B: nhân số cách.' } },
        );
    }
  }
  return cat;
}

function* keoTrace(n: number, k: number, record: boolean): Generator<Step<A15State>, number, void> {
  const f = Array.from({ length: k + 1 }, () => new Array<number>(n + 1).fill(-1));
  let assign = 0;
  const mk = (anchor: string, j: number, s: number, message: string, marks: Mark[] = [], extra: Partial<Step<A15State>> = {}): Step<A15State> =>
    record
      ? {
          anchor,
          state: { op: 'keo', n, k, cat: [], f: f.map((r) => [...r]), m: -1, i: -1, j, s },
          marks,
          vars: { j: j >= 0 ? j : '–', s: s >= 0 ? s : '–', 'f[j][s]': j >= 1 && s >= 0 && f[j][s] >= 0 ? f[j][s] : '–' },
          counters: { assign },
          message,
          ...extra,
        }
      : DUMMY;
  for (let s = 0; s <= n; s++) f[1][s] = 1;
  assign += n + 1;
  if (record) yield mk('k-mot-em', 1, -1, `Một em: chỉ có một cách, em đó nhận hết. f[1][s] = 1 với mọi s.`);
  for (let j = 2; j <= k; j++) {
    if (record) yield mk('k-vong-j', j, -1, `Thêm em thứ ${j}.`);
    f[j][0] = 1;
    assign++;
    if (record) yield mk('k-khong-keo', j, 0, `f[${j}][0] = 1: không có kẹo thì chỉ một cách, ai cũng nhận 0.`, [{ target: `${j},0`, role: 'so-sanh' }]);
    for (let s = 1; s <= n; s++) {
      const up = f[j - 1][s];
      const left = f[j][s - 1];
      f[j][s] = (up + left) % MOD;
      assign++;
      if (record)
        yield mk(
          'k-cong',
          j,
          s,
          `f[${j}][${s}]: em ${j} nhận 0 viên (${s} viên cho ${j - 1} em: ${up} cách) hoặc ít nhất 1 viên (cất 1 viên cho em ${j}, còn ${s - 1} viên cho ${j} em: ${left} cách). Tổng ${f[j][s]}.`,
          [
            { target: `${j - 1},${s}`, role: 'dang-xet' },
            { target: `${j},${s - 1}`, role: 'dang-xet' },
            { target: `${j},${s}`, role: 'so-sanh' },
          ],
          { ask: { prompt: `Ô trên = ${up}, ô trái = ${left}. f[${j}][${s}] = ?`, ...choices(f[j][s], [up * left, Math.max(up, left), f[j][s] + 1]), explain: `${up} + ${left}.` } },
        );
    }
  }
  return f[k][n];
}

export function* traceA15(input: A15Input): Generator<Step<A15State>, string, void> {
  if (input.op === 'cat') {
    const cat = yield* catTrace(input.n, true);
    return String(cat[input.n]);
  }
  return String(yield* keoTrace(input.n, input.k, true));
}

export const presetsA15: Preset[] = [
  { label: 'cat 4', kind: 'thuong', text: 'cat 4' },
  { label: 'keo 5 3', kind: 'thuong', text: 'keo 5 3' },
  { label: 'cat 0', kind: 'bien', text: 'cat 0' },
  { label: 'keo 4 1: một em', kind: 'bien', text: 'keo 4 1' },
  { label: 'keo 0 5: không có kẹo', kind: 'bien', text: 'keo 0 5' },
  { label: 'cat 10', kind: 'xau-nhat', text: 'cat 10' },
  { label: 'keo 10 8', kind: 'xau-nhat', text: 'keo 10 8' },
];

export const coreA15: SimCore<A15Input, A15State> = {
  inputHelp: `"cat n" (n ≤ ${MAX_CAT}): số dãy ngoặc đúng n cặp. "keo n k" (n ≤ ${MAX_KN}, 1 ≤ k ≤ ${MAX_KK}): số cách chia n viên kẹo giống nhau cho k em.\nMô phỏng chạy cách quy hoạch động; lời giải chính dùng công thức.`,
  parse: parseA15,
  presets: presetsA15,
  random: () => (Math.random() < 0.5 ? `cat ${randInt(3, 8)}` : `keo ${randInt(2, 9)} ${randInt(2, 6)}`),
  trace: traceA15,
};

/** Giải trọn bài CATALAN: công thức bằng giai thừa (như code), đối chiếu thêm với hai quy hoạch động khi n nhỏ. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const q = Number(t[0]);
  const qs: [string, number, number][] = [];
  let pos = 1;
  let N = 1;
  for (let s = 0; s < q; s++) {
    if (t[pos] === 'keo') {
      qs.push(['keo', Number(t[pos + 1]), Number(t[pos + 2])]);
      N = Math.max(N, Number(t[pos + 1]) + Number(t[pos + 2]) - 1);
      pos += 3;
    } else {
      qs.push(['cat', Number(t[pos + 1]), 0]);
      N = Math.max(N, 2 * Number(t[pos + 1]) + 1);
      pos += 2;
    }
  }
  const fact = new Array<number>(N + 1).fill(1);
  for (let i = 1; i <= N; i++) fact[i] = mul(fact[i - 1], i);
  const inv = new Array<number>(N + 1).fill(1);
  let x = 1n;
  for (let e = BigInt(MOD - 2), base = BigInt(fact[N]); e > 0n; e >>= 1n, base = (base * base) % MODn) if (e & 1n) x = (x * base) % MODn;
  inv[N] = Number(x);
  for (let i = N; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const C = (nn: number, kk: number) => (kk < 0 || kk > nn ? 0 : mul(mul(fact[nn], inv[kk]), inv[nn - kk]));
  const smallCat = runToEnd(catTrace(40, false));
  return (
    qs
      .map(([op, n, k]) => {
        if (op === 'cat') {
          const v = mul(C(2 * n, n), mul(fact[n], inv[n + 1]));
          if (n <= 40 && smallCat[n] !== v) throw new Error(`cat ${n}: công thức ${v}, quy hoạch động ${smallCat[n]}`);
          return String(v);
        }
        const v = C(n + k - 1, k - 1);
        if (n <= 60 && k <= 60 && runToEnd(keoTrace(n, k, false)) !== v) throw new Error(`keo ${n} ${k}: hai cách khác nhau`);
        return String(v);
      })
      .join('\n') + '\n'
  );
}
