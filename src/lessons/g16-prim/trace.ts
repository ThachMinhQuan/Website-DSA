// G16: Prim với heap (chi phí, làng) và mảng best; bản cũ trong heap bị bỏ qua khi lấy ra.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G16Input = GraphInput;

export interface G16State {
  n: number;
  edges: GEdge[];
  best: number[];
  par: number[];
  inTree: boolean[];
  heap: [number, number][];
  total: number;
}

export const SPEC: GraphSpec = { directed: false, weighted: true, wMax: 1000000000, maxN: 100000, maxM: 100000 };
export const LIMIT_N = 12;
export const LIMIT_M = 20;

const DUMMY = { anchor: '', state: null as unknown as G16State, marks: [], vars: {}, counters: {}, message: '' } as Step<G16State>;

/** Heap thể hiện bằng mảng luôn sắp theo (chi phí, làng): thứ tự lấy ra giống hệt priority_queue/heapq vì các cặp khác nhau. */
function pushPair(a: [number, number][], x: [number, number]) {
  let i = a.length;
  a.push(x);
  while (i > 0 && (a[i - 1][0] > x[0] || (a[i - 1][0] === x[0] && a[i - 1][1] > x[1]))) {
    a[i] = a[i - 1];
    i--;
  }
  a[i] = x;
}

function* run(input: G16Input, record: boolean): Generator<Step<G16State>, string, void> {
  const { n, edges } = input;
  const adj: [number, number, number][][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => {
    adj[e.u].push([e.v, e.w, k]);
    adj[e.v].push([e.u, e.w, k]);
  });
  const best = new Array<number>(n + 1).fill(Infinity);
  const par = new Array<number>(n + 1).fill(0);
  const parEdge = new Array<number>(n + 1).fill(-1);
  const inTree = new Array<boolean>(n + 1).fill(false);
  const heap: [number, number][] = [];
  let total = 0;
  let cnt = 0;
  let askedImprove = false;
  let askedStale = false;
  const counters = { compare: 0, assign: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number }, vars: Record<string, string | number>, extra: Partial<Step<G16State>> = {}): Step<G16State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    for (let x = 1; x <= n; x++) {
      if (x === cur.u) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (inTree[x]) marks.push({ target: `node:${x}`, role: 'da-chot' });
    }
    for (let x = 1; x <= n; x++) {
      const k = parEdge[x];
      if (k < 0 || k === cur.e) continue;
      marks.push({ target: `edge:${k}`, role: inTree[x] ? 'ket-qua' : 'so-sanh' });
    }
    if (cur.e !== undefined) marks.push({ target: `edge:${cur.e}`, role: 'dang-xet' });
    return {
      anchor,
      state: { n, edges, best: best.map((b) => (b === Infinity ? -1 : b)), par: [...par], inTree: [...inTree], heap: heap.map(([a, b]) => [a, b]), total },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  best[1] = 0;
  heap.push([0, 1]);
  if (record) yield mk('goc', 'Cây bắt đầu từ làng 1: best[1] = 0, đưa (0, 1) vào heap.', { u: 1 }, { u: 1 });
  while (heap.length) {
    const [d, u] = heap.shift() as [number, number];
    counters.compare++;
    if (inTree[u]) {
      let extra: Partial<Step<G16State>> = {};
      if (record && !askedStale) {
        askedStale = true;
        extra = {
          ask: {
            prompt: `Lấy ra (${d}, ${u}) nhưng ${u} đã ở trong cây. Làm gì?`,
            ...choices('bỏ qua: đây là bản cũ, cạnh rẻ hơn đã đưa nó vào cây', [`cộng thêm ${d} vào tổng`, `cập nhật lại các láng giềng của ${u}`]),
            explain: `Mỗi lần best[${u}] giảm ta đẩy một cặp mới mà không xoá cặp cũ. Lần đầu ${u} được lấy ra là với chi phí nhỏ nhất; các cặp lấy ra sau đều thừa.`,
          },
        };
      }
      if (record) yield mk('bo-qua', `Lấy ra (${d}, ${u}): ${u} đã ở trong cây, bản cũ, bỏ qua.`, { u }, { d, u }, extra);
      continue;
    }
    inTree[u] = true;
    total += d;
    cnt++;
    counters.assign++;
    if (record) yield mk('them', u === 1 ? 'Lấy ra (0, 1): làng 1 vào cây.' : `Lấy ra (${d}, ${u}): cạnh ${par[u]} – ${u} chi phí ${d} là cạnh rẻ nhất nối cây với bên ngoài. ${u} vào cây, tổng = ${total}.`, { u, e: parEdge[u] >= 0 ? parEdge[u] : undefined }, { d, u, 'tổng': total });
    for (const [v, w, k] of adj[u]) {
      if (!inTree[v] && w < best[v]) {
        const old = best[v];
        let extra: Partial<Step<G16State>> = {};
        if (record && !askedImprove && old !== Infinity) {
          askedImprove = true;
          extra = {
            ask: {
              prompt: `${v} đang có best = ${old} (qua ${par[v]}). Cạnh ${u} – ${v} chi phí ${w}. Cập nhật không?`,
              ...choices(`có: best[${v}] = ${w}, cha mới là ${u}`, [`không: ${v} đã có ứng viên rồi`, `có: best[${v}] = ${old} + ${w}`]),
              explain: `best[${v}] là cạnh rẻ nhất nối ${v} với cây hiện tại, không phải tổng đường đi như Dijkstra. ${w} < ${old} nên nối qua ${u} rẻ hơn.`,
            },
          };
        }
        best[v] = w;
        par[v] = u;
        parEdge[v] = k;
        pushPair(heap, [w, v]);
        if (record) yield mk('cap-nhat', `Cạnh ${u} – ${v} (${w}): rẻ hơn best[${v}] = ${old === Infinity ? '∞' : old}. best[${v}] = ${w}, cha[${v}] = ${u}, đẩy (${w}, ${v}).`, { u, v, e: k }, { u, v, w, 'best[v]': w }, extra);
      }
    }
  }
  if (cnt < n) {
    if (record) yield mk('in', `Heap rỗng mà mới có ${cnt}/${n} làng trong cây: không nối được hết, in −1.`, {}, { 'trong cây': cnt });
    return '-1';
  }
  if (record) yield mk('in', `Đủ ${n} làng. Tổng ${total}; cha của 2..${n}: ${par.slice(2).join(' ') || '(không có)'}.`, {}, { 'tổng': total });
  return n > 1 ? `${total}\n${par.slice(2).join(' ')}` : String(total);
}

