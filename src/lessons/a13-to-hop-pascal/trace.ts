// A13: hai cách tính C(n, k) mod p. Tam giác Pascal lấp từng ô từ hai ô phía trên;
// giai thừa và nghịch đảo giai thừa chuẩn bị một lần, mỗi truy vấn chỉ còn hai phép nhân.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export const MOD = 1_000_000_007;
const MODn = BigInt(MOD);
const mul = (a: number, b: number) => Number((BigInt(a) * BigInt(b)) % MODn);
function power(a: number, b: number): number {
  let res = 1n;
  let x = BigInt(a) % MODn;
  let e = BigInt(b);
  while (e > 0n) {
    if (e & 1n) res = (res * x) % MODn;
    x = (x * x) % MODn;
    e >>= 1n;
  }
  return Number(res);
}

export interface A13Input {
  n: number;
  k: number;
}

export interface A13State {
  mode: 'pascal' | 'fact';
  n: number;
  k: number;
  /** tam giác Pascal: C[i] có i + 1 ô, -1 là chưa tính */
  C: number[][];
  fact: number[];
  inv: number[];
  i: number;
  j: number;
  phase: string;
  A: number | null;
  Cv: number | null;
}

const MAX_N = 12;

export function parseA13(text: string): ParseResult<A13Input> {
  const r = parseInts(text.replace(/\n/g, ' '));
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== 2) return { ok: false, error: `Cần đúng hai số n và k, đang có ${r.nums.length} số.` };
  const [n, k] = r.nums;
  if (n < 0 || n > MAX_N) return { ok: false, error: `n = ${n}: mô phỏng nhận n từ 0 đến ${MAX_N} để bảng vừa màn hình.` };
  if (k < 0 || k > n) return { ok: false, error: `k = ${k}: cần 0 ≤ k ≤ n = ${n}.` };
  return { ok: true, value: { n, k } };
}

const DUMMY = { anchor: '', state: null as unknown as A13State, marks: [], vars: {}, counters: {}, message: '' } as Step<A13State>;

function* pascalTrace(n: number, k: number, record: boolean): Generator<Step<A13State>, number[][], void> {
  const C: number[][] = [];
  let assign = 0;
  let compare = 0;
  const mk = (anchor: string, i: number, j: number, message: string, marks: Mark[] = [], extra: Partial<Step<A13State>> = {}): Step<A13State> =>
    record
      ? {
          anchor,
          state: { mode: 'pascal', n, k, C: C.map((r) => [...r]), fact: [], inv: [], i, j, phase: anchor, A: null, Cv: null },
          marks,
          vars: { i, j: j >= 0 ? j : '–', 'C[i][j]': i < C.length && j >= 0 && C[i][j] >= 0 ? C[i][j] : '–' },
          counters: { compare, assign },
          message,
          ...extra,
        }
      : DUMMY;
  for (let i = 0; i <= n; i++) {
    compare++;
    C.push(new Array<number>(i + 1).fill(-1));
    if (record) yield mk('p-hang', i, -1, `Hàng i = ${i}: có ${i + 1} ô, C[${i}][0] đến C[${i}][${i}].`);
    C[i][0] = 1;
    C[i][i] = 1;
    assign += 2;
    if (record) yield mk('p-bien', i, i, i === 0 ? 'C[0][0] = 1: có đúng một cách chọn 0 phần tử từ tập rỗng.' : `Hai ô biên C[${i}][0] = C[${i}][${i}] = 1: chọn 0 hoặc chọn hết ${i} phần tử đều chỉ có một cách.`, [
      { target: `${i},0`, role: 'so-sanh' },
      { target: `${i},${i}`, role: 'so-sanh' },
    ]);
    for (let j = 1; j < i; j++) {
      const x = C[i - 1][j - 1];
      const y = C[i - 1][j];
      C[i][j] = (x + y) % MOD;
      assign++;
      if (record)
        yield mk(
          'p-cong',
          i,
          j,
          `C[${i}][${j}] = C[${i - 1}][${j - 1}] + C[${i - 1}][${j}] = ${x} + ${y} = ${C[i][j]}. Phần tử thứ ${i} có được chọn (còn chọn ${j - 1} từ ${i - 1}) hoặc không (chọn ${j} từ ${i - 1}).`,
          [
            { target: `${i - 1},${j - 1}`, role: 'dang-xet' },
            { target: `${i - 1},${j}`, role: 'dang-xet' },
            { target: `${i},${j}`, role: 'so-sanh' },
          ],
          { ask: { prompt: `C[${i - 1}][${j - 1}] = ${x}, C[${i - 1}][${j}] = ${y}. C[${i}][${j}] = ?`, ...choices(C[i][j], [x * y, Math.max(x, y) + 1, C[i][j] + 1]), explain: `Cộng hai ô phía trên: ${x} + ${y}.` } },
        );
    }
  }
  if (record) {
    let A = C[n][k];
    for (let t = 2; t <= k; t++) A = mul(A, t);
    const st = mk('p-hang', n + 1, -1, `Xong tam giác đến hàng ${n}. C(${n}, ${k}) = ${C[n][k]}; A(${n}, ${k}) = C(${n}, ${k}) · ${k}! = ${A}.`, [{ target: `${n},${k}`, role: 'ket-qua' }]);
    st.state.A = A;
    st.state.Cv = C[n][k];
    st.vars = { i: '–', j: '–', 'C[i][j]': '–' };
    yield st;
  }
  return C;
}

