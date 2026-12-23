// G8: Kahn với min-heap. Lấy đỉnh nhỏ nhất có bậc vào 0, xoá các cạnh ra của nó.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G8Input = GraphInput;

export interface G8State {
  n: number;
  edges: GEdge[];
  indeg: number[];
  heap: number[];
  order: number[];
  stuck: boolean;
}

export const SPEC: GraphSpec = { directed: true, weighted: false, maxN: 200000, maxM: 200000 };
export const LIMIT_N = 12;
export const LIMIT_M = 24;

const DUMMY = { anchor: '', state: null as unknown as G8State, marks: [], vars: {}, counters: {}, message: '' } as Step<G8State>;

/** Min-heap được thể hiện bằng mảng luôn sắp tăng: lấy ra và thứ tự giống hệt priority_queue/heapq. */
function pushSorted(a: number[], x: number) {
  let i = a.length;
  a.push(x);
  while (i > 0 && a[i - 1] > x) {
    a[i] = a[i - 1];
    i--;
  }
  a[i] = x;
}

function* run(input: G8Input, record: boolean): Generator<Step<G8State>, string, void> {
  const { n, edges } = input;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  const indeg = new Array<number>(n + 1).fill(0);
  edges.forEach((e, k) => {
    adj[e.u].push(k);
    indeg[e.v]++;
  });
  const heap: number[] = [];
  const order: number[] = [];
  const done = new Array<boolean>(n + 1).fill(false);
  const inHeap = new Array<boolean>(n + 1).fill(false);
  const removed = new Set<number>();
  let stuck = false;
  let askedPick = false;
  let askedWait = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number }, vars: Record<string, string | number>, extra: Partial<Step<G8State>> = {}): Step<G8State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    for (let x = 1; x <= n; x++) {
      if (x === cur.u) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (done[x]) marks.push({ target: `node:${x}`, role: 'da-chot' });
      else if (stuck) marks.push({ target: `node:${x}`, role: 'ket-qua' });
      else if (inHeap[x]) marks.push({ target: `node:${x}`, role: 'so-sanh' });
    }
    for (const k of removed) if (k !== cur.e) marks.push({ target: `edge:${k}`, role: 'loai' });
    if (cur.e !== undefined) marks.push({ target: `edge:${cur.e}`, role: 'dang-xet' });
    if (stuck) edges.forEach((e, k) => !done[e.u] && marks.push({ target: `edge:${k}`, role: 'ket-qua' }));
    return { anchor, state: { n, edges, indeg: [...indeg], heap: [...heap], order: [...order], stuck }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  for (let u = 1; u <= n; u++) {
    if (indeg[u] === 0) {
      pushSorted(heap, u);
      inHeap[u] = true;
    }
  }
  if (record) yield mk('nguon', heap.length ? `Các môn không cần học trước môn nào (bậc vào 0): ${heap.join(', ')}. Cho tất cả vào heap.` : 'Không có môn nào bậc vào 0: chưa học được môn nào.', {}, { 'heap': heap.join(' ') || 'rỗng' });
  while (heap.length) {
    let extra: Partial<Step<G8State>> = {};
    if (record && !askedPick && heap.length >= 2) {
      askedPick = true;
      extra = {
        ask: {
          prompt: `Heap đang có ${heap.join(', ')}, đều học được ngay. Lấy môn nào?`,
          ...choices(String(heap[0]), heap.slice(1, 4).map(String)),
          explain: `Môn nhỏ nhất (${heap[0]}). Đặt môn nhỏ hơn ở vị trí sớm hơn luôn làm thứ tự nhỏ hơn theo từ điển, và việc học sớm một môn không bao giờ chặn môn nào khác.`,
        },
      };
    }
    const u = heap.shift() as number;
    inHeap[u] = false;
    done[u] = true;
    order.push(u);
    counters.visit++;
    if (record) yield mk('lay', `Lấy môn nhỏ nhất ${u} ra khỏi heap và học: thứ tự hiện tại ${order.join(' ')}.`, { u }, { u, 'đã học': order.length }, extra);
    for (const k of adj[u]) {
      const v = edges[k].v;
      indeg[v]--;
      removed.add(k);
      counters.compare++;
      if (indeg[v] === 0) {
        pushSorted(heap, v);
        inHeap[v] = true;
        if (record) yield mk('them', `Xoá cạnh ${u} → ${v}: indeg[${v}] = 0, ${v} đã đủ điều kiện, cho vào heap.`, { u, v, e: k }, { v, [`indeg[${v}]`]: 0, 'heap': heap.join(' ') });
      } else {
        let ex: Partial<Step<G8State>> = {};
        if (record && !askedWait) {
          askedWait = true;
          ex = {
            ask: {
              prompt: `Xoá cạnh ${u} → ${v}, indeg[${v}] giảm còn ${indeg[v]}. Có cho ${v} vào heap chưa?`,
              ...choices('chưa: còn môn tiên quyết chưa học', ['có, vì vừa giảm bậc', `có, vì ${u} đã học`]),
              explain: `${v} còn ${indeg[v]} môn phải học trước. Chỉ khi indeg về 0 mới được vào heap; mỗi đỉnh vào heap đúng một lần.`,
            },
          };
        }
        if (record) yield mk('giam', `Xoá cạnh ${u} → ${v}: indeg[${v}] còn ${indeg[v]}, ${v} vẫn phải chờ.`, { u, v, e: k }, { v, [`indeg[${v}]`]: indeg[v] }, ex);
      }
    }
  }
  if (order.length < n) {
    stuck = true;
    const rest = [];
    for (let x = 1; x <= n; x++) if (!done[x]) rest.push(x);
    if (record) yield mk('co-vong', `Heap rỗng nhưng còn ${rest.length} môn chưa học (${rest.join(', ')}): mỗi môn còn lại vẫn có bậc vào > 0, chúng chờ nhau thành vòng.`, {}, { 'đã học': order.length, 'còn lại': rest.length });
    return '-1';
  }
  if (record) yield mk('in', `Học hết ${n} môn. Thứ tự: ${order.join(' ')}.`, {}, { 'đã học': n });
  return order.join(' ');
}

