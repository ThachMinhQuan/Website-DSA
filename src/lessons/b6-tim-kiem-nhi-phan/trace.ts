// B6: generator chạy thật trên dữ liệu người dùng, phát từng bước cho trình phát.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B6Input {
  a: number[];
  x: number;
}

export interface B6State {
  a: number[];
  x: number;
  mode: string;
  lo: number | null;
  hi: number | null;
  mid: number | null;
  i: number | null;
  result: number | null;
}

type Mode = 'lower' | 'upper' | 'linear';

const MAX_N = 30;

export function parseB6(text: string): ParseResult<B6Input> {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return { ok: false, error: 'Cần đúng 2 dòng: dòng 1 là dãy số, dòng 2 là giá trị x.' };
  if (lines.length > 2) return { ok: false, error: `Có ${lines.length} dòng, chỉ cần 2 dòng: dãy số và x.` };
  const r1 = parseInts(lines[0]);
  if (!r1.ok) return { ok: false, error: `Dòng 1: "${r1.bad}" không phải số nguyên.` };
  const a = r1.nums;
  if (a.length < 1 || a.length > MAX_N) return { ok: false, error: `Dòng 1: dãy cần từ 1 đến ${MAX_N} phần tử, đang có ${a.length}.` };
  for (let i = 0; i < a.length; i++) {
    if (Math.abs(a[i]) > 999) return { ok: false, error: `Dòng 1: a[${i}] = ${a[i]} vượt quá giới hạn ±999 của mô phỏng.` };
    if (i > 0 && a[i] < a[i - 1])
      return { ok: false, error: `Dòng 1: dãy phải không giảm, nhưng a[${i}] = ${a[i]} nhỏ hơn a[${i - 1}] = ${a[i - 1]}. Hãy sắp xếp trước.` };
  }
  const r2 = parseInts(lines[1]);
  if (!r2.ok) return { ok: false, error: `Dòng 2: "${r2.bad}" không phải số nguyên.` };
  if (r2.nums.length !== 1) return { ok: false, error: `Dòng 2: cần đúng một số x, đang có ${r2.nums.length} số.` };
  if (Math.abs(r2.nums[0]) > 999) return { ok: false, error: 'Dòng 2: x cần nằm trong khoảng ±999.' };
  return { ok: true, value: { a, x: r2.nums[0] } };
}

function* binaryTrace(a: number[], x: number, mode: 'lower' | 'upper'): Generator<Step<B6State>, number, void> {
  const n = a.length;
  const p = mode === 'lower' ? '' : 'ub-';
  const lt = mode === 'lower' ? '<' : '≤';
  const ge = mode === 'lower' ? '≥' : '>';
  let compare = 0;
  let assign = 0;
  let lo = 0;
  let hi = n;
  let mid: number | null = null;

  const mk = (anchor: string, message: string, extra: Partial<Step<B6State>> = {}, midRole: Mark['role'] = 'dang-xet', result: number | null = null): Step<B6State> => {
    const marks: Mark[] = [];
    for (let i = 0; i < n; i++) {
      if (result !== null) marks.push({ target: `a:${i}`, role: i === result ? 'ket-qua' : 'loai' });
      else if (i === mid) marks.push({ target: `a:${i}`, role: midRole });
      else if (i < lo || i >= hi) marks.push({ target: `a:${i}`, role: 'loai' });
      else marks.push({ target: `a:${i}`, role: 'chua-xet' });
    }
    return {
      anchor: p + anchor,
      state: { a, x, mode, lo, hi, mid, i: null, result },
      marks,
      vars: { n, x, lo, hi, mid: mid ?? '–', 'a[mid]': mid !== null && mid < n ? a[mid] : '–' },
      counters: { compare, assign },
      message,
      ...extra,
    };
  };

  assign += 2;
  yield mk('khoi-tao', `Khởi tạo lo = 0, hi = n = ${n}. Chưa biết gì về các phần tử, nên vùng chưa xét là cả mảng [0, ${n}).`);
  for (;;) {
    if (lo >= hi) {
      mid = null;
      yield mk('vong-lap', `lo = hi = ${lo}: vùng chưa xét rỗng, vòng lặp dừng.`);
      break;
    }
    mid = lo + Math.floor((hi - lo) / 2);
    assign++;
    yield mk('giua', `Vùng chưa xét [${lo}, ${hi}) còn ${hi - lo} phần tử. Lấy giữa: mid = ${lo} + (${hi} − ${lo}) / 2 = ${mid}.`);
    compare++;
    const right = mode === 'lower' ? a[mid] < x : a[mid] <= x;
    const msg = right
      ? `a[${mid}] = ${a[mid]} ${lt} x = ${x}. Dãy không giảm nên a[${lo}..${mid}] đều ${lt} x: bỏ cả nửa trái, kể cả mid.`
      : `a[${mid}] = ${a[mid]} ${ge} x = ${x}. Mọi phần tử từ mid trở đi cũng ${ge} x, nên đáp án là mid hoặc nằm bên trái mid.`;
    yield mk('so-sanh', msg, {
      ask: {
        prompt: `mid = ${mid}, a[mid] = ${a[mid]}, x = ${x}. Bước tiếp theo khoảng [lo, hi) thay đổi thế nào?`,
        options: [`lo = mid + 1 = ${mid + 1}`, `hi = mid = ${mid}`],
        answer: right ? 0 : 1,
        explain: msg,
      },
    }, 'so-sanh');
    if (right) {
      lo = mid + 1;
      assign++;
      yield mk('lo-tang', `Gán lo = mid + 1 = ${lo}. Mọi phần tử bên trái lo đều ${lt} x.`, {}, 'loai');
    } else {
      hi = mid;
      assign++;
      yield mk('hi-giam', `Gán hi = mid = ${hi}. Mọi phần tử từ hi trở đi đều ${ge} x.`, {}, 'loai');
    }
  }
  const msg =
    lo < n
      ? `Trả về ${lo}: a[${lo}] = ${a[lo]} là phần tử đầu tiên ${ge} ${x}. Tổng cộng ${compare} phép so sánh.`
      : `Trả về n = ${n}: không có phần tử nào ${ge} ${x}. Tổng cộng ${compare} phép so sánh.`;
  yield mk('tra-ve', msg, {}, 'dang-xet', lo < n ? lo : null);
  return lo;
}

