// G14: Floyd-Warshall. Mỗi k là một "lớp" của bảng; chỉ dừng lại ở các ô được cải thiện.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export interface G14Input extends GraphInput {
  queries: [number, number][];
}

export interface G14State {
  n: number;
  edges: GEdge[];
  d: number[][];
  k: number;
  queries: [number, number][];
  answers: number[];
}

export const SPEC: GraphSpec = { directed: true, weighted: true, allowNeg: true, wMax: 1000000, maxN: 150, maxM: 22350 };
export const LIMIT_N = 7;
export const LIMIT_M = 20;
const MAX_Q = 100000;

const DUMMY = { anchor: '', state: null as unknown as G14State, marks: [], vars: {}, counters: {}, message: '' } as Step<G14State>;
export const showD = (x: number) => (x === Infinity ? '∞' : String(x));
const paren = (x: number) => (x < 0 ? `(${x})` : String(x));

function floyd(n: number, edges: GEdge[]): number[][] {
  const d = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === j ? 0 : Infinity)));
  for (const { u, v, w } of edges) d[u][v] = Math.min(d[u][v], w);
  for (let k = 1; k <= n; k++)
    for (let i = 1; i <= n; i++) {
      if (d[i][k] === Infinity) continue;
      for (let j = 1; j <= n; j++) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
    }
  return d;
}

function* run(input: G14Input, record: boolean): Generator<Step<G14State>, string, void> {
  const { n, edges, queries } = input;
  const d: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(n + 1).fill(Infinity));
  let k = 0;
  let answers: number[] = [];
  let askedCell = false;
  let askedRow = false;
  const counters = { compare: 0, assign: 0 };
  const mk = (anchor: string, message: string, cur: { cell?: [number, number]; via?: number; edge?: number; hot?: [number, number][] }, vars: Record<string, string | number>, extra: Partial<Step<G14State>> = {}): Step<G14State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    const add = (i: number, j: number, role: Mark['role']) => marks.push({ target: `cell:${i},${j}`, role });
    if (k >= 1 && !cur.hot) {
      for (let j = 1; j <= n; j++) add(k, j, 'da-chot');
      for (let i = 1; i <= n; i++) add(i, k, 'da-chot');
    }
    if (cur.cell) {
      const [i, j] = cur.cell;
      add(i, k, 'so-sanh');
      add(k, j, 'so-sanh');
      add(i, j, 'dang-xet');
      marks.push({ target: `node:${i}`, role: 'dang-xet' }, { target: `node:${j}`, role: 'dang-xet' }, { target: `node:${k}`, role: 'so-sanh' });
    } else if (k >= 1 && !cur.hot) marks.push({ target: `node:${k}`, role: 'so-sanh' });
    for (const [i, j] of cur.hot ?? []) add(i, j, 'ket-qua');
    if (cur.edge !== undefined) marks.push({ target: `edge:${cur.edge}`, role: 'dang-xet' });
    return { anchor, state: { n, edges, d: d.map((r) => [...r]), k, queries, answers: [...answers] }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  for (let i = 1; i <= n; i++) d[i][i] = 0;
  if (record) yield mk('khoi-tao', 'd[i][i] = 0 (đứng yên), mọi ô khác ∞.', {}, {});
  edges.forEach(({ u, v, w }) => {
    d[u][v] = Math.min(d[u][v], w);
  });
  if (record) yield mk('canh', `Ghi ${edges.length} cạnh vào bảng: d[u][v] = w. Đây là bảng "không đi qua đỉnh trung gian nào".`, { hot: edges.map((e) => [e.u, e.v]) }, { 'số cạnh': edges.length });
  for (k = 1; k <= n; k++) {
    let extraK: Partial<Step<G14State>> = {};
    if (record && !askedRow && k >= 2) {
      askedRow = true;
      extraK = {
        ask: {
          prompt: `Khi xét trung gian k = ${k}, hàng ${k} và cột ${k} có thể thay đổi không?`,
          ...choices('không: d[k][k] = 0 nên d[i][k] + d[k][k] = d[i][k]', ['có, chúng thay đổi nhiều nhất', 'chỉ ô d[k][k] thay đổi', 'tuỳ trọng số']),
          explain: `Với j = k: d[i][k] + d[k][k] = d[i][k], không nhỏ hơn. Tương tự với i = k. Nhờ vậy cập nhật tại chỗ trên cùng một bảng vẫn đúng.`,
        },
      };
    }
    if (record) yield mk('trung-gian', `Cho phép đi qua đỉnh ${k}. Với mỗi cặp (i, j): thử i → ${k} → j, tức d[i][${k}] + d[${k}][j].`, {}, { k }, extraK);
    for (let i = 1; i <= n; i++) {
      if (d[i][k] === Infinity) continue;
      for (let j = 1; j <= n; j++) {
        counters.compare++;
        if (d[k][j] !== Infinity && d[i][k] + d[k][j] < d[i][j]) {
          const old = d[i][j];
          const nv = d[i][k] + d[k][j];
          let extra: Partial<Step<G14State>> = {};
          if (record && !askedCell) {
            askedCell = true;
            const wrong = [old === Infinity ? '∞ (giữ nguyên)' : `${old} (giữ nguyên)`, String(d[i][k]), String(d[k][j])].filter((x) => x !== String(nv));
            extra = {
              ask: {
                prompt: `k = ${k}: d[${i}][${k}] = ${d[i][k]}, d[${k}][${j}] = ${d[k][j]}, d[${i}][${j}] = ${showD(old)}. d[${i}][${j}] mới là?`,
                ...choices(String(nv), wrong),
                explain: `min(${showD(old)}, ${d[i][k]} + ${paren(d[k][j])}) = ${nv}: đi ${i} → ${k} → ${j} rẻ hơn.`,
              },
            };
          }
          d[i][j] = nv;
          counters.assign++;
          if (record) yield mk('gian', `d[${i}][${j}] = min(${showD(old)}, d[${i}][${k}] + d[${k}][${j}] = ${d[i][k]} + ${paren(d[k][j])}) = ${nv}.`, { cell: [i, j] }, { k, i, j, 'd[i][j]': nv }, extra);
        }
      }
    }
  }
  k = 0;
  answers = queries.map(([u, v]) => (d[u][v] === Infinity ? -1 : d[u][v]));
  if (record) yield mk('tra-loi', `Bảng đã xong. Trả lời ${queries.length} truy vấn bằng cách đọc ô d[u][v] (∞ in −1).`, { hot: queries.filter(([u, v]) => u <= n && v <= n) }, { 'truy vấn': queries.length });
  return answers.join('\n');
}

