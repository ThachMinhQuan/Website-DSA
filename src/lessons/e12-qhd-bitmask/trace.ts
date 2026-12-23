// E12: người du lịch bằng QHĐ bitmask. dp[mask][j] = đường ngắn nhất từ 0 đi đúng tập mask, dừng ở j.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E12Input {
  n: number;
  c: number[][];
}

export interface E12State {
  n: number;
  c: number[][];
  /** dp[mask][j], null là vô cực / chưa tính. */
  dp: (number | null)[][];
  mask: number;
  j: number;
  /** Cạnh i -> j đang xét (i = -1 nếu không có). */
  from: number;
  /** Các cạnh của hành trình đã truy vết (chỉ số thành phố 0..n-1). */
  tour: [number, number][];
}

const DUMMY = { anchor: '', state: null as unknown as E12State, marks: [], vars: {}, counters: {}, message: '' } as Step<E12State>;

export function parseE12(text: string): ParseResult<E12Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng đầu cần số n.' };
  const nums = tok.map(Number);
  const bad = tok.findIndex((t, k) => !/^\d+$/.test(t) || !Number.isSafeInteger(nums[k]));
  if (bad >= 0) return { ok: false, error: `"${tok[bad]}" không phải số nguyên không âm.` };
  const n = nums[0];
  if (n < 2 || n > 16) return { ok: false, error: `n = ${n}: đề cho 2 ≤ n ≤ 16.` };
  if (tok.length !== 1 + n * n) return { ok: false, error: `Cần ma trận ${n}×${n} (${n * n} số), đang có ${tok.length - 1}.` };
  const c = Array.from({ length: n }, (_, i) => nums.slice(1 + i * n, 1 + (i + 1) * n));
  for (let i = 0; i < n; i++) {
    if (c[i][i] !== 0) return { ok: false, error: `c[${i + 1}][${i + 1}] = ${c[i][i]}: đường chéo phải bằng 0.` };
    for (let j = 0; j < n; j++) {
      if (c[i][j] !== c[j][i]) return { ok: false, error: `c[${i + 1}][${j + 1}] ≠ c[${j + 1}][${i + 1}]: đường đi hai chiều nên ma trận phải đối xứng.` };
      if (i !== j && (c[i][j] < 1 || c[i][j] > 1000000)) return { ok: false, error: `c[${i + 1}][${j + 1}] = ${c[i][j]}: đề cho 1 ≤ c ≤ 10^6.` };
    }
  }
  return { ok: true, value: { n, c } };
}

/** Tập thành phố của mask, đánh số từ 1. */
export function setText(mask: number, n: number): string {
  const xs: number[] = [];
  for (let i = 0; i < n; i++) if ((mask >> i) & 1) xs.push(i + 1);
  return `{${xs.join(',')}}`;
}

function* tsp(input: E12Input, record: boolean): Generator<Step<E12State>, [number, number[]], void> {
  const { n, c } = input;
  const INF = Number.MAX_SAFE_INTEGER;
  const full = (1 << n) - 1;
  const dp: number[][] = Array.from({ length: 1 << n }, () => new Array<number>(n).fill(INF));
  let mask = 1;
  let j = 0;
  let from = -1;
  let tour: [number, number][] = [];
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E12State>> = {}): Step<E12State> =>
    record
      ? {
          anchor,
          state: { n, c, dp: dp.map((r) => r.map((v) => (v === INF ? null : v))), mask, j, from, tour: [...tour] },
          marks,
          vars: { mask: setText(mask, n), j: j + 1, dp: dp[mask][j] === INF ? '∞' : dp[mask][j] },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  dp[1][0] = 0;
  if (record) yield mk('co-so', 'Bắt đầu ở thành phố 1, mới đi tập {1}: dp[{1}][1] = 0. Mọi ô khác là vô cực.', [{ target: `d:1,0`, role: 'dang-xet' }]);
  for (mask = 3; mask <= full; mask += 2)
    for (j = 1; j < n; j++) {
      if (!((mask >> j) & 1)) continue;
      const prev = mask ^ (1 << j);
      let best = INF;
      let arg = -1;
      const parts: string[] = [];
      const marks: Mark[] = [{ target: `d:${mask},${j}`, role: 'dang-xet' }];
      for (let i = 0; i < n; i++) {
        if (!((prev >> i) & 1) || dp[prev][i] === INF) continue;
        cmp++;
        const cand = dp[prev][i] + c[i][j];
        parts.push(`từ ${i + 1}: ${dp[prev][i]} + ${c[i][j]} = ${cand}`);
        marks.push({ target: `d:${prev},${i}`, role: 'so-sanh' });
        if (cand < best) {
          best = cand;
          arg = i;
        }
      }
      const extra: Partial<Step<E12State>> = {};
      if (record && !asked && parts.length >= 2) {
        asked = true;
        const others = [...new Set(parts.map((p) => Number(p.split('= ')[1])))].filter((x) => x !== best);
        extra.ask = {
          prompt: `Đã đi ${setText(mask, n)}, đang ở ${j + 1}. Thành phố ngay trước có thể là ${parts.map((p) => p.split(':')[0].slice(3)).join(', ')}. dp = ?`,
          ...choices(best, others.length ? others : [best + 1, best + 2]),
          explain: `${parts.join('; ')}. Lấy nhỏ nhất: ${best}.`,
        };
      }
      dp[mask][j] = best;
      from = arg;
      if (record) yield mk('chuyen', `dp[${setText(mask, n)}][${j + 1}]: ${parts.join('; ')}. Nhỏ nhất ${best} (đi từ ${arg + 1}).`, marks, extra);
      from = -1;
    }
  mask = full;
  let ans = INF;
  let last = 0;
  for (j = 1; j < n; j++) {
    const cand = dp[full][j] + c[j][0];
    cmp++;
    const better = cand < ans;
    if (better) {
      ans = cand;
      last = j;
    }
    from = -1;
    if (record) yield mk('ve', `Đã đi hết, đứng ở ${j + 1} rồi về 1: ${dp[full][j]} + ${c[j][0]} = ${cand}.${better ? ' Tốt nhất mới.' : ''}`, [{ target: `d:${full},${j}`, role: 'dang-xet' }]);
  }
  const path: number[] = [];
  mask = full;
  j = last;
  tour = [[last, 0]];
  while (j !== 0) {
    path.push(j);
    const prev = mask ^ (1 << j);
    let pick = -1;
    for (let i = 0; i < n; i++)
      if ((prev >> i) & 1 && dp[prev][i] !== INF && dp[prev][i] + c[i][j] === dp[mask][j]) {
        pick = i;
        break;
      }
    tour.push([pick, j]);
    if (record) yield mk('truy-vet', `dp[${setText(mask, n)}][${j + 1}] = ${dp[mask][j]} đến từ thành phố ${pick + 1}: ${dp[prev][pick]} + ${c[pick][j]}. Lùi về (${setText(prev, n)}, ${pick + 1}).`, [{ target: `d:${mask},${j}`, role: 'ket-qua' }, { target: `d:${prev},${pick}`, role: 'so-sanh' }]);
    mask = prev;
    j = pick;
  }
  return [ans, [0, ...path.reverse(), 0]];
}

