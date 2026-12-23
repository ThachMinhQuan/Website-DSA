// F14: Fenwick hai chiều. Cộng vào một ô, tổng hình chữ nhật bằng bốn tổng tiền tố (bao hàm loại trừ).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F14Op {
  t: number;
  /** t = 1: [x, y, v]; t = 2: [x1, y1, x2, y2]. */
  p: number[];
}

export interface F14Input {
  n: number;
  m: number;
  ops: F14Op[];
}

export interface F14State {
  n: number;
  m: number;
  /** Lưới thật (để đối chiếu) và lưới bit, đánh số từ 1. */
  g: number[][];
  bit: number[][];
  ops: F14Op[];
  cur: number;
  out: string[];
  /** Hình chữ nhật cần tô trên lưới thật: [x1, y1, x2, y2] hoặc null. */
  rect: number[] | null;
  /** Các tổng tiền tố đã tính trong câu hỏi hiện tại. */
  parts: string[];
}

export const LIMIT_NM = 8;
export const LIMIT_Q = 6;

const DUMMY = { anchor: '', state: null as unknown as F14State, marks: [], vars: {}, counters: {}, message: '' } as Step<F14State>;

const low = (i: number) => i & -i;

function* run(input: F14Input, record: boolean): Generator<Step<F14State>, string, void> {
  const { n, m, ops } = input;
  // |tổng| ≤ 2·10^4 · 10^9 = 2·10^13 < 2^53: số double vẫn chính xác
  const bit = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  const g = record ? Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0)) : [];
  const out: string[] = [];
  let cur = -1;
  let rect: number[] | null = null;
  let parts: string[] = [];
  let asked = false;
  const counters = { visit: 0, assign: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F14State>> = {}): Step<F14State> =>
    record
      ? {
          anchor,
          state: { n, m, g: g.map((r) => [...r]), bit: bit.map((r) => [...r]), ops, cur, out: [...out], rect, parts: [...parts] },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  function* prefix(x: number, y: number, name: string): Generator<Step<F14State>, number, void> {
    let s = 0;
    const cells: Mark[] = [];
    for (let i = x; i > 0; i -= low(i))
      for (let j = y; j > 0; j -= low(j)) {
        s += bit[i][j];
        counters.visit++;
        cells.push({ target: `b:${i},${j}`, role: 'dang-xet' });
      }
    if (record) {
      const saved = rect;
      rect = x > 0 && y > 0 ? [1, 1, x, y] : null;
      parts.push(`${name} = ${s}`);
      yield mk('tong', x > 0 && y > 0 ? `${name} = tổng (1,1)..(${x},${y}): cộng ${cells.length} ô bit, mỗi ô là một mảnh hình chữ nhật, được ${s}.` : `${name}: hàng hoặc cột bằng 0, tổng rỗng = 0.`, cells, { x, y, 'tổng': s });
      rect = saved;
    }
    return s;
  }
  for (cur = 0; cur < ops.length; cur++) {
    const { t, p } = ops[cur];
    parts = [];
    rect = null;
    if (t === 1) {
      const [x, y, v] = p;
      if (record) g[x][y] += v;
      for (let i = x; i <= n; i += low(i)) {
        const cells: Mark[] = [];
        for (let j = y; j <= m; j += low(j)) {
          bit[i][j] += v;
          counters.assign++;
          cells.push({ target: `b:${i},${j}`, role: 'ket-qua' });
        }
        if (record)
          yield mk('cong', `Cộng ${v} vào ô (${x}, ${y}). Hàng bit ${i} (phủ hàng ${i - low(i) + 1}..${i}): cộng vào các cột ${cells.map((c) => c.target.split(',')[1]).join(', ')}.`, [...cells, { target: `g:${x},${y}`, role: 'dang-xet' }], { i, x, y, v });
      }
    } else {
      const [x1, y1, x2, y2] = p;
      const A = yield* prefix(x2, y2, 'P(x2,y2)');
      const B = yield* prefix(x1 - 1, y2, 'P(x1−1,y2)');
      const C = yield* prefix(x2, y1 - 1, 'P(x2,y1−1)');
      let extra: Partial<Step<F14State>> = {};
      if (record && !asked) {
        asked = true;
        extra = {
          ask: {
            prompt: 'Đã trừ phần phía trên và phần bên trái. Bước cuối cần làm gì?',
            ...choices('Cộng lại P(x1−1, y1−1)', ['Trừ thêm P(x1−1, y1−1)', 'Không làm gì']),
            explain: 'Góc trên trái nằm trong cả phần trên lẫn phần trái nên đã bị trừ hai lần: cộng lại một lần.',
          },
        };
      }
      const D = yield* prefix(x1 - 1, y1 - 1, 'P(x1−1,y1−1)');
      const res = A - B - C + D;
      out.push(String(res));
      rect = [x1, y1, x2, y2];
      if (record) yield mk('hoi', `Tổng (${x1},${y1})..(${x2},${y2}) = ${A} − ${B} − ${C} + ${D} = ${res}.`, [], { 'tổng': res }, extra);
    }
  }
  rect = null;
  parts = [];
  return out.join('\n');
}

