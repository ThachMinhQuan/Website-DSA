// H8: cây ảo. Sắp đỉnh khoá theo tin, thêm LCA các cặp kề, cha ảo = LCA với đỉnh liền trước; QHĐ đếm cặp qua mỗi cạnh ảo.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { adjacency, randomTreeEdges, readInts, readTreeEdges } from '../_cay/kit';

export interface H8Input {
  n: number;
  edges: [number, number][];
  qs: number[][];
}

export interface H8State {
  n: number;
  edges: [number, number][];
  tin: number[];
  dep: number[];
  keys: number[];
  nodes: number[]; // đỉnh của cây ảo (đã sắp theo tin)
  vpar: Record<number, number>;
  cnt: Record<number, number>;
  answers: number[];
}

export const LIMIT_N = 12;
export const LIMIT_Q = 4;
const MAXN = 50000;
const MAXK = 100000;

export function parseH8(text: string): ParseResult<H8Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n q.' };
  const [n, q] = d;
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (q < 1 || q > MAXK) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^5.` };
  const te = readTreeEdges(d, 2, n);
  if (!te.ok) return te;
  let p = te.next;
  const qs: number[][] = [];
  let total = 0;
  for (let t = 1; t <= q; t++) {
    if (p >= d.length) return { ok: false, error: `Thiếu câu hỏi: cần ${q}, mới có ${t - 1}.` };
    const k = d[p];
    if (k < 1 || k > n) return { ok: false, error: `Câu ${t}: k = ${k} phải trong 1..n.` };
    if (p + 1 + k > d.length) return { ok: false, error: `Câu ${t}: cần ${k} thành phố sau số k.` };
    const keys = d.slice(p + 1, p + 1 + k);
    const bad = keys.find((x) => x < 1 || x > n);
    if (bad !== undefined) return { ok: false, error: `Câu ${t}: thành phố ${bad} không có (1..${n}).` };
    if (new Set(keys).size !== k) return { ok: false, error: `Câu ${t}: các thành phố phải khác nhau.` };
    total += k;
    if (total > MAXK) return { ok: false, error: 'Tổng các k vượt 10^5.' };
    qs.push(keys);
    p += 1 + k;
  }
  if (p !== d.length) return { ok: false, error: `Thừa ${d.length - p} số sau câu hỏi cuối.` };
  return { ok: true, value: { n, edges: te.edges, qs } };
}

function* run(input: H8Input, record: boolean): Generator<Step<H8State>, string, void> {
  const { n, edges, qs } = input;
  const adj = adjacency(n, edges);
  const tin = new Array<number>(n + 1).fill(0);
  const dep = new Array<number>(n + 1).fill(0);
  const par = new Array<number>(n + 1).fill(0);
  const it = new Array<number>(n + 1).fill(0);
  const tour = [1];
  const st = [1];
  while (st.length) {
    const u = st[st.length - 1];
    if (it[u] < adj[u].length) {
      const v = adj[u][it[u]++];
      if (v === par[u]) continue;
      par[v] = u;
      dep[v] = dep[u] + 1;
      tin[v] = tour.length;
      tour.push(v);
      st.push(v);
    } else {
      st.pop();
      if (st.length) tour.push(st[st.length - 1]);
    }
  }
  const m = tour.length;
  const lg = new Array<number>(m + 1).fill(0);
  for (let i = 2; i <= m; i++) lg[i] = lg[i >> 1] + 1;
  const shallow = (a: number, b: number) => (dep[a] < dep[b] ? a : b);
  const sp: number[][] = [tour];
  for (let k = 1; k <= lg[m]; k++) {
    const row: number[] = [];
    for (let i = 0; i + (1 << k) <= m; i++) row.push(shallow(sp[k - 1][i], sp[k - 1][i + (1 << (k - 1))]));
    sp.push(row);
  }
  const lca = (u: number, v: number) => {
    let l = tin[u];
    let r = tin[v];
    if (l > r) [l, r] = [r, l];
    const k = lg[r - l + 1];
    return shallow(sp[k][l], sp[k][r - (1 << k) + 1]);
  };
  const answers: number[] = [];
  let keys: number[] = [];
  let nodes: number[] = [];
  let vpar: Record<number, number> = {};
  let cnt: Record<number, number> = {};
  let askedLca = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H8State>> = {}): Step<H8State> => ({
    anchor,
    state: { n, edges, tin, dep, keys: [...keys], nodes: [...nodes], vpar: { ...vpar }, cnt: { ...cnt }, answers: [...answers] },
    marks,
    vars,
    counters: {},
    message,
    ...extra,
  });
  const keyMarks = (): Mark[] => [...nodes.filter((x) => !keys.includes(x)).map((x) => ({ target: `v:${x}`, role: 'so-sanh' as const })), ...keys.map((x) => ({ target: `v:${x}`, role: 'dang-xet' as const }))];
  for (const q of qs) {
    const k = q.length;
    keys = [...q].sort((a, b) => tin[a] - tin[b]);
    nodes = [];
    vpar = {};
    cnt = {};
    if (record) yield mk('sx', `Câu hỏi ${q.join(' ')}: sắp theo tin được ${keys.map((x) => `${x}(tin ${tin[x]})`).join(', ')}.`, keys.map((x) => ({ target: `v:${x}`, role: 'dang-xet' as const })), { k });
    const extraL: number[] = [];
    for (let i = 0; i + 1 < k; i++) extraL.push(lca(keys[i], keys[i + 1]));
    nodes = [...new Set([...keys, ...extraL])].sort((a, b) => tin[a] - tin[b]);
    if (record) {
      let extra: Partial<Step<H8State>> = {};
      if (!askedLca && k >= 2) {
        const a = keys[0];
        const b = keys[1];
        const l = extraL[0];
        if (l !== a && l !== b) {
          askedLca = true;
          extra = {
            ask: {
              prompt: `Hai đỉnh khoá kề nhau theo tin là ${a} và ${b}. Đỉnh nào phải thêm vào cây ảo?`,
              ...choices(String(l), [...new Set([par[a] || 1, par[b] || 1, 1])].filter((x) => x !== l).slice(0, 2).map(String)),
              explain: `LCA(${a}, ${b}) = ${l}: chỗ rẽ nhánh của hai đỉnh khoá. Chỉ cần LCA của các cặp kề nhau theo tin là đủ mọi chỗ rẽ.`,
            },
          };
        }
      }
      yield mk('lca', k > 1 ? `Thêm LCA các cặp kề: ${keys.slice(0, -1).map((x, i) => `LCA(${x}, ${keys[i + 1]}) = ${extraL[i]}`).join(', ')}. Cây ảo có ${nodes.length} đỉnh.` : 'Chỉ một đỉnh khoá: cây ảo là chính nó.', keyMarks(), { 'số đỉnh ảo': nodes.length }, extra);
    }
    for (let i = 1; i < nodes.length; i++) {
      vpar[nodes[i]] = lca(nodes[i - 1], nodes[i]);
      if (record) yield mk('cha', `Cha ảo của ${nodes[i]} = LCA(${nodes[i - 1]}, ${nodes[i]}) = ${vpar[nodes[i]]}; cạnh ảo dài ${dep[nodes[i]] - dep[vpar[nodes[i]]]}.`, [...keyMarks(), { target: `v:${nodes[i]}`, role: 'ket-qua' }], { v: nodes[i], 'cha ảo': vpar[nodes[i]] });
    }
    const isKey = new Set(keys);
    for (const v of nodes) cnt[v] = 0;
    let ans = 0;
    for (let i = nodes.length - 1; i >= 0; i--) {
      const v = nodes[i];
      cnt[v] += isKey.has(v) ? 1 : 0;
      if (i > 0) {
        const len = dep[v] - dep[vpar[v]];
        const c = cnt[v];
        ans += len * c * (k - c);
        cnt[vpar[v]] += c;
        if (record) yield mk('dem', `Cạnh ảo ${vpar[v]}–${v} dài ${len}: ${c} đỉnh khoá phía dưới, ${k - c} phía trên → ${len} × ${c} × ${k - c} = ${len * c * (k - c)}. Tổng ${ans}.`, [...keyMarks(), { target: `v:${v}`, role: 'ket-qua' }], { v, c, 'tổng': ans });
      }
    }
    answers.push(ans);
    if (record) yield mk('in', `Tổng khoảng cách mọi cặp = ${ans}.`, keyMarks(), { 'kết quả': ans });
  }
  return answers.join('\n');
}

export function* traceH8(input: H8Input): Generator<Step<H8State>, string, void> {
  if (input.n > LIMIT_N || input.qs.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], tin: [], dep: [], keys: [], nodes: [], vpar: {}, cnt: {}, answers: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH8: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '12 2\n1 2\n1 3\n2 4\n2 5\n4 6\n4 7\n5 8\n3 9\n9 10\n9 11\n11 12\n3 6 8 12\n2 7 10' },
  { label: 'Mọi đỉnh đều là khoá', kind: 'xau-nhat', text: '6 1\n1 2\n2 3\n2 4\n4 5\n4 6\n6 1 2 3 4 5 6' },
  { label: 'Một đỉnh khoá', kind: 'bien', text: '5 1\n1 2\n2 3\n3 4\n4 5\n1 4' },
  { label: 'Khoá trên một nhánh', kind: 'bien', text: '8 1\n1 2\n2 3\n3 4\n4 5\n5 6\n6 7\n7 8\n3 3 6 8' },
];

export const coreH8: SimCore<H8Input, H8State> = {
  inputHelp: 'Dòng 1: n q. n − 1 dòng: cạnh u v. q dòng: k rồi k thành phố khác nhau. Hình vẽ khi n ≤ 12, q ≤ 4.',
  parse: parseH8,
  presets: presetsH8,
  random: () => {
    const n = randInt(8, 12);
    const q = randInt(1, 3);
    const qs = Array.from({ length: q }, () => {
      const k = randInt(2, 4);
      const pool = Array.from({ length: n }, (_, i) => i + 1).sort(() => Math.random() - 0.5);
      return `${k} ${pool.slice(0, k).join(' ')}`;
    });
    return `${n} ${q}\n${randomTreeEdges(n, randInt)}\n${qs.join('\n')}`;
  },
  trace: traceH8,
};

/** Giải trọn bài HOPNHOM bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH8(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
