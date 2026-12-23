// A17: lũy thừa nhanh trên ma trận chuyển T. Mỗi phép nhân ma trận tính từng ô bằng hàng nhân cột.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

const MOD = 1_000_000_007n;
type Mat = bigint[][];

export interface A17Input {
  c: bigint[];
  a: bigint[];
  n: bigint;
}

export interface A17State {
  k: number;
  T: string[][];
  res: string[][] | null;
  base: string[][] | null;
  /** phép nhân đang làm: A × B = C, ô chưa tính là '' */
  A: string[][] | null;
  B: string[][] | null;
  C: string[][] | null;
  names: [string, string] | null;
  i: number;
  j: number;
  e: string;
  ans: string | null;
}

const MAX_K = 3;
const MAX_N = 1_000_000n;

export function parseA17(text: string): ParseResult<A17Input> {
  const lines = text.trim().split('\n').map((l) => l.trim().split(/\s+/).filter(Boolean));
  if (lines.length !== 4) return { ok: false, error: 'Cần đúng 4 dòng: k; k hệ số c; k giá trị đầu a[0..k−1]; n.' };
  for (const l of lines) for (const v of l) if (!/^\d+$/.test(v)) return { ok: false, error: `"${v}" không phải số nguyên không âm.` };
  const k = Number(lines[0][0]);
  if (lines[0].length !== 1 || k < 1 || k > MAX_K) return { ok: false, error: `Dòng 1: mô phỏng nhận 1 ≤ k ≤ ${MAX_K}.` };
  if (lines[1].length !== k) return { ok: false, error: `Dòng 2 cần đúng k = ${k} hệ số, đang có ${lines[1].length}.` };
  if (lines[2].length !== k) return { ok: false, error: `Dòng 3 cần đúng k = ${k} giá trị đầu, đang có ${lines[2].length}.` };
  if (lines[3].length !== 1) return { ok: false, error: 'Dòng 4 cần đúng một số n.' };
  const c = lines[1].map(BigInt);
  const a = lines[2].map(BigInt);
  const n = BigInt(lines[3][0]);
  if ([...c, ...a].some((v) => v >= MOD)) return { ok: false, error: 'Các hệ số và giá trị đầu cần nhỏ hơn 10^9 + 7.' };
  if (n > MAX_N) return { ok: false, error: `n = ${n}: mô phỏng nhận n ≤ 10^6 (20 bit) để số bước vừa phải.` };
  return { ok: true, value: { c, a, n } };
}

const str = (m: Mat) => m.map((r) => r.map(String));
const DUMMY = { anchor: '', state: null as unknown as A17State, marks: [], vars: {}, counters: {}, message: '' } as Step<A17State>;