function* factTrace(N: number, qn: number, qk: number, record: boolean): Generator<Step<A13State>, [number[], number[]], void> {
  const fact = new Array<number>(N + 1).fill(-1);
  const inv = new Array<number>(N + 1).fill(-1);
  let assign = 0;
  let A: number | null = null;
  let Cv: number | null = null;
  const mk = (anchor: string, i: number, message: string, marks: Mark[] = [], extra: Partial<Step<A13State>> = {}): Step<A13State> =>
    record
      ? {
          anchor,
          state: { mode: 'fact', n: qn, k: qk, C: [], fact: [...fact], inv: [...inv], i, j: -1, phase: anchor, A, Cv },
          marks,
          vars: { i: i >= 0 ? i : '–', 'fact[i]': i >= 0 && fact[i] >= 0 ? fact[i] : '–', 'inv[i]': i >= 0 && inv[i] >= 0 ? inv[i] : '–' },
          counters: { assign },
          message,
          ...extra,
        }
      : DUMMY;
  fact[0] = 1;
  for (let i = 1; i <= N; i++) {
    fact[i] = mul(fact[i - 1], i);
    assign++;
    if (record)
      yield mk('f-gt', i, `fact[${i}] = fact[${i - 1}] · ${i} = ${fact[i - 1]} · ${i} = ${fact[i]}.`, [
        { target: `f:${i - 1}`, role: 'dang-xet' },
        { target: `f:${i}`, role: 'so-sanh' },
      ], i >= 3 ? { ask: { prompt: `fact[${i - 1}] = ${fact[i - 1]}. fact[${i}] = ?`, ...choices(fact[i], [fact[i - 1] + i, fact[i - 1] * (i - 1), fact[i] + fact[i - 1]]), explain: `Nhân thêm ${i}.` } } : {});
  }
  inv[N] = power(fact[N], MOD - 2);
  assign++;
  if (record)
    yield mk('f-nd', N, `inv[${N}] = fact[${N}]^(p−2) mod p = ${inv[N]} (định lý Fermat nhỏ, lũy thừa nhanh ở bài A9). Kiểm tra: ${fact[N]} · ${inv[N]} mod p = ${mul(fact[N], inv[N])}.`, [{ target: `i:${N}`, role: 'so-sanh' }]);
  for (let i = N; i > 0; i--) {
    inv[i - 1] = mul(inv[i], i);
    assign++;
    if (record)
      yield mk('f-lui', i - 1, `inv[${i - 1}] = inv[${i}] · ${i} = ${inv[i - 1]}. Vì 1/(${i - 1})! = ${i} · 1/${i}!, không cần thêm phép lũy thừa nào.`, [
        { target: `i:${i}`, role: 'dang-xet' },
        { target: `i:${i - 1}`, role: 'so-sanh' },
      ]);
  }
  if (record) {
    A = mul(fact[qn], inv[qn - qk]);
    yield mk('f-a', qn, `A(${qn}, ${qk}) = ${qn}! / ${qn - qk}! = fact[${qn}] · inv[${qn - qk}] = ${A}.`, [
      { target: `f:${qn}`, role: 'dang-xet' },
      { target: `i:${qn - qk}`, role: 'dang-xet' },
    ], { ask: { prompt: `A(${qn}, ${qk}) = ${qn}·${qn - 1}·…·${qn - qk + 1} = ?`, ...choices(A, [A + qn, A * 2, Math.max(0, A - 1)]), explain: `Tích ${qk} số lớn nhất từ ${qn} trở xuống.` } });
    Cv = mul(A, inv[qk]);
    yield mk('f-c', qn, `C(${qn}, ${qk}) = fact[${qn}] · inv[${qk}] · inv[${qn - qk}] = ${Cv}.`, [
      { target: `f:${qn}`, role: 'ket-qua' },
      { target: `i:${qk}`, role: 'ket-qua' },
      { target: `i:${qn - qk}`, role: 'ket-qua' },
    ]);
  }
  return [fact, inv];
}

