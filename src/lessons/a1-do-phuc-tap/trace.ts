// A1: đếm cặp tổng bằng S bằng hai cách, đếm số phép kiểm tra để thấy O(n²) và O(n) khác nhau thế nào.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A1Input {
  a: number[];
  S: number;
}

export interface A1State {
  a: number[];
  S: number;
  mode: 'naive' | 'fast';
  i: number | null;
  j: number | null;
  cnt: number[] | null;
  need: number | null;
  ans: number;
  ops: number;
}

const MAX_N = 30;
const MAX_V = 20;

export function parseA1(text: string): ParseResult<A1Input> {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length !== 2) return { ok: false, error: `Cần đúng 2 dòng (dãy số, rồi S), đang có ${lines.length} dòng.` };
  const r1 = parseInts(lines[0]);
  if (!r1.ok) return { ok: false, error: `Dòng 1: "${r1.bad}" không phải số nguyên.` };
  const a = r1.nums;
  if (a.length < 1 || a.length > MAX_N) return { ok: false, error: `Dòng 1: dãy cần từ 1 đến ${MAX_N} số, đang có ${a.length}.` };
  for (let i = 0; i < a.length; i++)
    if (a[i] < 0 || a[i] > MAX_V) return { ok: false, error: `Dòng 1: a[${i}] = ${a[i]} nằm ngoài khoảng 0 đến ${MAX_V} của mô phỏng.` };
  const r2 = parseInts(lines[1]);
  if (!r2.ok) return { ok: false, error: `Dòng 2: "${r2.bad}" không phải số nguyên.` };
  if (r2.nums.length !== 1) return { ok: false, error: `Dòng 2: cần đúng một số S, đang có ${r2.nums.length} số.` };
  const S = r2.nums[0];
  if (S < 0 || S > 2 * MAX_V) return { ok: false, error: `Dòng 2: S = ${S} cần nằm trong khoảng 0 đến ${2 * MAX_V}.` };
  return { ok: true, value: { a, S } };
}

function* naiveTrace(a: number[], S: number): Generator<Step<A1State>, number, void> {
  const n = a.length;
  let ans = 0;
  let ops = 0;
  const mk = (anchor: string, i: number | null, j: number | null, message: string, pairRole: Mark['role'] = 'so-sanh', extra: Partial<Step<A1State>> = {}): Step<A1State> => {
    const marks: Mark[] = a.map((_, k) => ({
      target: `a:${k}`,
      role: k === i || k === j ? (k === j ? pairRole : 'dang-xet') : i !== null && k < i ? 'da-chot' : 'chua-xet',
    }));
    return {
      anchor,
      state: { a, S, mode: 'naive', i, j, cnt: null, need: null, ans, ops },
      marks,
      vars: { n, S, i: i ?? '–', j: j ?? '–', 'a[i] + a[j]': i !== null && j !== null ? a[i] + a[j] : '–', ans },
      counters: { compare: ops },
      message,
      ...extra,
    };
  };
  yield mk('n-khoi-tao', null, null, `Đặt ans = 0. Sẽ thử lần lượt mọi cặp (i, j) với i < j: có ${(n * (n - 1)) / 2} cặp.`);
  for (let i = 0; i < n; i++) {
    yield mk('n-vong-i', i, null, `Cố định i = ${i}, a[i] = ${a[i]}. Còn ${n - 1 - i} chỉ số j ở bên phải.`, 'dang-xet');
    for (let j = i + 1; j < n; j++) {
      ops++;
      const ok = a[i] + a[j] === S;
      yield mk('n-so-sanh', i, j, `a[${i}] + a[${j}] = ${a[i]} + ${a[j]} = ${a[i] + a[j]}${ok ? ` bằng S = ${S}.` : ` khác S = ${S}.`} Đã kiểm tra ${ops} cặp.`, ok ? 'ket-qua' : 'so-sanh', {
        ask: {
          prompt: `a[${i}] = ${a[i]}, a[${j}] = ${a[j]}, S = ${S}. Cặp này có được đếm không?`,
          options: ['Có, ans tăng 1', 'Không'],
          answer: ok ? 0 : 1,
          explain: `${a[i]} + ${a[j]} = ${a[i] + a[j]}${ok ? ' = S' : ' ≠ S'}.`,
        },
      });
      if (ok) {
        ans++;
        yield mk('n-dem', i, j, `Tăng ans lên ${ans}.`, 'ket-qua');
      }
    }
  }
  yield mk('n-tra-ve', null, null, `Xong: ${ans} cặp, sau ${ops} lần kiểm tra. Với n = ${n}, số lần kiểm tra là n(n − 1)/2 = ${(n * (n - 1)) / 2}: tăng theo n².`);
  return ans;
}

