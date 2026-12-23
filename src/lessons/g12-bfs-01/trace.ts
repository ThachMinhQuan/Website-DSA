// G12: BFS 0-1 với deque. Cạnh 0 vào đầu, cạnh 1 vào cuối; một đỉnh có thể bị lấy ra nhiều lần (bản cũ vô hại).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G12Input = GraphInput;

export interface G12State {
  n: number;
  edges: GEdge[];
  dist: number[];
  dq: [number, number][];
  s: number;
}

export const SPEC: GraphSpec = { directed: false, weighted: true, wMax: 1, maxN: 200000, maxM: 200000, extra: ['s'] };
export const LIMIT_N = 12;
export const LIMIT_M = 24;
const INF = Number.MAX_SAFE_INTEGER;

const DUMMY = { anchor: '', state: null as unknown as G12State, marks: [], vars: {}, counters: {}, message: '' } as Step<G12State>;

function* run(input: G12Input, record: boolean): Generator<Step<G12State>, string, void> {
  const { n, edges } = input;
  const s = input.extra[0];
  const adj: [number, number, number][][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => {
    adj[e.u].push([e.v, e.w, k]);
    adj[e.v].push([e.u, e.w, k]);
  });
  const dist = new Array<number>(n + 1).fill(INF);
  const parEdge = new Array<number>(n + 1).fill(-1);
  const popped = new Array<boolean>(n + 1).fill(false);
  // phần tử deque kèm khoảng cách lúc đẩy, để thấy hai mức d và d + 1
  const dq: [number, number][] = [];
  let askedFront = false;
  let askedStale = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number }, vars: Record<string, string | number>, extra: Partial<Step<G12State>> = {}): Step<G12State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    const inDq = new Set(dq.map(([x]) => x));
    for (let x = 1; x <= n; x++) {
      if (x === cur.u) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (popped[x]) marks.push({ target: `node:${x}`, role: 'da-chot' });
      else if (inDq.has(x)) marks.push({ target: `node:${x}`, role: 'so-sanh' });
    }
    for (let x = 1; x <= n; x++) if (parEdge[x] >= 0 && parEdge[x] !== cur.e) marks.push({ target: `edge:${parEdge[x]}`, role: 'da-chot' });
    if (cur.e !== undefined) marks.push({ target: `edge:${cur.e}`, role: 'dang-xet' });
    return { anchor, state: { n, edges, dist: dist.map((d) => (d === INF ? -1 : d)), dq: dq.map(([a, b]) => [a, b]), s }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  dist[s] = 0;
  dq.push([s, 0]);
  if (record) yield mk('goc', `Xuất phát từ ${s}: dist[${s}] = 0, đẩy ${s} vào deque.`, { u: s }, { u: s, 'dist[u]': 0 });
  while (dq.length) {
    const [u, du0] = dq.shift() as [number, number];
    counters.visit++;
    const stale = du0 > dist[u];
    let extra: Partial<Step<G12State>> = {};
    if (record && stale && !askedStale) {
      askedStale = true;
      extra = {
        ask: {
          prompt: `Lấy ra ${u} với khoảng cách lúc đẩy là ${du0}, nhưng dist[${u}] hiện đã là ${dist[u]}. Có sai không?`,
          ...choices('không sai: đây là bản cũ, giãn lại cũng không cải thiện được gì', ['sai: phải xoá bản cũ khỏi deque', 'sai: dist phải tăng lại thành ' + du0]),
          explain: `${u} từng được đẩy với ${du0}, sau đó tìm được đường rẻ hơn (${dist[u]}) và được đẩy lại vào đầu. Bản cũ vẫn nằm trong deque; lấy ra thì giãn bằng dist[${u}] = ${dist[u]} hiện tại, không cạnh nào cải thiện thêm.`,
        },
      };
    }
    if (record) yield mk('lay', stale ? `Lấy ${u} ở đầu deque (bản cũ, đẩy lúc dist = ${du0}; nay dist[${u}] = ${dist[u]}).` : `Lấy ${u} ở đầu deque: dist[${u}] = ${dist[u]} đã là nhỏ nhất.`, { u }, { u, 'dist[u]': dist[u] }, extra);
    popped[u] = true;
    for (const [v, w, k] of adj[u]) {
      counters.compare++;
      if (dist[u] + w < dist[v]) {
        const old = dist[v];
        dist[v] = dist[u] + w;
        parEdge[v] = k;
        let ex: Partial<Step<G12State>> = {};
        if (record && w === 0 && !askedFront) {
          askedFront = true;
          ex = {
            ask: {
              prompt: `Cạnh ${u} – ${v} miễn phí: dist[${v}] = ${dist[v]} = dist[${u}]. Đẩy ${v} vào đầu hay cuối deque?`,
              ...choices('đầu', ['cuối', 'không cần đẩy']),
              explain: `dist[${v}] bằng dist[${u}], là mức nhỏ nhất đang có trong deque, nên phải được lấy ra trước các đỉnh mức ${dist[u] + 1} ở phía sau.`,
            },
          };
        }
        if (w === 0) dq.unshift([v, dist[v]]);
        else dq.push([v, dist[v]]);
        if (record) yield mk(w === 0 ? 'dau' : 'cuoi', `Cạnh ${u} – ${v} phí ${w}: dist[${v}] ${old === INF ? '∞' : old} → ${dist[v]}. ${w === 0 ? `Cùng mức với ${u}: đẩy vào ĐẦU deque.` : `Mức sau: đẩy vào CUỐI deque.`}`, { u, v, e: k }, { u, v, w, 'dist[v]': dist[v] }, ex);
      }
    }
  }
  const res = [];
  for (let v = 1; v <= n; v++) res.push(dist[v] === INF ? -1 : dist[v]);
  if (record) yield mk('in', `Deque rỗng. Khoảng cách: ${res.join(' ')} (−1 là không tới được).`, {}, {});
  return res.join(' ');
}

