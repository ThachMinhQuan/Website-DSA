// H12: 2-SAT. Mỗi mệnh đề a ∨ b cho cạnh ¬a → b, ¬b → a; Tarjan (không đệ quy) tìm thành phần liên thông mạnh;
// x cùng thành phần với ¬x là vô nghiệm, ngược lại x đúng khi comp[x] < comp[¬x].
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { readInts } from '../_cay/kit';

export interface H12Input {
  n: number;
  cl: [number, number][];
}

export interface H12State {
  n: number;
  edges: GEdge[]; // đỉnh k + 1 ứng với literal k (2i: biến i + 1 đúng, 2i + 1: sai)
  num: number[];
  low: number[];
  comp: number[];
  stk: number[];
  value: number[]; // -1 chưa gán
  clause: number; // số mệnh đề đã đọc
}

export const LIMIT_N = 6;
export const LIMIT_M = 9;
const MAXN = 50000;
const MAXM = 100000;

const litOf = (a: number) => (a > 0 ? 2 * (a - 1) : 2 * (-a - 1) + 1);
/** Tên literal của đỉnh k (0-based). */
export const litName = (k: number) => `${k & 1 ? '¬' : ''}${(k >> 1) + 1}`;
const showLit = (a: number) => (a > 0 ? `${a}` : `¬${-a}`);

export function parseH12(text: string): ParseResult<H12Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n m.' };
  const [n, m] = d;
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (m < 0 || m > MAXM) return { ok: false, error: `m = ${m}: đề cho 0 ≤ m ≤ 10^5.` };
  if (d.length !== 2 + 2 * m) return { ok: false, error: `Cần đúng ${m} yêu cầu (${2 * m} số) sau n m, đang có ${d.length - 2} số.` };
  const cl: [number, number][] = [];
  for (let i = 0; i < m; i++) {
    const a = d[2 + 2 * i];
    const b = d[3 + 2 * i];
    for (const x of [a, b]) if (x === 0 || Math.abs(x) > n) return { ok: false, error: `Yêu cầu thứ ${i + 1} (${a} ${b}): mỗi số phải khác 0 và trong −${n}..${n}.` };
    cl.push([a, b]);
  }
  return { ok: true, value: { n, cl } };
}

