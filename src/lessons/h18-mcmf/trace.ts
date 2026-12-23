// H18: luồng chi phí nhỏ nhất, mỗi lượt SPFA tìm đường rẻ nhất trên đồ thị dư (cạnh ngược cước −w), đẩy tối đa.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { readInts } from '../_cay/kit';
import type { GraphPreset } from '../_do-thi/kit';

export interface H18Input {
  n: number;
  K: number;
  es: { u: number; v: number; c: number; w: number }[];
}

export interface H18State {
  n: number;
  edges: GEdge[]; // w = sức chở để vẽ
  cost: number[];
  flow: number[];
  dist: (number | null)[];
  sent: number;
  total: number;
  round: number;
}

export const LIMIT_N = 7;
export const LIMIT_M = 12;

export function parseH18(text: string): ParseResult<H18Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 3) return { ok: false, error: 'Dòng đầu cần ba số n m K.' };
  const [n, m, K] = d;
  if (n < 2 || n > 100) return { ok: false, error: `n = ${n}: đề cho 2 ≤ n ≤ 100.` };
  if (m < 0 || m > 1000) return { ok: false, error: `m = ${m}: đề cho 0 ≤ m ≤ 1000.` };
  if (K < 1 || K > 1e9) return { ok: false, error: `K = ${K}: đề cho 1 ≤ K ≤ 10^9.` };
  if (d.length !== 3 + 4 * m) return { ok: false, error: `Cần đúng ${m} tuyến, mỗi tuyến 4 số u v c w (${4 * m} số), đang có ${d.length - 3}.` };
  const es: H18Input['es'] = [];
  for (let i = 0; i < m; i++) {
    const [u, v, c, w] = d.slice(3 + 4 * i, 7 + 4 * i);
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Tuyến thứ ${i + 1}: kho phải trong 1..${n}.` };
    if (u === v) return { ok: false, error: `Tuyến thứ ${i + 1}: u = v = ${u}, đề không cho phép.` };
    if (c < 0 || c > 100) return { ok: false, error: `Tuyến thứ ${i + 1}: sức chở c = ${c} phải trong 0..100.` };
    if (w < 0 || w > 1000) return { ok: false, error: `Tuyến thứ ${i + 1}: cước w = ${w} phải trong 0..1000.` };
    es.push({ u, v, c, w });
  }
  return { ok: true, value: { n, K, es } };
}

function* run(input: H18Input, record: boolean): Generator<Step<H18State>, string, void> {
  const { n, K, es } = input;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  const to: number[] = [];
  const cap: number[] = [];
  const cost: number[] = [];
  for (const e of es) {
    adj[e.u].push(to.length);
    to.push(e.v);
    cap.push(e.c);
    cost.push(e.w);
    adj[e.v].push(to.length);
    to.push(e.u);
    cap.push(0);
    cost.push(-e.w);
  }
  const edges: GEdge[] = es.map((e) => ({ u: e.u, v: e.v, w: e.c }));
  const INF = Infinity;
  let flow = 0;
  let total = 0;
  let round = 0;
  let dist = new Array<number>(n + 1).fill(INF);
  let askedBack = false;
  let askedNeck = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number; path?: number[] }, vars: Record<string, string | number>, extra: Partial<Step<H18State>> = {}): Step<H18State> => {
    const marks: Mark[] = [];
    for (let x = 1; x <= n; x++) {
      const t = `node:${x}`;
      if (x === cur.u) marks.push({ target: t, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: t, role: 'so-sanh' });
      else if (x === 1 || x === n) marks.push({ target: t, role: 'da-chot' });
    }
    const path = new Set((cur.path ?? []).map((e) => e >> 1));
    es.forEach((e, k) => {
      if (cur.e !== undefined && k === cur.e >> 1) marks.push({ target: `edge:${k}`, role: 'dang-xet' });
      else if (path.has(k)) marks.push({ target: `edge:${k}`, role: 'ket-qua' });
      else if (e.c > 0 && cap[2 * k] === 0) marks.push({ target: `edge:${k}`, role: 'loai' });
      else if (cap[2 * k + 1] > 0) marks.push({ target: `edge:${k}`, role: 'da-chot' });
    });
    return {
      anchor,
      state: { n, edges, cost: es.map((e) => e.w), flow: es.map((_, k) => cap[2 * k + 1]), dist: dist.map((x) => (x === INF ? null : x)), sent: flow, total, round },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  const pe = new Array<number>(n + 1).fill(-1);
  const inq = new Array<boolean>(n + 1).fill(false);
  while (flow < K) {
    round++;
    dist = new Array<number>(n + 1).fill(INF);
    pe.fill(-1);
    dist[1] = 0;
    const q: number[] = [1];
    inq[1] = true;
    if (record) yield mk('spfa', `Lượt ${round}: SPFA tìm đường rẻ nhất từ 1 tới ${n} trên đồ thị dư (đã chở ${flow}/${K}).`, { u: 1 }, { 'lượt': round, 'đã chở': flow, 'tổng cước': total });
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      inq[u] = false;
      for (const e of adj[u]) {
        const v = to[e];
        counters.compare++;
        if (cap[e] > 0 && dist[u] + cost[e] < dist[v]) {
          const before = dist[v];
          dist[v] = dist[u] + cost[e];
          pe[v] = e;
          counters.visit++;
          if (!inq[v]) {
            inq[v] = true;
            q.push(v);
          }
          if (record) {
            let extra: Partial<Step<H18State>> = {};
            if (e & 1 && !askedBack) {
              askedBack = true;
              extra = {
                ask: {
                  prompt: `Đi từ ${u} sang ${v} bằng cách bớt hàng đang chở trên tuyến ${v} → ${u} (cước ${-cost[e]}/tấn). Cước của bước này mỗi tấn là?`,
                  ...choices(String(cost[e]), [String(-cost[e]), '0'].filter((x) => x !== String(cost[e]))),
                  explain: `Bớt một tấn trên tuyến ${v} → ${u} thì được trả lại ${-cost[e]}: cước âm ${cost[e]}. Vì có cước âm nên không dùng Dijkstra thường được.`,
                },
              };
            }
            yield mk('noi', `${u} → ${v}${e & 1 ? ' (cạnh ngược)' : ''}: ${dist[u]} + (${cost[e]}) = ${dist[v]} < ${before === INF ? '∞' : before}. Cập nhật dist[${v}].`, { u: v, v: u, e }, { u, v, 'dist[v]': dist[v] }, extra);
          }
        }
      }
    }
    if (dist[n] === INF) {
      if (record) yield mk('het', `Không còn đường từ 1 tới ${n}: chỉ chở được ${flow} tấn.`, {}, { 'đã chở': flow, 'tổng cước': total });
      break;
    }
    const path: number[] = [];
    for (let v = n; v !== 1; v = to[pe[v] ^ 1]) path.push(pe[v]);
    path.reverse();
    let f = K - flow;
    for (const e of path) f = Math.min(f, cap[e]);
    if (record) {
      const caps = path.map((e) => cap[e]);
      let extra: Partial<Step<H18State>> = {};
      if (!askedNeck) {
        askedNeck = true;
        extra = {
          ask: {
            prompt: `Đường rẻ nhất ${[1, ...path.map((e) => to[e])].join(' → ')}, cước ${dist[n]}/tấn, các cạnh còn chở được ${caps.join(', ')}, còn thiếu ${K - flow} tấn. Chở thêm bao nhiêu?`,
            ...choices(String(f), [String(Math.max(...caps)), String(K - flow), String(Math.min(...caps))].filter((x, i, a) => x !== String(f) && a.indexOf(x) === i)),
            explain: `min(cạnh hẹp nhất ${Math.min(...caps)}, phần còn thiếu ${K - flow}) = ${f}.`,
          },
        };
      }
      yield mk('nut-chai', `Đường rẻ nhất ${[1, ...path.map((e) => to[e])].join(' → ')} cước ${dist[n]}/tấn. Chở thêm ${f} tấn (cạnh hẹp nhất hoặc phần còn thiếu).`, { path }, { 'cước/tấn': dist[n], 'chở thêm': f }, extra);
    }
    for (const e of path) {
      cap[e] -= f;
      cap[e ^ 1] += f;
    }
    flow += f;
    total += f * dist[n];
    if (record) yield mk('day', `Chở ${f} tấn × ${dist[n]} = ${f * dist[n]}. Đã chở ${flow}, tổng cước ${total}.`, { path }, { 'đã chở': flow, 'tổng cước': total });
  }
  if (record) yield mk('in', `Chở được ${flow} tấn, tổng cước nhỏ nhất ${total}.`, {}, { 'đã chở': flow, 'tổng cước': total });
  return `${flow} ${total}`;
}

export function* traceH18(input: H18Input): Generator<Step<H18State>, string, void> {
  if (input.n > LIMIT_N || input.es.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], cost: [], flow: [], dist: [], sent: 0, total: 0, round: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH18: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '5 7 6\n1 2 4 2\n1 3 3 5\n2 3 2 1\n2 4 2 6\n3 4 4 2\n3 5 2 7\n4 5 5 1',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 230, y: 80 }, 3: { x: 230, y: 320 }, 4: { x: 420, y: 200 }, 5: { x: 590, y: 200 } },
  },
  {
    label: 'Phải trả lại hàng',
    kind: 'thuong',
    text: '4 5 2\n1 2 1 1\n1 3 1 3\n2 3 1 1\n2 4 1 3\n3 4 1 1',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 320, y: 70 }, 3: { x: 320, y: 330 }, 4: { x: 560, y: 200 } },
  },
  { label: 'Không đủ đường', kind: 'bien', text: '3 2 10\n1 2 4 1\n2 3 3 1', pos: { 1: { x: 100, y: 200 }, 2: { x: 320, y: 200 }, 3: { x: 540, y: 200 } } },
  { label: 'Không tới được', kind: 'bien', text: '3 1 5\n2 3 4 1', pos: { 1: { x: 100, y: 200 }, 2: { x: 320, y: 200 }, 3: { x: 540, y: 200 } } },
  {
    label: 'Nhiều tuyến rẻ đắt',
    kind: 'xau-nhat',
    text: '6 11 9\n1 2 3 1\n1 3 3 4\n1 4 3 2\n2 3 2 1\n2 5 2 5\n3 5 3 1\n3 6 2 6\n4 3 2 1\n4 6 3 4\n5 6 4 1\n2 4 1 0',
    pos: { 1: { x: 50, y: 200 }, 2: { x: 210, y: 70 }, 3: { x: 300, y: 200 }, 4: { x: 210, y: 330 }, 5: { x: 440, y: 80 }, 6: { x: 590, y: 220 } },
  },
];

export const coreH18: SimCore<H18Input, H18State> = {
  inputHelp: 'Dòng đầu n m K (n ≤ 100, m ≤ 1000, K ≤ 10^9). m dòng sau, mỗi dòng u v c w: tuyến một chiều u → v chở tối đa c tấn (≤ 100), cước w mỗi tấn (≤ 1000). Hình được vẽ khi n ≤ 7 và m ≤ 12.',
  parse: parseH18,
  presets: presetsH18,
  random: () => {
    const n = randInt(4, 6);
    const m = randInt(n, n + 4);
    const lines: string[] = [];
    for (let i = 0; i < m; i++) {
      const u = randInt(1, n - 1);
      let v = randInt(2, n);
      if (v === u) v = u + 1;
      lines.push(`${u} ${v} ${randInt(1, 5)} ${randInt(0, 9)}`);
    }
    return `${n} ${m} ${randInt(2, 10)}\n${lines.join('\n')}`;
  },
  trace: traceH18,
};

/** Giải trọn bài CHOHANG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH18(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
