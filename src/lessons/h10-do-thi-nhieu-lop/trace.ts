// H10: Dijkstra trên đồ thị trạng thái (k, v): k là số phiếu đã dùng. Trả tiền ở lại lớp k, dùng phiếu sang lớp k + 1.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export interface H10Input extends GraphInput {
  K: number;
}

export interface H10State {
  n: number;
  K: number;
  edges: GEdge[];
  dist: (number | null)[][];
  heap: [number, number, number][];
  done: boolean[][];
}

export const SPEC: GraphSpec = { directed: false, weighted: true, maxN: 10000, maxM: 20000, wMax: 1e6 };
export const LIMIT_N = 8;
export const LIMIT_M = 14;
export const LIMIT_K = 3;

export function parseH10(text: string): ParseResult<H10Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 3) return { ok: false, error: 'Dòng đầu cần ba số n m K.' };
  const K = Number(tok[2]);
  if (!Number.isInteger(K) || K < 0 || K > 10) return { ok: false, error: `K = ${tok[2]}: đề cho 0 ≤ K ≤ 10.` };
  const g = parseGraph(`${tok[0]} ${tok[1]}\n${tok.slice(3).join(' ')}`, SPEC);
  if (!g.ok) return g;
  if (g.next !== tok.length - 1) return { ok: false, error: `Thừa ${tok.length - 1 - (g.next ?? 0)} số sau cạnh cuối.` };
  const w0 = g.value.edges.findIndex((e) => e.w < 1);
  if (w0 >= 0) return { ok: false, error: `Cạnh thứ ${w0 + 1}: giá vé phải từ 1 tới 10^6.` };
  return { ok: true, value: { ...g.value, K } };
}

/** Mảng luôn sắp theo (d, k, v): lấy ra cùng thứ tự với priority_queue/heapq. */
function pushT(a: [number, number, number][], x: [number, number, number]) {
  let i = a.length;
  a.push(x);
  const less = (p: [number, number, number], q: [number, number, number]) => p[0] < q[0] || (p[0] === q[0] && (p[1] < q[1] || (p[1] === q[1] && p[2] < q[2])));
  while (i > 0 && less(x, a[i - 1])) {
    a[i] = a[i - 1];
    i--;
  }
  a[i] = x;
}

function* run(input: H10Input, record: boolean): Generator<Step<H10State>, string, void> {
  const { n, edges, K } = input;
  const adj: [number, number, number][][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, idx) => {
    adj[e.u].push([e.v, e.w, idx]);
    adj[e.v].push([e.u, e.w, idx]);
  });
  const dist: number[][] = Array.from({ length: K + 1 }, () => new Array<number>(n + 1).fill(Infinity));
  const done: boolean[][] = Array.from({ length: K + 1 }, () => new Array<boolean>(n + 1).fill(false));
  const heap: [number, number, number][] = [];
  let askedVe = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H10State>> = {}): Step<H10State> => ({
    anchor,
    state: { n, K, edges, dist: dist.map((r) => r.map((x) => (x === Infinity ? null : x))), heap: heap.map((h) => [...h] as [number, number, number]), done: done.map((r) => [...r]) },
    marks,
    vars,
    counters: {},
    message,
    ...extra,
  });
  dist[0][1] = 0;
  heap.push([0, 0, 1]);
  while (heap.length) {
    const [d, k, u] = heap.shift() as [number, number, number];
    if (record) yield mk('lay', `Lấy (${d}, lớp ${k}, thành phố ${u}) nhỏ nhất ra khỏi heap.`, [{ target: `node:${u}`, role: 'dang-xet' }, { target: `cell:${k},${u}`, role: 'dang-xet' }], { d, k, u });
    if (d > dist[k][u]) {
      if (record) yield mk('cu', `Bản cũ: dist[${k}][${u}] đã là ${dist[k][u]} < ${d}. Bỏ qua.`, [{ target: `node:${u}`, role: 'loai' }, { target: `cell:${k},${u}`, role: 'loai' }], { d, k, u });
      continue;
    }
    done[k][u] = true;
    for (const [v, w, idx] of adj[u]) {
      if (d + w < dist[k][v]) {
        const old = dist[k][v];
        dist[k][v] = d + w;
        pushT(heap, [d + w, k, v]);
        if (record) yield mk('tra', `Trả ${w} đi ${u} → ${v}, vẫn ở lớp ${k}: dist[${k}][${v}] ${old === Infinity ? '∞' : old} → ${d + w}.`, [{ target: `node:${u}`, role: 'dang-xet' }, { target: `node:${v}`, role: 'so-sanh' }, { target: `edge:${idx}`, role: 'so-sanh' }, { target: `cell:${k},${v}`, role: 'so-sanh' }], { k, u, v, 'dist mới': d + w });
      }
      if (k < K && d < dist[k + 1][v]) {
        const old = dist[k + 1][v];
        let extra: Partial<Step<H10State>> = {};
        if (record && !askedVe) {
          askedVe = true;
          extra = {
            ask: {
              prompt: `Đang ở (lớp ${k}, ${u}) với chi phí ${d}. Dùng một phiếu cho đường ${u} → ${v} (giá ${w}) thì tới trạng thái nào, chi phí bao nhiêu?`,
              ...choices(`(lớp ${k + 1}, ${v}) với chi phí ${d}`, [`(lớp ${k}, ${v}) với chi phí ${d}`, `(lớp ${k + 1}, ${v}) với chi phí ${d + w}`]),
              explain: 'Dùng phiếu thì không mất tiền nhưng đã tiêu một phiếu: sang lớp sau, chi phí giữ nguyên.',
            },
          };
        }
        dist[k + 1][v] = d;
        pushT(heap, [d, k + 1, v]);
        if (record) yield mk('ve', `Dùng phiếu cho ${u} → ${v} (miễn ${w}): sang lớp ${k + 1}, dist[${k + 1}][${v}] ${old === Infinity ? '∞' : old} → ${d}.`, [{ target: `node:${u}`, role: 'dang-xet' }, { target: `node:${v}`, role: 'so-sanh' }, { target: `edge:${idx}`, role: 'ket-qua' }, { target: `cell:${k + 1},${v}`, role: 'so-sanh' }], { k, u, v, 'dist mới': d }, extra);
      }
    }
  }
  let best = Infinity;
  let bk = -1;
  for (let k = 0; k <= K; k++)
    if (dist[k][n] < best) {
      best = dist[k][n];
      bk = k;
    }
  const res = best === Infinity ? '-1' : String(best);
  if (record) yield mk('in', best === Infinity ? `Không tới được ${n}: in −1.` : `Đáp án min dist[k][${n}] = ${best} (dùng ${bk} phiếu).`, best === Infinity ? [] : [{ target: `node:${n}`, role: 'ket-qua' }, { target: `cell:${bk},${n}`, role: 'ket-qua' }], { 'kết quả': res });
  return res;
}

