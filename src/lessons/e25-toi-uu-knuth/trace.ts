// E25: xẻ gỗ, QHĐ đoạn với tối ưu Knuth opt[i][j-1] <= opt[i][j] <= opt[i+1][j].
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type E25Mode = 'knuth' | 'day-du';

export interface E25Input {
  L: number;
  cuts: number[];
}

export interface E25State {
  x: number[];
  dp: (number | null)[][];
  opt: (number | null)[][];
  i: number;
  j: number;
  k: number;
  lo: number;
  hi: number;
  best: number;
  bestK: number;
  mode: E25Mode;
}

const DUMMY = { anchor: '', state: null as unknown as E25State, marks: [], vars: {}, counters: {}, message: '' } as Step<E25State>;

export function parseE25(text: string): ParseResult<E25Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số L m.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên dương.' };
  const L = Number(tok[0]);
  const m = Number(tok[1]);
  if (L < 2 || L > 1e9) return { ok: false, error: `L = ${L}: đề cho 2 ≤ L ≤ 10^9.` };
  if (m < 0 || m > 1000 || m > L - 1) return { ok: false, error: `m = ${m}: đề cho 0 ≤ m ≤ min(1000, L − 1).` };
  if (tok.length !== m + 2) return { ok: false, error: `Cần đúng ${m} vị trí cắt, đang có ${tok.length - 2}.` };
  const cuts = tok.slice(2).map(Number);
  const bad = cuts.findIndex((c) => c < 1 || c > L - 1);
  if (bad >= 0) return { ok: false, error: `Vị trí ${cuts[bad]}: phải nằm trong 1..L − 1.` };
  if (new Set(cuts).size !== m) return { ok: false, error: 'Các vị trí cắt phải khác nhau.' };
  return { ok: true, value: { L, cuts } };
}

function* knuth(input: E25Input, mode: E25Mode, record: boolean): Generator<Step<E25State>, number, void> {
  const x = [0, ...[...input.cuts].sort((p, q) => p - q), input.L];
  const n = x.length;
  const dp: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  const opt: number[][] = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  const done: boolean[][] = record ? Array.from({ length: n }, () => new Array<boolean>(n).fill(false)) : [];
  let i = -1;
  let j = -1;
  let k = -1;
  let lo = -1;
  let hi = -1;
  let best = 0;
  let bestK = -1;
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E25State>> = {}): Step<E25State> =>
    record
      ? {
          anchor,
          state: {
            x,
            dp: dp.map((row, r) => row.map((v, c) => (done[r][c] ? v : null))),
            opt: opt.map((row, r) => row.map((v, c) => (done[r][c] && c - r >= 2 ? v : null))),
            i,
            j,
            k,
            lo,
            hi,
            best,
            bestK,
            mode,
          },
          marks,
          vars: { 'đoạn (i, j)': i >= 0 ? `(${i}, ${j})` : '', 'k thử': lo >= 0 ? `${lo}..${hi}` : '', k: k >= 0 ? k : '', 'min tới giờ': bestK >= 0 ? best : '', opt: bestK >= 0 ? bestK : '' },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  for (let t = 0; t + 1 < n; t++) {
    opt[t][t + 1] = t + 1;
    if (record) done[t][t + 1] = true;
  }
  if (record) yield mk('co-so', `Hai điểm liền nhau: không còn chỗ cắt, dp = 0. Có ${n} điểm x = ${x.join(', ')}.`, []);
  for (let len = 2; len < n; len++) {
    for (i = 0; i + len < n; i++) {
      j = i + len;
      if (mode === 'knuth') {
        lo = Math.max(opt[i][j - 1], i + 1);
        hi = Math.min(opt[i + 1][j], j - 1);
      } else {
        lo = i + 1;
        hi = j - 1;
      }
      best = Infinity;
      bestK = -1;
      for (k = lo; k <= hi; k++) {
        cmp++;
        const val = dp[i][k] + dp[k][j];
        if (val < best) {
          best = val;
          bestK = k;
        }
        if (record) {
          const marks: Mark[] = [
            { target: `d:${i},${j}`, role: 'dang-xet' },
            { target: `d:${i},${k}`, role: 'so-sanh' },
            { target: `d:${k},${j}`, role: 'so-sanh' },
          ];
          if (mode === 'knuth' && len > 2) {
            marks.push({ target: `o:${i},${j - 1}`, role: 'so-sanh' });
            marks.push({ target: `o:${i + 1},${j}`, role: 'so-sanh' });
          }
          const range =
            mode === 'knuth'
              ? `Knuth: k ∈ [opt(${i},${j - 1}), opt(${i + 1},${j})] = [${lo}, ${hi}]`
              : `Thử mọi k ∈ [${lo}, ${hi}]`;
          yield mk('thu', `Đoạn (${i}, ${j}). ${range}. Cắt trước tại x[${k}] = ${x[k]}: dp(${i},${k}) + dp(${k},${j}) = ${dp[i][k]} + ${dp[k][j]} = ${val}.`, marks);
        }
      }
      k = -1;
      opt[i][j] = bestK;
      dp[i][j] = best + x[j] - x[i];
      if (record) {
        const extra: Partial<Step<E25State>> = {};
        if (!asked && len >= 3 && mode === 'knuth') {
          asked = true;
          const right = dp[i][j];
          extra.ask = {
            prompt: `Đoạn (${i}, ${j}) dài ${x[j] - x[i]}; min dp(${i},k) + dp(k,${j}) = ${best}. dp(${i},${j}) = ?`,
            ...choices(right, [best, x[j] - x[i], right + x[j] - x[i]].filter((v) => v !== right)),
            explain: `Lần cắt đầu tiên trên khúc này tốn đúng chiều dài khúc: ${best} + ${x[j] - x[i]} = ${right}.`,
          };
        }
        done[i][j] = true;
        yield mk(
          'ghi',
          `dp(${i},${j}) = ${best} + (x[${j}] − x[${i}]) = ${best} + ${x[j] - x[i]} = ${dp[i][j]}, opt(${i},${j}) = ${bestK}.`,
          [
            { target: `d:${i},${j}`, role: 'ket-qua' },
            { target: `o:${i},${j}`, role: 'ket-qua' },
          ],
          extra,
        );
      }
    }
  }
  i = -1;
  j = -1;
  lo = -1;
  bestK = -1;
  return dp[0][n - 1];
}

