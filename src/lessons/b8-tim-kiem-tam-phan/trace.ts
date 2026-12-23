// B8: tìm kiếm tam phân trên hàm lồi f(x) = Σ w_i·|x − p_i| với dữ liệu người dùng nhập. Mỗi vòng tính f
// tại m1, m2 và bỏ một phần ba. Đồ thị đầy đủ của f chỉ để minh họa; thuật toán chỉ biết các điểm đã tính.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B8Input {
  p: number[];
  w: number[];
}

export interface B8State {
  p: number[];
  w: number[];
  left: number;
  right: number;
  lo: number;
  hi: number;
  m1: number | null;
  m2: number | null;
  /** các điểm thuật toán đã tính f */
  evaluated: [number, number][];
  best: number | null;
  bestX: number | null;
  done: boolean;
}

const MAX_N = 8;
const MAX_P = 60;
const DUMMY = { anchor: '', state: null as unknown as B8State, marks: [], vars: {}, counters: {}, message: '' } as Step<B8State>;

export function parseB8(text: string): ParseResult<B8Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 1 || lines.length > MAX_N) return { ok: false, error: `Cần từ 1 đến ${MAX_N} dòng, mỗi dòng "vị trí trọng số". Đang có ${lines.length} dòng.` };
  const p: number[] = [];
  const w: number[] = [];
  for (const [i, l] of lines.entries()) {
    const t = l.split(/\s+/);
    if (t.length !== 2 || !t.every((v) => /^\d+$/.test(v))) return { ok: false, error: `Dòng ${i + 1}: cần đúng hai số nguyên không âm "vị trí trọng số".` };
    const [x, y] = t.map(Number);
    if (x > MAX_P) return { ok: false, error: `Dòng ${i + 1}: vị trí ${x} vượt quá ${MAX_P} (giới hạn của mô phỏng).` };
    if (y < 1 || y > 9) return { ok: false, error: `Dòng ${i + 1}: trọng số ${y} cần từ 1 đến 9.` };
    p.push(x);
    w.push(y);
  }
  return { ok: true, value: { p, w } };
}

export function costAt(p: number[], w: number[], x: number): number {
  let s = 0;
  for (let i = 0; i < p.length; i++) s += w[i] * Math.abs(x - p[i]);
  return s;
}

