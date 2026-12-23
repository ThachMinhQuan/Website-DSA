// G15: Kruskal. Cạnh sắp tăng (ổn định), DSU nén nửa đường + hợp theo kích thước.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G15Input = GraphInput;
export type EdgeStatus = '' | 'chon' | 'loai';

export interface G15State {
  n: number;
  edges: GEdge[];
  order: number[];
  status: EdgeStatus[];
  cur: number;
  root: number[];
  total: number;
  chosen: number;
}

export const SPEC: GraphSpec = { directed: false, weighted: true, wMax: 1000000000, maxN: 200000, maxM: 200000 };
export const LIMIT_N = 12;
export const LIMIT_M = 20;

const DUMMY = { anchor: '', state: null as unknown as G15State, marks: [], vars: {}, counters: {}, message: '' } as Step<G15State>;

function* run(input: G15Input, record: boolean): Generator<Step<G15State>, string, void> {
  const { n, edges } = input;
  const m = edges.length;
  // sort của JS ổn định: chi phí bằng nhau giữ thứ tự đầu vào, giống stable_sort / sorted
  const order = Array.from({ length: m }, (_, i) => i).sort((a, b) => edges[a].w - edges[b].w);
  const par = Array.from({ length: n + 1 }, (_, i) => i);
  const sz = new Array<number>(n + 1).fill(1);
  const status: EdgeStatus[] = new Array<EdgeStatus>(m).fill('');
  const findRoot = (x: number) => {
    while (par[x] !== x) {
      par[x] = par[par[x]];
      x = par[x];
    }
    return x;
  };
  const roots = () => {
    const r = [0];
    for (let x = 1; x <= n; x++) {
      let y = x;
      while (par[y] !== y) y = par[y];
      r.push(y);
    }
    return r;
  };
  let total = 0;
  let chosen = 0;
  let cur = -1;
  let askedSkip = false;
  let askedFirst = false;
  const counters = { compare: 0, assign: 0 };
  const mk = (anchor: string, message: string, hot: { a?: number; b?: number }, vars: Record<string, string | number>, extra: Partial<Step<G15State>> = {}): Step<G15State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    const e = cur >= 0 ? edges[order[cur]] : null;
    for (let x = 1; x <= n; x++) {
      if (e && (x === e.u || x === e.v)) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (x === hot.a || x === hot.b) marks.push({ target: `node:${x}`, role: 'so-sanh' });
    }
    status.forEach((st, k) => {
      if (cur >= 0 && k === order[cur]) marks.push({ target: `edge:${k}`, role: st === 'chon' ? 'ket-qua' : st === 'loai' ? 'loai' : 'dang-xet' });
      else if (st === 'chon') marks.push({ target: `edge:${k}`, role: 'da-chot' });
      else if (st === 'loai') marks.push({ target: `edge:${k}`, role: 'loai' });
    });
    return { anchor, state: { n, edges, order, status: [...status], cur, root: roots(), total, chosen }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  if (record) yield mk('sap-xep', `Sắp ${m} cạnh theo chi phí tăng dần: ${order.map((k) => edges[k].w).join(', ')}. Ban đầu mỗi làng là một nhóm riêng.`, {}, { 'số cạnh': m });
  for (cur = 0; cur < m; cur++) {
    const i = order[cur];
    const { u, v, w } = edges[i];
    const a0 = findRoot(u);
    const b0 = findRoot(v);
    let a = a0;
    let b = b0;
    counters.compare++;
    if (a === b) {
      status[i] = 'loai';
      let extra: Partial<Step<G15State>> = {};
      if (record && !askedSkip) {
        askedSkip = true;
        extra = {
          ask: {
            prompt: `Cạnh ${u} – ${v} (chi phí ${w}): ${u} và ${v} đều thuộc nhóm có gốc ${a}. Chọn hay bỏ?`,
            ...choices('bỏ: đã có đường nối hai làng, thêm cạnh sẽ tạo chu trình', ['chọn: vì đây là cạnh rẻ nhất còn lại', 'chọn nếu chi phí nhỏ hơn cạnh trước']),
            explain: `${u} và ${v} đã liên thông qua các cạnh rẻ hơn đã chọn. Thêm ${u} – ${v} chỉ tạo vòng và tốn thêm ${w}.`,
          },
        };
      }
      if (record) yield mk('loai', `Cạnh ${u} – ${v} (${w}): cùng gốc ${a}, đã nối với nhau rồi. Bỏ.`, { a, b }, { u, v, w, 'gốc u': a0, 'gốc v': b0 }, extra);
      continue;
    }
    if (sz[a] < sz[b]) [a, b] = [b, a];
    par[b] = a;
    sz[a] += sz[b];
    total += w;
    chosen++;
    status[i] = 'chon';
    counters.assign++;
    let extra: Partial<Step<G15State>> = {};
    if (record && !askedFirst) {
      askedFirst = true;
      extra = {
        ask: {
          prompt: `Cạnh rẻ nhất ${u} – ${v} (chi phí ${w}). Có chắc nó nằm trong một cây khung nhỏ nhất?`,
          ...choices('có: mọi cây khung đều phải nối hai nhóm này, đổi sang cạnh rẻ nhất không làm tổng tăng', ['không chắc, phải thử hết', 'chỉ khi chi phí là duy nhất']),
          explain: 'Tính chất lát cắt: với lát cắt tách hai nhóm, cạnh nhẹ nhất qua lát cắt luôn thuộc một cây khung nhỏ nhất. Kruskal luôn chọn đúng cạnh như vậy.',
        },
      };
    }
    if (record) yield mk('chon', `Cạnh ${u} – ${v} (${w}): gốc ${a0} ≠ ${b0}, nối hai nhóm. Chọn. Tổng = ${total}, đã chọn ${chosen}/${n - 1} cạnh.`, { a: a0, b: b0 }, { u, v, w, 'gốc u': a0, 'gốc v': b0, 'tổng': total }, extra);
  }
  cur = -1;
  const ok = chosen >= n - 1;
  if (record) yield mk('in', ok ? `Đã chọn đủ ${n - 1} cạnh. Chi phí nhỏ nhất: ${total}.` : `Chỉ chọn được ${chosen} cạnh (< ${n - 1}): các làng không thể nối liền, in −1.`, {}, { 'tổng': total, 'đã chọn': chosen });
  return ok ? String(total) : '-1';
}

export const parseG15 = (text: string): ParseResult<G15Input> => parseGraph(text, SPEC);

export function* traceG15(input: G15Input): Generator<Step<G15State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], order: [], status: [], cur: -1, root: [], total: 0, chosen: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG15: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 9\n1 2 4\n1 3 1\n2 3 2\n2 4 5\n3 4 8\n3 5 10\n4 5 2\n4 6 6\n5 6 3',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 220, y: 70 }, 3: { x: 220, y: 330 }, 4: { x: 400, y: 70 }, 5: { x: 400, y: 330 }, 6: { x: 570, y: 200 } },
  },
  {
    label: 'Không nối liền được',
    kind: 'thuong',
    text: '5 4\n1 2 3\n2 3 1\n1 3 2\n4 5 7',
    pos: { 1: { x: 90, y: 120 }, 2: { x: 250, y: 60 }, 3: { x: 230, y: 300 }, 4: { x: 450, y: 120 }, 5: { x: 570, y: 300 } },
  },
  { label: 'Một làng', kind: 'bien', text: '1 0' },
  {
    label: 'Chi phí bằng nhau',
    kind: 'bien',
    text: '4 6\n1 2 1\n2 3 1\n3 4 1\n4 1 1\n1 3 1\n2 4 1',
    pos: { 1: { x: 160, y: 90 }, 2: { x: 480, y: 90 }, 3: { x: 480, y: 320 }, 4: { x: 160, y: 320 } },
  },
  {
    label: 'Đồ thị đầy đủ',
    kind: 'xau-nhat',
    text: '5 10\n1 2 7\n1 3 3\n1 4 9\n1 5 4\n2 3 6\n2 4 2\n2 5 8\n3 4 5\n3 5 1\n4 5 10',
    pos: { 1: { x: 320, y: 50 }, 2: { x: 540, y: 170 }, 3: { x: 450, y: 350 }, 4: { x: 190, y: 350 }, 5: { x: 100, y: 170 } },
  },
];

export const coreG15: SimCore<G15Input, G15State> = {
  inputHelp: 'Dòng đầu n m (≤ 2·10^5). m dòng u v w: có thể kéo dây giữa làng u và v với chi phí w (1 ≤ w ≤ 10^9; vô hướng, không lặp). Hình được vẽ khi n ≤ 12 và m ≤ 20; có thể sửa đồ thị bằng hình.',
  parse: parseG15,
  presets: presetsG15,
  random: () => {
    const n = randInt(5, 8);
    const es = randomEdges(n, randInt(n, n + 5), false, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v} ${randInt(1, 9)}`).join('\n')}`;
  },
  trace: traceG15,
};

/** Giải trọn bài KEODIEN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG15(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
