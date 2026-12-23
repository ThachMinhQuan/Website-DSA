// G6: BFS tô hai màu; cạnh cùng màu thì leo theo cha tới tổ tiên chung để lấy chu trình lẻ.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G6Input = GraphInput;

export interface G6State {
  n: number;
  edges: GEdge[];
  col: number[];
  queue: number[];
  cycle: number[];
}

export const SPEC: GraphSpec = { directed: false, weighted: false, maxN: 200000, maxM: 200000 };
export const LIMIT_N = 12;
export const LIMIT_M = 24;

const DUMMY = { anchor: '', state: null as unknown as G6State, marks: [], vars: {}, counters: {}, message: '' } as Step<G6State>;

function* run(input: G6Input, record: boolean): Generator<Step<G6State>, string, void> {
  const { n, edges } = input;
  const adj: [number, number][][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => {
    adj[e.u].push([e.v, k]);
    adj[e.v].push([e.u, k]);
  });
  const edgeId = new Map<number, number>();
  edges.forEach((e, k) => edgeId.set(Math.min(e.u, e.v) * (n + 1) + Math.max(e.u, e.v), k));
  const eid = (a: number, b: number) => edgeId.get(Math.min(a, b) * (n + 1) + Math.max(a, b)) as number;
  const col = new Array<number>(n + 1).fill(0);
  const par = new Array<number>(n + 1).fill(0);
  let queue: number[] = [];
  let head = 0;
  let cycle: number[] = [];
  let bu = 0;
  let bv = 0;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number; hot?: number[]; hotEdges?: number[] }, vars: Record<string, string | number>, extra: Partial<Step<G6State>> = {}): Step<G6State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    const hot = new Set(cur.hot ?? []);
    for (let x = 1; x <= n; x++) {
      if (hot.has(x)) marks.push({ target: `node:${x}`, role: 'ket-qua' });
      else if (x === cur.u) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (col[x] === 1) marks.push({ target: `node:${x}`, role: 'da-chot' });
      else if (col[x] === 2) marks.push({ target: `node:${x}`, role: 'so-sanh' });
    }
    for (let x = 1; x <= n; x++) if (par[x]) marks.push({ target: `edge:${eid(x, par[x])}`, role: 'da-chot' });
    for (const k of cur.hotEdges ?? []) marks.push({ target: `edge:${k}`, role: 'ket-qua' });
    if (cur.e !== undefined) marks.push({ target: `edge:${cur.e}`, role: bu ? 'ket-qua' : 'dang-xet' });
    return { anchor, state: { n, edges, col: [...col], queue: queue.slice(head), cycle: [...cycle] }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  for (let s = 1; s <= n && !bu; s++) {
    if (col[s]) continue;
    col[s] = 1;
    queue = [s];
    head = 0;
    if (record) yield mk('goc', `${s} chưa có đội: bắt đầu một nhóm mới, xếp ${s} vào đội 1.`, { u: s }, { s });
    while (head < queue.length && !bu) {
      const u = queue[head++];
      counters.visit++;
      if (record) yield mk('lay', `Lấy ${u} (đội ${col[u]}) ra khỏi hàng đợi; mọi người ghét ${u} phải sang đội ${3 - col[u]}.`, { u }, { u, 'đội': col[u] });
      for (const [v, k] of adj[u]) {
        counters.compare++;
        if (!col[v]) {
          col[v] = 3 - col[u];
          par[v] = u;
          queue.push(v);
          if (record) yield mk('to', `${v} chưa có đội: xếp vào đội ${col[v]} (khác ${u}), đưa vào hàng đợi.`, { u, v, e: k }, { v, 'đội': col[v] });
        } else if (col[v] === col[u]) {
          bu = u;
          bv = v;
          if (record)
            yield mk(
              'xung-dot',
              `${u} và ${v} ghét nhau nhưng đều đã ở đội ${col[u]}: không thể chia. Tìm chu trình lẻ làm bằng chứng.`,
              { u, v, e: k, hot: [u, v] },
              { u, v },
              {
                ask: {
                  prompt: `Cạnh ${u} – ${v} nối hai người cùng đội ${col[u]}. Có thể đổi đội của ${v} để sửa không?`,
                  ...choices('không: màu của cả nhóm đã bị ép theo đường đi từ đỉnh gốc', ['có, đổi v sang đội kia là xong', 'có, nếu đổi cả u lẫn v']),
                  explain: `Trong BFS, màu của mỗi đỉnh bị ép theo tính chẵn lẻ của khoảng cách tới gốc. ${u} và ${v} cùng tầng, nên hai đường từ gốc cùng cạnh ${u} – ${v} khép thành một chu trình lẻ: không cách chia nào làm được.`,
                },
              },
            );
          break;
        }
      }
    }
  }
  if (!bu) {
    if (record) yield mk('in-mau', `Không có cạnh nào nối hai người cùng đội: chia được. In đội của từng người.`, {}, { 'đội 1': col.filter((c) => c === 1).length, 'đội 2': col.filter((c) => c === 2).length });
    return `YES\n${col.slice(1).join(' ')}`;
  }
  const a: number[] = [];
  const b: number[] = [];
  let x = bu;
  let y = bv;
  const hotEdges = [eid(bu, bv)];
  while (x !== y) {
    a.push(x);
    b.push(y);
    hotEdges.push(eid(x, par[x]), eid(y, par[y]));
    x = par[x];
    y = par[y];
    if (record) yield mk('leo', `Leo cả hai phía lên cha: tới ${x} và ${y}${x === y ? ` — gặp nhau ở ${x}` : ''}.`, { hot: [...a, ...b, x, y], hotEdges }, { 'bên trái': x, 'bên phải': y });
  }
  a.push(x);
  for (let i = b.length - 1; i >= 0; i--) a.push(b[i]);
  cycle = a;
  if (record) yield mk('in-chu-trinh', `Chu trình lẻ ${a.length} đỉnh: ${a.join(' → ')} → ${a[0]}.`, { hot: a, hotEdges }, { 'độ dài': a.length });
  return `NO\n${a.length}\n${a.join(' ')}`;
}

