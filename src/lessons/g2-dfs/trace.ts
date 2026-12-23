// G2: DFS có hướng bằng ngăn xếp, thời điểm vào/ra, phân loại cạnh (cây, ngược, xuôi, chéo).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G2Input = GraphInput;

export type EdgeClass = '' | 'cây' | 'ngược' | 'xuôi' | 'chéo';

export interface G2State {
  n: number;
  edges: GEdge[];
  tin: number[];
  tout: number[];
  stack: number[];
  cls: EdgeClass[];
  counts: number[];
}

export const SPEC: GraphSpec = { directed: true, weighted: false, maxN: 200000, maxM: 200000 };
export const LIMIT_N = 12;
export const LIMIT_M = 24;

const DUMMY = { anchor: '', state: null as unknown as G2State, marks: [], vars: {}, counters: {}, message: '' } as Step<G2State>;

function* run(input: G2Input, record: boolean): Generator<Step<G2State>, string, void> {
  const { n, edges } = input;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => adj[e.u].push(k));
  for (const a of adj) a.sort((x, y) => edges[x].v - edges[y].v);
  const tin = new Array<number>(n + 1).fill(0);
  const tout = new Array<number>(n + 1).fill(0);
  const it = new Array<number>(n + 1).fill(0);
  const cls: EdgeClass[] = edges.map(() => '');
  const counts = [0, 0, 0, 0];
  const stack: number[] = [];
  let timer = 0;
  let asked = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number }, vars: Record<string, string | number>, extra: Partial<Step<G2State>> = {}): Step<G2State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    for (let x = 1; x <= n; x++) {
      if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (x === stack[stack.length - 1] || x === cur.u) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (tout[x]) marks.push({ target: `node:${x}`, role: 'da-chot' });
    }
    cls.forEach((c, k) => {
      if (k === cur.e) marks.push({ target: `edge:${k}`, role: c === 'cây' ? 'ket-qua' : 'so-sanh' });
      else if (c === 'cây') marks.push({ target: `edge:${k}`, role: 'da-chot' });
      else if (c) marks.push({ target: `edge:${k}`, role: 'loai' });
    });
    return { anchor, state: { n, edges, tin: [...tin], tout: [...tout], stack: [...stack], cls: [...cls], counts: [...counts] }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  for (let s = 1; s <= n; s++) {
    if (tin[s]) continue;
    tin[s] = ++timer;
    stack.push(s);
    counters.visit++;
    if (record) yield mk('goc', `Đỉnh ${s} chưa thăm: bắt đầu một cây DFS mới từ ${s}. tin[${s}] = ${timer}, đẩy ${s} vào ngăn xếp.`, { u: s }, { s, timer });
    while (stack.length) {
      const u = stack[stack.length - 1];
      if (it[u] === adj[u].length) {
        tout[u] = ++timer;
        stack.pop();
        if (record) yield mk('ra', `Đỉnh ${u} hết cạnh để đi: tout[${u}] = ${timer}, lấy ${u} khỏi ngăn xếp, quay về ${stack.length ? stack[stack.length - 1] : '(rỗng)'}.`, { u }, { u, timer });
        continue;
      }
      const k = adj[u][it[u]++];
      const v = edges[k].v;
      counters.compare++;
      let anchor: string;
      let c: EdgeClass;
      if (!tin[v]) {
        c = 'cây';
        anchor = 'cay';
      } else if (!tout[v]) {
        c = 'ngược';
        anchor = 'nguoc';
      } else if (tin[v] > tin[u]) {
        c = 'xuôi';
        anchor = 'xuoi';
      } else {
        c = 'chéo';
        anchor = 'cheo';
      }
      cls[k] = c;
      counts[['cây', 'ngược', 'xuôi', 'chéo'].indexOf(c)]++;
      let extra: Partial<Step<G2State>> = {};
      if (record && !asked && c !== 'cây') {
        asked = true;
        const why =
          c === 'ngược'
            ? `${v} đã vào (tin = ${tin[v]}) nhưng chưa ra: ${v} còn trên ngăn xếp, là tổ tiên của ${u}.`
            : c === 'xuôi'
              ? `${v} đã ra, và tin[${v}] = ${tin[v]} > tin[${u}] = ${tin[u]}: ${v} là hậu duệ của ${u} đã duyệt xong.`
              : `${v} đã ra, và tin[${v}] = ${tin[v]} < tin[${u}] = ${tin[u]}: ${v} thuộc nhánh đã xong trước đó, không phải tổ tiên hay hậu duệ.`;
        extra = {
          ask: {
            prompt: `Cạnh ${u} → ${v}: tin[${v}] = ${tin[v]}, tout[${v}] = ${tout[v] || 'chưa có'}, tin[${u}] = ${tin[u]}. Cạnh thuộc loại nào?`,
            ...choices(c, ['cây', 'ngược', 'xuôi', 'chéo'].filter((x) => x !== c)),
            explain: why,
          },
        };
      }
      if (c === 'cây') {
        tin[v] = ++timer;
        stack.push(v);
        counters.visit++;
      }
      if (record) {
        const msg =
          c === 'cây'
            ? `Cạnh ${u} → ${v}: ${v} chưa thăm → cạnh cây. tin[${v}] = ${timer}, đẩy ${v} vào ngăn xếp.`
            : c === 'ngược'
              ? `Cạnh ${u} → ${v}: ${v} đang trên ngăn xếp (đã vào, chưa ra) → cạnh ngược, khép một chu trình.`
              : c === 'xuôi'
                ? `Cạnh ${u} → ${v}: ${v} đã xong và vào sau ${u} → cạnh xuôi (tới hậu duệ).`
                : `Cạnh ${u} → ${v}: ${v} đã xong và vào trước ${u} → cạnh chéo.`;
        yield mk(anchor, msg, { u, v, e: k }, { u, v, [`tin[${v}]`]: tin[v], [`tout[${v}]`]: tout[v] || '–' }, extra);
      }
    }
  }
  const lines: string[] = [];
  for (let u = 1; u <= n; u++) lines.push(`${tin[u]} ${tout[u]}`);
  lines.push(counts.join(' '));
  if (record) yield mk('in', `Xong: ${counts[0]} cạnh cây, ${counts[1]} cạnh ngược, ${counts[2]} cạnh xuôi, ${counts[3]} cạnh chéo.`, {}, { 'cây': counts[0], 'ngược': counts[1], 'xuôi': counts[2], 'chéo': counts[3] });
  return lines.join('\n');
}