function* linearTrace(a: number[], x: number): Generator<Step<B6State>, number, void> {
  const n = a.length;
  let compare = 0;
  const mk = (anchor: string, i: number | null, message: string, roleAt: Mark['role'], result: number | null = null): Step<B6State> => ({
    anchor,
    state: { a, x, mode: 'linear', lo: null, hi: null, mid: null, i, result },
    marks: a.map((_, k) => ({ target: `a:${k}`, role: k === i ? roleAt : i !== null && k < i ? 'loai' : i === null ? 'loai' : 'chua-xet' })),
    vars: { n, x, i: i ?? '–', 'a[i]': i !== null ? a[i] : '–' },
    counters: { compare },
    message,
  });
  for (let i = 0; i < n; i++) {
    yield mk('tt-duyet', i, `Xét i = ${i}.`, 'dang-xet');
    compare++;
    if (a[i] >= x) {
      yield mk('tt-so-sanh', i, `a[${i}] = ${a[i]} ≥ x = ${x}: trả về ${i} sau ${compare} phép so sánh.`, 'ket-qua', i);
      return i;
    }
    yield mk('tt-so-sanh', i, `a[${i}] = ${a[i]} < x = ${x}: đi tiếp sang phải.`, 'loai');
  }
  yield mk('tt-khong-thay', null, `Đã xét hết ${n} phần tử, không có phần tử nào ≥ ${x}. Trả về n = ${n}.`, 'loai');
  return n;
}

export function* traceB6(input: B6Input, opts: Record<string, string>): Generator<Step<B6State>, number, void> {
  const mode = (opts.mode ?? 'lower') as Mode;
  if (mode === 'linear') return yield* linearTrace(input.a, input.x);
  return yield* binaryTrace(input.a, input.x, mode);
}

export const presetsB6: Preset[] = [
  { label: 'Dãy có phần tử lặp', kind: 'thuong', text: '1 3 3 5 7 7 7 9\n7' },
  { label: 'x nhỏ hơn mọi phần tử', kind: 'bien', text: '4 8 15 16 23 42\n2' },
  { label: 'x lớn hơn mọi phần tử', kind: 'bien', text: '4 8 15 16 23 42\n50' },
  { label: 'Một phần tử', kind: 'bien', text: '5\n5' },
  {
    label: 'Tuần tự phải đi hết 30 ô',
    kind: 'xau-nhat',
    text: Array.from({ length: 30 }, (_, i) => 2 * (i + 1)).join(' ') + '\n61',
    options: { mode: 'linear' },
  },
];

export function randomB6(): string {
  const n = randInt(8, 16);
  const a: number[] = [];
  let v = randInt(-5, 5);
  for (let i = 0; i < n; i++) {
    v += randInt(0, 3);
    a.push(v);
  }
  const x = Math.random() < 0.6 ? a[randInt(0, n - 1)] : randInt(a[0] - 2, a[n - 1] + 2);
  return `${a.join(' ')}\n${x}`;
}

export const coreB6: SimCore<B6Input, B6State> = {
  inputHelp: `Dòng 1: dãy không giảm, 1 đến ${MAX_N} số nguyên trong khoảng ±999.\nDòng 2: giá trị x cần tìm.\nChỉ số trong hình đánh từ 0 như trong code.`,
  parse: parseB6,
  presets: presetsB6,
  random: randomB6,
  options: [
    {
      id: 'mode',
      label: 'Thuật toán',
      choices: [
        { value: 'lower', label: 'Cận dưới (đầu tiên ≥ x)' },
        { value: 'upper', label: 'Cận trên (đầu tiên > x)' },
        { value: 'linear', label: 'Tìm tuần tự' },
      ],
    },
  ],
  trace: traceB6,
};

/** Giải trọn bài TIMKIEM bằng chính các generator trên, để đối chiếu với C++. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  const q = t[1];
  const a = t.slice(2, 2 + n);
  const out: string[] = [];
  for (let k = 0; k < q; k++) {
    const x = t[2 + n + k];
    const lo = runToEnd(binaryTrace(a, x, 'lower'));
    const up = runToEnd(binaryTrace(a, x, 'upper'));
    out.push(`${lo + 1} ${up - lo}`);
  }
  return out.join('\n') + '\n';
}
