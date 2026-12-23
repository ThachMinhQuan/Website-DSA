// H3: dãy Euler + bảng thưa: LCA(u, v) là đỉnh nông nhất giữa first[u] và first[v]; khoảng cách qua dist.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { readInts } from '../_cay/kit';

export interface H3Input {
  n: number;
  edges: [number, number, number][];
  qs: [number, number][];
}

export interface H3State {
  n: number;
  edges: [number, number, number][];
  tour: number[];
  dep: number[];
  dist: number[];
  first: number[];
  sp: number[][]; // các hàng k ≥ 1 đã lập
  answers: number[];
}

export const LIMIT_N = 8;
export const LIMIT_Q = 6;
const MAXN = 50000;

export function parseH3(text: string): ParseResult<H3Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n q.' };
  const [n, q] = d;
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (q < 1 || q > MAXN) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (d.length !== 2 + 3 * (n - 1) + 2 * q) return { ok: false, error: `Cần ${n - 1} ống (mỗi ống 3 số u v w) và ${q} câu hỏi (mỗi câu 2 số): tổng ${3 * (n - 1) + 2 * q} số sau dòng đầu, đang có ${d.length - 2}.` };
  const root = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x: number): number => {
    while (root[x] !== x) x = root[x] = root[root[x]];
    return x;
  };
  const edges: [number, number, number][] = [];
  for (let k = 0; k < n - 1; k++) {
    const [u, v, w] = d.slice(2 + 3 * k, 5 + 3 * k);
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Ống thứ ${k + 1} (${u} ${v}): nút phải trong 1..${n}.` };
    if (w < 1 || w > 1e9) return { ok: false, error: `Ống thứ ${k + 1}: độ dài ${w} phải trong 1..10^9.` };
    const a = find(u);
    const b = find(v);
    if (a === b) return { ok: false, error: `Ống ${u} ${v} tạo vòng: mạng phải là một cây.` };
    root[a] = b;
    edges.push([u, v, w]);
  }
  const qs: [number, number][] = [];
  const at = 2 + 3 * (n - 1);
  for (let k = 0; k < q; k++) {
    const u = d[at + 2 * k];
    const v = d[at + 2 * k + 1];
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Câu hỏi ${k + 1} (${u} ${v}): nút phải trong 1..${n}.` };
    qs.push([u, v]);
  }
  return { ok: true, value: { n, edges, qs } };
}

