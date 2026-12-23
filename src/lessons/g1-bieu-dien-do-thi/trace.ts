// G1: ba cách biểu diễn đồ thị vô hướng được cập nhật cùng lúc khi thêm/xoá cạnh.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface G1Op {
  t: number;
  u: number;
  v: number;
}

export interface G1Input {
  n: number;
  ops: G1Op[];
}

export interface G1State {
  n: number;
  mat: number[][];
  adj: number[][];
  /** danh sách cạnh theo thứ tự thêm vào */
  edges: [number, number][];
  removed: [number, number] | null;
  ops: G1Op[];
  cur: number;
  /** đỉnh đang in (0: chưa in) */
  row: number;
  out: string[];
}

export const LIMIT_N = 8;
export const LIMIT_Q = 12;

const DUMMY = { anchor: '', state: null as unknown as G1State, marks: [], vars: {}, counters: {}, message: '' } as Step<G1State>;

function* run(input: G1Input, record: boolean): Generator<Step<G1State>, string, void> {
  const { n, ops } = input;
  const adj: Set<number>[] = Array.from({ length: n + 1 }, () => new Set<number>());
  const mat: number[][] = record ? Array.from({ length: n + 1 }, () => new Array<number>(n + 1).fill(0)) : [];
  const edges: [number, number][] = [];
  const out: string[] = [];
  let removed: [number, number] | null = null;
  let cur = 0;
  let row = 0;
  let askedAdd = false;
  let askedDel = false;
  const counters = { assign: 0, visit: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<G1State>> = {}): Step<G1State> =>
    record
      ? {
          anchor,
          state: { n, mat: mat.map((r) => [...r]), adj: adj.map((s) => [...s].sort((a, b) => a - b)), edges: edges.map((e) => [e[0], e[1]] as [number, number]), removed, ops, cur, row, out: [...out] },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  for (cur = 0; cur < ops.length; cur++) {
    const { t, u, v } = ops[cur];
    removed = null;
    const cellMarks = (role: Mark['role']): Mark[] => [
      { target: `node:${u}`, role },
      { target: `node:${v}`, role },
      { target: `m:${u},${v}`, role },
      { target: `m:${v},${u}`, role },
      { target: `l:${u},${v}`, role },
      { target: `l:${v},${u}`, role },
    ];
    if (t === 1) {
      adj[u].add(v);
      adj[v].add(u);
      counters.assign += 2;
      if (record) {
        mat[u][v] = mat[v][u] = 1;
        edges.push([u, v]);
        let extra: Partial<Step<G1State>> = {};
        if (!askedAdd) {
          askedAdd = true;
          extra = {
            ask: {
              prompt: `Thêm cạnh vô hướng ${u} – ${v}. Danh sách kề thay đổi ở đâu?`,
              ...choices(`ở cả adj[${u}] và adj[${v}]`, [`chỉ ở adj[${u}]`, `chỉ ở adj[${Math.min(u, v)}]`]),
              explain: `Cạnh vô hướng đi được cả hai chiều, nên ${v} là kề của ${u} và ${u} cũng là kề của ${v}.`,
            },
          };
        }
        yield mk('them', `Thêm cạnh ${u} – ${v}: ma trận gán hai ô [${u}][${v}] và [${v}][${u}] bằng 1; danh sách kề thêm ${v} vào adj[${u}] và ${u} vào adj[${v}]; danh sách cạnh thêm một dòng.`, [...cellMarks('ket-qua'), { target: `edge:${edges.length - 1}`, role: 'ket-qua' }, { target: `e:${edges.length - 1}`, role: 'ket-qua' }], { u, v, [`bậc ${u}`]: adj[u].size, [`bậc ${v}`]: adj[v].size }, extra);
      }
    } else {
      adj[u].delete(v);
      adj[v].delete(u);
      counters.assign += 2;
      if (record) {
        mat[u][v] = mat[v][u] = 0;
        const idx = edges.findIndex((e) => (e[0] === u && e[1] === v) || (e[0] === v && e[1] === u));
        counters.visit += idx + 1;
        removed = edges[idx];
        edges.splice(idx, 1);
        let extra: Partial<Step<G1State>> = {};
        if (!askedDel) {
          askedDel = true;
          extra = {
            ask: {
              prompt: `Xoá cạnh ${u} – ${v}. Ở danh sách cạnh (chỉ lưu từng cặp), làm sao tìm được dòng cần xoá?`,
              ...choices('duyệt từ đầu danh sách cho tới khi gặp', ['tra trực tiếp theo chỉ số u', 'không cần tìm, xoá dòng cuối']),
              explain: `Danh sách cạnh không sắp theo đỉnh, nên phải duyệt: lần này mất ${idx + 1} bước. Ma trận chỉ cần gán hai ô, danh sách kề dạng set xoá trong O(log).`,
            },
          };
        }
        yield mk('xoa', `Xoá cạnh ${u} – ${v}: ma trận gán lại hai ô bằng 0; xoá ${v} khỏi adj[${u}] và ${u} khỏi adj[${v}]; danh sách cạnh phải duyệt ${idx + 1} dòng mới tìm thấy để xoá.`, cellMarks('loai'), { u, v, 'dòng phải duyệt': idx + 1 }, extra);
      }
    }
  }
  removed = null;
  cur = ops.length;
  for (let x = 1; x <= n; x++) {
    const nb = [...adj[x]].sort((a, b) => a - b);
    counters.visit += nb.length;
    out.push([nb.length, ...nb].join(' '));
    row = x;
    if (record) yield mk('in', `In dòng của đỉnh ${x}: bậc ${nb.length}${nb.length ? `, các đỉnh kề ${nb.join(' ')}` : ''}.`, [{ target: `node:${x}`, role: 'dang-xet' }, ...nb.map((y) => ({ target: `node:${y}`, role: 'so-sanh' as const }))], { 'đỉnh': x, 'bậc': nb.length });
  }
  return out.join('\n');
}

export function parseG1(text: string): ParseResult<G1Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n, q.' };
  const n = Number(tok[0]);
  const q = Number(tok[1]);
  if (!Number.isInteger(n) || n < 2 || n > 100000) return { ok: false, error: `n = ${tok[0]}: đề cho 2 ≤ n ≤ 10^5.` };
  if (!Number.isInteger(q) || q < 1 || q > 200000) return { ok: false, error: `q = ${tok[1]}: đề cho 1 ≤ q ≤ 2·10^5.` };
  if (tok.length !== 2 + 3 * q) return { ok: false, error: `Cần đúng ${q} thao tác, mỗi thao tác ba số "t u v".` };
  const have = new Set<number>();
  const ops: G1Op[] = [];
  for (let k = 0; k < q; k++) {
    const [t, u, v] = tok.slice(2 + 3 * k, 5 + 3 * k).map(Number);
    if (t !== 1 && t !== 2) return { ok: false, error: `Thao tác ${k + 1}: loại ${t} không có (chỉ 1 hoặc 2).` };
    if (![u, v].every((x) => Number.isInteger(x) && x >= 1 && x <= n)) return { ok: false, error: `Thao tác ${k + 1}: đỉnh phải từ 1 đến ${n}.` };
    if (u === v) return { ok: false, error: `Thao tác ${k + 1}: u = v, đề không có khuyên.` };
    const key = Math.min(u, v) * (n + 1) + Math.max(u, v);
    if (t === 1 && have.has(key)) return { ok: false, error: `Thao tác ${k + 1}: cạnh ${u} – ${v} đã có, đề bảo đảm không thêm trùng.` };
    if (t === 2 && !have.has(key)) return { ok: false, error: `Thao tác ${k + 1}: cạnh ${u} – ${v} chưa có nên không xoá được.` };
    if (t === 1) have.add(key);
    else have.delete(key);
    ops.push({ t, u, v });
  }
  return { ok: true, value: { n, ops } };
}

