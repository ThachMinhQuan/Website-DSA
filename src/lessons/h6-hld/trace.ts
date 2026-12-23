// H6: phân rã nặng nhẹ. Chọn con nặng, đánh số pos theo chuỗi, cắt đường u–v thành các đoạn chuỗi.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { adjacency, randomTreeEdges, readInts, readTreeEdges } from '../_cay/kit';

export interface H6Query {
  t: 1 | 2;
  u: number;
  v: number;
}

export interface H6Input {
  n: number;
  a: number[];
  edges: [number, number][];
  qs: H6Query[];
}

export interface H6State {
  n: number;
  edges: [number, number][];
  a: number[];
  sz: number[];
  heavy: number[];
  head: number[];
  pos: number[]; // −1: chưa đánh số
  answers: number[];
}

export const LIMIT_N = 12;
export const LIMIT_Q = 6;
const MAXN = 50000;

export function parseH6(text: string): ParseResult<H6Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n q.' };
  const [n, q] = d;
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (q < 1 || q > MAXN) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (d.length !== 2 + n + 2 * (n - 1) + 3 * q) return { ok: false, error: `Cần ${n} mức nguy hiểm, ${n - 1} cạnh và ${q} câu (mỗi câu 3 số): tổng ${n + 2 * (n - 1) + 3 * q} số sau dòng đầu, đang có ${d.length - 2}.` };
  const a = [0, ...d.slice(2, 2 + n)];
  const big = a.findIndex((x, i) => i > 0 && Math.abs(x) > 1e9);
  if (big > 0) return { ok: false, error: `Mức của trạm ${big} là ${a[big]}: đề cho |a| ≤ 10^9.` };
  const te = readTreeEdges(d, 2 + n, n);
  if (!te.ok) return te;
  const qs: H6Query[] = [];
  for (let k = 0; k < q; k++) {
    const [t, u, v] = d.slice(te.next + 3 * k, te.next + 3 * k + 3);
    if (t !== 1 && t !== 2) return { ok: false, error: `Câu ${k + 1}: loại phải là 1 hoặc 2, đang là ${t}.` };
    if (u < 1 || u > n) return { ok: false, error: `Câu ${k + 1}: trạm ${u} không có (1..${n}).` };
    if (t === 2 && (v < 1 || v > n)) return { ok: false, error: `Câu ${k + 1}: trạm ${v} không có (1..${n}).` };
    if (t === 1 && Math.abs(v) > 1e9) return { ok: false, error: `Câu ${k + 1}: |x| phải ≤ 10^9.` };
    qs.push({ t, u, v });
  }
  if (!qs.some((c) => c.t === 2)) return { ok: false, error: 'Cần ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { n, a, edges: te.edges, qs } };
}