export function parseF14(text: string): ParseResult<F14Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 3) return { ok: false, error: 'Dòng đầu cần ba số n, m, q.' };
  if (!tok.every((t) => /^-?\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên.' };
  const [n, m, q] = tok.slice(0, 3).map(Number);
  if (n < 1 || n > 500 || m < 1 || m > 500) return { ok: false, error: 'Đề cho 1 ≤ n, m ≤ 500.' };
  if (q < 1 || q > 20000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 2·10^4.` };
  const ops: F14Op[] = [];
  let pos = 3;
  for (let k = 0; k < q; k++) {
    const t = Number(tok[pos]);
    const len = t === 1 ? 3 : t === 2 ? 4 : -1;
    if (len < 0) return { ok: false, error: `Thao tác ${k + 1}: loại ${tok[pos] ?? '(thiếu)'} không có (chỉ 1 hoặc 2).` };
    const p = tok.slice(pos + 1, pos + 1 + len).map(Number);
    if (p.length < len) return { ok: false, error: `Thao tác ${k + 1} thiếu số.` };
    if (t === 1) {
      if (p[0] < 1 || p[0] > n || p[1] < 1 || p[1] > m) return { ok: false, error: `Thao tác ${k + 1}: ô (${p[0]}, ${p[1]}) ngoài lưới.` };
      if (Math.abs(p[2]) > 1e9) return { ok: false, error: `Thao tác ${k + 1}: v phải trong [−10^9, 10^9].` };
    } else if (!(1 <= p[0] && p[0] <= p[2] && p[2] <= n && 1 <= p[1] && p[1] <= p[3] && p[3] <= m)) {
      return { ok: false, error: `Thao tác ${k + 1}: cần 1 ≤ x1 ≤ x2 ≤ ${n} và 1 ≤ y1 ≤ y2 ≤ ${m}.` };
    }
    ops.push({ t, p });
    pos += 1 + len;
  }
  if (pos !== tok.length) return { ok: false, error: `Dư ${tok.length - pos} số sau ${q} thao tác.` };
  if (!ops.some((o) => o.t === 2)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { n, m, ops } };
}

export function* traceF14(input: F14Input): Generator<Step<F14State>, string, void> {
  if (input.n > LIMIT_NM || input.m > LIMIT_NM || input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'hoi',
      state: { n: 0, m: 0, g: [], bit: [], ops: [], cur: 0, out: [], rect: null, parts: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n, m ≤ ${LIMIT_NM} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF14: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '4 5 5\n1 2 3 5\n1 4 5 2\n2 1 1 4 5\n1 3 3 -1\n2 2 2 3 4' },
  { label: 'Lưới 8 × 8', kind: 'thuong', text: '8 8 4\n1 5 6 3\n1 7 2 4\n1 3 8 2\n2 4 2 8 7' },
  { label: 'Một ô', kind: 'bien', text: '1 1 3\n1 1 1 9\n1 1 1 -4\n2 1 1 1 1' },
  { label: 'Cộng ô (1, 1)', kind: 'xau-nhat', text: '8 8 2\n1 1 1 7\n2 1 1 8 8' },
  { label: 'Hỏi một hàng', kind: 'bien', text: '3 6 3\n1 2 1 4\n1 2 6 5\n2 2 1 2 6' },
];

export const coreF14: SimCore<F14Input, F14State> = {
  inputHelp: 'Dòng đầu n m q (n, m ≤ 500, q ≤ 2·10^4); mỗi dòng sau "1 x y v" (cộng v vào ô) hoặc "2 x1 y1 x2 y2" (hỏi tổng). Có ít nhất một câu hỏi. Hình được vẽ khi n, m ≤ 8 và q ≤ 6.',
  parse: parseF14,
  presets: presetsF14,
  random: () => {
    const n = randInt(4, 8);
    const m = randInt(4, 8);
    const q = randInt(3, 6);
    const ops = Array.from({ length: q }, (_, k) => {
      if (k < q - 1 && randInt(0, 2)) return `1 ${randInt(1, n)} ${randInt(1, m)} ${randInt(-5, 9)}`;
      const [x1, x2] = [randInt(1, n), randInt(1, n)].sort((a, b) => a - b);
      const [y1, y2] = [randInt(1, m), randInt(1, m)].sort((a, b) => a - b);
      return `2 ${x1} ${y1} ${x2} ${y2}`;
    });
    return `${n} ${m} ${q}\n${ops.join('\n')}`;
  },
  trace: traceF14,
};

/** Giải trọn bài VUONCAY bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF14(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
