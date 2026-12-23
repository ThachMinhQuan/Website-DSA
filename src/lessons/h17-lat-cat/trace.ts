// H17: luồng cực đại bằng Dinic (mỗi đường đẩy là một bước), rồi BFS trên đồ thị dư lấy phía S, in các tuyến S → ngoài S.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type H17Input = GraphInput;

export interface H17State {
  n: number;
  edges: GEdge[];
  flow: number[];
  total: number;
  phase: number;
  inS: boolean[];
  cut: number[]; // chỉ số tuyến (từ 0) đã chọn đóng
  sideKnown: boolean;
}

export const SPEC: GraphSpec = { directed: true, weighted: true, maxN: 500, maxM: 5000, wMax: 1000000000, multi: true };
export const LIMIT_N = 8;
export const LIMIT_M = 14;

function* run(input: H17Input, record: boolean): Generator<Step<H17State>, string, void> {
  const { n, edges } = input;
  const m = edges.length;
  const s = 1;
  const t = n;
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
  let phase = 0;
  const inS = new Array<boolean>(n + 1).fill(false);
  const cut: number[] = [];
  let sideKnown = false;
  let askedCut = false;
  let askedHet = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; e?: number; path?: number[] }, vars: Record<string, string | number>, extra: Partial<Step<H17State>> = {}): Step<H17State> => {
    const marks: Mark[] = [];
    for (let x = 1; x <= n; x++) {
      const tg = `node:${x}`;
      if (x === cur.u) marks.push({ target: tg, role: 'dang-xet' });
      else if (sideKnown && inS[x]) marks.push({ target: tg, role: 'so-sanh' });
      else if (x === s || x === t) marks.push({ target: tg, role: 'da-chot' });
    }
    const path = new Set((cur.path ?? []).map((e) => e >> 1));
    const cs = new Set(cut);
    edges.forEach((_, k) => {
      if (k === cur.e) marks.push({ target: `edge:${k}`, role: 'dang-xet' });
      else if (cs.has(k)) marks.push({ target: `edge:${k}`, role: 'ket-qua' });
      else if (path.has(k)) marks.push({ target: `edge:${k}`, role: 'so-sanh' });
      else if (cap[2 * k] === 0) marks.push({ target: `edge:${k}`, role: 'loai' });
    });
    return {
      anchor,
      state: { n, edges, flow: edges.map((_, k) => cap[2 * k + 1]), total, phase, inS: [...inS], cut: [...cut], sideKnown },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  const level = new Array<number>(n + 1).fill(-1);
  const it = new Array<number>(n + 1).fill(0);
  while (true) {
    phase++;
    level.fill(-1);
    level[s] = 0;
    const q: number[] = [s];
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const e of adj[u]) {
        counters.compare++;
        if (cap[e] > 0 && level[to[e]] < 0) {
          level[to[e]] = level[u] + 1;
          q.push(to[e]);
        }
      }
    }
    if (record) {
      const lv: string[] = [];
      for (let x = 1; x <= n; x++) if (level[x] >= 0) lv.push(`${x}:${level[x]}`);
      yield mk('bfs', `Pha ${phase} của Dinic: lớp trên đồ thị dư ${lv.join(', ')}.${level[t] < 0 ? ` ${t} không có lớp.` : ''}`, { u: s }, { pha: phase, 'tổng luồng': total });
    }
    if (level[t] < 0) {
      if (record) {
        let extra: Partial<Step<H17State>> = {};
        if (!askedHet) {
          askedHet = true;
          extra = {
            ask: {
              prompt: `Luồng cực đại là ${total}. Chi phí nhỏ nhất để chặn đường từ 1 tới ${n} là?`,
              ...choices(String(total), [String(edges.reduce((a, e) => a + e.w, 0)), String(Math.min(...edges.map((e) => e.w).concat([total + 1])))].filter((x, i, a) => x !== String(total) && a.indexOf(x) === i)),
              explain: 'Định lý luồng cực đại – lát cắt cực tiểu: hai con số bằng nhau.',
            },
          };
        }
        yield mk('het', `Không còn đường tăng. Luồng cực đại ${total} = chi phí chặn nhỏ nhất.`, {}, { 'tổng luồng': total }, extra);
      }
      break;
    }
    it.fill(0);
    while (true) {
      const path: number[] = [];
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
          u = to[e ^ 1];
          it[u]++;
          continue;
        }
        const e = adj[u][it[u]];
        path.push(e);
        u = to[e];
      }
      if (u !== t) break;
      let f = Infinity;
      for (const e of path) f = Math.min(f, cap[e]);
      for (const e of path) {
        cap[e] -= f;
        cap[e ^ 1] += f;
      }
      total += f;
      counters.visit++;
      if (record) yield mk('day', `Đẩy ${f} theo ${[s, ...path.map((e) => to[e])].join(' → ')}. Tổng luồng ${total}.`, { path }, { 'đẩy': f, 'tổng luồng': total });
    }
  }
  inS[s] = true;
  sideKnown = true;
  const q: number[] = [s];
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    for (const e of adj[u]) {
      if (cap[e] > 0 && !inS[to[e]]) {
        inS[to[e]] = true;
        q.push(to[e]);
        if (record) yield mk('phia', `Từ ${u} còn đi được tới ${to[e]} trên đồ thị dư (${e & 1 ? 'cạnh ngược' : `còn ${cap[e]}`}): ${to[e]} thuộc phía S.`, { u: to[e], e: e >> 1 }, { u, v: to[e] });
      }
    }
  }
  for (let i = 0; i < m; i++) {
    if (inS[edges[i].u] && !inS[edges[i].v]) {
      cut.push(i);
      if (record) {
        let extra: Partial<Step<H17State>> = {};
        if (!askedCut) {
          askedCut = true;
          const f = cap[2 * i + 1];
          extra = {
            ask: {
              prompt: `Tuyến ${i + 1}: ${edges[i].u} → ${edges[i].v}, đi từ S ra ngoài S, sức chứa ${edges[i].w}. Luồng trên nó lúc này là?`,
              ...choices(`${f} (đầy)`, [`0 (rỗng)`, `nhỏ hơn ${edges[i].w}`].filter((x) => x !== `${f} (đầy)`)),
              explain: `Nếu còn dư thì BFS đã đi qua và ${edges[i].v} thuộc S. Vậy tuyến đầy: luồng = ${f} = sức chứa.`,
            },
          };
        }
        yield mk('cat', `Tuyến ${i + 1} (${edges[i].u} → ${edges[i].v}, chi phí ${edges[i].w}) đi từ S ra ngoài: đóng.`, { e: i }, { 'tuyến': i + 1, 'chi phí': edges[i].w }, extra);
      }
    }
  }
  if (record) yield mk('in', `Đóng ${cut.length} tuyến (${cut.map((i) => i + 1).join(', ') || 'không tuyến nào'}), tổng ${total}.`, {}, { 'chi phí': total });
  return `${total}\n${[cut.length, ...cut.map((i) => i + 1)].join(' ')}`;
}