function* ternaryGen(p: number[], w: number[], record: boolean): Generator<Step<B8State>, number, void> {
  const left = p.reduce((a, b) => Math.min(a, b), Infinity);
  const right = p.reduce((a, b) => Math.max(a, b), -Infinity);
  let lo = left;
  let hi = right;
  let m1: number | null = null;
  let m2: number | null = null;
  let best: number | null = null;
  let bestX: number | null = null;
  let calls = 0;
  let compare = 0;
  const evaluated: [number, number][] = [];
  const f = (x: number) => {
    calls++;
    const v = costAt(p, w, x);
    if (record) evaluated.push([x, v]);
    return v;
  };
  const mk = (anchor: string, message: string, extra: Partial<Step<B8State>> = {}, done = false): Step<B8State> =>
    record
      ? {
          anchor,
          state: { p, w, left, right, lo, hi, m1, m2, evaluated: evaluated.map((e) => [...e] as [number, number]), best, bestX, done },
          marks: [],
          vars: { lo, hi, m1: m1 ?? '–', m2: m2 ?? '–', 'f(m1)': m1 !== null ? costAt(p, w, m1) : '–', 'f(m2)': m2 !== null ? costAt(p, w, m2) : '–' },
          counters: { compare, visit: calls },
          message,
          ...extra,
        }
      : DUMMY;
  while (hi - lo >= 3) {
    m1 = null;
    m2 = null;
    yield mk('vong', `Điểm nhỏ nhất nằm trong [${lo}, ${hi}] (${hi - lo + 1} vị trí). Còn ≥ 4 vị trí nên chia ba tiếp.`);
    m1 = lo + Math.floor((hi - lo) / 3);
    m2 = hi - Math.floor((hi - lo) / 3);
    yield mk('chia-ba', `m1 = ${m1}, m2 = ${m2} chia [${lo}, ${hi}] thành ba phần gần bằng nhau.`);
    const f1 = f(m1);
    const f2 = f(m2);
    yield mk('ham', `Tính f(${m1}) = ${f1} và f(${m2}) = ${f2} (mỗi lần tính duyệt hết ${p.length} điểm).`);
    compare++;
    const keepLeft = f1 <= f2;
    const ask = {
      prompt: `f(m1) = ${f1}, f(m2) = ${f2}. Bỏ phần nào?`,
      options: [`Bỏ (m2, hi]: hi = ${m2 - 1}`, `Bỏ [lo, m1): lo = ${m1 + 1}`],
      answer: keepLeft ? 0 : 1,
      explain: 'Hàm lồi: nếu f(m1) ≤ f(m2) thì từ m2 trở đi f không nhỏ hơn f(m1), bỏ được [m2, hi]; ngược lại bỏ [lo, m1].',
    };
    if (keepLeft) {
      hi = m2 - 1;
      yield mk('bo-phai', `f(m1) ≤ f(m2): bên phải m2 hàm chỉ tăng (hoặc giữ nguyên), không có giá trị nhỏ hơn f(m1). hi = m2 − 1 = ${hi}.`, { ask });
    } else {
      lo = m1 + 1;
      yield mk('bo-trai', `f(m1) > f(m2): điểm nhỏ nhất nằm bên phải m1. lo = m1 + 1 = ${lo}.`, { ask });
    }
  }
  m1 = null;
  m2 = null;
  best = Infinity;
  for (let x = lo; x <= hi; x++) {
    const v = f(x);
    compare++;
    if (v < best) {
      best = v;
      bestX = x;
    }
  }
  yield mk('duyet-cuoi', `Chỉ còn ${hi - lo + 1} vị trí [${lo}, ${hi}]: tính hết, nhỏ nhất là f(${bestX}) = ${best}.`);
  yield mk('in-kq', `Chi phí nhỏ nhất ${best}, sau ${calls} lần tính f (tính hết cần ${right - left + 1} lần).`, {}, true);
  return best;
}

export function* traceB8(input: B8Input): Generator<Step<B8State>, string, void> {
  return String(yield* ternaryGen(input.p, input.w, true));
}

export const presetsB8: Preset[] = [
  { label: '4 điểm có trọng số', kind: 'thuong', text: '2 1\n10 3\n5 1\n30 2' },
  { label: '6 điểm trọng số 1', kind: 'thuong', text: '3 1\n8 1\n15 1\n22 1\n41 1\n60 1' },
  { label: 'Một điểm', kind: 'bien', text: '17 4' },
  { label: 'Đáy bằng (số điểm chẵn)', kind: 'bien', text: '0 1\n60 1' },
  { label: '8 điểm rải rộng', kind: 'xau-nhat', text: '0 2\n7 1\n13 5\n21 1\n34 3\n40 1\n52 2\n60 9' },
];

export const coreB8: SimCore<B8Input, B8State> = {
  inputHelp: `Mỗi dòng "vị trí trọng số" cho một điểm: tối đa ${MAX_N} điểm, vị trí từ 0 đến ${MAX_P}, trọng số từ 1 đến 9.`,
  parse: parseB8,
  presets: presetsB8,
  random: () =>
    Array.from({ length: randInt(3, 7) }, () => `${randInt(0, MAX_P)} ${randInt(1, 9)}`).join('\n'),
  trace: traceB8,
};

/** Giải trọn bài TAMPHAN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  const p: number[] = [];
  const w: number[] = [];
  for (let i = 0; i < n; i++) {
    p.push(t[1 + 2 * i]);
    w.push(t[2 + 2 * i]);
  }
  return `${runToEnd(ternaryGen(p, w, false))}\n`;
}