export const parseG8 = (text: string): ParseResult<G8Input> => parseGraph(text, SPEC);

export function* traceG8(input: G8Input): Generator<Step<G8State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], indeg: [], heap: [], order: [], stuck: false }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG8: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 6\n3 1\n5 1\n1 2\n6 2\n5 4\n2 4',
    pos: { 3: { x: 80, y: 80 }, 5: { x: 80, y: 300 }, 1: { x: 250, y: 190 }, 6: { x: 300, y: 50 }, 2: { x: 430, y: 150 }, 4: { x: 560, y: 300 } },
  },
  {
    label: 'Có vòng',
    kind: 'thuong',
    text: '4 4\n1 2\n2 3\n3 2\n3 4',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 250, y: 100 }, 3: { x: 420, y: 200 }, 4: { x: 580, y: 100 } },
  },
  { label: 'Không có điều kiện', kind: 'bien', text: '4 0' },
  {
    label: 'Chuỗi ngược',
    kind: 'bien',
    text: '5 4\n5 4\n4 3\n3 2\n2 1',
    pos: { 5: { x: 70, y: 200 }, 4: { x: 200, y: 200 }, 3: { x: 330, y: 200 }, 2: { x: 460, y: 200 }, 1: { x: 590, y: 200 } },
  },
  {
    label: 'Nhiều lựa chọn',
    kind: 'xau-nhat',
    text: '8 9\n8 1\n7 1\n1 2\n6 2\n2 3\n5 3\n4 6\n3 4\n7 5',
  },
];

export const coreG8: SimCore<G8Input, G8State> = {
  inputHelp: 'Dòng đầu n m (≤ 2·10^5). m dòng sau, mỗi dòng u v: môn u phải học trước môn v (cạnh có hướng, không khuyên, không lặp). Hình được vẽ khi n ≤ 12 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseG8,
  presets: presetsG8,
  random: () => {
    const n = randInt(5, 8);
    const es = randomEdges(n, randInt(n - 1, n + 3), true, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG8,
};

/** Giải trọn bài LICHHOC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG8(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