export function parseH17(text: string): ParseResult<H17Input> {
  const r = parseGraph(text, SPEC);
  if (!r.ok) return r;
  if (r.value.n < 2) return { ok: false, error: 'Cần n ≥ 2: thành phố 1 và n phải khác nhau.' };
  const bad = r.value.edges.findIndex((e) => e.w < 1);
  if (bad >= 0) return { ok: false, error: `Tuyến thứ ${bad + 1}: chi phí phải ≥ 1.` };
  if (r.next !== undefined && text.trim().split(/\s+/).length > r.next) return { ok: false, error: `Có số thừa sau ${r.value.edges.length} tuyến.` };
  return r;
}

export function* traceH17(input: H17Input): Generator<Step<H17State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], flow: [], total: 0, phase: 0, inS: [], cut: [], sideKnown: false }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH17: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 9\n1 2 4\n1 3 7\n2 3 2\n2 4 3\n3 5 3\n4 6 6\n5 4 2\n5 6 4\n4 3 5',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 220, y: 80 }, 3: { x: 220, y: 320 }, 4: { x: 420, y: 80 }, 5: { x: 420, y: 320 }, 6: { x: 580, y: 200 } },
  },
  {
    label: 'Cổ chai ở giữa',
    kind: 'thuong',
    text: '6 7\n1 2 9\n1 3 9\n2 4 1\n3 4 2\n4 5 9\n4 6 9\n5 6 9',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 200, y: 80 }, 3: { x: 200, y: 320 }, 4: { x: 340, y: 200 }, 5: { x: 470, y: 80 }, 6: { x: 590, y: 200 } },
  },
  { label: 'Đã cách ly', kind: 'bien', text: '4 2\n1 2 3\n4 3 3', pos: { 1: { x: 80, y: 200 }, 2: { x: 240, y: 200 }, 3: { x: 400, y: 200 }, 4: { x: 560, y: 200 } } },
  { label: 'Hai chiều', kind: 'bien', text: '3 4\n1 2 5\n2 1 5\n2 3 4\n3 2 1', pos: { 1: { x: 100, y: 200 }, 2: { x: 320, y: 200 }, 3: { x: 540, y: 200 } } },
  {
    label: 'Nhiều lớp',
    kind: 'xau-nhat',
    text: '8 13\n1 2 5\n1 3 5\n1 4 5\n2 5 3\n2 6 4\n3 5 4\n3 7 2\n4 6 3\n4 7 5\n5 8 6\n6 8 5\n7 8 6\n6 3 2',
    pos: { 1: { x: 50, y: 200 }, 2: { x: 200, y: 70 }, 3: { x: 200, y: 200 }, 4: { x: 200, y: 330 }, 5: { x: 420, y: 70 }, 6: { x: 420, y: 200 }, 7: { x: 420, y: 330 }, 8: { x: 590, y: 200 } },
  },
];

export const coreH17: SimCore<H17Input, H17State> = {
  inputHelp: 'Dòng đầu n m (n ≤ 500, m ≤ 5000). m dòng sau, mỗi dòng u v c: tuyến xe một chiều u → v, đóng tốn c (1 ≤ c ≤ 10^9). Dịch ở 1, thủ đô ở n. Hình được vẽ khi n ≤ 8 và m ≤ 14; có thể sửa đồ thị bằng hình.',
  parse: parseH17,
  presets: presetsH17,
  random: () => {
    const n = randInt(4, 7);
    const lines: string[] = [];
    const m = randInt(n, n + 5);
    for (let i = 0; i < m; i++) {
      const u = randInt(1, n - 1);
      let v = randInt(2, n);
      if (v === u) v = u + 1;
      lines.push(`${u} ${v} ${randInt(1, 9)}`);
    }
    return `${n} ${m}\n${lines.join('\n')}`;
  },
  trace: traceH17,
};

/** Giải trọn bài CHANDICH bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH17(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
