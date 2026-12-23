// G7: DFS ba màu trên đồ thị có hướng; cạnh tới đỉnh xám là cạnh ngược, truy theo cha để in vòng.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G7Input = GraphInput;

export interface G7State {
  n: number;
  edges: GEdge[];
  color: number[];
  stack: number[];
  cycle: number[];
}

export const SPEC: GraphSpec = { directed: true, weighted: false, maxN: 200000, maxM: 200000 };
export const LIMIT_N = 12;
export const LIMIT_M = 24;
export const COLOR_NAME = ['trắng', 'xám', 'đen'];

const DUMMY = { anchor: '', state: null as unknown as G7State, marks: [], vars: {}, counters: {}, message: '' } as Step<G7State>;

function* run(input: G7Input, record: boolean): Generator<Step<G7State>, string, void> {
  const { n, edges } = input;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => adj[e.u].push(k));
  for (const a of adj) a.sort((x, y) => edges[x].v - edges[y].v);
  const color = new Array<number>(n + 1).fill(0);
  const par = new Array<number>(n + 1).fill(0);
  const parEdge = new Array<number>(n + 1).fill(-1);
  const it = new Array<number>(n + 1).fill(0);
  const stack: number[] = [];
  const skipped = new Set<number>();
  let cycle: number[] = [];
  let cu = 0;
  let cv = 0;
  let askedBlack = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { e?: number; hot?: number[]; hotEdges?: number[] }, vars: Record<string, string | number>, extra: Partial<Step<G7State>> = {}): Step<G7State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    const hot = new Set(cur.hot ?? []);
    const top = stack[stack.length - 1];
    for (let x = 1; x <= n; x++) {
      if (hot.has(x)) marks.push({ target: `node:${x}`, role: 'ket-qua' });
      else if (x === top) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (color[x] === 1) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (color[x] === 2) marks.push({ target: `node:${x}`, role: 'da-chot' });
    }
    const hotE = new Set(cur.hotEdges ?? []);
    for (let x = 1; x <= n; x++) {
      const k = parEdge[x];
      if (k < 0 || hotE.has(k) || k === cur.e) continue;
      marks.push({ target: `edge:${k}`, role: color[x] === 1 ? 'so-sanh' : 'da-chot' });
    }
    for (const k of skipped) if (!hotE.has(k) && k !== cur.e) marks.push({ target: `edge:${k}`, role: 'loai' });
    for (const k of hotE) marks.push({ target: `edge:${k}`, role: 'ket-qua' });
    if (cur.e !== undefined && !hotE.has(cur.e)) marks.push({ target: `edge:${cur.e}`, role: 'dang-xet' });
    return { anchor, state: { n, edges, color: [...color], stack: [...stack], cycle: [...cycle] }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  for (let s = 1; s <= n && !cu; s++) {
    if (color[s]) continue;
    color[s] = 1;
    stack.push(s);
    counters.visit++;
    if (record) yield mk('goc', `Đỉnh ${s} còn trắng: bắt đầu DFS từ ${s}, tô xám (đang trên đường đi).`, {}, { s });
    while (stack.length && !cu) {
      const u = stack[stack.length - 1];
      if (it[u] === adj[u].length) {
        color[u] = 2;
        stack.pop();
        if (record) yield mk('xong', `${u} đã đi hết các cạnh: tô đen, rời khỏi đường đi.`, {}, { u, 'màu': 'đen' });
        continue;
      }
      const k = adj[u][it[u]++];
      const v = edges[k].v;
      counters.compare++;
      if (color[v] === 0) {
        par[v] = u;
        parEdge[v] = k;
        color[v] = 1;
        stack.push(v);
        counters.visit++;
        if (record) yield mk('vao', `Cạnh ${u} → ${v}: ${v} còn trắng, đi xuống ${v} và tô xám.`, { e: k }, { u, v, 'màu v': 'trắng' });
      } else if (color[v] === 1) {
        cu = u;
        cv = v;
        if (record)
          yield mk(
            'nguoc',
            `Cạnh ${u} → ${v}: ${v} đang xám, tức là nằm trên đường đi hiện tại. Có vòng!`,
            { e: k, hot: [u, v], hotEdges: [k] },
            { u, v, 'màu v': 'xám' },
            {
              ask: {
                prompt: `Đường đi hiện tại là ${stack.join(' → ')}. Cạnh ${u} → ${v} tới một đỉnh xám. Điều gì xảy ra?`,
                ...choices(`có vòng: ${v} → … → ${u} → ${v}`, ['không sao, chỉ là cạnh tới đỉnh đã thăm', `có vòng nhưng chỉ khi ${v} = 1`]),
                explain: `Đỉnh xám là đỉnh còn trên ngăn xếp, nên có đường ${v} ⇝ ${u} theo các cạnh cây. Thêm cạnh ${u} → ${v} là khép vòng.`,
              },
            },
          );
      } else {
        skipped.add(k);
        let extra: Partial<Step<G7State>> = {};
        if (record && !askedBlack) {
          askedBlack = true;
          extra = {
            ask: {
              prompt: `Cạnh ${u} → ${v} tới đỉnh đen ${v} (đã thăm). Cạnh này có khép vòng không?`,
              ...choices('không: từ đỉnh đen không đi về được đỉnh xám', ['có, vì đã thăm thì là vòng', 'chưa biết, phải DFS lại từ ' + v]),
              explain: `${v} đen nghĩa là mọi đỉnh đi tới được từ ${v} đều đã xong. Nếu ${v} đi tới được ${u} thì ${u} đã bị thăm và xong trước ${v}, nhưng ${u} vẫn còn xám. Đây chính là chỗ cách đánh dấu "đã thăm" đơn thuần (hai màu) bị sai.`,
            },
          };
        }
        if (record) yield mk('xet', `Cạnh ${u} → ${v}: ${v} đã đen (xong hẳn), bỏ qua, không phải vòng.`, { e: k }, { u, v, 'màu v': 'đen' }, extra);
      }
    }
  }
  if (!cu) {
    if (record) yield mk('khong-vong', 'Duyệt hết mà không gặp cạnh nào tới đỉnh xám: không có vòng, không bế tắc.', {}, {});
    return 'NO';
  }
  const back: number[] = [];
  const hotEdges = [edges.findIndex((e) => e.u === cu && e.v === cv)];
  for (let x = cu; x !== cv; x = par[x]) {
    back.push(x);
    hotEdges.push(parEdge[x]);
    if (record) yield mk('truy-vet', `Ghi ${x}, lùi về cha của nó là ${par[x]}${par[x] === cv ? ` = ${cv}: dừng` : ''}.`, { hot: [...back, par[x]], hotEdges }, { x, 'cha': par[x] });
  }
  back.push(cv);
  cycle = back.reverse();
  if (record) yield mk('in-vong', `Đảo lại được vòng ${cycle.length} đỉnh: ${cycle.join(' → ')} → ${cycle[0]}.`, { hot: cycle, hotEdges }, { 'độ dài': cycle.length });
  return `YES\n${cycle.length}\n${cycle.join(' ')}`;
}

