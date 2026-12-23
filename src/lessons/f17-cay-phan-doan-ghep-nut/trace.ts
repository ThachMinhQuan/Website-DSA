// F17: cây phân đoạn dựng từ dưới lên, mỗi nút giữ (tổng, tiền tố, hậu tố, tốt nhất). Sửa điểm, hỏi đoạn con lớn nhất.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F17Op {
  t: number;
  u: number;
  v: number;
}

export interface F17Input {
  a: number[];
  ops: F17Op[];
}

/** [tổng, tiền tố, hậu tố, tốt nhất] */
export type Info = [number, number, number, number];

export interface F17State {
  n: number;
  size: number;
  t: Info[];
  ops: F17Op[];
  cur: number;
  out: string[];
  /** Các ô thông tin cần hiện ở bảng: tên và giá trị. */
  cards: { name: string; info: Info; role?: 'dang-xet' | 'so-sanh' | 'ket-qua' }[];
}

export const NEG = -1e18;
export const EMPTY: Info = [0, NEG, NEG, NEG];
export const LIMIT_N = 8;
export const LIMIT_Q = 5;

const DUMMY = { anchor: '', state: null as unknown as F17State, marks: [], vars: {}, counters: {}, message: '' } as Step<F17State>;

const leaf = (x: number): Info => [x, x, x, x];
// A nằm ngay bên trái B
export const merge = (A: Info, B: Info): Info => [A[0] + B[0], Math.max(A[1], A[0] + B[1]), Math.max(B[2], B[0] + A[2]), Math.max(A[3], B[3], A[2] + B[1])];

