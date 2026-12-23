// G13: Bellman-Ford theo vòng (cạnh theo thứ tự đầu vào, dừng sớm), vòng thứ n tìm cạnh còn giãn, loang −∞.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G13Input = GraphInput;

/** null = chưa tới được (INF) */
export type D = number | null;

export interface G13State {
  n: number;
  edges: GEdge[];
  s: number;
  dist: D[];
  neg: boolean[];
  history: D[][];
  round: number;
}

export const SPEC: GraphSpec = { directed: true, weighted: true, allowNeg: true, wMax: 1000000, maxN: 1000, maxM: 5000, extra: ['s'] };
export const LIMIT_N = 10;
export const LIMIT_M = 20;

const DUMMY = { anchor: '', state: null as unknown as G13State, marks: [], vars: {}, counters: {}, message: '' } as Step<G13State>;
const show = (d: D) => (d === null ? '∞' : String(d));
const paren = (x: number) => (x < 0 ? `(${x})` : String(x));

function* run(input: G13Input, record: boolean): Generator<Step<G13State>, string, void> {
  const { n, edges } = input;
  const s = input.extra[0];
  const m = edges.length;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => adj[e.u].push(k));
  const dist: D[] = new Array<D>(n + 1).fill(null);
  const neg = new Array<boolean>(n + 1).fill(false);
  const parEdge = new Array<number>(n + 1).fill(-1);
  const history: D[][] = [];
  const hotEdges = new Set<number>();
  let round = 0;
  let askedRound = false;
  let askedNeg = false;
  const counters = { compare: 0, assign: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number }, vars: Record<string, string | number>, extra: Partial<Step<G13State>> = {}): Step<G13State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    for (let x = 1; x <= n; x++) {
      if (x === cur.u) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (neg[x]) marks.push({ target: `node:${x}`, role: 'ket-qua' });
      else if (dist[x] !== null) marks.push({ target: `node:${x}`, role: 'da-chot' });
    }
    for (let x = 1; x <= n; x++) if (parEdge[x] >= 0 && parEdge[x] !== cur.e && !hotEdges.has(parEdge[x])) marks.push({ target: `edge:${parEdge[x]}`, role: 'da-chot' });
    for (const k of hotEdges) if (k !== cur.e) marks.push({ target: `edge:${k}`, role: 'ket-qua' });
    if (cur.e !== undefined) marks.push({ target: `edge:${cur.e}`, role: 'dang-xet' });
    return { anchor, state: { n, edges, s, dist: [...dist], neg: [...neg], history: history.map((h) => [...h]), round }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  dist[s] = 0;
  history.push([...dist]);
  if (record) yield mk('goc', `dist[${s}] = 0, mọi đỉnh khác ∞. Sẽ giãn toàn bộ ${m} cạnh tối đa ${n - 1} vòng.`, { u: s }, { 'vòng': 0 });
  for (round = 1; round <= n - 1; round++) {
    let changed = false;
    for (let i = 0; i < m; i++) {
      const { u, v, w } = edges[i];
      const du = dist[u];
      if (du === null) continue;
      counters.compare++;
      const dv = dist[v];
      if (dv === null || du + w < dv) {
        dist[v] = du + w;
        parEdge[v] = i;
        changed = true;
        counters.assign++;
        let extra: Partial<Step<G13State>> = {};
        if (record && !askedRound && round >= 2) {
          askedRound = true;
          extra = {
            ask: {
              prompt: `Vòng ${round}: dist[${v}] vừa giảm từ ${show(dv)} xuống ${du + w}. Vì sao vòng ${round - 1} chưa tìm ra giá trị này?`,
              ...choices(`đường tốt hơn dùng nhiều cạnh hơn; mỗi vòng chỉ chắc chắn đúng thêm một cạnh`, ['vòng trước bị lỗi tính toán', 'vì cạnh âm luôn phải đợi vòng sau', 'vì đỉnh nguồn đổi']),
              explain: `Sau vòng k, mọi đường đi ngắn nhất dùng ≤ k cạnh đã được tìm ra. Đường tới ${v} qua ${u} cần nhiều cạnh hơn (hoặc cạnh xếp thứ tự không thuận), nên phải chờ thêm vòng.`,
            },
          };
        }
        if (record) yield mk('gian', `Vòng ${round}, cạnh ${u} → ${v} (w = ${w}): ${du} + ${paren(w)} = ${du + w} < ${show(dv)}, dist[${v}] = ${du + w}.`, { u, v, e: i }, { 'vòng': round, u, v, w, 'dist[v]': du + w }, extra);
      }
    }
    history.push([...dist]);
    if (record) yield mk('dung-som', changed ? `Hết vòng ${round}: có thay đổi, làm tiếp.` : `Hết vòng ${round}: không cạnh nào giãn được nữa, dừng sớm.`, {}, { 'vòng': round, 'thay đổi': changed ? 'có' : 'không' });
    if (!changed) break;
  }
  if (round > n - 1) round = n - 1;
  const q: number[] = [];
  for (let i = 0; i < m; i++) {
    const { u, v, w } = edges[i];
    const du = dist[u];
    const dv = dist[v];
    if (du !== null && (dv === null || du + w < dv) && !neg[v]) {
      neg[v] = true;
      hotEdges.add(i);
      q.push(v);
      let extra: Partial<Step<G13State>> = {};
      if (record && !askedNeg) {
        askedNeg = true;
        extra = {
          ask: {
            prompt: `Đã giãn ${n - 1} vòng mà cạnh ${u} → ${v} vẫn làm dist[${v}] giảm (${du} + ${paren(w)} < ${show(dv)}). Kết luận gì?`,
            ...choices(`có chu trình âm đi tới được ${v}: dist[${v}] giảm mãi được (−∞)`, ['chỉ cần thêm một vòng nữa là xong', 'cạnh này có trọng số âm nên luôn giảm', 'dữ liệu sai']),
            explain: `Đường đi đơn có tối đa ${n - 1} cạnh nên đã được tìm hết. Còn giảm được nghĩa là đường tốt hơn phải lặp đỉnh, tức là đi qua một chu trình tổng âm.`,
          },
        };
      }
      if (record) yield mk('con-giam', `Vòng kiểm tra: cạnh ${u} → ${v} vẫn giãn được (${du} + ${paren(w)} < ${show(dv)}). ${v} bị chu trình âm ảnh hưởng: −∞.`, { u, v, e: i }, { u, v, w }, extra);
    }
  }
  while (q.length) {
    const u = q.shift() as number;
    for (const k of adj[u]) {
      const v = edges[k].v;
      if (!neg[v]) {
        neg[v] = true;
        hotEdges.add(k);
        q.push(v);
        if (record) yield mk('lan', `Từ ${u} (−∞) đi tới được ${v}: ${v} cũng −∞.`, { u, v, e: k }, { u, v });
      }
    }
  }
  const out: string[] = [];
  for (let v = 1; v <= n; v++) out.push(neg[v] ? '-INF' : dist[v] === null ? 'INF' : String(dist[v]));
  if (record) yield mk('in', `Kết quả: ${out.join(' ')}.`, {}, {});
  return out.join(' ');
}