function* run(input: H6Input, record: boolean): Generator<Step<H6State>, string, void> {
  const { n, edges, qs } = input;
  const a = [...input.a];
  const adj = adjacency(n, edges);
  const order = [1];
  const par = new Array<number>(n + 1).fill(0);
  const dep = new Array<number>(n + 1).fill(0);
  for (let i = 0; i < order.length; i++)
    for (const v of adj[order[i]])
      if (v !== par[order[i]]) {
        par[v] = order[i];
        dep[v] = dep[order[i]] + 1;
        order.push(v);
      }
  const sz = new Array<number>(n + 1).fill(1);
  const heavy = new Array<number>(n + 1).fill(0);
  const head = new Array<number>(n + 1).fill(0);
  const pos = new Array<number>(n + 1).fill(-1);
  const answers: number[] = [];
  let askedDoan = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H6State>> = {}): Step<H6State> => ({
    anchor,
    state: { n, edges, a: [...a], sz, heavy: [...heavy], head: [...head], pos: [...pos], answers: [...answers] },
    marks,
    vars,
    counters: {},
    message,
    ...extra,
  });
  for (let i = n - 1; i >= 1; i--) sz[par[order[i]]] += sz[order[i]];
  for (let i = n - 1; i >= 1; i--) {
    const v = order[i];
    const p = par[v];
    if (heavy[p] === 0 || sz[v] >= sz[heavy[p]]) {
      const old = heavy[p];
      heavy[p] = v;
      if (record) yield mk('nang', old ? `sz[${v}] = ${sz[v]} ≥ sz[${old}] = ${sz[old]}: ${v} thay ${old} làm con nặng của ${p}.` : `${v} (sz = ${sz[v]}) là con đầu tiên xét của ${p}: tạm làm con nặng.`, [{ target: `v:${v}`, role: 'dang-xet' }, { target: `v:${p}`, role: 'so-sanh' }], { v, p, 'sz[v]': sz[v] });
    }
  }
  let cur = 0;
  for (const v of order)
    if (v === 1 || heavy[par[v]] !== v)
      for (let u = v; u; u = heavy[u]) {
        head[u] = v;
        pos[u] = cur++;
        if (record) yield mk('chuoi', u === v ? `${v} mở đầu chuỗi mới: pos[${u}] = ${pos[u]}.` : `Đi theo con nặng: ${u} cùng chuỗi đầu ${v}, pos[${u}] = ${pos[u]} (liền sau).`, [{ target: `v:${u}`, role: 'dang-xet' }, { target: `cell:${pos[u]}`, role: 'dang-xet' }], { u, head: v, pos: pos[u] });
      }
  const seg = new Array<number>(2 * n).fill(-Infinity);
  for (let v = 1; v <= n; v++) seg[n + pos[v]] = a[v];
  for (let i = n - 1; i >= 1; i--) seg[i] = Math.max(seg[2 * i], seg[2 * i + 1]);
  const query = (l: number, r: number) => {
    let res = -Infinity;
    for (l += n, r += n + 1; l < r; l >>= 1, r >>= 1) {
      if (l & 1) res = Math.max(res, seg[l++]);
      if (r & 1) res = Math.max(res, seg[--r]);
    }
    return res;
  };
  const chainMarks = (from: number, to: number, role: 'so-sanh' | 'ket-qua'): Mark[] => {
    const m: Mark[] = [];
    for (let p = pos[from]; p <= pos[to]; p++) m.push({ target: `cell:${p}`, role });
    for (let x = to; ; x = par[x]) {
      m.push({ target: `v:${x}`, role });
      if (x === from) break;
    }
    return m;
  };
  for (const c of qs) {
    if (c.t === 1) {
      a[c.u] = c.v;
      let i = pos[c.u] + n;
      seg[i] = c.v;
      for (i >>= 1; i; i >>= 1) seg[i] = Math.max(seg[2 * i], seg[2 * i + 1]);
      if (record) yield mk('sua', `Đặt mức của trạm ${c.u} thành ${c.v}: sửa ô pos[${c.u}] = ${pos[c.u]} của cây phân đoạn.`, [{ target: `v:${c.u}`, role: 'dang-xet' }, { target: `cell:${pos[c.u]}`, role: 'dang-xet' }], { u: c.u, x: c.v });
      continue;
    }
    let u = c.u;
    let v = c.v;
    let res = -Infinity;
    const done: Mark[] = [];
    while (head[u] !== head[v]) {
      if (dep[head[u]] < dep[head[v]]) [u, v] = [v, u];
      const val = query(pos[head[u]], pos[u]);
      res = Math.max(res, val);
      if (record) {
        let extra: Partial<Step<H6State>> = {};
        if (!askedDoan) {
          askedDoan = true;
          extra = {
            ask: {
              prompt: `u = ${u} (đầu chuỗi ${head[u]}, sâu ${dep[head[u]]}), v = ${v} (đầu chuỗi ${head[v]}, sâu ${dep[head[v]]}). Lấy đoạn chuỗi của đỉnh nào?`,
              ...choices(`của ${u}: đoạn pos[${head[u]}..${u}] = [${pos[head[u]]}, ${pos[u]}]`, [`của ${v}: đoạn [${pos[head[v]]}, ${pos[v]}]`, `cả đoạn [${Math.min(pos[u], pos[v])}, ${Math.max(pos[u], pos[v])}]`]),
              explain: 'Luôn xử lý đỉnh có đầu chuỗi sâu hơn: cả đoạn từ đầu chuỗi tới nó chắc chắn nằm trên đường đi, rồi nhảy qua cạnh nhẹ lên cha của đầu chuỗi.',
            },
          };
        }
        yield mk('doan', `Đầu chuỗi của ${u} sâu hơn: lấy max đoạn [pos ${pos[head[u]]}, ${pos[u]}] (từ ${head[u]} tới ${u}) = ${val}, rồi nhảy lên ${par[head[u]]}.`, [...done, ...chainMarks(head[u], u, 'so-sanh'), { target: `v:${v}`, role: 'dang-xet' }], { u, v, res }, extra);
        done.push(...chainMarks(head[u], u, 'ket-qua'));
      }
      u = par[head[u]];
    }
    if (dep[u] > dep[v]) [u, v] = [v, u];
    const val = query(pos[u], pos[v]);
    res = Math.max(res, val);
    if (record) yield mk('cuoi', `Cùng chuỗi: lấy max đoạn [pos ${pos[u]}, ${pos[v]}] (từ ${u} tới ${v}) = ${val}.`, [...done, ...chainMarks(u, v, 'so-sanh')], { u, v, res });
    answers.push(res);
    if (record) yield mk('in', `Mức lớn nhất trên đường ${c.u} – ${c.v} là ${res}.`, [...done, ...chainMarks(u, v, 'ket-qua')], { 'kết quả': res });
  }
  return answers.join('\n');
}

