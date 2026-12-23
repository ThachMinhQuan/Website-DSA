// B7: tìm nhị phân trên trục đáp án L. Mỗi lần thử mid, hàm kiểm tra cắt thật các khúc gỗ của người
// dùng để đếm số khúc; trục đáp án tô dần phần chắc chắn đạt và phần chắc chắn không đạt.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B7Input {
  m: number;
  a: number[];
}

export interface B7State {
  a: number[];
  m: number;
  lo: number;
  hi: number;
  mid: number | null;
  ans: number;
  /** số khúc cắt được từ mỗi khúc gỗ với L = mid (null khi chưa cắt) */
  pieces: number[] | null;
  total: number | null;
  /** các L đã kiểm tra trực tiếp và kết quả */
  tested: [number, boolean][];
  done: boolean;
}

const MAX_N = 8;
const MAX_A = 40;
const DUMMY = { anchor: '', state: null as unknown as B7State, marks: [], vars: {}, counters: {}, message: '' } as Step<B7State>;

export function parseB7(text: string): ParseResult<B7Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length !== 2) return { ok: false, error: `Cần đúng 2 dòng: dòng 1 là m, dòng 2 là độ dài các khúc gỗ. Đang có ${lines.length} dòng.` };
  const r1 = parseInts(lines[0]);
  if (!r1.ok || r1.nums.length !== 1) return { ok: false, error: 'Dòng 1: cần đúng một số m.' };
  const m = r1.nums[0];
  if (m < 1 || m > 1000) return { ok: false, error: `m = ${m}: mô phỏng nhận 1 ≤ m ≤ 1000.` };
  const r2 = parseInts(lines[1]);
  if (!r2.ok) return { ok: false, error: `Dòng 2: "${r2.bad}" không phải số nguyên.` };
  const a = r2.nums;
  if (a.length < 1 || a.length > MAX_N) return { ok: false, error: `Dòng 2: cần từ 1 đến ${MAX_N} khúc gỗ, đang có ${a.length}.` };
  const bad = a.findIndex((x) => x < 1 || x > MAX_A);
  if (bad >= 0) return { ok: false, error: `Khúc gỗ thứ ${bad + 1} dài ${a[bad]}: mô phỏng nhận độ dài từ 1 đến ${MAX_A}.` };
  return { ok: true, value: { m, a } };
}

function* searchGen(a: number[], m: number, record: boolean): Generator<Step<B7State>, number, void> {
  let lo = 1;
  let hi = a.reduce((x, y) => Math.max(x, y), 0);
  let ans = 0;
  let mid: number | null = null;
  let pieces: number[] | null = null;
  let total: number | null = null;
  let checks = 0;
  let compare = 0;
  const tested: [number, boolean][] = [];
  const mk = (anchor: string, message: string, extra: Partial<Step<B7State>> = {}, done = false): Step<B7State> =>
    record
      ? {
          anchor,
          state: { a, m, lo, hi, mid, ans, pieces: pieces && [...pieces], total, tested: tested.map((t) => [...t] as [number, boolean]), done },
          marks: [],
          vars: { lo, hi, mid: mid ?? '–', 'số khúc': total ?? '–', ans },
          counters: { compare, visit: checks },
          message,
          ...extra,
        }
      : DUMMY;
  while (lo <= hi) {
    mid = null;
    pieces = null;
    total = null;
    yield mk('vong', `Đáp án chưa biết nằm trong [${lo}, ${hi}] (${hi - lo + 1} giá trị). Mọi L < ${lo} đã chắc chắn đạt, mọi L > ${hi} chắc chắn không đạt.`);
    mid = lo + Math.floor((hi - lo) / 2);
    yield mk('giua', `Thử L = mid = ${mid}.`);
    pieces = a.map((x) => Math.floor(x / (mid as number)));
    total = pieces.reduce((x, y) => x + y, 0);
    checks++;
    yield mk('dem-khuc', `Cắt mỗi khúc thành các đoạn dài ${mid}: được ${pieces.join(' + ')} = ${total} khúc.`);
    compare++;
    const ok = total >= m;
    tested.push([mid, ok]);
    yield mk('kiem-tra', ok ? `${total} ≥ m = ${m}: L = ${mid} đạt.` : `${total} < m = ${m}: L = ${mid} không đạt.`, {
      ask: { prompt: `L = ${mid} cho ${total} khúc, cần m = ${m}. Bước tiếp theo?`, options: [`Đạt: ans = ${mid}, thử L lớn hơn (lo = ${mid + 1})`, `Không đạt: thử L nhỏ hơn (hi = ${mid - 1})`], answer: ok ? 0 : 1, explain: 'L càng lớn thì cắt được càng ít khúc. Đạt thì mọi L nhỏ hơn cũng đạt, nên chỉ cần tìm tiếp bên phải.' },
    });
    if (ok) {
      ans = mid;
      lo = mid + 1;
      yield mk('dat', `Ghi nhận ans = ${mid}. Mọi L ≤ ${mid} đều đạt, chuyển lo = ${lo}.`);
    } else {
      hi = mid - 1;
      yield mk('khong-dat', `Mọi L ≥ ${mid} đều không đạt, chuyển hi = ${hi}.`);
    }
  }
  mid = null;
  pieces = null;
  total = null;
  yield mk('in-kq', ans > 0 ? `lo > hi: hết khoảng. Đáp án L = ${ans} sau ${checks} lần gọi hàm kiểm tra (thử tuần tự cần tới ${a.reduce((x, y) => Math.max(x, y), 0)} lần).` : `Ngay cả L = 1 cũng không đủ ${m} khúc (tổng độ dài < m): in 0.`, {}, true);
  return ans;
}

export function* traceB7(input: B7Input): Generator<Step<B7State>, string, void> {
  return String(yield* searchGen(input.a, input.m, true));
}

export const presetsB7: Preset[] = [
  { label: 'm = 7: 5 9 2', kind: 'thuong', text: '7\n5 9 2' },
  { label: 'm = 10: 25 37 18 40', kind: 'thuong', text: '10\n25 37 18 40' },
  { label: 'Không cắt nổi', kind: 'bien', text: '10\n3 4' },
  { label: 'm = 1', kind: 'bien', text: '1\n12 40 7' },
  { label: '8 khúc tới 40, m = 23', kind: 'xau-nhat', text: '23\n40 39 31 28 22 17 13 9' },
];

export const coreB7: SimCore<B7Input, B7State> = {
  inputHelp: `Dòng 1: m (1 ≤ m ≤ 1000). Dòng 2: độ dài từ 1 đến ${MAX_N} khúc gỗ, mỗi khúc dài từ 1 đến ${MAX_A}.`,
  parse: parseB7,
  presets: presetsB7,
  random: () => {
    const a = Array.from({ length: randInt(3, 6) }, () => randInt(5, MAX_A));
    return `${randInt(2, Math.max(2, Math.floor(a.reduce((x, y) => x + y, 0) / 3)))}\n${a.join(' ')}`;
  },
  trace: traceB7,
};

/** Giải trọn bài CATGO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const [n, m] = t;
  return `${runToEnd(searchGen(t.slice(2, 2 + n), m, false))}\n`;
}