function* run(input: F17Input, record: boolean): Generator<Step<F17State>, string, void> {
  const n = input.a.length;
  const { ops } = input;
  let size = 1;
  while (size < n) size *= 2;
  const t: Info[] = Array.from({ length: 2 * size }, () => EMPTY);
  for (let i = 0; i < n; i++) t[size + i] = leaf(input.a[i]);
  const out: string[] = [];
  let cur = -1;
  let cards: F17State['cards'] = [];
  let asked = false;
  const counters = { visit: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F17State>> = {}): Step<F17State> =>
    record
      ? {
          anchor,
          state: { n, size, t: t.map((x) => [...x] as Info), ops, cur, out: [...out], cards: cards.map((c) => ({ ...c, info: [...c.info] as Info })) },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  const range = (k: number) => {
    let lo = k;
    let hi = k;
    while (lo < size) {
      lo *= 2;
      hi = hi * 2 + 1;
    }
    return `[${lo - size + 1},${Math.min(hi - size + 1, n)}]`;
  };
  for (let k = size - 1; k >= 1; k--) {
    t[k] = merge(t[2 * k], t[2 * k + 1]);
    counters.visit++;
    if (record) {
      let extra: Partial<Step<F17State>> = {};
      if (!asked) {
        asked = true;
        extra = {
          ask: {
            prompt: 'Đoạn con tốt nhất của nút ghép (A bên trái, B bên phải) = max(A.tốt nhất, B.tốt nhất, ?)',
            ...choices('A.hậu tố + B.tiền tố', ['A.tiền tố + B.hậu tố', 'A.tổng + B.tổng']),
            explain: 'Đoạn tốt nhất hoặc nằm gọn trong A, hoặc gọn trong B, hoặc vắt qua chỗ nối: khi đó nó là một hậu tố của A nối với một tiền tố của B, chọn mỗi phần lớn nhất.',
          },
        };
      }
      cards = [
        { name: `trái ${range(2 * k)}`, info: t[2 * k] },
        { name: `phải ${range(2 * k + 1)}`, info: t[2 * k + 1] },
        { name: `ghép ${range(k)}`, info: t[k], role: 'ket-qua' },
      ];
      yield mk('dung', `Dựng nút ${range(k)}: ghép hai con. Tốt nhất = max(${fmt(t[2 * k][3])}, ${fmt(t[2 * k + 1][3])}, ${fmt(t[2 * k][2])} + ${fmt(t[2 * k + 1][1])}) = ${fmt(t[k][3])}.`, [{ target: `n:${k}`, role: 'ket-qua' }, { target: `n:${2 * k}`, role: 'so-sanh' }, { target: `n:${2 * k + 1}`, role: 'so-sanh' }], { 'nút': range(k), 'tốt nhất': fmt(t[k][3]) }, extra);
    }
  }
  for (cur = 0; cur < ops.length; cur++) {
    const { t: typ, u, v } = ops[cur];
    if (typ === 1) {
      let k = size + u - 1;
      t[k] = leaf(v);
      if (record) {
        cards = [{ name: `lá ngày ${u}`, info: t[k], role: 'ket-qua' }];
        yield mk('gan', `Sửa lãi ngày ${u} thành ${v}: lá mới có cả bốn số bằng ${v}.`, [{ target: `n:${k}`, role: 'ket-qua' }], { 'ngày': u, x: v });
      }
      for (k >>= 1; k >= 1; k >>= 1) {
        t[k] = merge(t[2 * k], t[2 * k + 1]);
        counters.visit++;
        if (record) {
          cards = [
            { name: `trái ${range(2 * k)}`, info: t[2 * k] },
            { name: `phải ${range(2 * k + 1)}`, info: t[2 * k + 1] },
            { name: `ghép ${range(k)}`, info: t[k], role: 'ket-qua' },
          ];
          yield mk('len', `Đi lên ${range(k)}: ghép lại hai con, tốt nhất = ${fmt(t[k][3])}.`, [{ target: `n:${k}`, role: 'ket-qua' }], { 'nút': range(k), 'tốt nhất': fmt(t[k][3]) });
        }
      }
    } else {
      let L: Info = EMPTY;
      let R: Info = EMPTY;
      for (let a = size + u - 1, b = size + v; a < b; a >>= 1, b >>= 1) {
        if (a & 1) {
          const k = a++;
          L = merge(L, t[k]);
          counters.visit++;
          if (record) {
            cards = [
              { name: 'L (bên trái)', info: L, role: 'dang-xet' },
              { name: `nút ${range(k)}`, info: t[k] },
              { name: 'R (bên phải)', info: R },
            ];
            yield mk('lay-trai', `Biên trái đang ở nút lẻ ${range(k)} (con phải của cha): cha phủ lố sang trái, nên lấy riêng nút này. L = ghép(L, nút).`, [{ target: `n:${k}`, role: 'dang-xet' }], { 'nút': range(k), 'L.tốt nhất': fmt(L[3]) });
          }
        }
        if (b & 1) {
          const k = --b;
          R = merge(t[k], R);
          counters.visit++;
          if (record) {
            cards = [
              { name: 'L (bên trái)', info: L },
              { name: `nút ${range(k)}`, info: t[k] },
              { name: 'R (bên phải)', info: R, role: 'so-sanh' },
            ];
            yield mk('lay-phai', `Biên phải (mở) đứng sau nút ${range(k)}, là con trái của cha: lấy riêng nút này. R = ghép(nút, R), nút nằm bên trái R.`, [{ target: `n:${k}`, role: 'so-sanh' }], { 'nút': range(k), 'R.tốt nhất': fmt(R[3]) });
          }
        }
      }
      const res = merge(L, R);
      out.push(String(res[3]));
      if (record) {
        cards = [
          { name: 'L', info: L },
          { name: 'R', info: R },
          { name: `cả [${u},${v}]`, info: res, role: 'ket-qua' },
        ];
        yield mk('hoi', `Ghép L với R: đoạn con lớn nhất trong [${u},${v}] là ${res[3]}.`, [], { l: u, r: v, 'đáp án': res[3] });
      }
    }
  }
  cards = [];
  return out.join('\n');
}

export const fmt = (x: number) => (x <= NEG / 2 ? '−∞' : String(x));

export function parseF17(text: string): ParseResult<F17Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n và q.' };
  if (!tok.every((t) => /^-?\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên.' };
  const n = Number(tok[0]);
  const q = Number(tok[1]);
  if (n < 1 || n > 50000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (q < 1 || q > 50000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length !== 2 + n + 3 * q) return { ok: false, error: `Cần ${n} số lãi rồi ${q} thao tác, mỗi thao tác ba số.` };
  const a = tok.slice(2, 2 + n).map(Number);
  if (a.some((x) => Math.abs(x) > 1e9)) return { ok: false, error: 'Lãi mỗi ngày phải trong [−10^9, 10^9].' };
  const ops: F17Op[] = [];
  for (let k = 0; k < q; k++) {
    const [t, u, v] = tok.slice(2 + n + 3 * k, 5 + n + 3 * k).map(Number);
    if (t === 1) {
      if (u < 1 || u > n) return { ok: false, error: `Thao tác ${k + 1}: ngày ${u} ngoài [1, ${n}].` };
      if (Math.abs(v) > 1e9) return { ok: false, error: `Thao tác ${k + 1}: x phải trong [−10^9, 10^9].` };
    } else if (t === 2) {
      if (!(1 <= u && u <= v && v <= n)) return { ok: false, error: `Thao tác ${k + 1}: cần 1 ≤ l ≤ r ≤ ${n}.` };
    } else return { ok: false, error: `Thao tác ${k + 1}: loại ${t} không có (chỉ 1 hoặc 2).` };
    ops.push({ t, u, v });
  }
  if (!ops.some((o) => o.t === 2)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { a, ops } };
}

export function* traceF17(input: F17Input): Generator<Step<F17State>, string, void> {
  if (input.a.length > LIMIT_N || input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'hoi',
      state: { n: 0, size: 0, t: [], ops: [], cur: 0, out: [], cards: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF17: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '6 4\n3 -5 4 -1 2 -8\n2 1 6\n2 1 2\n1 2 6\n2 1 4' },
  { label: 'Đoạn vắt qua giữa', kind: 'thuong', text: '8 2\n-3 -2 -1 5 6 -1 -2 -3\n2 1 8\n2 2 6' },
  { label: 'Toàn ngày lỗ', kind: 'bien', text: '5 2\n-4 -2 -7 -1 -9\n2 1 5\n2 1 3' },
  { label: 'Một ngày', kind: 'bien', text: '1 3\n-6\n2 1 1\n1 1 4\n2 1 1' },
  { label: 'Hỏi lệch biên', kind: 'xau-nhat', text: '8 3\n2 -1 3 -4 5 -2 1 4\n2 2 7\n1 4 10\n2 2 7' },
];

export const coreF17: SimCore<F17Input, F17State> = {
  inputHelp: 'Dòng đầu n q (≤ 5·10^4); dòng hai n số lãi (có thể âm); mỗi dòng sau "1 i x" (sửa lãi ngày i thành x) hoặc "2 l r" (hỏi). Có ít nhất một câu hỏi. Hình được vẽ khi n ≤ 8 và q ≤ 5.',
  parse: parseF17,
  presets: presetsF17,
  random: () => {
    const n = randInt(5, 8);
    const q = randInt(2, 4);
    const a = Array.from({ length: n }, () => randInt(-9, 9));
    const ops = Array.from({ length: q }, (_, k) => {
      if (k < q - 1 && randInt(0, 2) === 0) return `1 ${randInt(1, n)} ${randInt(-9, 9)}`;
      const [l, r] = [randInt(1, n), randInt(1, n)].sort((x, y) => x - y);
      return `2 ${l} ${r}`;
    });
    return `${n} ${q}\n${a.join(' ')}\n${ops.join('\n')}`;
  },
  trace: traceF17,
};

/** Giải trọn bài LAILO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF17(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
