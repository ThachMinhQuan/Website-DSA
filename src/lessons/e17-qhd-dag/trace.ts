// E17: QHĐ trên DAG theo thứ tự tô pô (Kahn). dist = đường dài nhất từ 1, cnt = số đường đạt.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

const MOD = 1000000007;

export interface E17Input {
  n: number;
  edges: [number, number, number][];
}

export interface E17State {
  n: number;
  edges: [number, number, number][];
  dist: (number | null)[];
  cnt: number[];
  queue: number[];
  topo: number[];
  u: number;
  edge: number;
  /** Bước cuối: các cạnh nằm trên một đường dài nhất tới n. */
  best: number[];
}

const DUMMY = { anchor: '', state: null as unknown as E17State, marks: [], vars: {}, counters: {}, message: '' } as Step<E17State>;

export function parseE17(text: string): ParseResult<E17Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n m.' };
  const nums = tok.map(Number);
  const bad = tok.findIndex((t, k) => !/^\d+$/.test(t) || !Number.isSafeInteger(nums[k]));
  if (bad >= 0) return { ok: false, error: `"${tok[bad]}" không phải số nguyên không âm.` };
  const [n, m] = nums;
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (m > 400000) return { ok: false, error: `m = ${m}: đề cho 0 ≤ m ≤ 4·10^5.` };
  if (tok.length !== 2 + 3 * m) return { ok: false, error: `Cần ${m} cạnh, mỗi cạnh ba số u v w (${3 * m} số), đang có ${tok.length - 2}.` };
  const edges: [number, number, number][] = [];
  const indeg = new Array<number>(n + 1).fill(0);
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  for (let k = 0; k < m; k++) {
    const [u, v, w] = nums.slice(2 + 3 * k, 5 + 3 * k);
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Cạnh ${k + 1}: đỉnh phải trong 1..${n}.` };
    if (u === v) return { ok: false, error: `Cạnh ${k + 1} là khuyên ${u} → ${u}: đồ thị phải không có chu trình.` };
    if (w < 1 || w > 1e9) return { ok: false, error: `Cạnh ${k + 1}: w = ${w}, đề cho 1 ≤ w ≤ 10^9.` };
    edges.push([u, v, w]);
    adj[u].push(v);
    indeg[v]++;
  }
  const q: number[] = [];
  for (let v = 1; v <= n; v++) if (!indeg[v]) q.push(v);
  for (let i = 0; i < q.length; i++) for (const v of adj[q[i]]) if (--indeg[v] === 0) q.push(v);
  if (q.length < n) return { ok: false, error: 'Đồ thị có chu trình: đề yêu cầu đồ thị có hướng không chu trình.' };
  return { ok: true, value: { n, edges } };
}

function* longest(input: E17Input, record: boolean): Generator<Step<E17State>, [number | null, number, (number | null)[]], void> {
  const { n, edges } = input;
  const out: number[][] = Array.from({ length: n + 1 }, () => []);
  const indeg = new Array<number>(n + 1).fill(0);
  edges.forEach(([u, v], k) => {
    out[u].push(k);
    indeg[v]++;
  });
  const dist = new Array<number | null>(n + 1).fill(null);
  const cnt = new Array<number>(n + 1).fill(0);
  dist[1] = 0;
  cnt[1] = 1;
  const queue: number[] = [];
  for (let v = 1; v <= n; v++) if (!indeg[v]) queue.push(v);
  let head = 0;
  const topo: number[] = [];
  let u = 0;
  let edge = -1;
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E17State>> = {}): Step<E17State> =>
    record
      ? {
          anchor,
          state: { n, edges, dist: [...dist], cnt: [...cnt], queue: queue.slice(head), topo: [...topo], u, edge, best: [] },
          marks,
          vars: { u, 'dist[u]': dist[u] ?? '–', 'cnt[u]': cnt[u] },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  while (head < queue.length) {
    u = queue[head++];
    topo.push(u);
    edge = -1;
    if (record)
      yield mk('topo', dist[u] === null ? `Lấy ${u} ra khỏi hàng đợi. Chưa có đường từ 1 tới ${u}, các cạnh ra của nó không tạo đường mới.` : `Lấy ${u} ra khỏi hàng đợi: mọi cạnh vào ${u} đã xét, dist[${u}] = ${dist[u]} và cnt[${u}] = ${cnt[u]} là cuối cùng.`, [
        { target: `v:${u}`, role: 'dang-xet' },
      ]);
    for (const k of out[u]) {
      const [, v, w] = edges[k];
      edge = k;
      let anchor = 'xet-canh';
      let msg = '';
      const extra: Partial<Step<E17State>> = {};
      const du = dist[u];
      if (du !== null) {
        cmp++;
        const cand = du + w;
        const dv = dist[v];
        if (dv === null || cand > dv) {
          dist[v] = cand;
          cnt[v] = cnt[u];
          anchor = 'tot-hon';
          msg = `Cạnh ${u} → ${v} (${w}): ${du} + ${w} = ${cand} ${dv === null ? 'là đường đầu tiên tới' : `dài hơn ${dv}, thay hẳn ở`} ${v}: dist = ${cand}, cnt = ${cnt[v]}.`;
        } else if (cand === dv) {
          const old = cnt[v];
          const val = (old + cnt[u]) % MOD;
          if (record && !asked) {
            asked = true;
            extra.ask = {
              prompt: `Cạnh ${u} → ${v}: ${du} + ${w} = ${cand} bằng dist[${v}]. cnt[${v}] đang là ${old}, cnt[${u}] = ${cnt[u]}. cnt[${v}] mới = ?`,
              ...choices(val, [old, cnt[u], old * cnt[u] === val ? old + cnt[u] + 1 : old * cnt[u]].filter((x) => x !== val)),
              explain: `Dài bằng nhau nên giữ các đường cũ và thêm các đường đi qua ${u}: ${old} + ${cnt[u]} = ${val}.`,
            };
          }
          cnt[v] = val;
          anchor = 'bang';
          msg = `Cạnh ${u} → ${v} (${w}): ${du} + ${w} = ${cand} bằng dist[${v}]. Cộng số đường: cnt[${v}] = ${old} + ${cnt[u]} = ${cnt[v]}.`;
        } else msg = `Cạnh ${u} → ${v} (${w}): ${du} + ${w} = ${cand} ngắn hơn ${dv}, bỏ qua.`;
      } else msg = `Cạnh ${u} → ${v}: ${u} chưa tới được từ 1, chỉ giảm bậc vào của ${v}.`;
      if (--indeg[v] === 0) {
        queue.push(v);
        msg += ` ${v} hết cạnh vào, cho vào hàng đợi.`;
      }
      if (record) yield mk(anchor, msg, [{ target: `v:${u}`, role: 'so-sanh' }, { target: `v:${v}`, role: 'dang-xet' }], extra);
    }
  }
  return [dist[n], cnt[n], dist];
}

const fmt = (d: number | null, c: number) => (d === null ? '-1' : `${d} ${c}`);

export const LIMIT_N = 8;
export const LIMIT_M = 16;

export function* traceE17(input: E17Input): Generator<Step<E17State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const [d, c] = runToEnd(longest(input, false));
    yield {
      anchor: 'in-kq',
      state: { n: 0, edges: [], dist: [], cnt: [], queue: [], topo: [], u: 0, edge: -1, best: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Đồ thị được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Kết quả: ${fmt(d, c)}.`,
    };
    return fmt(d, c);
  }
  let last: E17State | null = null;
  const gen = longest(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const [d, c, dist] = it.value;
  // cạnh nằm trên một đường dài nhất tới n: đi ngược từ n qua các cạnh "vừa khít"
  const best: number[] = [];
  if (d !== null) {
    const on = new Array<boolean>(input.n + 1).fill(false);
    on[input.n] = true;
    const topo = (last as E17State).topo;
    for (let i = topo.length - 1; i >= 0; i--) {
      const v = topo[i];
      if (!on[v]) continue;
      input.edges.forEach(([a, b, w], k) => {
        if (b === v && dist[a] !== null && (dist[a] as number) + w === dist[v]) {
          on[a] = true;
          best.push(k);
        }
      });
    }
  }
  yield {
    anchor: 'in-kq',
    state: { ...(last as E17State), u: 0, edge: -1, best },
    marks: [{ target: `v:${input.n}`, role: 'ket-qua' }],
    vars: {},
    counters: {},
    message: d === null ? `Không có đường từ 1 tới ${input.n}: in -1.` : `In ${d} ${c}. Các cạnh tô đậm nằm trên ít nhất một đường dài nhất.`,
  };
  return fmt(d, c);
}

