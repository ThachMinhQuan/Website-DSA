// G10: Tarjan không đệ quy. Đỉnh ở lại ngăn xếp stk tới khi gốc thành phần (low == num) lấy cả nhóm ra.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G10Input = GraphInput;

export interface G10State {
  n: number;
  edges: GEdge[];
  num: number[];
  low: number[];
  comp: number[];
  stk: number[];
  label: number[];
  sources: number;
}

export const SPEC: GraphSpec = { directed: true, weighted: false, maxN: 100000, maxM: 100000 };
export const LIMIT_N = 12;
export const LIMIT_M = 24;

const DUMMY = { anchor: '', state: null as unknown as G10State, marks: [], vars: {}, counters: {}, message: '' } as Step<G10State>;

function* run(input: G10Input, record: boolean): Generator<Step<G10State>, string, void> {
  const { n, edges } = input;
  const m = edges.length;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => adj[e.u].push(k));
  const num = new Array<number>(n + 1).fill(0);
  const low = new Array<number>(n + 1).fill(0);
  const it = new Array<number>(n + 1).fill(0);
  const comp = new Array<number>(n + 1).fill(0);
  const onStk = new Array<boolean>(n + 1).fill(false);
  const st: number[] = [];
  const stk: number[] = [];
  let label: number[] = [];
  let sources = -1;
  let timer = 0;
  let cnt = 0;
  let askedRoot = false;
  let askedDone = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number; hot?: number[]; condense?: boolean }, vars: Record<string, string | number>, extra: Partial<Step<G10State>> = {}): Step<G10State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    const hot = new Set(cur.hot ?? []);
    const top = st[st.length - 1];
    for (let x = 1; x <= n; x++) {
      if (hot.has(x)) marks.push({ target: `node:${x}`, role: 'ket-qua' });
      else if (x === (cur.u ?? top)) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (comp[x]) marks.push({ target: `node:${x}`, role: 'da-chot' });
      else if (onStk[x]) marks.push({ target: `node:${x}`, role: 'so-sanh' });
    }
    edges.forEach((e, k) => {
      if (k === cur.e) marks.push({ target: `edge:${k}`, role: 'dang-xet' });
      else if (comp[e.u] && comp[e.v]) marks.push({ target: `edge:${k}`, role: comp[e.u] === comp[e.v] ? 'da-chot' : cur.condense ? 'ket-qua' : 'loai' });
    });
    return { anchor, state: { n, edges, num: [...num], low: [...low], comp: [...comp], stk: [...stk], label: [...label], sources }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  for (let s = 1; s <= n; s++) {
    if (num[s]) continue;
    num[s] = low[s] = ++timer;
    st.push(s);
    stk.push(s);
    onStk[s] = true;
    counters.visit++;
    if (record) yield mk('goc', `${s} chưa thăm: bắt đầu DFS. num[${s}] = low[${s}] = ${timer}, đẩy vào cả hai ngăn xếp.`, { u: s }, { u: s, 'num[v]': timer });
    while (st.length) {
      const u = st[st.length - 1];
      if (it[u] < adj[u].length) {
        const k = adj[u][it[u]++];
        const v = edges[k].v;
        counters.compare++;
        if (!num[v]) {
          num[v] = low[v] = ++timer;
          st.push(v);
          stk.push(v);
          onStk[v] = true;
          counters.visit++;
          if (record) yield mk('cay', `Cạnh ${u} → ${v}: ${v} chưa thăm, đi xuống. num[${v}] = low[${v}] = ${timer}.`, { u: v, v: u, e: k }, { u, v, 'num[v]': timer });
        } else if (onStk[v]) {
          const before = low[u];
          low[u] = Math.min(low[u], num[v]);
          if (record) yield mk('nguoc', `Cạnh ${u} → ${v}: ${v} còn trong stk (cùng nhóm đang dựng). low[${u}] = min(${before}, ${num[v]}) = ${low[u]}.`, { u, v, e: k }, { u, v, 'num[v]': num[v], 'low[u]': low[u] });
        } else if (record) {
          let extra: Partial<Step<G10State>> = {};
          if (!askedDone) {
            askedDone = true;
            extra = {
              ask: {
                prompt: `Cạnh ${u} → ${v}: ${v} đã thăm (num = ${num[v]}) nhưng đã rời stk. Có lấy low[${u}] = min(low[${u}], ${num[v]}) không?`,
                ...choices('không: v đã thuộc một thành phần xong, không quay về u được', ['có, vì v đã thăm', 'có, nếu num[v] < num[u]']),
                explain: `${v} đã được tách vào thành phần số ${comp[v]}. Từ đó không có đường về ${u} (nếu có thì ${u} đã cùng thành phần). Lấy min sẽ làm ${u} nhầm là thuộc nhóm của ${v}.`,
              },
            };
          }
          yield mk('xet', `Cạnh ${u} → ${v}: ${v} đã thuộc thành phần ${comp[v]} (xong hẳn), bỏ qua.`, { u, v, e: k }, { u, v }, extra);
        }
        continue;
      }
      st.pop();
      if (st.length) {
        const p = st[st.length - 1];
        const before = low[p];
        low[p] = Math.min(low[p], low[u]);
        if (record) yield mk('cap-nhat', `${u} hết cạnh, về ${p}: low[${p}] = min(${before}, low[${u}] = ${low[u]}) = ${low[p]}.`, { u: p, v: u }, { u, p, 'low[u]': low[u] });
      }
      if (low[u] === num[u]) {
        cnt++;
        const group: number[] = [];
        for (let i = stk.length - 1; i >= 0; i--) {
          group.push(stk[i]);
          if (stk[i] === u) break;
        }
        let extra: Partial<Step<G10State>> = {};
        if (record && !askedRoot) {
          askedRoot = true;
          extra = {
            ask: {
              prompt: `low[${u}] = num[${u}] = ${num[u]}. stk (đáy → đỉnh): ${stk.join(' ')}. Đỉnh nào thuộc thành phần của ${u}?`,
              ...choices(group.slice().reverse().join(' '), [stk.join(' '), String(u), stk.filter((x) => x !== u).join(' ') || 'không đỉnh nào'].filter((x, i, a) => x !== group.slice().reverse().join(' ') && a.indexOf(x) === i)),
              explain: `Mọi đỉnh nằm trên ${u} trong stk là hậu duệ của ${u} chưa thoát ra được thành phần nào khác, và không ai trong số đó nhảy được lên trên ${u}. Chúng cùng ${u} tạo thành một thành phần.`,
            },
          };
        }
        if (record) yield mk('goc-tp', `low[${u}] = num[${u}] = ${num[u]}: ${u} là gốc của thành phần mới số ${cnt}. Lấy khỏi stk mọi đỉnh tới ${u}.`, { u, hot: group }, { u, 'thành phần': cnt }, extra);
        while (true) {
          const x = stk.pop() as number;
          onStk[x] = false;
          comp[x] = cnt;
          if (record) yield mk('tach', `Lấy ${x} khỏi stk: thuộc thành phần ${cnt}.`, { u, hot: [x] }, { x, 'thành phần': cnt });
          if (x === u) break;
        }
      }
    }
  }
  label = new Array<number>(cnt + 1).fill(0);
  const hasIn = new Array<boolean>(cnt + 1).fill(false);
  let k = 0;
  for (let v = 1; v <= n; v++) if (!label[comp[v]]) label[comp[v]] = ++k;
  for (let i = 0; i < m; i++) if (comp[edges[i].u] !== comp[edges[i].v]) hasIn[label[comp[edges[i].v]]] = true;
  sources = 0;
  for (let c = 1; c <= k; c++) if (!hasIn[c]) sources++;
  const finalLabels: number[] = [];
  for (let v = 1; v <= n; v++) finalLabels.push(label[comp[v]]);
  if (record) yield mk('co', `Co mỗi thành phần thành một đỉnh. Cạnh nối hai thành phần khác nhau (tô đậm) đi vào thành phần nào thì nó không phải nguồn. Có ${sources} thành phần không có cạnh vào: cần ${sources} người tung tin.`, { condense: true }, { 'nguồn': sources });
  if (record) yield mk('in', `Đánh số lại theo đỉnh nhỏ nhất: ${finalLabels.join(' ')}. Có ${k} thành phần, ${sources} nguồn.`, { condense: true }, { 'thành phần': k, 'nguồn': sources });
  return `${k}\n${finalLabels.join(' ')}\n${sources}`;
}

