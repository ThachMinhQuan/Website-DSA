// E2: đường đi trên lưới (phải/xuống), tổng lớn nhất. Lấp bảng dp theo hàng, rồi truy vết từ ô cuối.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E2Input {
  m: number;
  n: number;
  a: number[][];
}

export interface E2State {
  a: number[][];
  dp: (number | null)[][];
  cur: [number, number] | null;
  from: [number, number] | null; // ô cho giá trị lớn hơn của ô đang xét
  path: [number, number][]; // các ô trên đường truy vết (đã tìm được)
  dirs: string;
}

const DUMMY = { anchor: '', state: null as unknown as E2State, marks: [], vars: {}, counters: {}, message: '' } as Step<E2State>;

export function parseE2(text: string): ParseResult<E2Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2 || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu m n, sau đó m dòng, mỗi dòng n số.' };
  const m = Number(tok[0]);
  const n = Number(tok[1]);
  if (m < 1 || m > 500 || n < 1 || n > 500) return { ok: false, error: `m = ${m}, n = ${n}: đề cho 1 ≤ m, n ≤ 500.` };
  if (tok.length !== 2 + m * n) return { ok: false, error: `Cần đúng ${m * n} số sau dòng đầu, đang có ${tok.length - 2}.` };
  const v = tok.slice(2).map(Number);
  const bad = v.find((x) => Math.abs(x) > 1e9);
  if (bad !== undefined) return { ok: false, error: `${bad}: đề cho |a| ≤ 10^9.` };
  const a = Array.from({ length: m }, (_, i) => v.slice(i * n, i * n + n));
  return { ok: true, value: { m, n, a } };
}

function* solveGrid(input: E2Input, record: boolean): Generator<Step<E2State>, string, void> {
  const { m, n, a } = input;
  const dp: (number | null)[][] = Array.from({ length: m }, () => new Array<number | null>(n).fill(null));
  let cur: [number, number] | null = null;
  let from: [number, number] | null = null;
  const path: [number, number][] = [];
  let dirs = '';
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E2State>> = {}): Step<E2State> =>
    record
      ? {
          anchor,
          state: { a, dp: dp.map((r) => [...r]), cur, from, path: path.map((p) => [p[0], p[1]] as [number, number]), dirs },
          marks,
          vars: { 'ô': cur ? `(${cur[0] + 1}, ${cur[1] + 1})` : '', dp: cur ? (dp[cur[0]][cur[1]] ?? '') : '', 'đường đi': dirs },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  dp[0][0] = a[0][0];
  cur = [0, 0];
  if (record) yield mk('co-so', `dp[1][1] = a[1][1] = ${a[0][0]}: ô xuất phát chỉ có một đường.`, [{ target: 'd:0,0', role: 'dang-xet' }]);
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      if (i === 0 && j === 0) continue;
      const top = i > 0 ? (dp[i - 1][j] as number) : -Infinity;
      const left = j > 0 ? (dp[i][j - 1] as number) : -Infinity;
      if (i > 0 && j > 0) cmp++;
      const best = Math.max(top, left);
      dp[i][j] = a[i][j] + best;
      cur = [i, j];
      from = top >= left ? [i - 1, j] : [i, j - 1];
      if (record) {
        const extra: Partial<Step<E2State>> = {};
        if (!asked && i > 0 && j > 0) {
          asked = true;
          extra.ask = {
            prompt: `Ô (${i + 1}, ${j + 1}) có a = ${a[i][j]}. Ô trên có dp = ${top}, ô trái có dp = ${left}. dp ô này = ?`,
            ...choices(dp[i][j] as number, [a[i][j] + Math.min(top, left), top + left + a[i][j], best].filter((x) => x !== dp[i][j])),
            explain: `a + max(trên, trái) = ${a[i][j]} + ${best} = ${dp[i][j]}.`,
          };
        }
        const desc = i === 0 ? `hàng đầu chỉ tới được từ trái: ${a[i][j]} + ${left}` : j === 0 ? `cột đầu chỉ tới được từ trên: ${a[i][j]} + ${top}` : `${a[i][j]} + max(trên ${top}, trái ${left}) = ${a[i][j]} + ${best}`;
        const marks: Mark[] = [{ target: `d:${i},${j}`, role: 'dang-xet' }];
        if (i > 0) marks.push({ target: `d:${i - 1},${j}`, role: 'so-sanh' });
        if (j > 0) marks.push({ target: `d:${i},${j - 1}`, role: 'so-sanh' });
        yield mk('tinh', `dp[${i + 1}][${j + 1}] = ${desc} = ${dp[i][j]}.`, marks, extra);
      }
    }
  cur = null;
  from = null;
  let i = m - 1;
  let j = n - 1;
  path.push([i, j]);
  const back: string[] = [];
  while (i > 0 || j > 0) {
    const goUp = j === 0 || (i > 0 && (dp[i - 1][j] as number) >= (dp[i][j - 1] as number));
    if (goUp) {
      back.push('D');
      i--;
    } else {
      back.push('R');
      j--;
    }
    path.push([i, j]);
    dirs = [...back].reverse().join('');
    if (record)
      yield mk(
        'truy-vet',
        goUp ? `Từ ô (${i + 2}, ${j + 1}) lùi lên ô (${i + 1}, ${j + 1}) vì ô trên lớn hơn hoặc bằng: bước cuối là D (xuống).` : `Từ ô (${i + 1}, ${j + 2}) lùi sang trái ô (${i + 1}, ${j + 1}) vì ô trái lớn hơn: bước cuối là R (phải).`,
        path.map(([r, c]) => ({ target: `d:${r},${c}`, role: 'ket-qua' as const })),
      );
  }
  return `${dp[m - 1][n - 1]}\n${dirs}`;
}

