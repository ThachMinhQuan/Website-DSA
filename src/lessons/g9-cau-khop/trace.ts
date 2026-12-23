// G9: num/low trên cây DFS (không đệ quy). Cầu: low[u] > num[p]. Khớp: low[u] >= num[p] (p không gốc) hoặc gốc có ≥ 2 con.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G9Input = GraphInput;

export interface G9State {
  n: number;
  edges: GEdge[];
  num: number[];
  low: number[];
  stack: number[];
  cut: boolean[];
  bridges: number[];
}

export const SPEC: GraphSpec = { directed: false, weighted: false, maxN: 100000, maxM: 100000 };
export const LIMIT_N = 12;
export const LIMIT_M = 24;

const DUMMY = { anchor: '', state: null as unknown as G9State, marks: [], vars: {}, counters: {}, message: '' } as Step<G9State>;

function* run(input: G9Input, record: boolean): Generator<Step<G9State>, string, void> {
  const { n, edges } = input;
  const adj: [number, number][][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => {
    adj[e.u].push([e.v, k]);
    adj[e.v].push([e.u, k]);
  });
  const num = new Array<number>(n + 1).fill(0);
  const low = new Array<number>(n + 1).fill(0);
  const it = new Array<number>(n + 1).fill(0);
  const pe = new Array<number>(n + 1).fill(-1);
  const child = new Array<number>(n + 1).fill(0);
  const cut = new Array<boolean>(n + 1).fill(false);
  const done = new Array<boolean>(n + 1).fill(false);
  const tree = new Set<number>();
  const back = new Set<number>();
  const bridgeIds: number[] = [];
  const bridges: [number, number][] = [];
  const st: number[] = [];
  let timer = 0;
  let askedBack = false;
  let askedCut = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number }, vars: Record<string, string | number>, extra: Partial<Step<G9State>> = {}): Step<G9State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    const top = st[st.length - 1];
    for (let x = 1; x <= n; x++) {
      if (x === (cur.u ?? top)) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (cut[x]) marks.push({ target: `node:${x}`, role: 'ket-qua' });
      else if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (done[x]) marks.push({ target: `node:${x}`, role: 'da-chot' });
      else if (num[x]) marks.push({ target: `node:${x}`, role: 'so-sanh' });
    }
    const isBridge = new Set(bridgeIds);
    edges.forEach((_, k) => {
      if (k === cur.e) marks.push({ target: `edge:${k}`, role: 'dang-xet' });
      else if (isBridge.has(k)) marks.push({ target: `edge:${k}`, role: 'ket-qua' });
      else if (tree.has(k)) marks.push({ target: `edge:${k}`, role: 'da-chot' });
      else if (back.has(k)) marks.push({ target: `edge:${k}`, role: 'so-sanh' });
    });
    return { anchor, state: { n, edges, num: [...num], low: [...low], stack: [...st], cut: [...cut], bridges: [...bridgeIds] }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  for (let s = 1; s <= n; s++) {
    if (num[s]) continue;
    num[s] = low[s] = ++timer;
    st.push(s);
    counters.visit++;
    if (record) yield mk('goc', `${s} chưa thăm: gốc của một cây DFS mới. num[${s}] = low[${s}] = ${timer}.`, { u: s }, { u: s, 'num[v]': timer });
    while (st.length) {
      const u = st[st.length - 1];
      if (it[u] < adj[u].length) {
        const [v, id] = adj[u][it[u]++];
        if (id === pe[u]) continue;
        counters.compare++;
        if (num[v]) {
          const before = low[u];
          low[u] = Math.min(low[u], num[v]);
          if (num[v] < num[u]) {
            back.add(id);
            let extra: Partial<Step<G9State>> = {};
            if (record && !askedBack) {
              askedBack = true;
              extra = {
                ask: {
                  prompt: `Cạnh ${u} – ${v} về tổ tiên ${v} (num[${v}] = ${num[v]}). Trước đó low[${u}] = ${before}. low[${u}] mới là?`,
                  ...choices(String(low[u]), [String(Math.max(before, num[v])), String(num[u]), String(low[v])].filter((x, i, a) => x !== String(low[u]) && a.indexOf(x) === i)),
                  explain: `low[${u}] = min(low[${u}], num[${v}]) = min(${before}, ${num[v]}) = ${low[u]}. Dùng num[${v}] chứ không dùng low[${v}]: cạnh ngược chỉ được đi một lần.`,
                },
              };
            }
            if (record) yield mk('nguoc', `Cạnh ${u} – ${v}: ${v} đã thăm và là tổ tiên (num ${num[v]} < ${num[u]}). Cạnh ngược: low[${u}] = min(${before}, ${num[v]}) = ${low[u]}.`, { u, v, e: id }, { u, v, 'low[u]': low[u] }, extra);
          } else if (record) {
            yield mk('nguoc', `Cạnh ${u} – ${v}: ${v} là hậu duệ đã xong; cạnh này đã được tính từ phía ${v}. low[${u}] giữ nguyên ${low[u]}.`, { u, v, e: id }, { u, v, 'low[u]': low[u] });
          }
        } else {
          pe[v] = id;
          num[v] = low[v] = ++timer;
          tree.add(id);
          st.push(v);
          counters.visit++;
          if (record) yield mk('cay', `Cạnh ${u} – ${v}: ${v} chưa thăm, đi xuống. num[${v}] = low[${v}] = ${timer}.`, { u: v, v: u, e: id }, { u, v, 'num[v]': timer });
        }
        continue;
      }
      st.pop();
      done[u] = true;
      if (!st.length) break;
      const p = st[st.length - 1];
      const before = low[p];
      low[p] = Math.min(low[p], low[u]);
      child[p]++;
      const isBridge = low[u] > num[p];
      const isCut = p !== s && low[u] >= num[p];
      if (isBridge) {
        bridges.push([Math.min(p, u), Math.max(p, u)]);
        bridgeIds.push(pe[u]);
      }
      const newCut = isCut && !cut[p];
      if (isCut) cut[p] = true;
      if (record) {
        let extra: Partial<Step<G9State>> = {};
        if (!askedCut && p !== s) {
          askedCut = true;
          const ok = low[u] >= num[p];
          extra = {
            ask: {
              prompt: `Xong cây con ${u}: low[${u}] = ${low[u]}, num[${p}] = ${num[p]}. Bỏ ${p} đi thì cây con ${u} có bị tách khỏi phần trên không?`,
              ...choices(ok ? `có: ${p} là khớp` : `không: ${p} chưa phải khớp (vì con ${u})`, [ok ? `không: ${p} chưa phải khớp (vì con ${u})` : `có: ${p} là khớp`, 'chỉ khi cạnh là cầu']),
              explain: ok
                ? `low[${u}] = ${low[u]} ≥ num[${p}] = ${num[p]}: từ cây con ${u} không có cạnh ngược nào nhảy lên cao hơn ${p}. Bỏ ${p} là cây con tách ra.`
                : `low[${u}] = ${low[u]} < num[${p}] = ${num[p]}: cây con ${u} có cạnh ngược vượt lên trên ${p}, bỏ ${p} vẫn còn đường.`,
            },
          };
        }
        const parts = [`Xong ${u}, về cha ${p}: low[${p}] = min(${before}, low[${u}] = ${low[u]}) = ${low[p]}.`];
        if (isBridge) parts.push(`low[${u}] = ${low[u]} > num[${p}] = ${num[p]}: cạnh ${p} – ${u} là cầu.`);
        if (newCut) parts.push(`low[${u}] ≥ num[${p}]: ${p} là đỉnh khớp.`);
        else if (p !== s && !isCut) parts.push(`low[${u}] < num[${p}]: cây con ${u} vòng lên trên ${p} được.`);
        if (p === s) parts.push(`${p} là gốc: xét riêng theo số con.`);
        yield mk(isBridge ? 'cau' : newCut ? 'khop' : 'cap-nhat', parts.join(' '), { u: p, v: u, e: pe[u] }, { u, p, 'low[u]': low[u], 'num[p]': num[p] }, extra);
      }
    }
    if (child[s] >= 2) cut[s] = true;
    if (record) yield mk('goc-khop', `Gốc ${s} có ${child[s]} con trong cây DFS: ${child[s] >= 2 ? `≥ 2 nên ${s} là khớp (các con chỉ nối nhau qua ${s}).` : `không phải khớp.`}`, { u: s }, { u: s, 'số con': child[s] });
  }
  const cuts: number[] = [];
  for (let x = 1; x <= n; x++) if (cut[x]) cuts.push(x);
  bridges.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (record) yield mk('in', `Có ${cuts.length} đỉnh khớp${cuts.length ? ` (${cuts.join(', ')})` : ''} và ${bridges.length} cầu.`, {}, { 'khớp': cuts.length, 'cầu': bridges.length });
  return [[cuts.length, ...cuts].join(' '), String(bridges.length), ...bridges.map(([a, b]) => `${a} ${b}`)].join('\n');
}

