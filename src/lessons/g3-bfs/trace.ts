// G3: BFS từ s trên đồ thị vô hướng: khoảng cách và số đường đi ngắn nhất (mod 10^9 + 7).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G3Input = GraphInput;

export interface G3State {
  n: number;
  s: number;
  edges: GEdge[];
  dist: number[];
  cnt: number[];
  queue: number[];
  done: boolean[];
}

export const SPEC: GraphSpec = { directed: false, weighted: false, maxN: 200000, maxM: 200000, extra: ['s'] };
export const LIMIT_N = 12;
export const LIMIT_M = 24;
const MOD = 1000000007;

const DUMMY = { anchor: '', state: null as unknown as G3State, marks: [], vars: {}, counters: {}, message: '' } as Step<G3State>;

function* run(input: G3Input, record: boolean): Generator<Step<G3State>, string, void> {
  const { n, edges } = input;
  const s = input.extra[0];
  const adj: [number, number][][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => {
    adj[e.u].push([e.v, k]);
    adj[e.v].push([e.u, k]);
  });
  const dist = new Array<number>(n + 1).fill(-1);
  // luôn lấy dư nên cnt < 10^9 + 7, tổng hai số vẫn nhỏ hơn 2^53
  const cnt = new Array<number>(n + 1).fill(0);
  const done = new Array<boolean>(n + 1).fill(false);
  const parentEdge = new Array<number>(n + 1).fill(-1);
  const queue: number[] = [];
  let head = 0;
  let asked = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number }, vars: Record<string, string | number>, extra: Partial<Step<G3State>> = {}): Step<G3State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    for (let x = 1; x <= n; x++) {
      if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (x === cur.u) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (done[x]) marks.push({ target: `node:${x}`, role: 'da-chot' });
    }
    for (let x = 1; x <= n; x++) if (parentEdge[x] >= 0 && parentEdge[x] !== cur.e) marks.push({ target: `edge:${parentEdge[x]}`, role: 'da-chot' });
    if (cur.e !== undefined) marks.push({ target: `edge:${cur.e}`, role: 'dang-xet' });
    return { anchor, state: { n, s, edges, dist: [...dist], cnt: [...cnt], queue: queue.slice(head), done: [...done] }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  dist[s] = 0;
  cnt[s] = 1;
  queue.push(s);
  if (record) yield mk('khoi-tao', `dist[${s}] = 0, có đúng 1 cách ở ngay tại ${s}. Đưa ${s} vào hàng đợi; mọi đỉnh khác dist = −1 (chưa biết).`, { u: s }, { s });
  while (head < queue.length) {
    const u = queue[head++];
    done[u] = true;
    counters.visit++;
    if (record) yield mk('lay', `Lấy ${u} ở đầu hàng đợi (lớp ${dist[u]}, ${cnt[u]} cách). Xét các đỉnh kề của ${u}.`, { u }, { u, [`dist[${u}]`]: dist[u], [`cnt[${u}]`]: cnt[u] });
    for (const [v, k] of adj[u]) {
      counters.compare++;
      if (dist[v] === -1) {
        dist[v] = dist[u] + 1;
        cnt[v] = cnt[u];
        parentEdge[v] = k;
        queue.push(v);
        if (record) yield mk('moi', `${v} chưa có khoảng cách: lần đầu chạm tới qua ${u}. dist[${v}] = ${dist[v]}, cnt[${v}] = cnt[${u}] = ${cnt[v]}, đưa ${v} vào cuối hàng đợi.`, { u, v, e: k }, { v, [`dist[${v}]`]: dist[v], [`cnt[${v}]`]: cnt[v] });
      } else if (dist[v] === dist[u] + 1) {
        const before = cnt[v];
        cnt[v] = (cnt[v] + cnt[u]) % MOD;
        let extra: Partial<Step<G3State>> = {};
        if (record && !asked) {
          asked = true;
          extra = {
            ask: {
              prompt: `${v} đã ở lớp ${dist[v]} = lớp của ${u} cộng 1, đang có cnt[${v}] = ${before}; cnt[${u}] = ${cnt[u]}. Sau cạnh ${u} – ${v}, cnt[${v}] bằng bao nhiêu?`,
              ...choices(String(cnt[v]), [...new Set([String(before > cnt[u] ? before : cnt[u]), String(before + 1)])].filter((w) => w !== String(cnt[v]))),
              explain: `Mỗi đường ngắn nhất tới ${u}, nối thêm cạnh ${u} – ${v}, là một đường ngắn nhất mới tới ${v}: cộng thêm cnt[${u}] = ${cnt[u]}.`,
            },
          };
        }
        if (record) yield mk('them-cach', `${v} đã ở lớp ${dist[v]} = ${dist[u]} + 1: thêm một nhóm đường ngắn nhất đi qua ${u}. cnt[${v}] = ${before} + ${cnt[u]} = ${cnt[v]}.`, { u, v, e: k }, { v, [`cnt[${v}]`]: cnt[v] }, extra);
      }
    }
  }
  const lines: string[] = [];
  for (let v = 1; v <= n; v++) lines.push(`${dist[v]} ${cnt[v]}`);
  if (record) yield mk('in', `Hàng đợi rỗng. Đỉnh không tới được giữ dist = −1, cnt = 0.`, {}, { 'tới được': dist.slice(1).filter((d) => d >= 0).length });
  return lines.join('\n');
}

