// H1: trải cây thành mảng bằng DFS (tin, tout), cây con thành đoạn [tin, tout], tổng đoạn bằng Fenwick.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { adjacency, randomTreeEdges, readInts, readTreeEdges } from '../_cay/kit';

export interface H1Query {
  t: 1 | 2;
  v: number;
  x: number;
}

export interface H1Input {
  n: number;
  a: number[]; // a[1..n]
  edges: [number, number][];
  qs: H1Query[];
}

export interface H1State {
  n: number;
  edges: [number, number][];
  tin: number[];
  tout: number[];
  a: number[];
  phase: 'dfs' | 'hoi';
  answers: number[];
}

export const LIMIT_N = 12;
export const LIMIT_Q = 12;
const MAXN = 100000;
const MAXV = 1e9;

export function parseH1(text: string): ParseResult<H1Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n q.' };
  const [n, q] = d;
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (q < 1 || q > MAXN) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^5.` };
  if (d.length < 2 + n) return { ok: false, error: `Dòng 2 cần đủ ${n} điểm của n người.` };
  const a = [0, ...d.slice(2, 2 + n)];
  const big = a.findIndex((x) => Math.abs(x) > MAXV);
  if (big > 0) return { ok: false, error: `Điểm của người ${big} là ${a[big]}: đề cho |a| ≤ 10^9.` };
  const te = readTreeEdges(d, 2 + n, n);
  if (!te.ok) return te;
  let p = te.next;
  const qs: H1Query[] = [];
  for (let k = 1; k <= q; k++) {
    if (p >= d.length) return { ok: false, error: `Thiếu câu hỏi: cần ${q}, mới đọc được ${k - 1}.` };
    const t = d[p];
    if (t !== 1 && t !== 2) return { ok: false, error: `Câu hỏi ${k}: loại phải là 1 hoặc 2, đang là ${t}.` };
    const need = t === 1 ? 3 : 2;
    if (p + need > d.length) return { ok: false, error: `Câu hỏi ${k} (loại ${t}) cần ${need} số.` };
    const v = d[p + 1];
    if (v < 1 || v > n) return { ok: false, error: `Câu hỏi ${k}: người ${v} không có (1..${n}).` };
    const x = t === 1 ? d[p + 2] : 0;
    if (Math.abs(x) > MAXV) return { ok: false, error: `Câu hỏi ${k}: |x| phải ≤ 10^9.` };
    qs.push({ t, v, x });
    p += need;
  }
  if (p !== d.length) return { ok: false, error: `Thừa ${d.length - p} số sau câu hỏi cuối.` };
  if (!qs.some((c) => c.t === 2)) return { ok: false, error: 'Cần ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { n, a, edges: te.edges, qs } };
}

function* run(input: H1Input, record: boolean): Generator<Step<H1State>, string, void> {
  const { n, edges, qs } = input;
  const a = [...input.a];
  const adj = adjacency(n, edges);
  const tin = new Array<number>(n + 1).fill(0);
  const tout = new Array<number>(n + 1).fill(0);
  const par = new Array<number>(n + 1).fill(0);
  const it = new Array<number>(n + 1).fill(0);
  const bit = new Array<number>(n + 1).fill(0);
  const answers: number[] = [];
  let phase: H1State['phase'] = 'dfs';
  let askedOut = false;
  let askedSeg = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H1State>> = {}): Step<H1State> => ({
    anchor,
    state: { n, edges, tin: [...tin], tout: [...tout], a: [...a], phase, answers: [...answers] },
    marks,
    vars,
    counters: {},
    message,
    ...extra,
  });
  const add = (i: number, x: number) => {
    for (; i <= n; i += i & -i) bit[i] += x;
  };
  const pre = (i: number) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += bit[i];
    return s;
  };

  const st = [1];
  let timer = 0;
  tin[1] = ++timer;
  if (record) yield mk('goc', 'Bắt đầu DFS từ gốc 1: tin[1] = 1 (ô đầu tiên của mảng).', [{ target: 'v:1', role: 'dang-xet' }, { target: 'cell:0,0', role: 'dang-xet' }], { u: 1, timer });
  while (st.length) {
    const u = st[st.length - 1];
    if (it[u] < adj[u].length) {
      const v = adj[u][it[u]++];
      if (v === par[u]) continue;
      par[v] = u;
      tin[v] = ++timer;
      st.push(v);
      if (record) yield mk('vao', `Từ ${u} đi xuống ${v}: tin[${v}] = ${timer}, đặt ${v} vào ô ${timer}.`, [{ target: `v:${v}`, role: 'dang-xet' }, { target: `v:${u}`, role: 'so-sanh' }, { target: `cell:0,${timer - 1}`, role: 'dang-xet' }], { u, v, timer });
    } else {
      tout[u] = timer;
      st.pop();
      if (record) {
        let extra: Partial<Step<H1State>> = {};
        if (!askedOut && tin[u] < timer) {
          askedOut = true;
          extra = {
            ask: {
              prompt: `Đã đi hết cây con của ${u} (tin[${u}] = ${tin[u]}), timer đang là ${timer}. tout[${u}] = ?`,
              ...choices(String(timer), [String(tin[u]), String(timer + 1)]),
              explain: `tout là số lớn nhất được đánh trong cây con, chính là timer lúc rời ${u}. Mọi đỉnh trong cây con có số từ ${tin[u]} đến ${timer}.`,
            },
          };
        }
        const marks: Mark[] = [{ target: `v:${u}`, role: 'da-chot' }];
        for (let p = tin[u]; p <= timer; p++) marks.push({ target: `cell:0,${p - 1}`, role: 'da-chot' });
        yield mk('ra', `Rời ${u}: tout[${u}] = ${timer}. Cây con của ${u} là đoạn [${tin[u]}, ${timer}].`, marks, { u, 'tin[u]': tin[u], 'tout[u]': timer }, extra);
      }
    }
  }
  for (let v = 1; v <= n; v++) add(tin[v], a[v]);
  phase = 'hoi';
  if (record) yield mk('dat', 'Đặt điểm của người v vào ô tin[v], dựng cây Fenwick trên mảng này.', [], {});
  for (const c of qs) {
    if (c.t === 1) {
      add(tin[c.v], c.x);
      a[c.v] += c.x;
      if (record) yield mk('cong', `Cộng ${c.x} cho người ${c.v}: chỉ một ô thay đổi, ô tin[${c.v}] = ${tin[c.v]}.`, [{ target: `v:${c.v}`, role: 'dang-xet' }, { target: `cell:1,${tin[c.v] - 1}`, role: 'dang-xet' }], { v: c.v, x: c.x, 'tin[v]': tin[c.v] });
    } else {
      const s = pre(tout[c.v]) - pre(tin[c.v] - 1);
      answers.push(s);
      if (record) {
        let extra: Partial<Step<H1State>> = {};
        const seg = `[${tin[c.v]}, ${tout[c.v]}]`;
        if (!askedSeg && tin[c.v] !== tout[c.v]) {
          askedSeg = true;
          extra = {
            ask: {
              prompt: `Nhóm do người ${c.v} phụ trách nằm ở đoạn nào của mảng?`,
              ...choices(seg, [`[${tin[c.v]}, ${n}]`, `[1, ${tout[c.v]}]`].filter((x) => x !== seg)),
              explain: `Cây con của ${c.v} là đoạn [tin, tout] = ${seg}, không hơn không kém.`,
            },
          };
        }
        const marks: Mark[] = [];
        for (let p = tin[c.v]; p <= tout[c.v]; p++) marks.push({ target: `cell:1,${p - 1}`, role: 'ket-qua' });
        for (let v = 1; v <= n; v++) if (tin[v] >= tin[c.v] && tin[v] <= tout[c.v]) marks.push({ target: `v:${v}`, role: 'ket-qua' });
        yield mk('hoi', `Tổng nhóm ${c.v} = tổng đoạn ${seg} = ${s}.`, marks, { v: c.v, tin: tin[c.v], tout: tout[c.v], 'kết quả': s }, extra);
      }
    }
  }
  return answers.join('\n');
}

export function* traceH1(input: H1Input): Generator<Step<H1State>, string, void> {
  if (input.n > LIMIT_N || input.qs.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'hoi', state: { n: 0, edges: [], tin: [], tout: [], a: [], phase: 'hoi', answers: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH1: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '7 4\n5 3 2 4 1 6 2\n1 2\n1 3\n2 4\n2 5\n3 6\n6 7\n2 2\n1 4 10\n2 1\n2 3' },
  { label: 'Cây chín người', kind: 'thuong', text: '9 5\n1 1 1 1 1 1 1 1 1\n4 2\n1 4\n4 7\n1 3\n3 5\n3 6\n6 8\n6 9\n2 1\n2 4\n2 3\n1 6 -5\n2 3' },
  { label: 'Một người', kind: 'bien', text: '1 2\n-7\n1 1 7\n2 1' },
  { label: 'Đường thẳng (DFS sâu nhất)', kind: 'xau-nhat', text: '6 3\n1 2 3 4 5 6\n1 2\n2 3\n3 4\n4 5\n5 6\n2 3\n1 6 100\n2 1' },
];

export const coreH1: SimCore<H1Input, H1State> = {
  inputHelp: 'Dòng 1: n q. Dòng 2: n điểm a1..an. n − 1 dòng: cạnh u v (gốc là 1). q dòng: "1 v x" (cộng x cho v) hoặc "2 v" (tổng cây con v). Hình vẽ khi n ≤ 12, q ≤ 12.',
  parse: parseH1,
  presets: presetsH1,
  random: () => {
    const n = randInt(6, 10);
    const q = randInt(3, 6);
    const qs = Array.from({ length: q }, (_, i) => (i < q - 1 && randInt(0, 1) ? `1 ${randInt(1, n)} ${randInt(-9, 9)}` : `2 ${randInt(1, n)}`));
    return `${n} ${q}\n${Array.from({ length: n }, () => randInt(0, 9)).join(' ')}\n${randomTreeEdges(n, randInt)}\n${qs.join('\n')}`;
  },
  trace: traceH1,
};

/** Giải trọn bài THIDUA bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH1(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