export const parseG16 = (text: string): ParseResult<G16Input> => parseGraph(text, SPEC);

export function* traceG16(input: G16Input): Generator<Step<G16State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], best: [], par: [], inTree: [], heap: [], total: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG16: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 9\n1 2 4\n1 3 1\n2 3 2\n2 4 5\n3 4 8\n3 5 10\n4 5 2\n4 6 6\n5 6 3',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 220, y: 70 }, 3: { x: 220, y: 330 }, 4: { x: 400, y: 70 }, 5: { x: 400, y: 330 }, 6: { x: 570, y: 200 } },
  },
  {
    label: 'Không nối liền được',
    kind: 'thuong',
    text: '4 2\n1 2 5\n3 4 1',
    pos: { 1: { x: 100, y: 200 }, 2: { x: 260, y: 200 }, 3: { x: 420, y: 200 }, 4: { x: 570, y: 200 } },
  },
  { label: 'Một làng', kind: 'bien', text: '1 0' },
  {
    label: 'Hình sao, đổi cha nhiều lần',
    kind: 'xau-nhat',
    text: '5 7\n1 2 9\n1 3 8\n1 4 7\n1 5 1\n5 2 2\n5 3 6\n2 3 1',
    pos: { 1: { x: 320, y: 200 }, 2: { x: 140, y: 70 }, 3: { x: 500, y: 70 }, 4: { x: 500, y: 330 }, 5: { x: 140, y: 330 } },
  },
];

export const coreG16: SimCore<G16Input, G16State> = {
  inputHelp: 'Dòng đầu n m (≤ 10^5). m dòng u v w: có thể nối cáp giữa làng u và v với chi phí w (1 ≤ w ≤ 10^9; vô hướng, không lặp). Hình được vẽ khi n ≤ 12 và m ≤ 20; có thể sửa đồ thị bằng hình.',
  parse: parseG16,
  presets: presetsG16,
  random: () => {
    const n = randInt(5, 8);
    const es = randomEdges(n, randInt(n, n + 5), false, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v} ${randInt(1, 9)}`).join('\n')}`;
  },
  trace: traceG16,
};

/** Giải trọn bài CAPQUANG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG16(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
