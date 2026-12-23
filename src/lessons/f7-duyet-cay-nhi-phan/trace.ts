// F7: duyệt cây nhị phân theo thứ tự trước, giữa, sau (một lần DFS) và theo mức (BFS).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F7Input {
  L: number[];
  R: number[];
}

export interface F7State {
  L: number[];
  R: number[];
  pre: number[];
  ino: number[];
  post: number[];
  level: number[];
  /** Đường từ gốc tới nút đang xét (ngăn xếp lời gọi). */
  path: number[];
  queue: number[];
  phase: 'dfs' | 'bfs' | 'xong';
}

const DUMMY = { anchor: '', state: null as unknown as F7State, marks: [], vars: {}, counters: {}, message: '' } as Step<F7State>;

export function parseF7(text: string): ParseResult<F7Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên không âm.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 10000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^4.` };
  if (tok.length !== 2 * n + 1) return { ok: false, error: `Cần đúng ${n} dòng, mỗi dòng hai số trái phải.` };
  const L = [0];
  const R = [0];
  const par = new Array<number>(n + 1).fill(0);
  for (let u = 1; u <= n; u++) {
    const l = Number(tok[2 * u - 1]);
    const r = Number(tok[2 * u]);
    for (const c of [l, r]) {
      if (c > n) return { ok: false, error: `Nút ${u}: con ${c} vượt quá n.` };
      if (c === 1) return { ok: false, error: `Nút ${u}: nút 1 là gốc, không làm con được.` };
      if (c && par[c]) return { ok: false, error: `Nút ${c} có hai cha (${par[c]} và ${u}).` };
      if (c) par[c] = u;
    }
    if (l && l === r) return { ok: false, error: `Nút ${u}: hai con trùng nhau.` };
    L.push(l);
    R.push(r);
  }
  // mọi nút phải đi tới được từ gốc
  const seen = new Uint8Array(n + 1);
  const st = [1];
  let cnt = 0;
  while (st.length) {
    const u = st.pop() as number;
    if (seen[u]) return { ok: false, error: 'Dữ liệu có chu trình, không phải cây.' };
    seen[u] = 1;
    cnt++;
    if (L[u]) st.push(L[u]);
    if (R[u]) st.push(R[u]);
  }
  if (cnt !== n) return { ok: false, error: 'Có nút không nối với gốc 1.' };
  return { ok: true, value: { L, R } };
}

function* traverse(input: F7Input, record: boolean): Generator<Step<F7State>, string, void> {
  const { L, R } = input;
  const pre: number[] = [];
  const ino: number[] = [];
  const post: number[] = [];
  const level: number[] = [];
  // ngăn xếp tự quản thay cho đệ quy: (nút, giai đoạn 0 = vừa vào, 1 = xong con trái, 2 = xong con phải)
  const st: [number, number][] = [[1, 0]];
  let q: number[] = [];
  let phase: F7State['phase'] = 'dfs';
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<F7State>> = {}): Step<F7State> =>
    record
      ? {
          anchor,
          state: { L, R, pre: [...pre], ino: [...ino], post: [...post], level: [...level], path: st.map((f) => f[0]), queue: [...q], phase },
          marks,
          vars: { 'trước': pre.join(' '), 'giữa': ino.join(' '), 'sau': post.join(' '), 'theo mức': level.join(' ') },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  while (st.length) {
    const top = st[st.length - 1];
    const [u, k] = top;
    if (k === 0) {
      pre.push(u);
      if (record) yield mk('truoc', `Vào nút ${u}: ghi vào thứ tự TRƯỚC, rồi xuống con trái${L[u] ? ` ${L[u]}` : ' (không có)'}.`, [{ target: `v:${u}`, role: 'dang-xet' }]);
      top[1] = 1;
      if (L[u]) st.push([L[u], 0]);
    } else if (k === 1) {
      let extra: Partial<Step<F7State>> = {};
      if (record && !asked && L[u] && R[u]) {
        asked = true;
        const right = 'Giữa';
        extra = {
          ask: {
            prompt: `Vừa xong cây con trái của nút ${u}, sắp xuống con phải ${R[u]}. Ghi ${u} vào thứ tự nào?`,
            ...choices(right, ['Trước', 'Sau']),
            explain: 'Ghi giữa lúc xong con trái và trước con phải: đó là thứ tự giữa.',
          },
        };
      }
      ino.push(u);
      if (record) yield mk('giua', `Xong cây con trái của ${u}: ghi ${u} vào thứ tự GIỮA, rồi xuống con phải${R[u] ? ` ${R[u]}` : ' (không có)'}.`, [{ target: `v:${u}`, role: 'dang-xet' }], extra);
      top[1] = 2;
      if (R[u]) st.push([R[u], 0]);
    } else {
      post.push(u);
      if (record) yield mk('sau', `Xong cả hai cây con của ${u}: ghi ${u} vào thứ tự SAU, quay về ${st.length > 1 ? `nút cha ${st[st.length - 2][0]}` : 'nơi gọi'}.`, [{ target: `v:${u}`, role: 'ket-qua' }]);
      st.pop();
    }
  }
  phase = 'bfs';
  q = [1];
  let head = 0;
  while (head < q.length) {
    const u = q[head++];
    level.push(u);
    if (L[u]) q.push(L[u]);
    if (R[u]) q.push(R[u]);
    if (record) {
      const shown = q;
      q = q.slice(head);
      yield mk('muc', `Lấy ${u} ra khỏi hàng đợi, ghi vào thứ tự THEO MỨC, đẩy ${[L[u], R[u]].filter(Boolean).join(' và ') || 'không con nào'} vào cuối hàng.`, [{ target: `v:${u}`, role: 'dang-xet' }]);
      q = shown;
    }
  }
  q = [];
  phase = 'xong';
  if (record) yield mk('in-kq', 'In bốn dòng: trước, giữa, sau, theo mức.', []);
  return [pre, ino, post, level].map((v) => v.join(' ')).join('\n');
}

export const LIMIT_N = 15;

export function* traceF7(input: F7Input): Generator<Step<F7State>, string, void> {
  if (input.L.length - 1 > LIMIT_N) {
    const res = runToEnd(traverse(input, false));
    yield {
      anchor: 'in-kq',
      state: { L: [], R: [], pre: [], ino: [], post: [], level: [], path: [], queue: [], phase: 'xong' },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N}. Đã in bốn thứ tự duyệt.`,
    };
    return res;
  }
  return yield* traverse(input, true);
}

