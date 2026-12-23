// H11: khối song liên thông đỉnh bằng num/low + ngăn xếp đỉnh vs (không đệ quy).
// Xong con u của p mà low[u] >= num[p]: lấy vs tới u, thêm p, được một khối. Đỉnh lẻ loi là khối một đỉnh.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type H11Input = GraphInput;

export interface H11State {
  n: number;
  edges: GEdge[];
  num: number[];
  low: number[];
  stack: number[];
  vs: number[];
  blocks: number[][];
  cnt: number[];
}

export const SPEC: GraphSpec = { directed: false, weighted: false, maxN: 100000, maxM: 100000 };
export const LIMIT_N = 12;
export const LIMIT_M = 24;

const fmt = (xs: number[]) => `{${[...xs].sort((a, b) => a - b).join(', ')}}`;

function* run(input: H11Input, record: boolean): Generator<Step<H11State>, string, void> {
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
  const cnt = new Array<number>(n + 1).fill(0);
  const blockOfEdge = new Array<number>(edges.length).fill(-1);
  const blockList: number[][] = [];
  const st: number[] = [];
  let vs: number[] = [];
  let timer = 0;
  let blocks = 0;
  let biggest = 0;
  let askedBack = false;
  let askedBlock = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number }, vars: Record<string, string | number>, extra: Partial<Step<H11State>> = {}): Step<H11State> => {
    const marks: Mark[] = [];
    const top = st[st.length - 1];
    const onVs = new Set(vs);
    for (let x = 1; x <= n; x++) {
      if (x === (cur.u ?? top)) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (cnt[x] >= 2) marks.push({ target: `node:${x}`, role: 'ket-qua' });
      else if (onVs.has(x)) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (num[x]) marks.push({ target: `node:${x}`, role: 'da-chot' });
    }
    const last = blockList.length - 1;
    edges.forEach((_, k) => {
      if (k === cur.e) marks.push({ target: `edge:${k}`, role: 'dang-xet' });
      else if (blockOfEdge[k] === last && last >= 0 && anchor === 'khoi') marks.push({ target: `edge:${k}`, role: 'ket-qua' });
      else if (blockOfEdge[k] >= 0) marks.push({ target: `edge:${k}`, role: 'da-chot' });
    });
    return {
      anchor,
      state: { n, edges, num: [...num], low: [...low], stack: [...st], vs: [...vs], blocks: blockList.map((b) => [...b]), cnt: [...cnt] },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  const closeBlock = (members: number[]) => {
    const inB = new Set(members);
    const id = blockList.length;
    blockList.push(members);
    edges.forEach((e, k) => {
      if (blockOfEdge[k] < 0 && inB.has(e.u) && inB.has(e.v)) blockOfEdge[k] = id;
    });
  };
  for (let s = 1; s <= n; s++) {
    if (num[s]) continue;
    num[s] = low[s] = ++timer;
    counters.visit++;
    if (record) yield mk('goc', `${s} chưa thăm: gốc của một cây DFS mới. num[${s}] = low[${s}] = ${timer}.`, { u: s }, { u: s, 'num[v]': timer });
    if (!adj[s].length) {
      cnt[s]++;
      blocks++;
      biggest = Math.max(biggest, 1);
      closeBlock([s]);
      if (record) yield mk('le', `${s} không nối với ai: tự nó là một cụm một máy.`, { u: s }, { u: s, 'số cụm': blocks });
      continue;
    }
    st.push(s);
    vs = [s];
    while (st.length) {
      const u = st[st.length - 1];
      if (it[u] < adj[u].length) {
        const [v, id] = adj[u][it[u]++];
        if (id === pe[u]) continue;
        counters.compare++;
        if (num[v]) {
          const before = low[u];
          low[u] = Math.min(low[u], num[v]);
          if (!record) continue;
          if (num[v] < num[u]) {
            let extra: Partial<Step<H11State>> = {};
            if (!askedBack) {
              askedBack = true;
              extra = {
                ask: {
                  prompt: `Cạnh ${u} – ${v} về tổ tiên ${v} (num[${v}] = ${num[v]}). Trước đó low[${u}] = ${before}. low[${u}] mới là?`,
                  ...choices(String(low[u]), [String(Math.max(before, num[v])), String(num[u]), String(low[v])].filter((x, i, a) => x !== String(low[u]) && a.indexOf(x) === i)),
                  explain: `low[${u}] = min(low[${u}], num[${v}]) = min(${before}, ${num[v]}) = ${low[u]}.`,
                },
              };
            }
            yield mk('nguoc', `Cạnh ${u} – ${v}: ${v} đã thăm và là tổ tiên. Cạnh ngược: low[${u}] = min(${before}, ${num[v]}) = ${low[u]}.`, { u, v, e: id }, { u, v, 'low[u]': low[u] }, extra);
          } else {
            yield mk('nguoc', `Cạnh ${u} – ${v}: ${v} là hậu duệ đã xong, cạnh này đã tính từ phía ${v}. low[${u}] giữ nguyên ${low[u]}.`, { u, v, e: id }, { u, v, 'low[u]': low[u] });
          }
        } else {
          pe[v] = id;
          num[v] = low[v] = ++timer;
          st.push(v);
          vs.push(v);
          counters.visit++;
          if (record) yield mk('cay', `Cạnh ${u} – ${v}: ${v} chưa thăm, đi xuống. num[${v}] = low[${v}] = ${timer}; đẩy ${v} vào vs.`, { u: v, v: u, e: id }, { u, v, 'num[v]': timer });
        }
        continue;
      }
      st.pop();
      if (!st.length) break;
      const p = st[st.length - 1];
      const before = low[p];
      low[p] = Math.min(low[p], low[u]);
      const splits = low[u] >= num[p];
      if (record) {
        yield mk(
          'cap-nhat',
          `Xong ${u}, về cha ${p}: low[${p}] = min(${before}, low[${u}] = ${low[u]}) = ${low[p]}.${splits ? '' : ` low[${u}] < num[${p}]: cây con ${u} vòng lên trên ${p} được, chưa tách.`}`,
          { u: p, v: u, e: pe[u] },
          { u, p, 'low[u]': low[u], 'num[p]': num[p] },
        );
      }
      if (!splits) continue;
      const pos = vs.lastIndexOf(u);
      const members = [...vs.slice(pos), p];
      if (record) {
        let extra: Partial<Step<H11State>> = {};
        if (!askedBlock) {
          askedBlock = true;
          const right = fmt(members);
          const wrong = [fmt(vs.slice(pos)), fmt([...vs, p].filter((x, i, a) => a.indexOf(x) === i)), fmt([u, p])].filter((x, i, a) => x !== right && a.indexOf(x) === i);
          extra = {
            ask: {
              prompt: `low[${u}] = ${low[u]} ≥ num[${p}] = ${num[p]}, vs đang là [${vs.join(' ')}]. Cụm mới gồm những máy nào?`,
              ...choices(right, wrong),
              explain: `Lấy các đỉnh trên vs từ đỉnh trên cùng xuống tới ${u} (${vs.slice(pos).join(' ')}), rồi thêm ${p} (không lấy ${p} ra khỏi vs vì ${p} còn thuộc cụm phía trên).`,
            },
          };
        }
        yield mk('tach', `low[${u}] = ${low[u]} ≥ num[${p}] = ${num[p]}: không có đường từ cây con ${u} vòng lên trên ${p}. Cắt ra một cụm.`, { u: p, v: u, e: pe[u] }, { u, p }, extra);
      }
      vs = vs.slice(0, pos);
      for (const x of members) cnt[x]++;
      blocks++;
      biggest = Math.max(biggest, members.length);
      closeBlock(members);
      if (record) yield mk('khoi', `Cụm ${blocks}: ${fmt(members)} (${members.length} máy). Lấy khỏi vs các đỉnh tới ${u}; ${p} vẫn ở lại vs.`, { u: p }, { 'số cụm': blocks, 'lớn nhất': biggest });
    }
    vs = [];
  }
  const res = `${blocks} ${biggest}\n${cnt.slice(1).join(' ')}`;
  if (record) {
    const cuts = cnt.map((c, v) => (c >= 2 ? v : 0)).filter((v) => v > 0);
    yield mk('in', `${blocks} cụm, cụm lớn nhất ${biggest} máy.${cuts.length ? ` Máy thuộc nhiều cụm (đỉnh khớp): ${cuts.join(', ')}.` : ''}`, {}, { 'số cụm': blocks, 'lớn nhất': biggest });
  }
  return res;
}

export const parseH11 = (text: string): ParseResult<H11Input> => parseGraph(text, SPEC);

export function* traceH11(input: H11Input): Generator<Step<H11State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], num: [], low: [], stack: [], vs: [], blocks: [], cnt: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH11: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '8 8\n1 2\n2 3\n3 1\n3 4\n4 5\n5 6\n6 4\n4 7',
    pos: { 1: { x: 60, y: 90 }, 2: { x: 60, y: 300 }, 3: { x: 190, y: 195 }, 4: { x: 330, y: 195 }, 5: { x: 450, y: 80 }, 6: { x: 460, y: 300 }, 7: { x: 330, y: 340 }, 8: { x: 590, y: 195 } },
  },
  {
    label: 'Hình vuông có đường chéo',
    kind: 'thuong',
    text: '5 6\n1 2\n2 3\n3 4\n4 1\n1 3\n4 5',
    pos: { 1: { x: 140, y: 80 }, 2: { x: 340, y: 80 }, 3: { x: 340, y: 290 }, 4: { x: 140, y: 290 }, 5: { x: 520, y: 290 } },
  },
  {
    label: 'Hai vòng chung một đỉnh',
    kind: 'thuong',
    text: '7 8\n1 2\n2 3\n3 4\n4 1\n4 5\n5 6\n6 7\n7 4',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 170, y: 70 }, 3: { x: 290, y: 200 }, 4: { x: 170, y: 330 }, 5: { x: 330, y: 330 }, 6: { x: 450, y: 200 }, 7: { x: 330, y: 70 } },
  },
  { label: 'Không có dây', kind: 'bien', text: '3 0', pos: { 1: { x: 140, y: 200 }, 2: { x: 320, y: 200 }, 3: { x: 500, y: 200 } } },
  {
    label: 'Đường thẳng (toàn cầu)',
    kind: 'bien',
    text: '5 4\n1 2\n2 3\n3 4\n4 5',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 200, y: 200 }, 3: { x: 330, y: 200 }, 4: { x: 460, y: 200 }, 5: { x: 590, y: 200 } },
  },
  {
    label: 'Chuỗi tam giác',
    kind: 'xau-nhat',
    text: '9 12\n1 2\n2 3\n3 1\n3 4\n4 5\n5 3\n5 6\n6 7\n7 5\n7 8\n8 9\n9 7',
    pos: { 1: { x: 50, y: 300 }, 2: { x: 90, y: 110 }, 3: { x: 190, y: 230 }, 4: { x: 230, y: 70 }, 5: { x: 330, y: 200 }, 6: { x: 370, y: 50 }, 7: { x: 470, y: 180 }, 8: { x: 520, y: 40 }, 9: { x: 600, y: 200 } },
  },
];

export const coreH11: SimCore<H11Input, H11State> = {
  inputHelp: 'Dòng đầu n m (≤ 10^5). m dòng sau, mỗi dòng một dây u v (vô hướng, không khuyên, không lặp). Hình được vẽ khi n ≤ 12 và m ≤ 24; có thể sửa đồ thị bằng hình.',
  parse: parseH11,
  presets: presetsH11,
  random: () => {
    const n = randInt(5, 10);
    const es = randomEdges(n, randInt(n - 1, n + 3), false, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceH11,
};

/** Giải trọn bài CUMBEN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH11(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
