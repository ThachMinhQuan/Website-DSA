// H16: Dinic. BFS gán lớp, rồi tìm đường s → t chỉ theo lớp tăng 1 với con trỏ it[u]; ngõ cụt thì gán lớp −1 và lùi.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type H16Input = GraphInput;

export interface H16State {
  n: number;
  s: number;
  t: number;
  edges: GEdge[];
  net: number[]; // luồng theo chiều u → v của cáp (âm: chiều ngược lại)
  level: number[];
  total: number;
  phase: number;
  path: number[]; // các đỉnh trên đường đang dò
}

export const SPEC: GraphSpec = { directed: false, weighted: true, maxN: 1000, maxM: 10000, wMax: 1000000000, multi: true, extra: ['s', 't'] };
export const LIMIT_N = 8;
export const LIMIT_M = 14;

function* run(input: H16Input, record: boolean): Generator<Step<H16State>, string, void> {
  const { n, edges } = input;
  const [s, t] = input.extra;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  const to: number[] = [];
  const cap: number[] = [];
  edges.forEach((e) => {
    adj[e.u].push(to.length);
    to.push(e.v);
    cap.push(e.w);
    adj[e.v].push(to.length);
    to.push(e.u);
    cap.push(e.w);
  });
  let total = 0;
  let phase = 0;
  let level = new Array<number>(n + 1).fill(-1);
  const it = new Array<number>(n + 1).fill(0);
  let path: number[] = [];
  let askedLui = false;
  let askedDay = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number; done?: boolean }, vars: Record<string, string | number>, extra: Partial<Step<H16State>> = {}): Step<H16State> => {
    const marks: Mark[] = [];
    const pathNodes = [s, ...path.map((e) => to[e])];
    const onPath = new Set(pathNodes);
    for (let x = 1; x <= n; x++) {
      const tg = `node:${x}`;
      if (x === cur.u) marks.push({ target: tg, role: 'dang-xet' });
      else if (x === s || x === t) marks.push({ target: tg, role: 'da-chot' });
      else if (onPath.has(x)) marks.push({ target: tg, role: 'so-sanh' });
      else if (phase > 0 && level[x] < 0) marks.push({ target: tg, role: 'loai' });
    }
    const pe = new Set(path.map((e) => e >> 1));
    edges.forEach((_, k) => {
      if (cur.e !== undefined && k === cur.e >> 1) marks.push({ target: `edge:${k}`, role: 'dang-xet' });
      else if (pe.has(k)) marks.push({ target: `edge:${k}`, role: cur.done ? 'ket-qua' : 'so-sanh' });
    });
    return {
      anchor,
      state: { n, s, t, edges, net: edges.map((_, k) => (cap[2 * k + 1] - cap[2 * k]) / 2), level: [...level], total, phase, path: pathNodes },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  while (true) {
    phase++;
    level = new Array<number>(n + 1).fill(-1);
    level[s] = 0;
    path = [];
    if (record) yield mk('bfs', `Pha ${phase}: BFS từ ${s} trên đồ thị dư, gán lớp (số cạnh ít nhất từ ${s}).`, { u: s }, { pha: phase, 'tổng luồng': total });
    const q: number[] = [s];
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const e of adj[u]) {
        counters.compare++;
        if (cap[e] > 0 && level[to[e]] < 0) {
          level[to[e]] = level[u] + 1;
          q.push(to[e]);
          counters.visit++;
          if (record) yield mk('lop', `${u} (lớp ${level[u]}) → ${to[e]} còn ${cap[e]}: ${to[e]} ở lớp ${level[to[e]]}.`, { u: to[e], v: u, e }, { u, v: to[e], 'lớp': level[to[e]] });
        }
      }
    }
    if (level[t] < 0) {
      if (record) yield mk('het', `BFS không tới được ${t}: hết đường tăng, dừng.`, {}, { 'tổng luồng': total });
      break;
    }
    it.fill(0);
    while (true) {
      path = [];
      let u = s;
      while (u !== t) {
        while (it[u] < adj[u].length) {
          const e = adj[u][it[u]];
          counters.compare++;
          if (cap[e] > 0 && level[to[e]] === level[u] + 1) break;
          it[u]++;
        }
        if (it[u] === adj[u].length) {
          if (u === s) break;
          level[u] = -1;
          const e = path.pop() as number;
          const back = to[e ^ 1];
          it[back]++;
          if (record) {
            let extra: Partial<Step<H16State>> = {};
            if (!askedLui) {
              askedLui = true;
              extra = {
                ask: {
                  prompt: `Từ ${u} không còn cạnh nào sang lớp ${level[back] + 2} với sức chứa > 0. Dinic làm gì?`,
                  ...choices(`gán lớp ${u} = −1, lùi về ${back} và bỏ qua cạnh ${back} – ${u}`, ['BFS lại từ đầu', 'kết thúc pha này']),
                  explain: `${u} là ngõ cụt trong pha này: đánh dấu để không ai vào nữa, lùi một bước và thử cạnh kế tiếp của ${back}.`,
                },
              };
            }
            yield mk('lui', `${u} là ngõ cụt trong đồ thị phân lớp: lớp ${u} = −1, lùi về ${back}.`, { u: back, v: u, e }, { u, 've': back }, extra);
          }
          u = back;
          continue;
        }
        const e = adj[u][it[u]];
        path.push(e);
        if (record) yield mk('tien', `${u} (lớp ${level[u]}) → ${to[e]} (lớp ${level[to[e]]}), còn ${cap[e]}: đi tiếp.`, { u: to[e], v: u, e }, { u, v: to[e], 'còn': cap[e] });
        u = to[e];
      }
      if (u !== t) break;
      let f = Infinity;
      for (const e of path) f = Math.min(f, cap[e]);
      const caps = path.map((e) => cap[e]);
      for (const e of path) {
        cap[e] -= f;
        cap[e ^ 1] += f;
      }
      total += f;
      if (record) {
        let extra: Partial<Step<H16State>> = {};
        if (!askedDay) {
          askedDay = true;
          extra = {
            ask: {
              prompt: `Tới ${t} theo đường ${[s, ...path.map((e) => to[e])].join(' → ')}, các cạnh còn ${caps.join(', ')}. Đẩy được bao nhiêu?`,
              ...choices(String(f), [String(Math.max(...caps)), String(caps.reduce((a, b) => a + b, 0))].filter((x, i, a) => x !== String(f) && a.indexOf(x) === i)),
              explain: `Lượng đẩy bằng cạnh hẹp nhất: ${f}. Cạnh hẹp nhất hết sức chứa, lượt sau con trỏ sẽ bỏ qua nó.`,
            },
          };
        }
        yield mk('day', `Tới ${t}: đẩy ${f} theo đường ${[s, ...path.map((e) => to[e])].join(' → ')}. Tổng luồng ${total}. Quay lại ${s} tìm đường tiếp trong pha này.`, { done: true }, { 'đẩy': f, 'tổng luồng': total }, extra);
      }
    }
    path = [];
  }
  if (record) yield mk('in', `Băng thông lớn nhất từ ${s} tới ${t}: ${total}.`, {}, { 'tổng luồng': total });
  return String(total);
}

