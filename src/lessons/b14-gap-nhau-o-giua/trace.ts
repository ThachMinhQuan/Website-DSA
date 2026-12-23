// B14: sinh mọi tổng tập con của nửa trái (A) và nửa phải (B), sắp xếp, rồi ghép bằng hai con trỏ:
// với A tăng dần, số tổng B[j] ≤ S − A[i] chỉ giảm.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B14Input {
  S: number;
  a: number[];
}

export interface Sum {
  s: number;
  /** tập con, dạng chuỗi bit theo thứ tự phần tử trong nửa đó */
  mask: string;
}

export interface B14State {
  a: number[];
  half: number;
  S: number;
  A: Sum[];
  B: Sum[];
  sorted: boolean;
  i: number;
  j: number;
  count: number;
  side: 'A' | 'B' | null;
}

const DUMMY = { anchor: '', state: null as unknown as B14State, marks: [], vars: {}, counters: {}, message: '' } as Step<B14State>;

export function parseB14(text: string): ParseResult<B14Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length !== 2) return { ok: false, error: 'Cần đúng 2 dòng: dòng 1 là n S, dòng 2 là dãy a.' };
  const h = parseInts(lines[0]);
  if (!h.ok) return { ok: false, error: `Dòng 1: "${h.bad}" không phải số nguyên.` };
  if (h.nums.length !== 2) return { ok: false, error: 'Dòng 1 cần đúng hai số n và S.' };
  const [n, S] = h.nums;
  if (n < 1 || n > 8) return { ok: false, error: `n = ${n}: mô phỏng nhận 1 ≤ n ≤ 8 (mỗi nửa tối đa 16 tổng).` };
  if (S < 0 || S > 999) return { ok: false, error: `S = ${S}: mô phỏng nhận 0 ≤ S ≤ 999.` };
  const r = parseInts(lines[1]);
  if (!r.ok) return { ok: false, error: `Dòng 2: "${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== n) return { ok: false, error: `Dòng 2 cần ${n} số, đang có ${r.nums.length}.` };
  const bad = r.nums.findIndex((x) => x < 1 || x > 99);
  if (bad >= 0) return { ok: false, error: `a[${bad}] = ${r.nums[bad]}: mô phỏng nhận 1 ≤ a_i ≤ 99.` };
  return { ok: true, value: { S, a: r.nums } };
}

function* mitmGen(input: B14Input, record: boolean): Generator<Step<B14State>, number, void> {
  const { S, a } = input;
  const n = a.length;
  const half = Math.floor(n / 2);
  let A: Sum[] = [{ s: 0, mask: '' }];
  let B: Sum[] = [{ s: 0, mask: '' }];
  let sorted = false;
  let i = -1;
  let j = -1;
  let count = 0;
  let side: B14State['side'] = null;
  let assign = 0;
  let compare = 0;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<B14State>> = {}): Step<B14State> =>
    record
      ? { anchor, state: { a, half, S, A: A.map((x) => ({ ...x })), B: B.map((x) => ({ ...x })), sorted, i, j, count, side }, marks, vars, counters: { assign, compare }, message, ...extra }
      : DUMMY;

  const build = function* (part: number[], name: 'A' | 'B', offset: number): Generator<Step<B14State>, Sum[], void> {
    let s: Sum[] = [{ s: 0, mask: '' }];
    for (let k = 0; k < part.length; k++) {
      const x = part[k];
      const old = s.length;
      s = [...s.map((t) => ({ s: t.s, mask: t.mask + '0' })), ...s.map((t) => ({ s: t.s + x, mask: t.mask + '1' }))];
      assign += old;
      if (record) {
        if (name === 'A') A = s;
        else B = s;
        side = name;
        const marks: Mark[] = [{ target: `x:${offset + k}`, role: 'dang-xet' }];
        for (let t = old; t < s.length; t++) marks.push({ target: `${name}:${t}`, role: 'ket-qua' });
        yield mk('sinh', `Nửa ${name === 'A' ? 'trái' : 'phải'}: thêm a[${offset + k}] = ${x}. Mỗi tổng cũ sinh thêm một bản "+${x}": ${old} → ${s.length} tổng.`, marks, {
          'nửa': name === 'A' ? 'trái' : 'phải',
          x,
          'số tổng': s.length,
        });
      }
    }
    return s;
  };
  if (record && half === 0) {
    side = 'A';
    yield mk('sinh', 'Nửa trái rỗng: chỉ có tổng 0 (tập rỗng).', [], { 'nửa': 'trái', 'số tổng': 1 });
  }
  A = yield* build(a.slice(0, half), 'A', 0);
  B = yield* build(a.slice(half), 'B', half);
  side = null;
  A = [...A].sort((x, y) => x.s - y.s);
  B = [...B].sort((x, y) => x.s - y.s);
  sorted = true;
  if (record) yield mk('sap-xep', `Sắp xếp hai danh sách: A có ${A.length} tổng, B có ${B.length} tổng (thay vì ${2 ** n} tập con của cả dãy).`, [], { '|A|': A.length, '|B|': B.length });
  j = B.length;
  const askI = Math.floor(A.length / 2);
  for (i = 0; i < A.length; i++) {
    const x = A[i].s;
    while (j > 0 && (compare++, x + B[j - 1].s > S)) {
      j--;
      if (record) yield mk('lui-j', `A[${i}] + B[${j}] = ${x} + ${B[j].s} = ${x + B[j].s} > ${S}: B[${j}] quá lớn, j lùi về ${j}.`, [{ target: `A:${i}`, role: 'dang-xet' }, { target: `B:${j}`, role: 'loai' }], { i, j, 'A[i]': x, 'đếm': count });
    }
    const add = j;
    count += add;
    if (record) {
      const marks: Mark[] = [{ target: `A:${i}`, role: 'dang-xet' }];
      for (let t = 0; t < j; t++) marks.push({ target: `B:${t}`, role: 'so-sanh' });
      yield mk(
        'ghep',
        add > 0 ? `A[${i}] = ${x} ghép được với ${add} tổng đầu của B (đều ≤ ${S - x}). Đếm = ${count}.` : `A[${i}] = ${x}: không tổng nào của B đủ nhỏ. Đếm vẫn ${count}.`,
        marks,
        { i, j, 'A[i]': x, 'đếm': count },
        i === askI
          ? {
              ask: {
                prompt: `A[${i}] = ${x}, S = ${S}. B = ${B.map((t) => t.s).join(', ')}. Ghép được với bao nhiêu tổng của B?`,
                ...choices(add, [B.length, add + 1, Math.max(0, add - 1)].filter((v, q, arr) => v !== add && arr.indexOf(v) === q)),
                explain: `Cần B[t] ≤ ${S} − ${x} = ${S - x}. B đã sắp xếp nên đó là một đoạn đầu.`,
              },
            }
          : {},
      );
    }
  }
  i = -1;
  if (record) yield mk('in-kq', `Có ${count} tập con tổng ≤ ${S}. Làm việc với ${A.length} + ${B.length} tổng thay vì ${2 ** n}.`, [], { 'đếm': count });
  return count;
}

export function* traceB14(input: B14Input): Generator<Step<B14State>, string, void> {
  return String(yield* mitmGen(input, true));
}

export const presetsB14: Preset[] = [
  { label: 'Ví dụ 1', kind: 'thuong', text: '4 10\n3 5 6 2' },
  { label: 'Ví dụ 2', kind: 'thuong', text: '6 20\n7 3 9 4 8 5' },
  { label: 'S = 0: chỉ tập rỗng', kind: 'bien', text: '3 0\n1 2 3' },
  { label: 'n = 1', kind: 'bien', text: '1 5\n5' },
  { label: 'n = 8, mỗi nửa 16 tổng', kind: 'xau-nhat', text: '8 100\n12 25 7 31 18 40 9 22' },
];

export const coreB14: SimCore<B14Input, B14State> = {
  inputHelp: 'Dòng 1: n S (1 ≤ n ≤ 8, 0 ≤ S ≤ 999). Dòng 2: n số 1 ≤ a_i ≤ 99. Bài thật cho n ≤ 36.',
  parse: parseB14,
  presets: presetsB14,
  random: () => {
    const n = randInt(4, 8);
    const a = Array.from({ length: n }, () => randInt(1, 30));
    const S = randInt(10, a.reduce((x, y) => x + y, 0));
    return `${n} ${S}\n${a.join(' ')}`;
  },
  trace: traceB14,
};

/** Giải trọn bài CHIADOI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  return String(runToEnd(mitmGen({ S: t[1], a: t.slice(2, 2 + n) }, false))) + '\n';
}