export const parseG10 = (text: string): ParseResult<G10Input> => parseGraph(text, SPEC);

export function* traceG10(input: G10Input): Generator<Step<G10State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], num: [], low: [], comp: [], stk: [], label: [], sources: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG10: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '8 10\n1 2\n2 3\n3 1\n3 4\n4 5\n5 4\n6 5\n6 7\n7 6\n8 7',
    pos: { 1: { x: 60, y: 80 }, 2: { x: 200, y: 60 }, 3: { x: 140, y: 200 }, 4: { x: 280, y: 280 }, 5: { x: 400, y: 200 }, 6: { x: 450, y: 340 }, 7: { x: 590, y: 280 }, 8: { x: 590, y: 100 } },
  },
  {
    label: 'Một vòng lớn',
    kind: 'thuong',
    text: '3 3\n1 2\n2 3\n3 1',
    pos: { 1: { x: 320, y: 70 }, 2: { x: 500, y: 320 }, 3: { x: 140, y: 320 } },
  },
  { label: 'Không có cạnh', kind: 'bien', text: '4 0' },
  {
    label: 'Chuỗi một chiều',
    kind: 'bien',
    text: '4 3\n1 2\n2 3\n3 4',
    pos: { 1: { x: 90, y: 200 }, 2: { x: 250, y: 200 }, 3: { x: 410, y: 200 }, 4: { x: 570, y: 200 } },
  },
  {
    label: 'Vòng lồng vòng',
    kind: 'xau-nhat',
    text: '7 10\n1 2\n2 3\n3 4\n4 2\n4 5\n5 1\n3 6\n6 7\n7 6\n5 6',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 210, y: 70 }, 3: { x: 360, y: 90 }, 4: { x: 330, y: 230 }, 5: { x: 200, y: 330 }, 6: { x: 480, y: 250 }, 7: { x: 590, y: 120 } },
  },
];

export const coreG10: SimCore<G10Input, G10State> = {
  inputHelp: 'Dòng đầu n m (≤ 10^5). m dòng sau, mỗi dòng u v: u báo tin được cho v (cạnh có hướng, không khuyên, không lặp). Hình được vẽ khi n ≤ 12 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseG10,
  presets: presetsG10,
  random: () => {
    const n = randInt(5, 9);
    const es = randomEdges(n, randInt(n, n + 4), true, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG10,
};

/** Giải trọn bài LOANTIN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG10(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