export const parseG9 = (text: string): ParseResult<G9Input> => parseGraph(text, SPEC);

export function* traceG9(input: G9Input): Generator<Step<G9State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], num: [], low: [], stack: [], cut: [], bridges: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG9: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '7 8\n1 2\n2 3\n3 1\n3 4\n4 5\n5 6\n6 4\n6 7',
    pos: { 1: { x: 70, y: 90 }, 2: { x: 70, y: 300 }, 3: { x: 200, y: 190 }, 4: { x: 330, y: 190 }, 5: { x: 440, y: 70 }, 6: { x: 460, y: 300 }, 7: { x: 590, y: 300 } },
  },
  {
    label: 'Vòng tròn',
    kind: 'thuong',
    text: '5 5\n1 2\n2 3\n3 4\n4 5\n5 1',
    pos: { 1: { x: 320, y: 50 }, 2: { x: 520, y: 170 }, 3: { x: 450, y: 340 }, 4: { x: 190, y: 340 }, 5: { x: 120, y: 170 } },
  },
  {
    label: 'Đường thẳng',
    kind: 'bien',
    text: '4 3\n1 2\n2 3\n3 4',
    pos: { 1: { x: 90, y: 200 }, 2: { x: 250, y: 200 }, 3: { x: 410, y: 200 }, 4: { x: 570, y: 200 } },
  },
  { label: 'Hình sao (gốc là khớp)', kind: 'bien', text: '5 4\n1 2\n1 3\n1 4\n1 5', pos: { 1: { x: 320, y: 200 }, 2: { x: 160, y: 80 }, 3: { x: 480, y: 80 }, 4: { x: 480, y: 330 }, 5: { x: 160, y: 330 } } },
  {
    label: 'Hai khối nối qua cầu',
    kind: 'xau-nhat',
    text: '9 11\n1 2\n2 3\n3 1\n2 4\n4 5\n5 6\n6 4\n5 7\n7 8\n8 9\n9 7',
    pos: { 1: { x: 60, y: 80 }, 2: { x: 160, y: 200 }, 3: { x: 60, y: 320 }, 4: { x: 290, y: 200 }, 5: { x: 380, y: 90 }, 6: { x: 380, y: 310 }, 7: { x: 490, y: 90 }, 8: { x: 600, y: 60 }, 9: { x: 590, y: 200 } },
  },
];

export const coreG9: SimCore<G9Input, G9State> = {
  inputHelp: 'Dòng đầu n m (≤ 10^5). m dòng sau, mỗi dòng một sợi cáp u v (vô hướng, không khuyên, không lặp). Hình được vẽ khi n ≤ 12 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseG9,
  presets: presetsG9,
  random: () => {
    const n = randInt(5, 9);
    const es = randomEdges(n, randInt(n - 1, n + 2), false, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG9,
};

/** Giải trọn bài MANGCAP bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG9(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