export function* traceA13(input: A13Input, opts: Record<string, string>): Generator<Step<A13State>, string, void> {
  if (opts.mode === 'pascal') {
    const C = yield* pascalTrace(input.n, input.k, true);
    let A = C[input.n][input.k];
    for (let t = 2; t <= input.k; t++) A = mul(A, t);
    return `${A} ${C[input.n][input.k]}`;
  }
  const [fact, inv] = yield* factTrace(input.n, input.n, input.k, true);
  return `${mul(fact[input.n], inv[input.n - input.k])} ${mul(mul(fact[input.n], inv[input.k]), inv[input.n - input.k])}`;
}

export const presetsA13: Preset[] = [
  { label: 'C(5, 2)', kind: 'thuong', text: '5 2' },
  { label: 'C(8, 3)', kind: 'thuong', text: '8 3' },
  { label: 'k = 0', kind: 'bien', text: '6 0' },
  { label: 'n = k = 0', kind: 'bien', text: '0 0' },
  { label: 'C(12, 6)', kind: 'xau-nhat', text: '12 6' },
];

export const coreA13: SimCore<A13Input, A13State> = {
  inputHelp: `Hai số n k với 0 ≤ k ≤ n ≤ ${MAX_N}. Mô phỏng chuẩn bị bảng đến N = n.\nCác giá trị đều lấy modulo p = 10^9 + 7.`,
  parse: parseA13,
  presets: presetsA13,
  random: () => {
    const n = randInt(3, MAX_N);
    return `${n} ${randInt(0, n)}`;
  },
  options: [
    {
      id: 'mode',
      label: 'Cách làm',
      choices: [
        { value: 'fact', label: 'Giai thừa và nghịch đảo, O(N)' },
        { value: 'pascal', label: 'Tam giác Pascal, O(N²)' },
      ],
    },
  ],
  trace: traceA13,
};

/** Giải trọn bài TOHOP bằng generator giai thừa; với n nhỏ đối chiếu thêm với tam giác Pascal. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const q = t[0];
  const qs = Array.from({ length: q }, (_, s) => [t[1 + 2 * s], t[2 + 2 * s]] as [number, number]);
  const N = Math.max(...qs.map(([n]) => n));
  const [fact, inv] = runToEnd(factTrace(N, 0, 0, false));
  const C = N <= 200 ? runToEnd(pascalTrace(N, 0, false)) : null;
  return (
    qs
      .map(([n, k]) => {
        const A = mul(fact[n], inv[n - k]);
        const c = mul(A, inv[k]);
        if (C && C[n][k] !== c) throw new Error(`Hai cách khác nhau ở C(${n}, ${k}): ${C[n][k]} và ${c}`);
        return `${A} ${c}`;
      })
      .join('\n') + '\n'
  );
}