export const LIMIT = 8;

export function* traceE2(input: E2Input): Generator<Step<E2State>, string, void> {
  if (input.m > LIMIT || input.n > LIMIT) {
    const res = runToEnd(solveGrid(input, false));
    const [sum, p] = res.split('\n');
    yield {
      anchor: 'in-kq',
      state: { a: [], dp: [], cur: null, from: null, path: [], dirs: p },
      marks: [],
      vars: { 'tổng': sum },
      counters: {},
      message: `Bảng được vẽ khi m, n ≤ ${LIMIT}. Tổng lớn nhất ${sum}; đường đi dài ${p.length} bước${p.length <= 60 ? `: ${p}` : ''}.`,
    };
    return res;
  }
  let last: E2State | null = null;
  let counters: Step<E2State>['counters'] = {};
  const gen = solveGrid(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E2State;
  const [sum] = res.split('\n');
  yield {
    anchor: 'in-kq',
    state: { ...st, cur: null },
    marks: st.path.map(([r, c]) => ({ target: `d:${r},${c}`, role: 'ket-qua' as const })),
    vars: { 'tổng': sum, 'đường đi': st.dirs || '(rỗng)' },
    counters,
    message: `In tổng ${sum} và đường đi ${st.dirs || '(rỗng: lưới 1×1)'}. Đường đi đọc ngược lại so với lúc truy vết.`,
  };
  return res;
}

export const presetsE2: Preset[] = [
  { label: 'Lưới 3×4', kind: 'thuong', text: '3 4\n1 3 -2 4\n2 -5 6 1\n-1 2 3 1' },
  { label: 'Một hàng', kind: 'bien', text: '1 5\n3 -1 4 -1 5' },
  { label: 'Lưới 1×1', kind: 'bien', text: '1 1\n-7' },
  { label: 'Toàn số âm', kind: 'bien', text: '3 3\n-1 -2 -3\n-4 -5 -6\n-7 -8 -9' },
  { label: 'Bẫy tham lam', kind: 'xau-nhat', text: '4 4\n0 5 1 1\n1 1 1 1\n9 9 9 9\n1 1 1 0' },
];

export const coreE2: SimCore<E2Input, E2State> = {
  inputHelp: 'Dòng đầu m n (1 ≤ m, n ≤ 500), sau đó m dòng, mỗi dòng n số (|a| ≤ 10^9). Bảng vẽ khi m, n ≤ 8.',
  parse: parseE2,
  presets: presetsE2,
  random: () => {
    const m = randInt(3, 5);
    const n = randInt(3, 6);
    return `${m} ${n}\n${Array.from({ length: m }, () => Array.from({ length: n }, () => randInt(-5, 9)).join(' ')).join('\n')}`;
  },
  trace: traceE2,
};

/** Giải trọn bài LUOI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE2(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(solveGrid(p.value, false))}\n`;
}