export function* traceH10(input: H10Input): Generator<Step<H10State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M || input.K > LIMIT_K) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, K: 0, edges: [], dist: [], heap: [], done: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N}, m ≤ ${LIMIT_M}, K ≤ ${LIMIT_K}. Kết quả: ${res}.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH10: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 7 1\n1 2 4\n1 3 2\n2 4 5\n3 4 8\n4 6 3\n3 5 10\n5 6 1',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 220, y: 80 }, 3: { x: 220, y: 320 }, 4: { x: 400, y: 200 }, 5: { x: 400, y: 340 }, 6: { x: 570, y: 260 } },
  },
  {
    label: 'Phiếu cho đường đắt nhất',
    kind: 'thuong',
    text: '5 6 1\n1 2 7\n2 5 9\n1 3 1\n3 4 1\n4 5 20\n2 3 5',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 300, y: 80 }, 3: { x: 220, y: 320 }, 4: { x: 420, y: 320 }, 5: { x: 560, y: 180 } },
  },
  { label: 'Không có phiếu', kind: 'bien', text: '3 2 0\n1 2 5\n2 3 6', pos: { 1: { x: 100, y: 200 }, 2: { x: 320, y: 200 }, 3: { x: 540, y: 200 } } },
  { label: 'Không tới được', kind: 'bien', text: '4 2 1\n1 2 3\n3 4 3', pos: { 1: { x: 100, y: 120 }, 2: { x: 300, y: 120 }, 3: { x: 300, y: 300 }, 4: { x: 520, y: 300 } } },
  {
    label: 'Nhiều đường song song',
    kind: 'xau-nhat',
    text: '7 10 2\n1 2 3\n1 3 9\n2 3 4\n2 4 8\n3 5 2\n4 5 6\n4 6 1\n5 6 7\n5 7 12\n6 7 5',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 180, y: 80 }, 3: { x: 180, y: 320 }, 4: { x: 340, y: 80 }, 5: { x: 340, y: 320 }, 6: { x: 480, y: 200 }, 7: { x: 600, y: 300 } },
  },
];

export const coreH10: SimCore<H10Input, H10State> = {
  inputHelp: 'Dòng 1: n m K. m dòng: u v w (đường hai chiều giá w). Hình vẽ khi n ≤ 8, m ≤ 14, K ≤ 3; có thể sửa đồ thị bằng hình.',
  parse: parseH10,
  presets: presetsH10,
  random: () => {
    const n = randInt(5, 8);
    const es = randomEdges(n, randInt(n, n + 4), false, randInt);
    return `${n} ${es.length} ${randInt(1, 2)}\n${es.map(([u, v]) => `${u} ${v} ${randInt(1, 12)}`).join('\n')}`;
  },
  trace: traceH10,
};

/** Giải trọn bài VEXE bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH10(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