export const parseG3 = (text: string): ParseResult<G3Input> => parseGraph(text, SPEC);

export function* traceG3(input: G3Input): Generator<Step<G3State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, s: 0, edges: [], dist: [], cnt: [], queue: [], done: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG3: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 7 1\n1 2\n1 3\n2 4\n3 4\n4 5\n2 3\n4 6',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 220, y: 90 }, 3: { x: 220, y: 310 }, 4: { x: 370, y: 200 }, 5: { x: 540, y: 110 }, 6: { x: 540, y: 300 } },
  },
  {
    label: 'Lưới 3 × 3',
    kind: 'thuong',
    text: '9 12 1\n1 2\n2 3\n4 5\n5 6\n7 8\n8 9\n1 4\n4 7\n2 5\n5 8\n3 6\n6 9',
    pos: { 1: { x: 170, y: 70 }, 2: { x: 320, y: 70 }, 3: { x: 470, y: 70 }, 4: { x: 170, y: 200 }, 5: { x: 320, y: 200 }, 6: { x: 470, y: 200 }, 7: { x: 170, y: 330 }, 8: { x: 320, y: 330 }, 9: { x: 470, y: 330 } },
  },
  {
    label: 'Có đỉnh không tới được',
    kind: 'bien',
    text: '5 3 2\n1 2\n2 3\n4 5',
    pos: { 1: { x: 120, y: 120 }, 2: { x: 300, y: 120 }, 3: { x: 480, y: 120 }, 4: { x: 200, y: 310 }, 5: { x: 420, y: 310 } },
  },
  { label: 'Một đỉnh', kind: 'bien', text: '1 0 1' },
  {
    label: 'Các lớp nối đầy đủ',
    kind: 'xau-nhat',
    text: '8 13 1\n1 2\n1 3\n2 4\n2 5\n3 4\n3 5\n4 6\n4 7\n5 6\n5 7\n6 8\n7 8\n2 3',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 190, y: 100 }, 3: { x: 190, y: 300 }, 4: { x: 320, y: 100 }, 5: { x: 320, y: 300 }, 6: { x: 450, y: 100 }, 7: { x: 450, y: 300 }, 8: { x: 580, y: 200 } },
  },
];

export const coreG3: SimCore<G3Input, G3State> = {
  inputHelp: 'Dòng đầu n m s (n, m ≤ 2·10^5). m dòng sau, mỗi dòng một cạnh vô hướng u v (không khuyên, không cạnh lặp). Hình được vẽ khi n ≤ 12 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseG3,
  presets: presetsG3,
  random: () => {
    const n = randInt(5, 9);
    const es = randomEdges(n, randInt(n, n + 4), false, randInt);
    return `${n} ${es.length} 1\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG3,
};

/** Giải trọn bài TINDON bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG3(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