export const presetsF7: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '6\n2 3\n4 0\n5 6\n0 0\n0 0\n0 0' },
  { label: 'Cây đầy đủ 7 nút', kind: 'thuong', text: '7\n2 3\n4 5\n6 7\n0 0\n0 0\n0 0\n0 0' },
  { label: 'Một nút', kind: 'bien', text: '1\n0 0' },
  { label: 'Chỉ con phải', kind: 'bien', text: '4\n0 2\n0 3\n0 4\n0 0' },
  { label: 'Lệch zic zắc', kind: 'xau-nhat', text: '8\n2 3\n0 4\n5 0\n6 0\n0 7\n0 0\n8 0\n0 0' },
];

export const coreF7: SimCore<F7Input, F7State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 10^4); dòng u + 1 ghi con trái và con phải của nút u (0 là không có). Gốc là nút 1. Hình được vẽ khi n ≤ 15.',
  parse: parseF7,
  presets: presetsF7,
  random: () => {
    const n = randInt(5, 11);
    const L = new Array<number>(n + 1).fill(0);
    const R = new Array<number>(n + 1).fill(0);
    const free: [number, number][] = [
      [1, 0],
      [1, 1],
    ];
    for (let v = 2; v <= n; v++) {
      const k = randInt(0, free.length - 1);
      const [u, side] = free[k];
      free.splice(k, 1);
      if (side === 0) L[u] = v;
      else R[u] = v;
      free.push([v, 0], [v, 1]);
    }
    return `${n}\n${Array.from({ length: n }, (_, k) => `${L[k + 1]} ${R[k + 1]}`).join('\n')}`;
  },
  trace: traceF7,
};

/** Giải trọn bài DUYETCAY bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF7(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(traverse(p.value, false))}\n`;
}