export const parseG7 = (text: string): ParseResult<G7Input> => parseGraph(text, SPEC);

export function* traceG7(input: G7Input): Generator<Step<G7State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'khong-vong', state: { n: 0, edges: [], color: [], stack: [], cycle: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG7: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 7\n1 2\n1 3\n2 4\n3 4\n4 5\n5 6\n6 4',
    pos: { 1: { x: 80, y: 190 }, 2: { x: 220, y: 80 }, 3: { x: 220, y: 300 }, 4: { x: 360, y: 190 }, 5: { x: 520, y: 90 }, 6: { x: 540, y: 300 } },
  },
  {
    label: 'Không bế tắc',
    kind: 'thuong',
    text: '5 6\n1 2\n1 3\n2 4\n3 4\n4 5\n3 5',
    pos: { 1: { x: 80, y: 190 }, 2: { x: 240, y: 80 }, 3: { x: 240, y: 300 }, 4: { x: 400, y: 190 }, 5: { x: 560, y: 300 } },
  },
  {
    label: 'Hai đỉnh chờ nhau',
    kind: 'bien',
    text: '2 2\n1 2\n2 1',
    pos: { 1: { x: 180, y: 200 }, 2: { x: 460, y: 200 } },
  },
  { label: 'Không ai chờ ai', kind: 'bien', text: '3 0' },
  {
    label: 'Vòng ở cuối',
    kind: 'xau-nhat',
    text: '8 9\n1 2\n2 3\n3 4\n1 5\n5 3\n6 7\n7 8\n8 6\n6 1',
    pos: { 1: { x: 220, y: 200 }, 2: { x: 330, y: 80 }, 3: { x: 470, y: 160 }, 4: { x: 590, y: 90 }, 5: { x: 380, y: 300 }, 6: { x: 80, y: 260 }, 7: { x: 60, y: 90 }, 8: { x: 180, y: 50 } },
  },
];

export const coreG7: SimCore<G7Input, G7State> = {
  inputHelp: 'Dòng đầu n m (≤ 2·10^5). m dòng sau, mỗi dòng u v: tiến trình u chờ v (cạnh có hướng, không khuyên, không lặp). Hình được vẽ khi n ≤ 12 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseG7,
  presets: presetsG7,
  random: () => {
    const n = randInt(5, 8);
    const es = randomEdges(n, randInt(n - 1, n + 3), true, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG7,
};

/** Giải trọn bài BETAC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG7(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