export function* traceH6(input: H6Input): Generator<Step<H6State>, string, void> {
  if (input.n > LIMIT_N || input.qs.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], a: [], sz: [], heavy: [], head: [], pos: [], answers: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH6: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '10 4\n3 8 1 5 2 7 4 6 9 2\n1 2\n1 3\n2 4\n2 5\n4 6\n4 7\n3 8\n8 9\n8 10\n2 6 9\n1 9 0\n2 6 9\n2 7 5' },
  { label: 'Cây chổi', kind: 'xau-nhat', text: '12 2\n1 2 3 4 5 6 7 8 9 10 11 12\n1 2\n2 3\n3 4\n1 5\n5 6\n1 7\n7 8\n8 9\n2 10\n5 11\n7 12\n2 10 12\n2 6 4' },
  { label: 'Một trạm', kind: 'bien', text: '1 2\n-5\n1 1 -9\n2 1 1' },
  { label: 'Đường thẳng (một chuỗi)', kind: 'bien', text: '6 2\n4 -1 6 2 3 5\n1 2\n2 3\n3 4\n4 5\n5 6\n2 2 5\n2 6 1' },
];

export const coreH6: SimCore<H6Input, H6State> = {
  inputHelp: 'Dòng 1: n q. Dòng 2: mức a1..an. n − 1 dòng: cạnh u v (gốc 1). q dòng: "1 u x" (đặt a_u = x) hoặc "2 u v" (max trên đường u–v). Hình vẽ khi n ≤ 12, q ≤ 6.',
  parse: parseH6,
  presets: presetsH6,
  random: () => {
    const n = randInt(7, 12);
    const q = randInt(2, 4);
    const qs = Array.from({ length: q }, (_, i) => (i < q - 1 && randInt(0, 2) === 0 ? `1 ${randInt(1, n)} ${randInt(0, 20)}` : `2 ${randInt(1, n)} ${randInt(1, n)}`));
    return `${n} ${q}\n${Array.from({ length: n }, () => randInt(0, 20)).join(' ')}\n${randomTreeEdges(n, randInt)}\n${qs.join('\n')}`;
  },
  trace: traceH6,
};

/** Giải trọn bài TUANTRA bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH6(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