export const presetsE17: Preset[] = [
  { label: 'Hai đường bằng nhau', kind: 'thuong', text: '5 6\n1 2 2\n1 3 3\n2 4 3\n3 4 2\n4 5 1\n2 5 2' },
  { label: 'Thứ tự lộn xộn', kind: 'thuong', text: '6 7\n3 6 4\n1 4 1\n4 3 2\n1 2 5\n2 3 1\n4 5 7\n5 6 1' },
  { label: 'Không tới được', kind: 'bien', text: '4 2\n1 2 3\n3 4 1' },
  { label: 'Một đỉnh', kind: 'bien', text: '1 0' },
  { label: 'Nhiều đường', kind: 'xau-nhat', text: '6 8\n1 2 1\n1 3 1\n2 4 1\n3 4 1\n2 5 1\n3 5 1\n4 6 1\n5 6 1' },
];

export const coreE17: SimCore<E17Input, E17State> = {
  inputHelp: 'Dòng đầu n m; m dòng sau mỗi dòng u v w (cạnh có hướng u → v dài w). Vẽ khi n ≤ 8, m ≤ 16.',
  parse: parseE17,
  presets: presetsE17,
  random: () => {
    const n = randInt(5, 7);
    const lines: string[] = [];
    for (let i = 1; i < n; i++) lines.push(`${i} ${i + 1} ${randInt(1, 4)}`);
    for (let k = 0; k < randInt(2, 4); k++) {
      const a = randInt(1, n - 2);
      lines.push(`${a} ${randInt(a + 2, n)} ${randInt(1, 6)}`);
    }
    return `${n} ${lines.length}\n${lines.join('\n')}`;
  },
  trace: traceE17,
};

/** Giải trọn bài DAG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE17(text);
  if (!p.ok) throw new Error(p.error);
  const [d, c] = runToEnd(longest(p.value, false));
  return `${fmt(d, c)}\n`;
}
