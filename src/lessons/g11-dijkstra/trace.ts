// G11: Dijkstra với heap và mảng done; nếu có cạnh âm thì đối chiếu với Bellman-Ford ở bước cuối.
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';

export interface G11Input {
  n: number;
  s: number;
  edges: GEdge[];
}

export interface G11State {
  n: number;
  s: number;
  edges: GEdge[];
  dist: (number | null)[];
  done: boolean[];
  heap: [number, number][];
  u: number | null;
  wrong: number[];
  truth: (number | null)[] | null;
  negCycle: boolean;
}

const SIM_N = 15;
const SIM_M = 40;

export function parseG11(text: string, lim = { n: SIM_N, m: SIM_M, w: 999, allowNeg: true }): ParseResult<G11Input> {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (!lines.length) return { ok: false, error: 'Dòng 1 cần ba số n, m, s.' };
  const h = parseInts(lines[0]);
  if (!h.ok) return { ok: false, error: `Dòng 1: "${h.bad}" không phải số nguyên.` };
  if (h.nums.length !== 3) return { ok: false, error: `Dòng 1 cần đúng ba số n, m, s; đang có ${h.nums.length} số.` };
  const [n, m, s] = h.nums;
  if (n < 1 || n > lim.n) return { ok: false, error: `n phải từ 1 đến ${lim.n} để hình còn đọc được, đang là ${n}.` };
  if (m < 0 || m > lim.m) return { ok: false, error: `m phải từ 0 đến ${lim.m}, đang là ${m}.` };
  if (s < 1 || s > n) return { ok: false, error: `Đỉnh nguồn s phải từ 1 đến ${n}, đang là ${s}.` };
  if (lines.length !== m + 1) return { ok: false, error: `Cần ${m} dòng cạnh sau dòng 1, đang có ${lines.length - 1}. Sửa số m ở dòng 1 nếu đã thêm hoặc bớt cạnh.` };
  const edges: GEdge[] = [];
  let neg = false;
  for (let i = 1; i <= m; i++) {
    const r = parseInts(lines[i]);
    if (!r.ok) return { ok: false, error: `Dòng ${i + 1}: "${r.bad}" không phải số nguyên.` };
    if (r.nums.length !== 3) return { ok: false, error: `Dòng ${i + 1}: mỗi cạnh gồm ba số u v w.` };
    const [u, v, w] = r.nums;
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Dòng ${i + 1}: đỉnh phải từ 1 đến ${n}.` };
    if (Math.abs(w) > lim.w) return { ok: false, error: `Dòng ${i + 1}: trọng số phải trong khoảng ±${lim.w}.` };
    if (w < 0) {
      if (!lim.allowNeg) return { ok: false, error: `Dòng ${i + 1}: trọng số phải không âm.` };
      neg = true;
    }
    edges.push({ u, v, w });
  }
  return {
    ok: true,
    value: { n, s, edges },
    warning: neg ? 'Có cạnh trọng số âm. Dijkstra không đảm bảo đúng trong trường hợp này; bước cuối sẽ đối chiếu với kết quả thật.' : undefined,
  };
}

function bellmanFord(n: number, s: number, edges: GEdge[]): { dist: (number | null)[]; negCycle: boolean } {
  const dist: (number | null)[] = new Array(n + 1).fill(null);
  dist[s] = 0;
  for (let k = 0; k < n - 1; k++) {
    for (const e of edges) {
      const du = dist[e.u];
      if (du !== null && (dist[e.v] === null || du + e.w < (dist[e.v] as number))) dist[e.v] = du + e.w;
    }
  }
  const negCycle = edges.some((e) => dist[e.u] !== null && (dist[e.v] === null || (dist[e.u] as number) + e.w < (dist[e.v] as number)));
  return { dist, negCycle };
}

const less = (a: [number, number], b: [number, number]) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);

export function* traceG11(input: G11Input): Generator<Step<G11State>, (number | null)[], void> {
  const { n, s, edges } = input;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => adj[e.u].push(k));
  const dist: (number | null)[] = new Array(n + 1).fill(null);
  const done: boolean[] = new Array(n + 1).fill(false);
  const parentEdge: number[] = new Array(n + 1).fill(-1);
  let heap: [number, number][] = [];
  let compare = 0;
  let visit = 0;
  let assign = 0;
  let wrong: number[] = [];
  let truth: (number | null)[] | null = null;
  let negCycle = false;

  const mk = (
    anchor: string,
    message: string,
    o: { u?: number; v?: number; edge?: number; edgeRole?: Mark['role']; vars?: Record<string, string | number>; ask?: Step<G11State>['ask']; final?: boolean } = {},
  ): Step<G11State> => {
    const marks: Mark[] = [];
    for (let x = 1; x <= n; x++) {
      if (o.final && wrong.includes(x)) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (o.final && dist[x] !== null) marks.push({ target: `node:${x}`, role: 'ket-qua' });
      else if (x === o.u) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (x === o.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (done[x]) marks.push({ target: `node:${x}`, role: 'da-chot' });
    }
    for (let x = 1; x <= n; x++) if (parentEdge[x] >= 0) marks.push({ target: `edge:${parentEdge[x]}`, role: 'da-chot' });
    if (o.edge !== undefined) marks.push({ target: `edge:${o.edge}`, role: o.edgeRole ?? 'dang-xet' });
    return {
      anchor,
      state: { n, s, edges, dist: [...dist], done: [...done], heap: [...heap].sort((a, b) => (less(a, b) ? -1 : 1)), u: o.u ?? null, wrong: [...wrong], truth, negCycle },
      marks,
      vars: { u: o.u ?? '–', ...(o.vars ?? {}), 'số cặp trong heap': heap.length },
      counters: { compare, assign, visit },
      message,
      ask: o.ask,
    };
  };

  dist[s] = 0;
  heap.push([0, s]);
  assign++;
  yield mk('khoi-tao', `dist[${s}] = 0, mọi đỉnh khác là ∞. Đưa cặp (0, ${s}) vào heap.`, { vars: { s } });

  while (heap.length) {
    let best = 0;
    for (let k = 1; k < heap.length; k++) if (less(heap[k], heap[best])) best = k;
    const [d, u] = heap[best];
    const candidates = [...new Set(heap.filter(([, x]) => !done[x]).map(([, x]) => x))].sort((a, b) => a - b);
    let ask: Step<G11State>['ask'];
    if (!done[u] && candidates.length >= 2) {
      const opts = candidates.slice(0, 5);
      if (!opts.includes(u)) opts[opts.length - 1] = u;
      opts.sort((a, b) => a - b);
      ask = {
        prompt: 'Đỉnh nào sẽ được chốt tiếp theo?',
        options: opts.map((x) => `Đỉnh ${x} (dist = ${dist[x]})`),
        answer: opts.indexOf(u),
        explain: `Heap luôn trả về cặp có khoảng cách nhỏ nhất: (${d}, ${u}). Trong các đỉnh chưa chốt, đỉnh ${u} có dist nhỏ nhất.`,
      };
    }
    heap = heap.filter((_, k) => k !== best);
    yield mk('lay-dinh', `Lấy cặp nhỏ nhất (${d}, ${u}) ra khỏi heap.`, { u, vars: { d }, ask });
    if (done[u]) {
      yield mk('bo-qua', `Đỉnh ${u} đã chốt với dist = ${dist[u]}. Cặp (${d}, ${u}) là bản cũ còn sót trong heap: bỏ qua.`, { u, vars: { d } });
      continue;
    }
    done[u] = true;
    visit++;
    yield mk('chot', `Chốt đỉnh ${u}: dist[${u}] = ${dist[u]}. Mọi đường khác tới ${u} phải đi qua một đỉnh chưa chốt có dist ≥ ${dist[u]}, nên không ngắn hơn.`, { u, vars: { d, [`dist[${u}]`]: dist[u] as number } });
    for (const k of adj[u]) {
      const { v, w } = edges[k];
      yield mk('duyet-canh', `Xét cạnh ${u} → ${v}, trọng số ${w}.`, { u, v, edge: k, vars: { v, w } });
      compare++;
      const cand = (dist[u] as number) + w;
      const better = dist[v] === null || cand < (dist[v] as number);
      const dv = dist[v] === null ? '∞' : String(dist[v]);
      yield mk(
        'gian',
        better ? `dist[${u}] + ${w} = ${cand} < dist[${v}] = ${dv}: tìm được đường tốt hơn tới ${v}.` : `dist[${u}] + ${w} = ${cand} ≥ dist[${v}] = ${dv}: không cải thiện.`,
        {
          u,
          v,
          edge: k,
          edgeRole: better ? 'dang-xet' : 'loai',
          vars: { v, w, [`dist[${u}] + w`]: cand, [`dist[${v}]`]: dv },
          ask: {
            prompt: `dist[${u}] = ${dist[u]}, cạnh ${u} → ${v} nặng ${w}, dist[${v}] = ${dv}. Có cập nhật dist[${v}] không?`,
            options: [`Có, dist[${v}] = ${cand}`, 'Không'],
            answer: better ? 0 : 1,
            explain: better ? `${cand} nhỏ hơn ${dv}.` : `${cand} không nhỏ hơn ${dv}.`,
          },
        },
      );
      if (better) {
        dist[v] = cand;
        parentEdge[v] = k;
        heap.push([cand, v]);
        assign++;
        yield mk('cap-nhat', `Gán dist[${v}] = ${cand} và đưa cặp (${cand}, ${v}) vào heap.${done[v] ? ` Chú ý: đỉnh ${v} đã chốt rồi mà vẫn giảm được, do có cạnh âm.` : ''}`, {
          u,
          v,
          edge: k,
          vars: { v, w, [`dist[${v}]`]: cand, 'dist mới': cand },
        });
      }
    }
  }

  const neg = edges.some((e) => e.w < 0);
  let msg = 'Heap rỗng: mọi đỉnh tới được đều đã chốt. Đỉnh còn ∞ thì in −1.';
  if (neg) {
    const bf = bellmanFord(n, s, edges);
    truth = bf.dist;
    negCycle = bf.negCycle;
    if (bf.negCycle) {
      msg = 'Có chu trình âm tới được từ s: đường đi ngắn nhất không tồn tại, kết quả của Dijkstra vô nghĩa.';
    } else {
      wrong = [];
      for (let x = 1; x <= n; x++) if (bf.dist[x] !== dist[x]) wrong.push(x);
      msg = wrong.length
        ? `Có cạnh âm nên Dijkstra sai ở ${wrong.map((x) => `đỉnh ${x} (Dijkstra ra ${dist[x]}, đúng là ${bf.dist[x]})`).join('; ')}. Đỉnh bị chốt quá sớm không được giãn lại.`
        : 'Có cạnh âm nhưng lần này Dijkstra tình cờ vẫn ra đúng. Hãy thử bộ "Phản ví dụ trọng số âm".';
    }
  }
  yield mk('in-kq', msg, { final: true });
  return dist;
}

/** Ví dụ có sẵn kèm vị trí đỉnh dễ nhìn. */
export const presetsG11: (Preset & { pos?: Record<number, { x: number; y: number }> })[] = [
  {
    label: '6 đỉnh, 9 cạnh',
    kind: 'thuong',
    text: '6 9 1\n1 2 7\n1 3 9\n1 6 14\n2 3 10\n2 4 15\n3 4 11\n3 6 2\n4 5 6\n6 5 9',
    pos: { 1: { x: 70, y: 210 }, 2: { x: 200, y: 345 }, 3: { x: 270, y: 205 }, 4: { x: 450, y: 345 }, 5: { x: 575, y: 180 }, 6: { x: 300, y: 60 } },
  },
  {
    label: 'Có đỉnh không tới được',
    kind: 'bien',
    text: '4 2 1\n1 2 5\n3 4 1',
    pos: { 1: { x: 120, y: 120 }, 2: { x: 300, y: 120 }, 3: { x: 120, y: 300 }, 4: { x: 300, y: 300 } },
  },
  {
    label: 'Phản ví dụ trọng số âm',
    kind: 'bien',
    text: '4 4 1\n1 2 2\n1 3 5\n3 2 -4\n2 4 1',
    pos: { 1: { x: 90, y: 210 }, 2: { x: 330, y: 90 }, 3: { x: 330, y: 330 }, 4: { x: 560, y: 90 } },
  },
  {
    label: '7 đỉnh, dist giảm nhiều lần',
    kind: 'xau-nhat',
    text: (() => {
      const es: string[] = [];
      for (let i = 1; i <= 7; i++) for (let j = i + 1; j <= 7; j++) es.push(`${i} ${j} ${(j - i) * (j - i)}`);
      return `7 ${es.length} 1\n${es.join('\n')}`;
    })(),
  },
];

export function randomG11(): string {
  const n = randInt(5, 8);
  const m = randInt(n, Math.min(2 * n + 2, 16));
  const es: string[] = [];
  const seen = new Set<string>();
  while (es.length < m) {
    const u = randInt(1, n);
    const v = randInt(1, n);
    if (u === v || seen.has(`${u},${v}`)) continue;
    seen.add(`${u},${v}`);
    es.push(`${u} ${v} ${randInt(1, 12)}`);
  }
  return `${n} ${m} 1\n${es.join('\n')}`;
}

export const coreG11: SimCore<G11Input, G11State> = {
  inputHelp: `Dòng 1: n (1 đến ${SIM_N}), m (0 đến ${SIM_M}), đỉnh nguồn s.\nm dòng sau: cạnh có hướng u v w. Trọng số âm được phép trong mô phỏng để xem Dijkstra sai thế nào.\nCó thể sửa đồ thị bằng hình: bấm "Sửa đồ thị bằng hình" phía trên khung vẽ.`,
  parse: (t) => parseG11(t),
  presets: presetsG11,
  random: randomG11,
  trace: traceG11,
};

/** Giải bài DUONGDI bằng chính generator trên, để đối chiếu với C++. */
export function solve(text: string): string {
  const r = parseG11(text, { n: 100000, m: 200000, w: 1e9, allowNeg: false });
  if (!r.ok) throw new Error(r.error);
  const gen = traceG11(r.value);
  let res = gen.next();
  while (!res.done) res = gen.next();
  return res.value.slice(1).map((d) => (d === null ? -1 : d)).join(' ') + '\n';
}