function* compute(input: A17Input, record: boolean): Generator<Step<A17State>, string, void> {
  const { c, a, n } = input;
  const k = c.length;
  const T: Mat = Array.from({ length: k }, () => new Array<bigint>(k).fill(0n));
  for (let j = 0; j < k; j++) T[0][j] = c[j];
  for (let i = 1; i < k; i++) T[i][i - 1] = 1n;
  let res: Mat | null = null;
  let base: Mat | null = null;
  let e = 0n;
  let mults = 0;
  let assign = 0;
  let cur: { A: Mat; B: Mat; C: (bigint | null)[][]; names: [string, string] } | null = null;
  let ci = -1;
  let cj = -1;
  const mk = (anchor: string, message: string, extra: Partial<Step<A17State>> = {}, ans: string | null = null): Step<A17State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    if (cur && ci >= 0) {
      for (let t = 0; t < k; t++) {
        marks.push({ target: `A:${ci},${t}`, role: 'dang-xet' });
        marks.push({ target: `B:${t},${cj}`, role: 'dang-xet' });
      }
      marks.push({ target: `C:${ci},${cj}`, role: 'so-sanh' });
    }
    return {
      anchor,
      state: {
        k,
        T: str(T),
        res: res && str(res),
        base: base && str(base),
        A: cur && str(cur.A),
        B: cur && str(cur.B),
        C: cur && cur.C.map((r) => r.map((v) => (v === null ? '' : String(v)))),
        names: cur && cur.names,
        i: ci,
        j: cj,
        e: String(e),
        ans,
      },
      marks,
      vars: { e: String(e), 'bit thấp': e > 0n ? String(e & 1n) : '–', 'số phép nhân ma trận': mults },
      counters: { assign },
      message,
      ...extra,
    };
  };
  function* mul(A: Mat, B: Mat, names: [string, string]): Generator<Step<A17State>, Mat, void> {
    const C: (bigint | null)[][] = Array.from({ length: k }, () => new Array<bigint | null>(k).fill(null));
    cur = { A, B, C, names };
    for (ci = 0; ci < k; ci++)
      for (cj = 0; cj < k; cj++) {
        let s = 0n;
        const terms: string[] = [];
        for (let t = 0; t < k; t++) {
          s = (s + A[ci][t] * B[t][cj]) % MOD;
          terms.push(`${A[ci][t]}·${B[t][cj]}`);
        }
        C[ci][cj] = s;
        assign++;
        if (record) {
          const wrong = [A[ci][cj] * B[ci][cj] % MOD, (A[ci][0] + B[0][cj]) % MOD, (s + 1n) % MOD];
          yield mk('nhan-o', `Ô (${ci}, ${cj}) = hàng ${ci} của ${names[0]} nhân cột ${cj} của ${names[1]}: ${terms.join(' + ')} = ${s}.`, {
            ask: k > 1 ? { prompt: `Hàng ${ci} của ${names[0]} nhân cột ${cj} của ${names[1]} bằng bao nhiêu?`, ...choices(s, wrong), explain: terms.join(' + ') + ` = ${s}.` } : undefined,
          });
        }
      }
    ci = -1;
    cj = -1;
    mults++;
    const out = C.map((r) => r.map((v) => v as bigint));
    return out;
  }

  if (record) yield mk('dung-ma-tran', `Ma trận chuyển T: hàng đầu là các hệ số c, phía dưới là đường chéo số 1 để "dời" các giá trị cũ xuống một vị trí.`);
  if (n < BigInt(k)) {
    if (record) yield mk('tra-loi', `n = ${n} < k: a[${n}] cho sẵn trong đề.`, {}, String(a[Number(n)]));
    return String(a[Number(n)]);
  }
  e = n - BigInt(k) + 1n;
  base = T.map((r) => [...r]);
  res = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => (i === j ? 1n : 0n)));
  assign += k;
  if (record) yield mk('don-vi', `Cần T^${e} (n − k + 1 = ${e}). res = ma trận đơn vị I, vai trò như số 1 trong phép nhân: I·X = X.`);
  while (e > 0n) {
    if (record) yield mk('vong', `e = ${e} = ${e.toString(2)}₂, bit thấp nhất là ${e & 1n}.`);
    if (e & 1n) {
      res = yield* mul(res, base, ['res', 'base']);
      cur = null;
      if (record) yield mk('nhan-res', `Bit bằng 1: res = res · base.`);
    }
    base = yield* mul(base, base, ['base', 'base']);
    cur = null;
    e >>= 1n;
    if (record) yield mk('binh-phuong', `base = base · base: base giờ là T mũ 2^(số bit đã xét). e = ${e}.`);
  }
  let ans = 0n;
  for (let j = 0; j < k; j++) ans = (ans + res[0][j] * a[k - 1 - j]) % MOD;
  if (record)
    yield mk(
      'tra-loi',
      `a[${n}] = hàng 0 của T^${n - BigInt(k) + 1n} nhân với (${a
        .slice()
        .reverse()
        .join(', ')}) = ${ans}. Chỉ cần ${mults} phép nhân ma trận thay vì ${n - BigInt(k) + 1n} bước truy hồi.`,
      {},
      String(ans),
    );
  return String(ans);
}

export function* traceA17(input: A17Input): Generator<Step<A17State>, string, void> {
  return yield* compute(input, true);
}

export const presetsA17: Preset[] = [
  { label: 'Fibonacci, n = 10', kind: 'thuong', text: '2\n1 1\n0 1\n10' },
  { label: 'a[n] = 2a[n−1] + 3a[n−2], n = 6', kind: 'thuong', text: '2\n2 3\n1 1\n6' },
  { label: 'Tribonacci, n = 7', kind: 'thuong', text: '3\n1 1 1\n0 0 1\n7' },
  { label: 'n < k: tra thẳng', kind: 'bien', text: '2\n1 1\n0 1\n1' },
  { label: 'k = 1: lũy thừa 2^n', kind: 'bien', text: '1\n2\n1\n20' },
  { label: 'Fibonacci, n = 10^6', kind: 'xau-nhat', text: '2\n1 1\n0 1\n1000000' },
];

export const coreA17: SimCore<A17Input, A17State> = {
  inputHelp: `Dòng 1: bậc k (1 ≤ k ≤ ${MAX_K}). Dòng 2: hệ số c1..ck. Dòng 3: a[0]..a[k−1]. Dòng 4: n (≤ 10^6).\nMô phỏng tính một giá trị a[n]; bài đầy đủ có q truy vấn.`,
  parse: parseA17,
  presets: presetsA17,
  random: () => {
    const k = randInt(1, 3);
    const nums = (lo: number, hi: number) => Array.from({ length: k }, () => randInt(lo, hi)).join(' ');
    return `${k}\n${nums(0, 3)}\n${nums(0, 5)}\n${randInt(k, 40)}`;
  },
  trace: traceA17,
};

/** Giải trọn bài MATRAN bằng generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const k = Number(t[0]);
  const c = t.slice(1, 1 + k).map(BigInt);
  const a = t.slice(1 + k, 1 + 2 * k).map(BigInt);
  const q = Number(t[1 + 2 * k]);
  const ns = t.slice(2 + 2 * k, 2 + 2 * k + q).map(BigInt);
  return ns.map((n) => runToEnd(compute({ c, a, n }, false))).join('\n') + '\n';
}