export const parseG2 = (text: string): ParseResult<G2Input> => parseGraph(text, SPEC);

export function* traceG2(input: G2Input): Generator<Step<G2State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], tin: [], tout: [], stack: [], cls: [], counts: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG2: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '5 7\n1 2\n2 3\n3 1\n1 3\n4 3\n4 5\n5 4',
    pos: { 1: { x: 120, y: 90 }, 2: { x: 320, y: 70 }, 3: { x: 220, y: 300 }, 4: { x: 440, y: 290 }, 5: { x: 560, y: 120 } },
  },
  {
    label: 'Cây có hướng',
    kind: 'thuong',
    text: '6 5\n1 2\n1 3\n2 4\n2 5\n3 6',
    pos: { 1: { x: 320, y: 60 }, 2: { x: 200, y: 190 }, 3: { x: 450, y: 190 }, 4: { x: 120, y: 330 }, 5: { x: 280, y: 330 }, 6: { x: 450, y: 330 } },
  },
  { label: 'Không có cạnh', kind: 'bien', text: '3 0' },
  {
    label: 'Vòng tròn',
    kind: 'bien',
    text: '4 4\n1 2\n2 3\n3 4\n4 1',
    pos: { 1: { x: 160, y: 100 }, 2: { x: 480, y: 100 }, 3: { x: 480, y: 310 }, 4: { x: 160, y: 310 } },
  },
  {
    label: 'Đủ bốn loại cạnh',
    kind: 'xau-nhat',
    text: '7 10\n1 2\n2 3\n3 4\n4 2\n1 4\n5 4\n5 6\n6 7\n7 5\n6 3',
    pos: { 1: { x: 90, y: 80 }, 2: { x: 250, y: 60 }, 3: { x: 410, y: 80 }, 4: { x: 250, y: 220 }, 5: { x: 330, y: 340 }, 6: { x: 520, y: 260 }, 7: { x: 560, y: 360 } },
  },
];

export const coreG2: SimCore<G2Input, G2State> = {
  inputHelp: 'Dòng đầu n m (≤ 2·10^5). m dòng sau, mỗi dòng một cạnh có hướng u v (không khuyên, không cạnh lặp). Hình được vẽ khi n ≤ 12 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseG2,
  presets: presetsG2,
  random: () => {
    const n = randInt(5, 8);
    const es = randomEdges(n, randInt(n, n + 5), true, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG2,
};

/** Giải trọn bài THAMHIEM bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG2(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