export const parseG13 = (text: string): ParseResult<G13Input> => parseGraph(text, SPEC);

export function* traceG13(input: G13Input): Generator<Step<G13State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], s: 0, dist: [], neg: [], history: [], round: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG13: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '4 5 1\n1 2 4\n1 3 2\n3 2 -3\n2 4 1\n3 4 5',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 320, y: 70 }, 3: { x: 320, y: 330 }, 4: { x: 560, y: 200 } },
  },
  {
    label: 'Có chu trình âm',
    kind: 'thuong',
    text: '5 5 1\n1 2 1\n2 3 -2\n3 2 1\n3 4 2\n5 1 1',
    pos: { 5: { x: 60, y: 200 }, 1: { x: 180, y: 200 }, 2: { x: 320, y: 80 }, 3: { x: 380, y: 300 }, 4: { x: 570, y: 220 } },
  },
  { label: 'Một đỉnh', kind: 'bien', text: '1 0 1' },
  {
    label: 'Cạnh xếp ngược (đủ n − 1 vòng)',
    kind: 'xau-nhat',
    text: '5 4 1\n4 5 -1\n3 4 2\n2 3 -1\n1 2 3',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 200, y: 200 }, 3: { x: 330, y: 200 }, 4: { x: 460, y: 200 }, 5: { x: 590, y: 200 } },
  },
  {
    label: 'Âm nhưng không có vòng âm',
    kind: 'bien',
    text: '4 5 1\n1 2 2\n2 3 -5\n3 4 2\n4 2 3\n1 4 1',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 280, y: 80 }, 3: { x: 520, y: 140 }, 4: { x: 380, y: 320 } },
  },
];

export const coreG13: SimCore<G13Input, G13State> = {
  inputHelp: 'Dòng đầu n m s (n ≤ 1000, m ≤ 5000). m dòng sau, mỗi dòng u v w: cửa một chiều u → v, đổi w điểm (|w| ≤ 10^6, có thể âm). Hình được vẽ khi n ≤ 10 và m ≤ 20; có thể sửa đồ thị bằng hình.',
  parse: parseG13,
  presets: presetsG13,
  random: () => {
    const n = randInt(4, 6);
    const es = randomEdges(n, randInt(n, n + 3), true, randInt);
    return `${n} ${es.length} ${randInt(1, n)}\n${es.map(([u, v]) => `${u} ${v} ${randInt(-3, 8)}`).join('\n')}`;
  },
  trace: traceG13,
};

/** Giải trọn bài DOIDIEM bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG13(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