function* run(input: H12Input, record: boolean): Generator<Step<H12State>, string, void> {
  const { n, cl } = input;
  const N = 2 * n;
  const adj: number[][] = Array.from({ length: N }, () => []);
  const edges: GEdge[] = [];
  const eid: number[][] = Array.from({ length: N }, () => []);
  const num = new Array<number>(N).fill(0);
  const low = new Array<number>(N).fill(0);
  const it = new Array<number>(N).fill(0);
  const comp = new Array<number>(N).fill(0);
  const onStk = new Array<boolean>(N).fill(false);
  const value = new Array<number>(n).fill(-1);
  const st: number[] = [];
  const stk: number[] = [];
  let timer = 0;
  let cnt = 0;
  let read = 0;
  let askedEdge = false;
  let askedVal = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number[]; hot?: number[] }, vars: Record<string, string | number>, extra: Partial<Step<H12State>> = {}): Step<H12State> => {
    const marks: Mark[] = [];
    const hot = new Set(cur.hot ?? []);
    const top = st[st.length - 1];
    const curE = new Set(cur.e ?? []);
    for (let x = 0; x < N; x++) {
      const t = `node:${x + 1}`;
      if (hot.has(x)) marks.push({ target: t, role: 'ket-qua' });
      else if (x === (cur.u ?? top)) marks.push({ target: t, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: t, role: 'so-sanh' });
      else if (comp[x]) marks.push({ target: t, role: 'da-chot' });
      else if (onStk[x]) marks.push({ target: t, role: 'so-sanh' });
    }
    edges.forEach((e, k) => {
      if (curE.has(k)) marks.push({ target: `edge:${k}`, role: 'dang-xet' });
      else if (comp[e.u - 1] && comp[e.v - 1]) marks.push({ target: `edge:${k}`, role: comp[e.u - 1] === comp[e.v - 1] ? 'da-chot' : 'loai' });
    });
    return {
      anchor,
      state: { n, edges: edges.map((e) => ({ ...e })), num: [...num], low: [...low], comp: [...comp], stk: [...stk], value: [...value], clause: read },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  for (const [a, b] of cl) {
    const la = litOf(a);
    const lb = litOf(b);
    adj[la ^ 1].push(lb);
    adj[lb ^ 1].push(la);
    read++;
    if (!record) continue;
    eid[la ^ 1].push(edges.length);
    edges.push({ u: (la ^ 1) + 1, v: lb + 1, w: 1 });
    eid[lb ^ 1].push(edges.length);
    edges.push({ u: (lb ^ 1) + 1, v: la + 1, w: 1 });
    let extra: Partial<Step<H12State>> = {};
    if (!askedEdge) {
      askedEdge = true;
      const right = `${showLit(-a)} → ${showLit(b)} và ${showLit(-b)} → ${showLit(a)}`;
      extra = {
        ask: {
          prompt: `Yêu cầu "${a} ${b}" nghĩa là (${showLit(a)} hoặc ${showLit(b)}). Hai cạnh kéo theo nào được thêm?`,
          ...choices(right, [`${showLit(a)} → ${showLit(b)} và ${showLit(b)} → ${showLit(a)}`, `${showLit(a)} → ${showLit(-b)} và ${showLit(b)} → ${showLit(-a)}`, `${showLit(-a)} → ${showLit(-b)} và ${showLit(-b)} → ${showLit(-a)}`].filter((x, i, arr) => x !== right && arr.indexOf(x) === i)),
          explain: `Nếu ${showLit(a)} sai thì ${showLit(b)} bắt buộc đúng, và ngược lại: ${right}.`,
        },
      };
    }
    yield mk('canh', `Yêu cầu ${read}: (${showLit(a)} hoặc ${showLit(b)}). Thêm cạnh ${showLit(-a)} → ${showLit(b)} và ${showLit(-b)} → ${showLit(a)}.`, { e: [edges.length - 2, edges.length - 1] }, { a, b }, extra);
  }
  for (let s = 0; s < N; s++) {
    if (num[s]) continue;
    num[s] = low[s] = ++timer;
    st.push(s);
    stk.push(s);
    onStk[s] = true;
    counters.visit++;
    if (record) yield mk('goc', `${litName(s)} chưa thăm: bắt đầu DFS. num = low = ${timer}.`, { u: s }, { 'đỉnh': litName(s), num: timer });
    while (st.length) {
      const u = st[st.length - 1];
      if (it[u] < adj[u].length) {
        const j = it[u]++;
        const v = adj[u][j];
        counters.compare++;
        if (!num[v]) {
          num[v] = low[v] = ++timer;
          st.push(v);
          stk.push(v);
          onStk[v] = true;
          counters.visit++;
          if (record) yield mk('cay', `Cạnh ${litName(u)} → ${litName(v)}: ${litName(v)} chưa thăm, đi xuống. num = low = ${timer}.`, { u: v, v: u, e: [eid[u][j]] }, { u: litName(u), v: litName(v) });
        } else if (onStk[v]) {
          const before = low[u];
          low[u] = Math.min(low[u], num[v]);
          if (record) yield mk('nguoc', `Cạnh ${litName(u)} → ${litName(v)}: ${litName(v)} còn trong stk. low[${litName(u)}] = min(${before}, ${num[v]}) = ${low[u]}.`, { u, v, e: [eid[u][j]] }, { u: litName(u), v: litName(v), 'low[u]': low[u] });
        }
        continue;
      }
      st.pop();
      if (st.length) {
        const p = st[st.length - 1];
        const before = low[p];
        low[p] = Math.min(low[p], low[u]);
        if (record) yield mk('cap-nhat', `${litName(u)} hết cạnh, về ${litName(p)}: low = min(${before}, ${low[u]}) = ${low[p]}.`, { u: p, v: u }, { u: litName(u), p: litName(p) });
      }
      if (low[u] === num[u]) {
        cnt++;
        const group: number[] = [];
        while (true) {
          const x = stk.pop() as number;
          onStk[x] = false;
          comp[x] = cnt;
          group.push(x);
          if (x === u) break;
        }
        if (record) yield mk('tach', `low = num ở ${litName(u)}: thành phần số ${cnt} gồm ${group.map(litName).join(', ')}.`, { hot: group }, { 'thành phần': cnt });
      }
    }
  }
  for (let i = 0; i < n; i++) {
    const cx = comp[2 * i];
    const cn = comp[2 * i + 1];
    if (cx === cn) {
      if (record) yield mk('mau-thuan', `${i + 1} và ¬${i + 1} cùng thành phần ${cx}: chọn ${i + 1} thì kéo theo ¬${i + 1} và ngược lại. Không có cách chọn.`, { hot: [2 * i, 2 * i + 1] }, { 'biến': i + 1, 'comp[x]': cx, 'comp[¬x]': cn });
      return 'NO';
    }
    value[i] = cx < cn ? 1 : 0;
    if (record) {
      let extra: Partial<Step<H12State>> = {};
      if (!askedVal) {
        askedVal = true;
        extra = {
          ask: {
            prompt: `comp[${i + 1}] = ${cx}, comp[¬${i + 1}] = ${cn} (Tarjan đánh số thành phần theo thứ tự tô pô ngược). Đội ${i + 1} họp ca nào?`,
            ...choices(value[i] ? 'sáng (biến đúng)' : 'chiều (biến sai)', [value[i] ? 'chiều (biến sai)' : 'sáng (biến đúng)', 'tuỳ ý, cả hai đều được']),
            explain: `Chọn literal có số thành phần nhỏ hơn, tức là nằm sau trong thứ tự tô pô: ${cx < cn ? `${i + 1}` : `¬${i + 1}`}. Như vậy không có đường nào từ literal đúng dẫn tới phủ định của nó.`,
          },
        };
      }
      yield mk('gan', `comp[${i + 1}] = ${cx}, comp[¬${i + 1}] = ${cn}: chọn ${cx < cn ? `${i + 1} đúng (ca sáng)` : `¬${i + 1} đúng (ca chiều)`}.`, { hot: [cx < cn ? 2 * i : 2 * i + 1] }, { 'biến': i + 1, 'comp[x]': cx, 'comp[¬x]': cn }, extra);
    }
  }
  if (record) yield mk('in', `Có cách chọn: ${value.join(' ')}.`, {}, { 'kết quả': 'YES' });
  return `YES\n${value.join(' ')}`;
}

export function* traceH12(input: H12Input): Generator<Step<H12State>, string, void> {
  if (input.n > LIMIT_N || input.cl.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], num: [], low: [], comp: [], stk: [], value: [], clause: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH12: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '3 4\n1 2\n-1 3\n-2 -3\n2 3' },
  { label: 'Ép một đội', kind: 'thuong', text: '3 3\n1 1\n-1 2\n-2 -3' },
  { label: 'Vô nghiệm', kind: 'bien', text: '2 4\n1 2\n1 -2\n-1 2\n-1 -2' },
  { label: 'Không có yêu cầu', kind: 'bien', text: '3 0' },
  { label: 'Chuỗi kéo theo dài', kind: 'xau-nhat', text: '5 6\n-1 2\n-2 3\n-3 4\n-4 5\n-5 -1\n1 3' },
];

export const coreH12: SimCore<H12Input, H12State> = {
  inputHelp: 'Dòng đầu n m (n ≤ 5·10^4, m ≤ 10^5). m dòng sau, mỗi dòng a b: cần (a hoặc b), số dương i là "đội i họp sáng", số âm −i là "đội i họp chiều". Hình được vẽ khi n ≤ 6 và m ≤ 9.',
  parse: parseH12,
  presets: presetsH12,
  random: () => {
    const n = randInt(3, 5);
    const m = randInt(n, 2 * n);
    const lit = () => randInt(1, n) * (Math.random() < 0.5 ? -1 : 1);
    return `${n} ${m}\n${Array.from({ length: m }, () => `${lit()} ${lit()}`).join('\n')}`;
  },
  trace: traceH12,
};

/** Giải trọn bài CHONCA bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH12(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