export function parseH16(text: string): ParseResult<H16Input> {
  const r = parseGraph(text, SPEC);
  if (!r.ok) return r;
  if (r.value.extra[0] === r.value.extra[1]) return { ok: false, error: 's và t phải khác nhau.' };
  if (r.next !== undefined && text.trim().split(/\s+/).length > r.next) return { ok: false, error: `Có số thừa sau ${r.value.edges.length} cáp.` };
  return r;
}

export function* traceH16(input: H16Input): Generator<Step<H16State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, s: 0, t: 0, edges: [], net: [], level: [], total: 0, phase: 0, path: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH16: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '7 10 1 7\n1 2 6\n1 3 4\n2 3 3\n2 4 4\n3 5 5\n4 5 2\n4 7 3\n5 6 6\n6 7 4\n2 6 1',
    pos: { 1: { x: 50, y: 200 }, 2: { x: 200, y: 80 }, 3: { x: 200, y: 320 }, 4: { x: 370, y: 80 }, 5: { x: 370, y: 320 }, 6: { x: 500, y: 230 }, 7: { x: 600, y: 90 } },
  },
  {
    label: 'Ngõ cụt',
    kind: 'thuong',
    text: '6 6 1 6\n1 2 5\n1 3 5\n2 4 5\n3 5 5\n5 6 3\n2 5 1',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 220, y: 90 }, 3: { x: 220, y: 310 }, 4: { x: 420, y: 60 }, 5: { x: 420, y: 310 }, 6: { x: 590, y: 200 } },
  },
  { label: 's, t không thông', kind: 'bien', text: '4 2 1 4\n1 2 7\n3 4 7', pos: { 1: { x: 80, y: 200 }, 2: { x: 240, y: 200 }, 3: { x: 400, y: 200 }, 4: { x: 560, y: 200 } } },
  { label: 'Cáp song song', kind: 'bien', text: '2 3 2 1\n1 2 4\n2 1 5\n1 2 0', pos: { 1: { x: 140, y: 200 }, 2: { x: 500, y: 200 } } },
  {
    label: 'Nhiều lớp',
    kind: 'xau-nhat',
    text: '8 13 1 8\n1 2 4\n1 3 4\n1 4 4\n2 5 2\n2 6 3\n3 5 3\n3 7 2\n4 6 2\n4 7 3\n5 8 4\n6 8 4\n7 8 4\n5 6 1',
    pos: { 1: { x: 50, y: 200 }, 2: { x: 200, y: 70 }, 3: { x: 200, y: 200 }, 4: { x: 200, y: 330 }, 5: { x: 420, y: 70 }, 6: { x: 420, y: 200 }, 7: { x: 420, y: 330 }, 8: { x: 590, y: 200 } },
  },
];

export const coreH16: SimCore<H16Input, H16State> = {
  inputHelp: 'Dòng đầu n m s t (n ≤ 1000, m ≤ 10^4). m dòng sau, mỗi dòng u v c: cáp hai chiều băng thông c (0 ≤ c ≤ 10^9). Hình được vẽ khi n ≤ 8 và m ≤ 14; có thể sửa đồ thị bằng hình.',
  parse: parseH16,
  presets: presetsH16,
  random: () => {
    const n = randInt(4, 7);
    const lines: string[] = [];
    const m = randInt(n, n + 4);
    for (let i = 0; i < m; i++) {
      const u = randInt(1, n);
      let v = randInt(1, n);
      if (v === u) v = (u % n) + 1;
      lines.push(`${u} ${v} ${randInt(1, 9)}`);
    }
    return `${n} ${m} 1 ${n}\n${lines.join('\n')}`;
  },
  trace: traceH16,
};

/** Giải trọn bài BANGTHONG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH16(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