export const parseG12 = (text: string): ParseResult<G12Input> => parseGraph(text, SPEC);

export function* traceG12(input: G12Input): Generator<Step<G12State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], dist: [], dq: [], s: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG12: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 7 1\n1 2 1\n1 3 0\n3 4 1\n2 4 0\n4 5 0\n3 5 1\n5 6 1',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 220, y: 70 }, 3: { x: 220, y: 330 }, 4: { x: 370, y: 200 }, 5: { x: 470, y: 330 }, 6: { x: 590, y: 200 } },
  },
  {
    label: 'Đường miễn phí vòng xa',
    kind: 'thuong',
    text: '5 5 1\n1 5 1\n1 2 0\n2 3 0\n3 4 0\n4 5 0',
    pos: { 1: { x: 80, y: 300 }, 2: { x: 160, y: 90 }, 3: { x: 330, y: 50 }, 4: { x: 500, y: 90 }, 5: { x: 570, y: 300 } },
  },
  { label: 'Không tới được', kind: 'bien', text: '4 1 2\n1 2 1' },
  {
    label: 'Toàn miễn phí',
    kind: 'bien',
    text: '4 3 1\n1 2 0\n2 3 0\n3 4 0',
    pos: { 1: { x: 90, y: 200 }, 2: { x: 250, y: 200 }, 3: { x: 410, y: 200 }, 4: { x: 570, y: 200 } },
  },
  {
    label: 'Lấy ra bản cũ',
    kind: 'xau-nhat',
    text: '6 7 1\n1 2 1\n1 3 1\n1 4 0\n4 3 0\n3 5 1\n2 5 0\n5 6 0',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 230, y: 70 }, 3: { x: 260, y: 230 }, 4: { x: 160, y: 350 }, 5: { x: 420, y: 200 }, 6: { x: 580, y: 200 } },
  },
];

export const coreG12: SimCore<G12Input, G12State> = {
  inputHelp: 'Dòng đầu n m s (n, m ≤ 2·10^5). m dòng sau, mỗi dòng u v w: đường hai chiều, w = 1 là có trạm thu phí, w = 0 là miễn phí. Hình được vẽ khi n ≤ 12 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseG12,
  presets: presetsG12,
  random: () => {
    const n = randInt(5, 8);
    const es = randomEdges(n, randInt(n, n + 3), false, randInt);
    return `${n} ${es.length} ${randInt(1, n)}\n${es.map(([u, v]) => `${u} ${v} ${randInt(0, 1)}`).join('\n')}`;
  },
  trace: traceG12,
};

/** Giải trọn bài THUPHI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG12(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
