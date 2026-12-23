// H15: Edmonds-Karp. BFS trên đồ thị dư (cạnh e và cạnh ngược e ^ 1), đẩy lượng bằng cạnh hẹp nhất trên đường.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type H15Input = GraphInput;

export interface H15State {
  n: number;
  edges: GEdge[];
  flow: number[]; // luồng trên từng ống
  total: number;
  round: number;
  seen: boolean[];
}

export const SPEC: GraphSpec = { directed: true, weighted: true, maxN: 200, maxM: 2000, wMax: 1000000, multi: true };
export const LIMIT_N = 8;
export const LIMIT_M = 14;

function* run(input: H15Input, record: boolean): Generator<Step<H15State>, string, void> {
  const { n, edges } = input;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  const to: number[] = [];
  const cap: number[] = [];
  edges.forEach((e) => {
    adj[e.u].push(to.length);
    to.push(e.v);
    cap.push(e.w);
    adj[e.v].push(to.length);
    to.push(e.u);
    cap.push(0);
  });
  let total = 0;
  let round = 0;
  let pe: number[] = new Array<number>(n + 1).fill(-1);
  let askedBack = false;
  let askedNeck = false;
  const counters = { visit: 0, compare: 0 };
  const name = (e: number) => (e & 1 ? `${to[e ^ 1]} ⇠ ${to[e]} (ngược)` : `${to[e ^ 1]} → ${to[e]}`);
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number; path?: number[] }, vars: Record<string, string | number>, extra: Partial<Step<H15State>> = {}): Step<H15State> => {
    const marks: Mark[] = [];
    const seen = pe.map((x) => x !== -1);
    for (let x = 1; x <= n; x++) {
      const t = `node:${x}`;
      if (x === cur.u) marks.push({ target: t, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: t, role: 'so-sanh' });
      else if (x === 1 || x === n) marks.push({ target: t, role: 'da-chot' });
      else if (seen[x]) marks.push({ target: t, role: 'so-sanh' });
    }
    const path = new Set((cur.path ?? []).map((e) => e >> 1));
    const tree = new Set<number>();
    for (let x = 1; x <= n; x++) if (pe[x] >= 0) tree.add(pe[x] >> 1);
    edges.forEach((e, k) => {
      const f = cap[2 * k + 1];
      if (cur.e !== undefined && k === cur.e >> 1) marks.push({ target: `edge:${k}`, role: 'dang-xet' });
      else if (path.has(k)) marks.push({ target: `edge:${k}`, role: 'ket-qua' });
      else if (tree.has(k)) marks.push({ target: `edge:${k}`, role: 'so-sanh' });
      else if (e.w > 0 && f === e.w) marks.push({ target: `edge:${k}`, role: 'loai' });
    });
    return {
      anchor,
      state: { n, edges, flow: edges.map((_, k) => cap[2 * k + 1]), total, round, seen },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  while (true) {
    round++;
    pe = new Array<number>(n + 1).fill(-1);
    pe[1] = -2;
    if (record) yield mk('bfs', `Lượt ${round}: BFS từ 1 trên đồ thị dư, tìm đường ít ống nhất tới ${n}.`, { u: 1 }, { 'lượt': round, 'tổng luồng': total });
    const q: number[] = [1];
    for (let h = 0; h < q.length && pe[n] === -1; h++) {
      const u = q[h];
      for (const e of adj[u]) {
        const v = to[e];
        counters.compare++;
        if (cap[e] > 0 && pe[v] === -1) {
          pe[v] = e;
          q.push(v);
          counters.visit++;
          if (record) {
            let extra: Partial<Step<H15State>> = {};
            if (e & 1 && !askedBack) {
              askedBack = true;
              extra = {
                ask: {
                  prompt: `BFS đi từ ${u} tới ${v} theo chiều NGƯỢC của ống ${v} → ${u} (đang chảy ${cap[e]}). Điều đó nghĩa là gì?`,
                  ...choices(`bớt nước đang chảy trên ống ${v} → ${u} để dồn sang hướng khác`, [`nước chảy ngược từ ${u} sang ${v} trong ống`, 'BFS bị sai, phải bỏ cạnh này']),
                  explain: `Cạnh ngược còn bằng lượng đang chảy xuôi. Đẩy qua nó là rút bớt nước của ống ${v} → ${u}: nước tới ${v} được chuyển sang đường khác. Không có nước chảy ngược thật.`,
                },
              };
            }
            yield mk('tham', `Từ ${u}: cạnh dư ${name(e)} còn ${cap[e]} > 0, ${v} chưa thăm. Ghi nhớ ${v} đến từ cạnh này.`, { u, v, e }, { u, v, 'còn': cap[e] }, extra);
          }
        }
      }
    }
    if (pe[n] === -1) {
      if (record) yield mk('khong-duong', `Không còn đường từ 1 tới ${n} trên đồ thị dư: luồng đã cực đại.`, {}, { 'tổng luồng': total });
      break;
    }
    const path: number[] = [];
    for (let v = n; v !== 1; v = to[pe[v] ^ 1]) path.push(pe[v]);
    path.reverse();
    let f = Infinity;
    for (const e of path) f = Math.min(f, cap[e]);
    if (record) {
      const nodes = [1, ...path.map((e) => to[e])];
      let extra: Partial<Step<H15State>> = {};
      if (!askedNeck) {
        askedNeck = true;
        const caps = path.map((e) => cap[e]);
        extra = {
          ask: {
            prompt: `Đường ${nodes.join(' → ')}, các cạnh dư còn ${caps.join(', ')}. Đẩy thêm được bao nhiêu?`,
            ...choices(String(f), [String(Math.max(...caps)), String(caps.reduce((a, b) => a + b, 0)), String(caps[0])].filter((x, i, a) => x !== String(f) && a.indexOf(x) === i)),
            explain: `Nước đi qua mọi ống trên đường nên bị chặn bởi ống hẹp nhất: min = ${f}.`,
          },
        };
      }
      yield mk('nut-chai', `Đường tăng ${nodes.join(' → ')} (${path.length} cạnh). Cạnh hẹp nhất còn ${f}.`, { path }, { 'đẩy': f }, extra);
    }
    for (const e of path) {
      cap[e] -= f;
      cap[e ^ 1] += f;
    }
    total += f;
    if (record) yield mk('day', `Đẩy ${f}: mỗi cạnh trên đường bớt ${f}, cạnh ngược của nó thêm ${f}. Tổng luồng ${total}.`, { path }, { 'đẩy': f, 'tổng luồng': total });
  }
  if (record) yield mk('in', `Luồng cực đại: ${total}.`, {}, { 'tổng luồng': total });
  return String(total);
}

export function parseH15(text: string): ParseResult<H15Input> {
  const r = parseGraph(text, SPEC);
  if (!r.ok) return r;
  if (r.value.n < 2) return { ok: false, error: 'Cần n ≥ 2: trạm phát 1 và trạm nhận n phải khác nhau.' };
  if (r.next !== undefined && text.trim().split(/\s+/).length > r.next) return { ok: false, error: `Có số thừa sau ${r.value.edges.length} ống.` };
  return r;
}

export function* traceH15(input: H15Input): Generator<Step<H15State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], flow: [], total: 0, round: 0, seen: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH15: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 9\n1 2 10\n1 3 8\n2 3 2\n2 4 5\n3 5 10\n4 3 7\n4 6 7\n5 4 3\n5 6 6',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 220, y: 80 }, 3: { x: 220, y: 320 }, 4: { x: 420, y: 80 }, 5: { x: 420, y: 320 }, 6: { x: 580, y: 200 } },
  },
  {
    label: 'Phải rút lại nước',
    kind: 'thuong',
    text: '6 7\n1 2 1\n1 4 1\n2 3 1\n2 5 1\n4 3 1\n3 6 1\n5 6 1',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 220, y: 80 }, 3: { x: 420, y: 320 }, 4: { x: 220, y: 320 }, 5: { x: 420, y: 80 }, 6: { x: 580, y: 200 } },
  },
  { label: 'Không có đường', kind: 'bien', text: '4 2\n1 2 5\n3 4 5', pos: { 1: { x: 80, y: 200 }, 2: { x: 240, y: 200 }, 3: { x: 400, y: 200 }, 4: { x: 560, y: 200 } } },
  { label: 'Ống song song', kind: 'bien', text: '2 3\n1 2 4\n1 2 6\n2 1 9', pos: { 1: { x: 140, y: 200 }, 2: { x: 500, y: 200 } } },
  {
    label: 'Lưới nhiều đường',
    kind: 'xau-nhat',
    text: '8 13\n1 2 5\n1 3 5\n1 4 5\n2 5 3\n2 6 4\n3 5 4\n3 7 2\n4 6 3\n4 7 5\n5 8 6\n6 8 5\n7 8 6\n5 6 2',
    pos: { 1: { x: 50, y: 200 }, 2: { x: 200, y: 70 }, 3: { x: 200, y: 200 }, 4: { x: 200, y: 330 }, 5: { x: 420, y: 70 }, 6: { x: 420, y: 200 }, 7: { x: 420, y: 330 }, 8: { x: 590, y: 200 } },
  },
];

export const coreH15: SimCore<H15Input, H15State> = {
  inputHelp: 'Dòng đầu n m (n ≤ 200, m ≤ 2000). m dòng sau, mỗi dòng u v c: ống một chiều u → v chở tối đa c (0 ≤ c ≤ 10^6). Phát ở 1, nhận ở n. Hình được vẽ khi n ≤ 8 và m ≤ 14; có thể sửa đồ thị bằng hình.',
  parse: parseH15,
  presets: presetsH15,
  random: () => {
    const n = randInt(4, 7);
    const lines: string[] = [];
    const m = randInt(n, n + 5);
    for (let i = 0; i < m; i++) {
      const u = randInt(1, n - 1);
      let v = randInt(2, n);
      if (v === u) v = u === n ? 1 : u + 1;
      lines.push(`${u} ${v} ${randInt(1, 9)}`);
    }
    return `${n} ${m}\n${lines.join('\n')}`;
  },
  trace: traceH15,
};

/** Giải trọn bài TIEPNUOC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH15(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