export function* traceG1(input: G1Input): Generator<Step<G1State>, string, void> {
  if (input.n > LIMIT_N || input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { n: 0, mat: [], adj: [], edges: [], removed: null, ops: [], cur: 0, row: 0, out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG1: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '5 6\n1 1 2\n1 2 3\n1 1 3\n1 4 1\n2 2 1\n1 5 3' },
  { label: 'Hình vuông có đường chéo', kind: 'thuong', text: '4 6\n1 1 2\n1 2 3\n1 3 4\n1 4 1\n1 1 3\n2 3 1' },
  { label: 'Thêm rồi xoá hết', kind: 'bien', text: '3 4\n1 1 2\n1 2 3\n2 2 1\n2 3 2' },
  { label: 'Hình sao', kind: 'bien', text: '6 5\n1 1 2\n1 1 3\n1 1 4\n1 1 5\n1 1 6' },
  { label: 'Đồ thị đầy đủ 5 đỉnh', kind: 'xau-nhat', text: '5 10\n1 1 2\n1 1 3\n1 1 4\n1 1 5\n1 2 3\n1 2 4\n1 2 5\n1 3 4\n1 3 5\n1 4 5' },
];

export const coreG1: SimCore<G1Input, G1State> = {
  inputHelp: 'Dòng đầu n q (n ≤ 10^5, q ≤ 2·10^5). Mỗi thao tác "1 u v" thêm cạnh u – v (chưa có), "2 u v" xoá cạnh u – v (đang có). Hình được vẽ khi n ≤ 8 và q ≤ 12.',
  parse: parseG1,
  presets: presetsG1,
  random: () => {
    const n = randInt(4, 7);
    const have: [number, number][] = [];
    const lines: string[] = [];
    const q = randInt(6, 10);
    while (lines.length < q) {
      if (have.length && randInt(0, 3) === 0) {
        const [u, v] = have.splice(randInt(0, have.length - 1), 1)[0];
        lines.push(`2 ${u} ${v}`);
        continue;
      }
      const u = randInt(1, n);
      const v = randInt(1, n);
      if (u === v || have.some(([a, b]) => (a === u && b === v) || (a === v && b === u))) continue;
      have.push([u, v]);
      lines.push(`1 ${u} ${v}`);
    }
    return `${n} ${q}\n${lines.join('\n')}`;
  },
  trace: traceG1,
};

/** Giải trọn bài BANBE bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG1(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