function* run(input: H3Input, record: boolean): Generator<Step<H3State>, string, void> {
  const { n, edges, qs } = input;
  const adj: [number, number][][] = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const dep = new Array<number>(n + 1).fill(0);
  const par = new Array<number>(n + 1).fill(0);
  const first = new Array<number>(n + 1).fill(0);
  const it = new Array<number>(n + 1).fill(0);
  const dist = new Array<number>(n + 1).fill(0);
  const tour = [1];
  const sp: number[][] = [];
  const answers: number[] = [];
  let askedLay = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H3State>> = {}): Step<H3State> => ({
    anchor,
    state: { n, edges, tour: [...tour], dep, dist, first, sp: sp.map((r) => [...r]), answers: [...answers] },
    marks,
    vars,
    counters: {},
    message,
    ...extra,
  });
  const st = [1];
  while (st.length) {
    const u = st[st.length - 1];
    if (it[u] < adj[u].length) {
      const [v, w] = adj[u][it[u]++];
      if (v === par[u]) continue;
      par[v] = u;
      dep[v] = dep[u] + 1;
      dist[v] = dist[u] + w;
      first[v] = tour.length;
      tour.push(v);
      st.push(v);
      if (record) yield mk('vao', `Đi xuống ${v} (ống dài ${w}): ghi ${v} vào ô ${tour.length - 1}, first[${v}] = ${first[v]}, dist[${v}] = ${dist[v]}.`, [{ target: `v:${v}`, role: 'dang-xet' }, { target: `cell:0,${tour.length - 1}`, role: 'dang-xet' }], { u, v, 'first[v]': first[v] });
    } else {
      st.pop();
      if (st.length) {
        const p = st[st.length - 1];
        tour.push(p);
        if (record) yield mk('quay', `Xong cây con ${u}, quay về ${p}: ghi lại ${p} vào ô ${tour.length - 1}.`, [{ target: `v:${p}`, role: 'dang-xet' }, { target: `v:${u}`, role: 'da-chot' }, { target: `cell:0,${tour.length - 1}`, role: 'dang-xet' }], { u: p });
      }
    }
  }
  const m = tour.length;
  const lg = new Array<number>(m + 1).fill(0);
  for (let i = 2; i <= m; i++) lg[i] = lg[i >> 1] + 1;
  const shallow = (a: number, b: number) => (dep[a] < dep[b] ? a : b);
  let prev = tour;
  for (let k = 1; k <= lg[m]; k++) {
    const row: number[] = [];
    for (let i = 0; i + (1 << k) <= m; i++) row.push(shallow(prev[i], prev[i + (1 << (k - 1))]));
    sp.push(row);
    prev = row;
    if (record) yield mk('bang', `Hàng 2^${k}: ô i giữ đỉnh nông nhất trong ${1 << k} ô tour[i .. i + ${(1 << k) - 1}], ghép từ hai nửa ${1 << (k - 1)} ô ở hàng trên.`, [{ target: `row:${k + 1}`, role: 'dang-xet' }], { k });
  }
  for (const [u, v] of qs) {
    const l = Math.min(first[u], first[v]);
    const r = Math.max(first[u], first[v]);
    if (record) {
      const marks: Mark[] = [{ target: `v:${u}`, role: 'dang-xet' }, { target: `v:${v}`, role: 'dang-xet' }];
      for (let i = l; i <= r; i++) marks.push({ target: `cell:0,${i}`, role: 'so-sanh' });
      yield mk('hoi', `Hỏi (${u}, ${v}): first[${u}] = ${first[u]}, first[${v}] = ${first[v]}. LCA là đỉnh nông nhất trong tour[${l}..${r}].`, marks, { u, v, l, r });
    }
    const k = lg[r - l + 1];
    const a = k ? sp[k - 1][l] : tour[l];
    const b = k ? sp[k - 1][r - (1 << k) + 1] : tour[r - (1 << k) + 1];
    const lca = shallow(a, b);
    if (record) {
      let extra: Partial<Step<H3State>> = {};
      if (!askedLay && k > 0) {
        askedLay = true;
        extra = {
          ask: {
            prompt: `Đoạn [${l}, ${r}] dài ${r - l + 1}, k = ${k}: hai khối ${1 << k} ô bắt đầu ở ${l} và ${r - (1 << k) + 1} cho đỉnh ${a} (sâu ${dep[a]}) và ${b} (sâu ${dep[b]}). LCA = ?`,
            ...choices(String(lca), [...new Set([u, v, 1, a === lca ? b : a])].filter((x) => x !== lca).slice(0, 2).map(String)),
            explain: `Hai khối chồng lên nhau phủ kín đoạn; đỉnh nông hơn trong hai đáp án khối là đỉnh nông nhất cả đoạn: ${lca}.`,
          },
        };
      }
      const row = k + 1;
      const marks: Mark[] = [{ target: `v:${lca}`, role: 'ket-qua' }];
      if (k) {
        marks.push({ target: `cell:${row},${l}`, role: 'so-sanh' }, { target: `cell:${row},${r - (1 << k) + 1}`, role: 'so-sanh' });
      }
      for (let i = l; i <= r; i++) marks.push({ target: `cell:0,${i}`, role: i < l + (1 << k) && i > r - (1 << k) ? 'dang-xet' : 'so-sanh' });
      yield mk('lay', k ? `Độ dài ${r - l + 1}: lấy k = ${k}, hai khối ${1 << k} ô [${l}, ${l + (1 << k) - 1}] và [${r - (1 << k) + 1}, ${r}] chồng nhau phủ kín đoạn. LCA = ${lca}.` : `Đoạn chỉ một ô: LCA = ${lca}.`, marks, { k, a, b, lca }, extra);
    }
    const ans = dist[u] + dist[v] - 2 * dist[lca];
    answers.push(ans);
    if (record) yield mk('in', `Khoảng cách = dist[${u}] + dist[${v}] − 2·dist[${lca}] = ${dist[u]} + ${dist[v]} − 2·${dist[lca]} = ${ans}.`, [{ target: `v:${lca}`, role: 'ket-qua' }, { target: `v:${u}`, role: 'da-chot' }, { target: `v:${v}`, role: 'da-chot' }], { lca, 'kết quả': ans });
  }
  return answers.join('\n');
}

export function* traceH3(input: H3Input): Generator<Step<H3State>, string, void> {
  if (input.n > LIMIT_N || input.qs.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], tour: [], dep: [], dist: [], first: [], sp: [], answers: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH3: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '6 3\n1 2 3\n1 3 5\n2 4 2\n2 5 4\n3 6 1\n4 5\n4 6\n3 3' },
  { label: 'Tám nút', kind: 'thuong', text: '8 3\n1 2 1\n2 3 1\n2 4 7\n1 5 2\n5 6 3\n6 7 1\n6 8 2\n3 4\n7 8\n4 8' },
  { label: 'Một nút', kind: 'bien', text: '1 1\n1 1' },
  { label: 'Đường thẳng dài', kind: 'xau-nhat', text: '8 2\n1 2 1000000000\n2 3 1000000000\n3 4 1000000000\n4 5 1000000000\n5 6 1000000000\n6 7 1000000000\n7 8 1000000000\n1 8\n8 4' },
];

export const coreH3: SimCore<H3Input, H3State> = {
  inputHelp: 'Dòng 1: n q. n − 1 dòng: u v w (ống nối u, v dài w). q dòng: u v. Gốc DFS là 1. Hình vẽ khi n ≤ 8, q ≤ 6.',
  parse: parseH3,
  presets: presetsH3,
  random: () => {
    const n = randInt(5, 8);
    const q = randInt(2, 4);
    const es = Array.from({ length: n - 1 }, (_, i) => `${randInt(1, i + 1)} ${i + 2} ${randInt(1, 9)}`);
    return `${n} ${q}\n${es.join('\n')}\n${Array.from({ length: q }, () => `${randInt(1, n)} ${randInt(1, n)}`).join('\n')}`;
  },
  trace: traceH3,
};

/** Giải trọn bài ONGNUOC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH3(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