/** Tham lam láng giềng gần nhất, chỉ để so sánh. */
function nearest(input: E12Input): number {
  const { n, c } = input;
  const seen = new Array<boolean>(n).fill(false);
  seen[0] = true;
  let cur = 0;
  let cost = 0;
  for (let k = 1; k < n; k++) {
    let nx = -1;
    for (let v = 0; v < n; v++) if (!seen[v] && (nx < 0 || c[cur][v] < c[cur][nx])) nx = v;
    cost += c[cur][nx];
    seen[nx] = true;
    cur = nx;
  }
  return cost + c[cur][0];
}

export const LIMIT = 5;

export function* traceE12(input: E12Input): Generator<Step<E12State>, string, void> {
  if (input.n > LIMIT) {
    const [ans, order] = runToEnd(tsp(input, false));
    yield {
      anchor: 'in-kq',
      state: { n: 0, c: [], dp: [], mask: 0, j: 0, from: -1, tour: [] },
      marks: [],
      vars: { 'ngắn nhất': ans },
      counters: {},
      message: `Bảng được vẽ khi n ≤ ${LIMIT}. Đường ngắn nhất ${ans}: ${order.map((v) => v + 1).join(' → ')}.`,
    };
    return `${ans}\n${order.map((v) => v + 1).join(' ')}`;
  }
  let last: E12State | null = null;
  let counters: Step<E12State>['counters'] = {};
  const gen = tsp(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const [ans, order] = it.value;
  const st = last as E12State;
  const tour: [number, number][] = [];
  for (let k = 0; k + 1 < order.length; k++) tour.push([order[k], order[k + 1]]);
  const g = nearest(input);
  const marks: Mark[] = [];
  let m = 0;
  for (let k = 0; k + 1 < order.length; k++) {
    m |= 1 << order[k];
    marks.push({ target: `d:${m},${order[k]}`, role: 'ket-qua' });
  }
  yield {
    anchor: 'in-kq',
    state: { ...st, mask: (1 << input.n) - 1, j: 0, from: -1, tour },
    marks,
    vars: { 'ngắn nhất': ans },
    counters,
    message: `In ${ans} và hành trình ${order.map((v) => v + 1).join(' → ')}.${g > ans ? ` Tham lam "đi tới thành phố gần nhất" tốn ${g}, dài hơn.` : ''}`,
  };
  return `${ans}\n${order.map((v) => v + 1).join(' ')}`;
}

export const presetsE12: Preset[] = [
  { label: 'Bốn thành phố', kind: 'thuong', text: '4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0' },
  { label: 'Tham lam sai', kind: 'xau-nhat', text: '4\n0 1 2 100\n1 0 1 10\n2 1 0 1\n100 10 1 0' },
  { label: 'Hai thành phố', kind: 'bien', text: '2\n0 7\n7 0' },
  { label: 'Đều nhau', kind: 'bien', text: '4\n0 5 5 5\n5 0 5 5\n5 5 0 5\n5 5 5 0' },
  { label: 'Năm thành phố', kind: 'thuong', text: '5\n0 3 4 2 7\n3 0 4 6 3\n4 4 0 5 8\n2 6 5 0 6\n7 3 8 6 0' },
];

export const coreE12: SimCore<E12Input, E12State> = {
  inputHelp: 'Dòng đầu n; n dòng sau là ma trận khoảng cách đối xứng, đường chéo 0. Bảng được vẽ khi n ≤ 5.',
  parse: parseE12,
  presets: presetsE12,
  random: () => {
    const n = randInt(4, 5);
    const c = Array.from({ length: n }, () => new Array<number>(n).fill(0));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c[i][j] = c[j][i] = randInt(1, 9);
    return `${n}\n${c.map((r) => r.join(' ')).join('\n')}`;
  },
  trace: traceE12,
};

/** Giải trọn bài DULICH bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE12(text);
  if (!p.ok) throw new Error(p.error);
  const [ans, order] = runToEnd(tsp(p.value, false));
  return `${ans}\n${order.map((v) => v + 1).join(' ')}\n`;
}