export const parseG6 = (text: string): ParseResult<G6Input> => parseGraph(text, SPEC);

export function* traceG6(input: G6Input): Generator<Step<G6State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in-mau', state: { n: 0, edges: [], col: [], queue: [], cycle: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG6: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 7\n1 2\n2 3\n3 4\n4 1\n4 5\n5 6\n6 4',
    pos: { 1: { x: 90, y: 70 }, 2: { x: 270, y: 70 }, 3: { x: 270, y: 210 }, 4: { x: 90, y: 210 }, 5: { x: 210, y: 350 }, 6: { x: 440, y: 320 } },
  },
  {
    label: 'Chia được',
    kind: 'thuong',
    text: '7 7\n1 2\n1 4\n2 3\n3 4\n4 5\n5 6\n6 7',
    pos: { 1: { x: 80, y: 120 }, 2: { x: 220, y: 60 }, 3: { x: 340, y: 140 }, 4: { x: 220, y: 230 }, 5: { x: 330, y: 340 }, 6: { x: 470, y: 300 }, 7: { x: 580, y: 200 } },
  },
  { label: 'Không ai ghét ai', kind: 'bien', text: '3 0' },
  {
    label: 'Tam giác',
    kind: 'bien',
    text: '3 3\n1 2\n2 3\n3 1',
    pos: { 1: { x: 320, y: 70 }, 2: { x: 160, y: 320 }, 3: { x: 480, y: 320 } },
  },
  {
    label: 'Vòng lẻ dài',
    kind: 'xau-nhat',
    text: '9 9\n1 2\n2 3\n3 4\n4 5\n5 6\n6 7\n7 8\n8 9\n9 1',
  },
];

export const coreG6: SimCore<G6Input, G6State> = {
  inputHelp: 'Dòng đầu n m (≤ 2·10^5). m dòng sau, mỗi dòng một cặp u v ghét nhau (cạnh vô hướng, không khuyên, không lặp). Hình được vẽ khi n ≤ 12 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseG6,
  presets: presetsG6,
  random: () => {
    const n = randInt(5, 9);
    const es = randomEdges(n, randInt(n - 1, n + 3), false, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG6,
};

/** Giải trọn bài CHIADOI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG6(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