export function parseG14(text: string): ParseResult<G14Input> {
  const g = parseGraph(text, SPEC);
  if (!g.ok) return g;
  const tok = text.trim().split(/\s+/).filter(Boolean);
  let p = g.next as number;
  if (p >= tok.length) return { ok: false, error: 'Sau các cạnh cần số truy vấn q.' };
  const q = Number(tok[p++]);
  if (!Number.isInteger(q) || q < 1 || q > MAX_Q) return { ok: false, error: `q = ${tok[p - 1]}: cần 1 ≤ q ≤ ${MAX_Q}.` };
  if (tok.length - p < 2 * q) return { ok: false, error: `Cần ${q} truy vấn "u v"; dữ liệu chỉ đủ cho ${Math.floor((tok.length - p) / 2)}.` };
  const { n } = g.value;
  const queries: [number, number][] = [];
  for (let t = 1; t <= q; t++) {
    const u = Number(tok[p++]);
    const v = Number(tok[p++]);
    if (![u, v].every((x) => Number.isInteger(x) && x >= 1 && x <= n)) return { ok: false, error: `Truy vấn thứ ${t}: đỉnh phải từ 1 đến ${n}.` };
    queries.push([u, v]);
  }
  if (p < tok.length) return { ok: false, error: `Thừa dữ liệu sau ${q} truy vấn ("${tok[p]}").` };
  if (g.value.edges.some((e) => e.w < 0)) {
    const d = floyd(n, g.value.edges);
    for (let i = 1; i <= n; i++) if (d[i][i] < 0) return { ok: false, error: `Có chu trình âm đi qua đỉnh ${i} (d[${i}][${i}] = ${d[i][i]} < 0); đề bảo đảm không có trường hợp này.` };
  }
  return { ok: true, value: { ...g.value, queries } };
}

export function* traceG14(input: G14Input): Generator<Step<G14State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'tra-loi', state: { n: 0, edges: [], d: [], k: 0, queries: [], answers: [] }, marks: [], vars: {}, counters: {}, message: `Bảng được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG14: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '4 6\n1 2 5\n2 3 -2\n1 3 4\n3 4 1\n4 2 3\n2 1 2\n4\n1 4\n4 1\n3 2\n2 2',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 320, y: 70 }, 3: { x: 320, y: 330 }, 4: { x: 560, y: 200 } },
  },
  {
    label: 'Không tới được',
    kind: 'thuong',
    text: '4 3\n1 2 3\n2 3 4\n4 3 1\n3\n1 3\n3 1\n4 2',
    pos: { 1: { x: 90, y: 200 }, 2: { x: 250, y: 90 }, 3: { x: 410, y: 200 }, 4: { x: 570, y: 90 } },
  },
  { label: 'Một đỉnh', kind: 'bien', text: '1 0\n1\n1 1' },
  {
    label: 'Đường vòng rẻ hơn',
    kind: 'xau-nhat',
    text: '5 5\n1 5 100\n1 2 1\n2 3 1\n3 4 1\n4 5 1\n2\n1 5\n5 1',
    pos: { 1: { x: 70, y: 300 }, 2: { x: 170, y: 90 }, 3: { x: 330, y: 50 }, 4: { x: 490, y: 90 }, 5: { x: 580, y: 300 } },
  },
];

export const coreG14: SimCore<G14Input, G14State> = {
  inputHelp: 'Dòng đầu n m (n ≤ 150). m dòng u v w: đường một chiều u → v chi phí w (|w| ≤ 10^6, có thể âm, không có chu trình âm). Rồi q (≤ 10^5) và q dòng u v. Bảng được vẽ khi n ≤ 7 và m ≤ 20.',
  parse: parseG14,
  presets: presetsG14,
  random: () => {
    const n = randInt(3, 6);
    const es = randomEdges(n, randInt(n, n + 4), true, randInt);
    const q = randInt(2, 4);
    const qs = Array.from({ length: q }, () => `${randInt(1, n)} ${randInt(1, n)}`);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v} ${randInt(1, 9)}`).join('\n')}\n${q}\n${qs.join('\n')}`;
  },
  trace: traceG14,
};

/** Giải trọn bài DULICH bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG14(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