export const LIMIT_M = 8;

export function* traceE25(input: E25Input, opts: Record<string, string> = {}): Generator<Step<E25State>, string, void> {
  const mode = (opts.mode as E25Mode) ?? 'knuth';
  if (input.cuts.length > LIMIT_M) {
    const res = runToEnd(knuth(input, 'knuth', false));
    const m = input.cuts.length;
    yield {
      anchor: 'in-kq',
      state: { x: [], dp: [], opt: [], i: -1, j: -1, k: -1, lo: -1, hi: -1, best: 0, bestK: -1, mode },
      marks: [],
      vars: { 'chi phí nhỏ nhất': res },
      counters: {},
      message: `Bảng được vẽ khi m ≤ ${LIMIT_M}. Kết quả: ${res}. Thử mọi k cần khoảng ${Math.round(((m + 2) ** 3) / 6).toLocaleString('vi-VN')} phép, Knuth chỉ khoảng ${((m + 2) ** 2).toLocaleString('vi-VN')}.`,
    };
    return String(res);
  }
  let last: E25State | null = null;
  let counters: Step<E25State>['counters'] = {};
  const gen = knuth(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E25State;
  const n = st.x.length;
  // thứ tự cắt: theo opt từ khúc lớn tới khúc nhỏ
  const order: number[] = [];
  const stack: [number, number][] = [[0, n - 1]];
  while (stack.length) {
    const [a, b] = stack.shift() as [number, number];
    if (b - a < 2) continue;
    const c = st.opt[a][b] as number;
    order.push(st.x[c]);
    stack.push([a, c], [c, b]);
  }
  yield {
    anchor: 'in-kq',
    state: { ...st, i: 0, j: n - 1, k: -1, lo: -1, hi: -1, bestK: -1 },
    marks: [{ target: `d:0,${n - 1}`, role: 'ket-qua' }],
    vars: { 'chi phí nhỏ nhất': res },
    counters,
    message: `dp(0, ${n - 1}) = ${res}. Một thứ tự cắt tối ưu (khúc lớn trước): ${order.join(', ') || 'không cắt'}. Đã thử ${counters.compare ?? 0} giá trị k${mode === 'knuth' ? ' (Knuth)' : ' (thử mọi k)'}.`,
  };
  return String(res);
}

const modeOpt = (mode: E25Mode) => ({ mode });

export const presetsE25: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '10 3\n2 4 7', options: modeOpt('knuth') },
  { label: 'Cắt đều từng đơn vị', kind: 'thuong', text: '8 7\n1 2 3 4 5 6 7', options: modeOpt('knuth') },
  { label: 'Không cắt', kind: 'bien', text: '100 0', options: modeOpt('knuth') },
  { label: 'Một vết cắt', kind: 'bien', text: '100 1\n37', options: modeOpt('knuth') },
  { label: 'So với thử mọi k', kind: 'xau-nhat', text: '50 8\n3 9 14 22 25 31 40 44', options: modeOpt('day-du') },
];

export const coreE25: SimCore<E25Input, E25State> = {
  inputHelp: 'Dòng đầu L m (2 ≤ L ≤ 10^9, 0 ≤ m ≤ min(1000, L − 1)), dòng sau m vị trí cắt khác nhau trong 1..L − 1. Bảng được vẽ khi m ≤ 8.',
  parse: parseE25,
  presets: presetsE25,
  options: [
    {
      id: 'mode',
      label: 'Khoảng thử k',
      choices: [
        { value: 'knuth', label: 'Knuth' },
        { value: 'day-du', label: 'Thử mọi k' },
      ],
    },
  ],
  random: () => {
    const m = randInt(3, 7);
    const L = randInt(m + 5, 40);
    const set = new Set<number>();
    while (set.size < m) set.add(randInt(1, L - 1));
    return `${L} ${m}\n${[...set].join(' ')}`;
  },
  trace: traceE25,
};

/** Giải trọn bài XEGO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE25(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(knuth(p.value, 'knuth', false))}\n`;
}
