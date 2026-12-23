// E20: kỳ vọng số lần tung xúc xắc k mặt tới khi tổng >= n. E[s] = 1 + (E[s+1] + ... + E[s+k]) / k, cửa sổ trượt.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

const MOD = 1000000007;

/** a * b mod MOD không tràn số thực: tách b thành hai nửa 16 bit. */
function mulmod(a: number, b: number): number {
  return (((a * Math.floor(b / 65536)) % MOD) * 65536 + a * (b % 65536)) % MOD;
}

function power(a: number, e: number): number {
  let r = 1;
  a %= MOD;
  while (e > 0) {
    if (e % 2 === 1) r = mulmod(r, a);
    a = mulmod(a, a);
    e = Math.floor(e / 2);
  }
  return r;
}

export interface E20Input {
  n: number;
  k: number;
}

export interface E20State {
  n: number;
  k: number;
  /** Giá trị thực (để hiểu) và giá trị modulo (để in) của E[0..n+k-1]; null là chưa tính. */
  real: (number | null)[];
  mod: (number | null)[];
  s: number;
  winReal: number;
  winMod: number;
}

const DUMMY = { anchor: '', state: null as unknown as E20State, marks: [], vars: {}, counters: {}, message: '' } as Step<E20State>;

export function parseE20(text: string): ParseResult<E20Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length !== 2 || !tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Cần đúng hai số nguyên n k.' };
  const n = Number(tok[0]);
  const k = Number(tok[1]);
  if (n < 1 || n > 1000000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^6.` };
  if (k < 1 || k > 100) return { ok: false, error: `k = ${k}: đề cho 1 ≤ k ≤ 100.` };
  return { ok: true, value: { n, k } };
}

const f3 = (x: number) => (Math.round(x * 1000) / 1000).toString();

function* expect(input: E20Input, record: boolean): Generator<Step<E20State>, number, void> {
  const { n, k } = input;
  const E = new Array<number>(n + k + 2).fill(0);
  const R = record ? new Array<number | null>(n + k + 2).fill(null) : [];
  if (record) for (let s = n; s < n + k + 2; s++) R[s] = 0;
  let s = n;
  let win = 0;
  let winR = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E20State>> = {}): Step<E20State> =>
    record
      ? {
          anchor,
          state: { n, k, real: R.slice(0, n + k), mod: E.slice(0, n + k).map((x, i) => (i >= s ? x : null)), s, winReal: winR, winMod: win },
          marks,
          vars: { s, 'cửa sổ ≈': f3(winR), 'E[s] ≈': R[s] === null || s >= n ? '' : f3(R[s] as number), 'E[s] mod': s < n ? E[s] : '' },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  const invk = power(k, MOD - 2);
  if (record) yield mk('nghich-dao', `Chia cho ${k} trong modulo là nhân với nghịch đảo của ${k}: ${k}^(MOD − 2) mod MOD = ${invk} (vì ${k} · ${invk} ≡ 1).`, []);
  for (s = n - 1; s >= 0; s--) {
    win = (win + E[s + 1] - E[s + k + 1] + MOD) % MOD;
    if (record) {
      winR = winR + (R[s + 1] as number) - (R[s + k + 1] as number);
      const marks: Mark[] = [];
      for (let d = 1; d <= k; d++) marks.push({ target: `e:${s + d}`, role: 'so-sanh' });
      yield mk('cua-so', `Cửa sổ dời sang trái: thêm E[${s + 1}], bỏ E[${s + k + 1}]. Tổng E[${s + 1}..${s + k}] ≈ ${f3(winR)}.`, marks);
    }
    E[s] = (1 + mulmod(invk, win)) % MOD;
    if (record) {
      const val = 1 + winR / k;
      const extra: Partial<Step<E20State>> = {};
      if (!asked && winR > 0) {
        asked = true;
        extra.ask = {
          prompt: `Tổng s = ${s}. Tung một lần (1 lần) rồi tới một trong ${k} tổng s + 1..s + ${k}, mỗi tổng xác suất 1/${k}; tổng các E đó ≈ ${f3(winR)}. E[${s}] ≈ ?`,
          ...choices(f3(val), [f3(winR / k), f3(winR), f3(1 + winR)].filter((x) => x !== f3(val))),
          explain: `1 lần tung này + trung bình của ${k} trường hợp: 1 + ${f3(winR)} / ${k} ≈ ${f3(val)}.`,
        };
      }
      R[s] = val;
      yield mk('ky-vong', `E[${s}] = 1 + ${f3(winR)} / ${k} ≈ ${f3(val)}. Dạng modulo: ${E[s]}.`, [{ target: `e:${s}`, role: 'dang-xet' }], extra);
    }
  }
  return E[0];
}

export const LIMIT_N = 20;
export const LIMIT_K = 6;

export function* traceE20(input: E20Input): Generator<Step<E20State>, string, void> {
  if (input.n > LIMIT_N || input.k > LIMIT_K) {
    const res = runToEnd(expect(input, false));
    yield {
      anchor: 'in-kq',
      state: { n: 0, k: 0, real: [], mod: [], s: 0, winReal: 0, winMod: 0 },
      marks: [],
      vars: { 'đáp án': res },
      counters: {},
      message: `Bảng được vẽ khi n ≤ ${LIMIT_N} và k ≤ ${LIMIT_K}. Đáp án (modulo): ${res}.`,
    };
    return String(res);
  }
  let last: E20State | null = null;
  const gen = expect(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E20State;
  yield {
    anchor: 'in-kq',
    state: { ...st, s: -1 },
    marks: [{ target: 'e:0', role: 'ket-qua' }],
    vars: { 'đáp án': res },
    counters: {},
    message: `Kỳ vọng E[0] ≈ ${f3(st.real[0] as number)} lần. Đề yêu cầu in dạng P · Q⁻¹ mod 10⁹ + 7: ${res}.`,
  };
  return String(res);
}

export const presetsE20: Preset[] = [
  { label: 'Đồng xu, n = 3', kind: 'thuong', text: '3 2' },
  { label: 'Xúc xắc, n = 10', kind: 'thuong', text: '10 6' },
  { label: 'n = 1', kind: 'bien', text: '1 6' },
  { label: 'k = 1', kind: 'bien', text: '5 1' },
  { label: 'n = 20, k = 4', kind: 'xau-nhat', text: '20 4' },
];

export const coreE20: SimCore<E20Input, E20State> = {
  inputHelp: 'Một dòng n k (1 ≤ n ≤ 10^6, 1 ≤ k ≤ 100). Bảng được vẽ khi n ≤ 20 và k ≤ 6.',
  parse: parseE20,
  presets: presetsE20,
  random: () => `${randInt(4, 14)} ${randInt(2, 6)}`,
  trace: traceE20,
};

/** Giải trọn bài KYVONG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE20(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(expect(p.value, false))}\n`;
}
