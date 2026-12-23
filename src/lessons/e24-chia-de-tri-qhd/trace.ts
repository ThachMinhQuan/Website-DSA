// E24: chia k ca, dp[t][i] = min_j dp[t-1][j] + (i-j)(P[i]-P[j]), tối ưu chia để trị nhờ opt không giảm.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type E24Mode = 'chia-de-tri' | 'thang';

export interface E24Input {
  k: number;
  a: number[];
}

export interface E24Node {
  l: number;
  r: number;
  mid: number;
  optl: number;
  optr: number;
  opt: number;
  parent: number;
}

export interface E24State {
  n: number;
  k: number;
  P: number[];
  /** dp[t][i], t = 1..k (chỉ số 0 bỏ trống); null là chưa tính. */
  dp: (number | null)[][];
  /** opt[t][i]: điểm cắt tốt nhất đã chọn. */
  opt: (number | null)[][];
  t: number;
  mid: number;
  j: number;
  lo: number;
  hi: number;
  best: number;
  bestJ: number;
  /** Cây lời gọi đệ quy của tầng t: mọi nút (theo mid), đã gọi tới đâu. */
  nodes: E24Node[];
  called: number[];
  mode: E24Mode;
}

const DUMMY = { anchor: '', state: null as unknown as E24State, marks: [], vars: {}, counters: {}, message: '' } as Step<E24State>;