function* fastTrace(a: number[], S: number): Generator<Step<A1State>, number, void> {
  const n = a.length;
  const V = Math.max(...a);
  const cnt = new Array<number>(V + 1).fill(0);
  let ans = 0;
  let ops = 0;
  let need: number | null = null;
  const mk = (anchor: string, j: number | null, message: string, extra: Partial<Step<A1State>> = {}, cntRole: Mark['role'] = 'so-sanh'): Step<A1State> => {
    const marks: Mark[] = a.map((_, k) => ({ target: `a:${k}`, role: k === j ? 'dang-xet' : j !== null && k < j ? 'da-chot' : j === null && anchor === 'f-tra-ve' ? 'da-chot' : 'chua-xet' }));
    if (need !== null && need >= 0 && need <= V) marks.push({ target: `c:${need}`, role: cntRole });
    return {
      anchor,
      state: { a, S, mode: 'fast', i: null, j, cnt: V <= MAX_V ? [...cnt] : null, need, ans, ops },
      marks,
      vars: { n, S, j: j ?? '–', 'a[j]': j !== null ? a[j] : '–', need: need ?? '–', ans },
      counters: { compare: ops },
      message,
      ...extra,
    };
  };
  yield mk('f-khoi-tao', null, `Đặt ans = 0 và mảng đếm cnt toàn 0. Đi qua dãy đúng một lần, mỗi phần tử ghép với các phần tử đã gặp ở bên trái.`);
  for (let j = 0; j < n; j++) {
    const x = a[j];
    need = null;
    yield mk('f-vong', j, `Xét a[${j}] = ${x}.`);
    need = S - x;
    yield mk('f-can', j, `Phần tử ghép cặp với ${x} phải bằng S − ${x} = ${need}.`);
    ops++;
    if (need >= 0) {
      // mảng thật có cỡ 10^6 + 1; ô lớn hơn mọi giá trị trong dãy luôn bằng 0
      const c = need <= V ? cnt[need] : 0;
      yield mk(
        'f-tra',
        j,
        c > 0 ? `Tra cnt[${need}] = ${c}: bên trái có ${c} số bằng ${need}, mỗi số tạo một cặp với a[${j}].` : `Tra cnt[${need}] = 0: bên trái chưa có số ${need} nào.`,
        {
          ask: {
            prompt: `Bên trái a[${j}] có bao nhiêu số bằng ${need}? ans sẽ tăng thêm bao nhiêu?`,
            ...choices(c, [0, c + 1, Math.max(0, c - 1)]),
            explain: `cnt[${need}] = ${c}.`,
          },
        },
      );
      ans += c;
      yield mk('f-cong', j, `ans += ${c}, ans = ${ans}.`, {}, c > 0 ? 'ket-qua' : 'so-sanh');
    } else {
      yield mk('f-tra', j, `need = ${need} < 0: không có số không âm nào ghép được, bỏ qua để không đọc ngoài mảng.`);
    }
    need = null;
    cnt[x]++;
    yield mk('f-them', j, `Ghi nhận a[${j}]: cnt[${x}] = ${cnt[x]}. Các phần tử sau sẽ ghép được với nó.`);
  }
  need = null;
  yield mk('f-tra-ve', null, `Xong: ${ans} cặp, chỉ sau ${ops} lần tra bảng. Số lần tra bằng n = ${n}: tăng theo n, không theo n².`);
  return ans;
}

export function* traceA1(input: A1Input, opts: Record<string, string>): Generator<Step<A1State>, number, void> {
  if (opts.mode === 'fast') return yield* fastTrace(input.a, input.S);
  return yield* naiveTrace(input.a, input.S);
}

export const presetsA1: Preset[] = [
  { label: 'Ví dụ 1 của đề', kind: 'thuong', text: '1 6 3 4 6 3\n7' },
  { label: 'Mọi số bằng nhau', kind: 'bien', text: '2 2 2 2 2\n4' },
  { label: 'Một phần tử', kind: 'bien', text: '5\n10' },
  {
    label: 'n = 30: so 435 với 30',
    kind: 'xau-nhat',
    text: Array.from({ length: 30 }, (_, i) => (i * 7) % 21).join(' ') + '\n20',
  },
];

export function randomA1(): string {
  const n = randInt(6, 14);
  const a = Array.from({ length: n }, () => randInt(0, 10));
  return `${a.join(' ')}\n${randInt(4, 16)}`;
}

export const coreA1: SimCore<A1Input, A1State> = {
  inputHelp: `Dòng 1: dãy 1 đến ${MAX_N} số nguyên, mỗi số từ 0 đến ${MAX_V}.\nDòng 2: tổng S cần tìm (0 đến ${2 * MAX_V}).\nChỉ số đánh từ 0 như trong code.`,
  parse: parseA1,
  presets: presetsA1,
  random: randomA1,
  options: [
    {
      id: 'mode',
      label: 'Cách làm',
      choices: [
        { value: 'naive', label: 'Thử mọi cặp, O(n²)' },
        { value: 'fast', label: 'Mảng đếm, O(n)' },
      ],
    },
  ],
  trace: traceA1,
};

/** Giải trọn bài TONGCAP bằng các generator ở trên (bản nhanh), kiểm thêm bản ngây thơ khi n nhỏ. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  const S = t[1];
  const a = t.slice(2, 2 + n);
  const fast = runToEnd(fastTrace(a, S));
  if (n <= 40) {
    const naive = runToEnd(naiveTrace(a, S));
    if (naive !== fast) throw new Error(`Hai cách cho kết quả khác nhau: ${naive} và ${fast}`);
  }
  return `${fast}\n`;
}
