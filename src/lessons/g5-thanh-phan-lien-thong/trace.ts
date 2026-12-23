// G5: tô màu thành phần liên thông bằng ngăn xếp, đánh số theo đỉnh nhỏ nhất.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G5Input = GraphInput;

export interface G5State {
  n: number;
  edges: GEdge[];
  color: number[];
  stack: number[];
  sizes: number[];
  k: number;
}

export const SPEC: GraphSpec = { directed: false, weighted: false, maxN: 200000, maxM: 200000 };
export const LIMIT_N = 14;
export const LIMIT_M = 24;

const DUMMY = { anchor: '', state: null as unknown as G5State, marks: [], vars: {}, counters: {}, message: '' } as Step<G5State>;

function* run(input: G5Input, record: boolean): Generator<Step<G5State>, string, void> {
  const { n, edges } = input;
  const adj: [number, number][][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => {
    adj[e.u].push([e.v, k]);
    adj[e.v].push([e.u, k]);
  });
  const color = new Array<number>(n + 1).fill(0);
  const sizes: number[] = [];
  const stack: number[] = [];
  const treeEdge = new Array<number>(n + 1).fill(-1);
  let k = 0;
  let asked = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number }, vars: Record<string, string | number>, extra: Partial<Step<G5State>> = {}): Step<G5State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    const inSt = new Set(stack);
    for (let x = 1; x <= n; x++) {
      if (!color[x]) continue;
      if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (x === cur.u) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (inSt.has(x)) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else marks.push({ target: `node:${x}`, role: color[x] === k ? 'ket-qua' : 'da-chot' });
    }
    for (let x = 1; x <= n; x++) if (treeEdge[x] >= 0) marks.push({ target: `edge:${treeEdge[x]}`, role: color[x] === k ? 'ket-qua' : 'da-chot' });
    if (cur.e !== undefined) marks.push({ target: `edge:${cur.e}`, role: 'dang-xet' });
    return { anchor, state: { n, edges, color: [...color], stack: [...stack], sizes: [...sizes], k }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  for (let s = 1; s <= n; s++) {
    if (color[s]) continue;
    color[s] = ++k;
    stack.push(s);
    let extra: Partial<Step<G5State>> = {};
    if (record && !asked && k === 2) {
      asked = true;
      extra = {
        ask: {
          prompt: `Đã tô xong thành phần 1, đỉnh ${s} vẫn chưa có màu. Có cạnh nào nối ${s} với một đỉnh màu 1 không?`,
          ...choices('không', ['có thể có', 'có']),
          explain: `Nếu ${s} kề một đỉnh màu 1 thì lúc lấy đỉnh đó khỏi ngăn xếp, ${s} đã được tô màu 1. Vậy ${s} mở một thành phần mới.`,
        },
      };
    }
    if (record) yield mk('mau-moi', `Đỉnh ${s} chưa có màu: mở màu mới ${k}, đẩy ${s} vào ngăn xếp.`, { u: s }, { s, 'màu': k }, extra);
    let sz = 0;
    while (stack.length) {
      const u = stack.pop() as number;
      sz++;
      counters.visit++;
      if (record) yield mk('lay', `Lấy ${u} khỏi ngăn xếp (thành phần ${k} đã có ${sz} đỉnh), xét các đỉnh kề.`, { u }, { u, 'đã đếm': sz });
      for (const [v, e] of adj[u]) {
        counters.compare++;
        if (color[v]) continue;
        color[v] = k;
        treeEdge[v] = e;
        stack.push(v);
        if (record) yield mk('to', `${v} kề ${u} và chưa có màu: tô màu ${k}, đẩy vào ngăn xếp.`, { u, v, e }, { v, 'màu': k });
      }
    }
    sizes.push(sz);
    if (record) yield mk('xong', `Ngăn xếp rỗng: thành phần ${k} có ${sz} đỉnh.`, {}, { 'màu': k, 'cỡ': sz });
  }
  if (record) yield mk('in', `Có ${k} thành phần, kích thước lần lượt ${sizes.join(', ')}.`, {}, { k });
  return `${k}\n${sizes.join(' ')}\n${color.slice(1).join(' ')}`;
}

export const parseG5 = (text: string): ParseResult<G5Input> => parseGraph(text, SPEC);

export function* traceG5(input: G5Input): Generator<Step<G5State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], color: [], stack: [], sizes: [], k: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG5: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '7 5\n1 2\n2 5\n3 6\n6 7\n7 3',
    pos: { 1: { x: 90, y: 110 }, 2: { x: 220, y: 70 }, 3: { x: 400, y: 120 }, 4: { x: 140, y: 320 }, 5: { x: 260, y: 200 }, 6: { x: 560, y: 110 }, 7: { x: 480, y: 280 } },
  },
  {
    label: 'Ba nhóm',
    kind: 'thuong',
    text: '9 7\n1 2\n2 3\n4 5\n5 6\n6 4\n7 8\n8 9',
    pos: { 1: { x: 80, y: 80 }, 2: { x: 170, y: 200 }, 3: { x: 80, y: 320 }, 4: { x: 300, y: 80 }, 5: { x: 400, y: 200 }, 6: { x: 300, y: 320 }, 7: { x: 520, y: 80 }, 8: { x: 580, y: 200 }, 9: { x: 520, y: 320 } },
  },
  { label: 'Không có cạnh', kind: 'bien', text: '4 0' },
  {
    label: 'Liên thông cả',
    kind: 'bien',
    text: '5 4\n1 2\n2 3\n3 4\n4 5',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 200, y: 110 }, 3: { x: 320, y: 200 }, 4: { x: 440, y: 110 }, 5: { x: 560, y: 200 } },
  },
  {
    label: 'Sao và đường',
    kind: 'xau-nhat',
    text: '12 10\n1 2\n1 3\n1 4\n1 5\n6 7\n7 8\n8 9\n10 11\n11 12\n12 10',
  },
];

export const coreG5: SimCore<G5Input, G5State> = {
  inputHelp: 'Dòng đầu n m (≤ 2·10^5). m dòng sau, mỗi dòng một cạnh vô hướng u v (không khuyên, không cạnh lặp). Hình được vẽ khi n ≤ 14 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseG5,
  presets: presetsG5,
  random: () => {
    const n = randInt(6, 10);
    const es = randomEdges(n, randInt(Math.floor(n / 2), n), false, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG5,
};

/** Giải trọn bài QUANDAO2 bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG5(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