export function parseE24(text: string): ParseResult<E24Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n k.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên không âm.' };
  const n = Number(tok[0]);
  const k = Number(tok[1]);
  if (n < 1 || n > 10000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^4.` };
  if (k < 1 || k > Math.min(n, 20)) return { ok: false, error: `k = ${k}: đề cho 1 ≤ k ≤ min(n, 20).` };
  if (tok.length !== n + 2) return { ok: false, error: `Cần đúng ${n} số a_i, đang có ${tok.length - 2}.` };
  const a = tok.slice(2).map(Number);
  const bad = a.findIndex((x) => x > 1e6);
  if (bad >= 0) return { ok: false, error: `a_${bad + 1} = ${a[bad]}: đề cho 0 ≤ a_i ≤ 10^6.` };
  return { ok: true, value: { k, a } };
}

/** Khung cây đệ quy trên đoạn [l, r] (chỉ phụ thuộc l, r). */
export function callTree(l: number, r: number): E24Node[] {
  const out: E24Node[] = [];
  const go = (lo: number, hi: number, parent: number) => {
    if (lo > hi) return;
    const mid = Math.floor((lo + hi) / 2);
    out.push({ l: lo, r: hi, mid, optl: -1, optr: -1, opt: -1, parent });
    go(lo, mid - 1, mid);
    go(mid + 1, hi, mid);
  };
  go(l, r, -1);
  return out;
}

function* shifts(input: E24Input, mode: E24Mode, record: boolean): Generator<Step<E24State>, number, void> {
  const { k, a } = input;
  const n = a.length;
  const P = new Array<number>(n + 1).fill(0);
  for (let i = 1; i <= n; i++) P[i] = P[i - 1] + a[i - 1];
  const cost = (l: number, r: number) => (r - l + 1) * (P[r] - P[l - 1]);
  let prv = new Array<number>(n + 1).fill(0);
  let cur = new Array<number>(n + 1).fill(0);
  const dpT: (number | null)[][] = record ? Array.from({ length: k + 1 }, () => new Array<number | null>(n + 1).fill(null)) : [];
  const optT: (number | null)[][] = record ? Array.from({ length: k + 1 }, () => new Array<number | null>(n + 1).fill(null)) : [];
  let t = 1;
  let mid = -1;
  let j = -1;
  let lo = -1;
  let hi = -1;
  let best = 0;
  let bestJ = -1;
  let nodes: E24Node[] = [];
  let called: number[] = [];
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E24State>> = {}): Step<E24State> =>
    record
      ? {
          anchor,
          state: {
            n,
            k,
            P,
            dp: dpT.map((row) => [...row]),
            opt: optT.map((row) => [...row]),
            t,
            mid,
            j,
            lo,
            hi,
            best,
            bestJ,
            nodes: nodes.map((x) => ({ ...x })),
            called: [...called],
            mode,
          },
          marks,
          vars: { t, mid: mid >= 0 ? mid : '', 'j thử': lo >= 0 ? `${lo}..${hi}` : '', j: j >= 0 ? j : '', best: bestJ >= 0 ? best : '', opt: bestJ >= 0 ? bestJ : '' },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  for (let i = 1; i <= n; i++) {
    prv[i] = cost(1, i);
    if (record) {
      dpT[1][i] = prv[i];
      optT[1][i] = 0;
    }
  }
  if (record) yield mk('mot-ca', `Tầng t = 1: chỉ một ca, dp[1][i] = i · (a₁ + ... + a_i).`, []);
  for (t = 2; t <= k; t++) {
    if (mode === 'thang') {
      for (mid = t; mid <= n; mid++) {
        best = Infinity;
        bestJ = -1;
        lo = t - 1;
        hi = mid - 1;
        for (j = lo; j <= hi; j++) {
          cmp++;
          const val = prv[j] + cost(j + 1, mid);
          if (val < best) {
            best = val;
            bestJ = j;
          }
          if (record)
            yield mk('thu', `Thử cắt sau việc ${j}: dp[${t - 1}][${j}] + cost(${j + 1}, ${mid}) = ${prv[j]} + ${cost(j + 1, mid)} = ${val}.`, [
              { target: `g:${t},${mid}`, role: 'dang-xet' },
              { target: `g:${t - 1},${j}`, role: 'so-sanh' },
            ]);
        }
        cur[mid] = best;
        j = -1;
        if (record) {
          dpT[t][mid] = best;
          optT[t][mid] = bestJ;
          yield mk('ghi', `Duyệt hết ${hi - lo + 1} điểm cắt: dp[${t}][${mid}] = ${best}, cắt sau việc ${bestJ}.`, [{ target: `g:${t},${mid}`, role: 'ket-qua' }]);
        }
      }
    } else {
      nodes = record ? callTree(t, n) : [];
      called = [];
      mid = -1;
      if (record) yield mk('tang', `Tầng t = ${t}: tính dp[${t}][${t}..${n}], điểm cắt j trong ${t - 1}..${n - 1}. Bắt đầu từ giữa.`, []);
      // ngăn xếp tự quản thay cho đệ quy (để generator chạy từng bước)
      const stack: [number, number, number, number][] = [[t, n, t - 1, n - 1]];
      while (stack.length) {
        const [l, r, optl, optr] = stack.pop() as [number, number, number, number];
        if (l > r) continue;
        mid = Math.floor((l + r) / 2);
        lo = optl;
        hi = Math.min(mid - 1, optr);
        best = Infinity;
        bestJ = -1;
        j = -1;
        if (record) {
          called.push(mid);
          const nd = nodes.find((x) => x.mid === mid) as E24Node;
          nd.optl = lo;
          nd.optr = hi;
          const marks: Mark[] = [{ target: `g:${t},${mid}`, role: 'dang-xet' }];
          for (let x = lo; x <= hi; x++) marks.push({ target: `g:${t - 1},${x}`, role: 'so-sanh' });
          yield mk('giua', `Đoạn i ∈ [${l}, ${r}], điểm giữa mid = ${mid}. Các điểm cắt của đoạn này nằm trong [${optl}, ${optr}], nên chỉ thử j = ${lo}..${hi} (${hi - lo + 1} giá trị).`, marks);
        }
        for (j = lo; j <= hi; j++) {
          cmp++;
          const val = prv[j] + cost(j + 1, mid);
          if (val < best) {
            best = val;
            bestJ = j;
          }
          if (record)
            yield mk('thu', `Cắt sau việc ${j}: dp[${t - 1}][${j}] + cost(${j + 1}, ${mid}) = ${prv[j]} + ${cost(j + 1, mid)} = ${val}. Tốt nhất tới giờ: j = ${bestJ}.`, [
              { target: `g:${t},${mid}`, role: 'dang-xet' },
              { target: `g:${t - 1},${j}`, role: 'so-sanh' },
            ]);
        }
        j = -1;
        cur[mid] = best;
        if (record) {
          const extra: Partial<Step<E24State>> = {};
          if (!asked && l < mid && mid < r) {
            asked = true;
            extra.ask = {
              prompt: `dp[${t}][${mid}] có điểm cắt tốt nhất j = ${bestJ}. Gọi đệ quy nửa phải i ∈ [${mid + 1}, ${r}] thì chỉ thử j trong đoạn nào?`,
              ...choices(`${bestJ}..${optr}`, [`${optl}..${bestJ}`, `${optl}..${optr}`, `${mid}..${optr}`].filter((x) => x !== `${bestJ}..${optr}`)),
              explain: `opt không giảm: i > ${mid} thì opt(i) ≥ opt(${mid}) = ${bestJ}; cận trên vẫn là ${optr}.`,
            };
          }
          dpT[t][mid] = best;
          optT[t][mid] = bestJ;
          (nodes.find((x) => x.mid === mid) as E24Node).opt = bestJ;
          yield mk(
            'ghi',
            `dp[${t}][${mid}] = ${best}, opt = ${bestJ}. Nửa trái [${l}, ${mid - 1}] thử j trong [${optl}, ${bestJ}], nửa phải [${mid + 1}, ${r}] thử j trong [${bestJ}, ${optr}].`,
            [{ target: `g:${t},${mid}`, role: 'ket-qua' }, { target: `g:${t - 1},${bestJ}`, role: 'ket-qua' }],
            extra,
          );
        }
        // đẩy nửa phải trước để nửa trái được xử lý trước, giống thứ tự đệ quy
        stack.push([mid + 1, r, bestJ, optr]);
        stack.push([l, mid - 1, optl, bestJ]);
      }
    }
    [prv, cur] = [cur, prv];
  }
  t = k;
  mid = -1;
  lo = -1;
  bestJ = -1;
  return prv[n];
}

export const LIMIT_N = 12;

export function* traceE24(input: E24Input, opts: Record<string, string> = {}): Generator<Step<E24State>, string, void> {
  const mode = (opts.mode as E24Mode) ?? 'chia-de-tri';
  const n = input.a.length;
  if (n > LIMIT_N || input.k > 5) {
    const res = runToEnd(shifts(input, 'chia-de-tri', false));
    yield {
      anchor: 'in-kq',
      state: { n: 0, k: 0, P: [], dp: [], opt: [], t: 0, mid: -1, j: -1, lo: -1, hi: -1, best: 0, bestJ: -1, nodes: [], called: [], mode },
      marks: [],
      vars: { 'chi phí nhỏ nhất': res },
      counters: {},
      message: `Bảng được vẽ khi n ≤ ${LIMIT_N} và k ≤ 5. Kết quả: ${res}.`,
    };
    return String(res);
  }
  let last: E24State | null = null;
  let counters: Step<E24State>['counters'] = {};
  const gen = shifts(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E24State;
  // truy vết các ca từ bảng opt
  const parts: string[] = [];
  let i = n;
  for (let t = input.k; t >= 1; t--) {
    const j = st.opt[t][i] as number;
    parts.push(`${j + 1}..${i}`);
    i = j;
  }
  yield {
    anchor: 'in-kq',
    state: { ...st, mid: -1, j: -1, lo: -1, hi: -1, bestJ: -1 },
    marks: [{ target: `g:${input.k},${n}`, role: 'ket-qua' }],
    vars: { 'chi phí nhỏ nhất': res },
    counters,
    message: `dp[${input.k}][${n}] = ${res}. Các ca: ${parts.reverse().join(' | ')}. Đã thử ${counters.compare ?? 0} điểm cắt${mode === 'thang' ? ' (duyệt thẳng)' : ' (chia để trị)'}.`,
  };
  return String(res);
}

const modeOpt = (mode: E24Mode) => ({ mode });

export const presetsE24: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '6 3\n4 1 3 2 5 1', options: modeOpt('chia-de-tri') },
  { label: '12 việc, 3 ca', kind: 'thuong', text: '12 3\n5 2 8 1 1 9 3 3 7 2 6 4', options: modeOpt('chia-de-tri') },
  { label: 'k = n', kind: 'bien', text: '3 3\n7 0 2', options: modeOpt('chia-de-tri') },
  { label: 'k = 1', kind: 'bien', text: '4 1\n1 2 3 4', options: modeOpt('chia-de-tri') },
  { label: 'So với duyệt thẳng', kind: 'xau-nhat', text: '12 3\n5 2 8 1 1 9 3 3 7 2 6 4', options: modeOpt('thang') },
];

export const coreE24: SimCore<E24Input, E24State> = {
  inputHelp: 'Dòng đầu n k (1 ≤ n ≤ 10^4, 1 ≤ k ≤ min(n, 20)), dòng sau n số a_i (0 ≤ a_i ≤ 10^6). Bảng được vẽ khi n ≤ 12 và k ≤ 5.',
  parse: parseE24,
  presets: presetsE24,
  options: [
    {
      id: 'mode',
      label: 'Tìm điểm cắt bằng',
      choices: [
        { value: 'chia-de-tri', label: 'Chia để trị' },
        { value: 'thang', label: 'Duyệt thẳng' },
      ],
    },
  ],
  random: () => {
    const n = randInt(6, 12);
    return `${n} ${randInt(2, 4)}\n${Array.from({ length: n }, () => randInt(0, 9)).join(' ')}`;
  },
  trace: traceE24,
};

/** Giải trọn bài CHIACA bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE24(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(shifts(p.value, 'chia-de-tri', false))}\n`;
}
