// E10: gộp đá, QHĐ trên đoạn. dp[l][r] = min_k (dp[l][k] + dp[k+1][r]) + tổng(l..r), điền theo độ dài tăng dần.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E10Input {
  a: number[];
}

export interface E10State {
  a: number[];
  /** dp[l][r], chỉ số 1..n; null là chưa tính. */
  dp: (number | null)[][];
  l: number;
  r: number;
  k: number;
  best: number | null;
  /** Các ô thuộc cây gộp tối ưu và biểu thức ngoặc (bước cuối). */
  tree: [number, number][];
  expr: string;
}

const DUMMY = { anchor: '', state: null as unknown as E10State, marks: [], vars: {}, counters: {}, message: '' } as Step<E10State>;

export function parseE10(text: string): ParseResult<E10Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng đầu cần số n.' };
  const nums = tok.map(Number);
  const bad = tok.findIndex((t, k) => !/^\d+$/.test(t) || !Number.isSafeInteger(nums[k]));
  if (bad >= 0) return { ok: false, error: `"${tok[bad]}" không phải số nguyên không âm.` };
  const n = nums[0];
  if (n < 1 || n > 300) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 300.` };
  if (tok.length !== 1 + n) return { ok: false, error: `Cần đúng ${n} số ở dòng hai, đang có ${tok.length - 1}.` };
  const a = nums.slice(1);
  const big = a.findIndex((x) => x < 1 || x > 1000000);
  if (big >= 0) return { ok: false, error: `a${big + 1} = ${a[big]}: đề cho 1 ≤ a_i ≤ 10^6.` };
  return { ok: true, value: { a } };
}

function* merge(input: E10Input, record: boolean, split?: number[][]): Generator<Step<E10State>, number, void> {
  const { a } = input;
  const n = a.length;
  const pre = new Array<number>(n + 1).fill(0);
  for (let i = 1; i <= n; i++) pre[i] = pre[i - 1] + a[i - 1];
  const dp: (number | null)[][] = Array.from({ length: n + 2 }, () => new Array<number | null>(n + 2).fill(null));
  for (let i = 1; i <= n; i++) dp[i][i] = 0;
  let l = 0;
  let r = 0;
  let k = 0;
  let best: number | null = null;
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E10State>> = {}): Step<E10State> =>
    record
      ? {
          anchor,
          state: { a, dp: dp.map((row) => [...row]), l, r, k, best, tree: [], expr: '' },
          marks,
          vars: { l, r, k: k || '', 'tốt nhất': best ?? '' },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  for (let len = 2; len <= n; len++)
    for (l = 1; l + len - 1 <= n; l++) {
      r = l + len - 1;
      best = null;
      let arg = l;
      for (k = l; k < r; k++) {
        const cand = (dp[l][k] as number) + (dp[k + 1][r] as number);
        cmp++;
        const better = best === null || cand < best;
        if (better) {
          best = cand;
          arg = k;
        }
        if (record)
          yield mk(
            'cat',
            `Cắt sau đống ${k}: gộp (${l}..${k}) tốn ${dp[l][k]}, gộp (${k + 1}..${r}) tốn ${dp[k + 1][r]}, cộng lại ${cand}.${better ? ` Tốt nhất mới: ${best}.` : ` Không hơn ${best}.`}`,
            [
              { target: `d:${l},${r}`, role: 'dang-xet' },
              { target: `d:${l},${k}`, role: 'so-sanh' },
              { target: `d:${k + 1},${r}`, role: 'so-sanh' },
            ],
          );
      }
      const sum = pre[r] - pre[l - 1];
      const val = (best as number) + sum;
      const extra: Partial<Step<E10State>> = {};
      if (record && !asked && len === 3) {
        asked = true;
        extra.ask = {
          prompt: `Đoạn ${l}..${r}: tốt nhất khi cắt là ${best}, tổng đá cả đoạn ${sum}. dp[${l}][${r}] = ?`,
          ...choices(val, [best as number, sum, val + sum].filter((x) => x !== val)),
          explain: `Lần gộp cuối luôn tốn tổng cả đoạn: ${best} + ${sum} = ${val}.`,
        };
      }
      dp[l][r] = val;
      if (split) split[l][r] = arg;
      k = 0;
      if (record) yield mk('cong', `Cộng chi phí lần gộp cuối (tổng đá đoạn ${l}..${r} = ${sum}): dp[${l}][${r}] = ${best} + ${sum} = ${val}.`, [{ target: `d:${l},${r}`, role: 'dang-xet' }], extra);
    }
  return n ? (dp[1][n] as number) : 0;
}

/** Tham lam: luôn gộp cặp kề có tổng nhỏ nhất (cặp trái nhất nếu bằng nhau). Chỉ để so sánh. */
function greedy(a: number[]): number {
  const p = [...a];
  let cost = 0;
  while (p.length > 1) {
    let bi = 0;
    for (let i = 1; i + 1 < p.length; i++) if (p[i] + p[i + 1] < p[bi] + p[bi + 1]) bi = i;
    const s = p[bi] + p[bi + 1];
    cost += s;
    p.splice(bi, 2, s);
  }
  return cost;
}

export const LIMIT = 8;

export function* traceE10(input: E10Input): Generator<Step<E10State>, string, void> {
  const n = input.a.length;
  if (n > LIMIT) {
    const res = runToEnd(merge(input, false));
    yield {
      anchor: 'in-kq',
      state: { a: [], dp: [], l: 0, r: 0, k: 0, best: null, tree: [], expr: '' },
      marks: [],
      vars: { 'chi phí': res },
      counters: {},
      message: `Bảng được vẽ khi n ≤ ${LIMIT}. Chi phí nhỏ nhất: ${res}.`,
    };
    return String(res);
  }
  const split = Array.from({ length: n + 2 }, () => new Array<number>(n + 2).fill(0));
  let last: E10State | null = null;
  let counters: Step<E10State>['counters'] = {};
  const gen = merge(input, true, split);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const tree: [number, number][] = [];
  const build = (l: number, r: number): string => {
    if (l === r) return String(input.a[l - 1]);
    tree.push([l, r]);
    const k = split[l][r];
    return `(${build(l, k)} ${build(k + 1, r)})`;
  };
  const expr = build(1, n);
  const g = greedy(input.a);
  const base: E10State = last ?? { a: input.a, dp: [[], [0, 0]], l: 0, r: 0, k: 0, best: null, tree: [], expr: '' };
  yield {
    anchor: 'in-kq',
    state: { ...base, l: 0, r: 0, k: 0, best: null, tree, expr },
    marks: tree.map(([l, r]) => ({ target: `d:${l},${r}`, role: 'ket-qua' as const })),
    vars: { 'chi phí': res },
    counters,
    message: `In dp[1][${n}] = ${res}. Thứ tự gộp: ${expr}.${n > 2 ? ` Tham lam gộp cặp kề nhỏ nhất tốn ${g}${g > res ? ', tệ hơn' : ''}.` : ''}`,
  };
  return String(res);
}

export const presetsE10: Preset[] = [
  { label: 'Năm đống', kind: 'thuong', text: '5\n4 1 3 2 5' },
  { label: 'Tham lam sai', kind: 'xau-nhat', text: '4\n3 2 2 3' },
  { label: 'Một đống', kind: 'bien', text: '1\n7' },
  { label: 'Hai đống', kind: 'bien', text: '2\n5 9' },
  { label: 'Đều nhau', kind: 'thuong', text: '6\n1 1 1 1 1 1' },
];

export const coreE10: SimCore<E10Input, E10State> = {
  inputHelp: 'Dòng đầu n; dòng hai số đá của từng đống. Bảng được vẽ khi n ≤ 8.',
  parse: parseE10,
  presets: presetsE10,
  random: () => {
    const n = randInt(4, 6);
    return `${n}\n${Array.from({ length: n }, () => randInt(1, 9)).join(' ')}`;
  },
  trace: traceE10,
};

/** Giải trọn bài GOPDA bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE10(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(merge(p.value, false))}\n`;
}
