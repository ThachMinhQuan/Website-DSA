// B11: cửa sổ [l, r] trượt sang phải. r thêm phần tử, l bỏ phần tử khi tổng vượt S.
// Hai con trỏ chỉ tiến nên tổng số bước di chuyển không quá 2n.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B11Input {
  S: number;
  a: number[];
}

export interface B11State {
  a: number[];
  S: number;
  l: number;
  r: number;
  sum: number;
  best: number;
  bestL: number;
  count: number;
  done: boolean;
}

const DUMMY = { anchor: '', state: null as unknown as B11State, marks: [], vars: {}, counters: {}, message: '' } as Step<B11State>;

export function parseB11(text: string): ParseResult<B11Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length !== 2) return { ok: false, error: 'Cần đúng 2 dòng: dòng 1 là n S, dòng 2 là dãy a.' };
  const h = parseInts(lines[0]);
  if (!h.ok) return { ok: false, error: `Dòng 1: "${h.bad}" không phải số nguyên.` };
  if (h.nums.length !== 2) return { ok: false, error: 'Dòng 1 cần đúng hai số n và S.' };
  const [n, S] = h.nums;
  if (n < 1 || n > 16) return { ok: false, error: `n = ${n}: mô phỏng nhận 1 ≤ n ≤ 16.` };
  if (S < 0 || S > 9999) return { ok: false, error: `S = ${S}: mô phỏng nhận 0 ≤ S ≤ 9999.` };
  const r = parseInts(lines[1]);
  if (!r.ok) return { ok: false, error: `Dòng 2: "${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== n) return { ok: false, error: `Dòng 2 cần ${n} số, đang có ${r.nums.length}.` };
  const bad = r.nums.findIndex((x) => x < 0 || x > 99);
  if (bad >= 0) return { ok: false, error: `a[${bad}] = ${r.nums[bad]}: cửa sổ trượt cần a_i ≥ 0; mô phỏng nhận 0 ≤ a_i ≤ 99.` };
  return { ok: true, value: { S, a: r.nums } };
}

function* windowGen(input: B11Input, record: boolean): Generator<Step<B11State>, [number, number], void> {
  const { S, a } = input;
  const n = a.length;
  let sum = 0;
  let count = 0;
  let best = 0;
  let bestL = 0;
  let l = 0;
  let r = -1;
  let compare = 0;
  let visit = 0;
  let done = false;
  const askR = Math.floor(n / 2);
  const win = (): Mark[] => {
    const m: Mark[] = [];
    for (let x = l; x <= r; x++) m.push({ target: `a:${x}`, role: 'so-sanh' });
    return m;
  };
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<B11State>> = {}): Step<B11State> =>
    record
      ? {
          anchor,
          state: { a, S, l, r, sum, best, bestL, count, done },
          marks,
          vars: { l, r, 'tổng': sum, 'dài nhất': best, 'số đoạn': count },
          counters: { compare, visit },
          message,
          ...extra,
        }
      : DUMMY;
  for (r = 0; r < n; r++) {
    sum += a[r];
    visit++;
    if (record) yield mk('them-phai', `r tiến tới ${r}: thêm a[${r}] = ${a[r]}, tổng cửa sổ [${l}, ${r}] = ${sum}.`, [...win(), { target: `a:${r}`, role: 'dang-xet' }]);
    while ((compare++, sum > S)) {
      const out = l;
      sum -= a[l];
      l++;
      visit++;
      if (record)
        yield mk('co-trai', `Tổng vượt S = ${S}: bỏ a[${out}] = ${a[out]}, l tiến tới ${l}, tổng còn ${sum}.`, [...win(), { target: `a:${out}`, role: 'loai' }]);
    }
    const len = r - l + 1;
    if (len > best) {
      best = len;
      bestL = l;
    }
    count += len;
    if (record) {
      const msg =
        len === 0
          ? `Cửa sổ rỗng (a[${r}] > S): không có đoạn nào kết thúc tại ${r}.`
          : `Mọi đoạn [x, ${r}] với ${l} ≤ x ≤ ${r} đều có tổng ≤ S: thêm ${len} đoạn, cộng là ${count}. Dài nhất: ${best}.`;
      yield mk(
        'cap-nhat',
        msg,
        win(),
        r === askR && len > 0
          ? {
              ask: {
                prompt: `Cửa sổ là [${l}, ${r}], tổng ${sum} ≤ ${S}. Có bao nhiêu đoạn kết thúc tại ${r} có tổng ≤ S?`,
                ...choices(len, [r + 1, len + 1, 1].filter((x, i, arr) => x !== len && arr.indexOf(x) === i)),
                explain: `Bỏ bớt phần tử đầu thì tổng không tăng (a_i ≥ 0), nên mọi x từ ${l} tới ${r} đều được; x < ${l} thì tổng vượt S.`,
              },
            }
          : {},
      );
    }
  }
  r = n - 1;
  done = true;
  if (record) {
    const marks: Mark[] = [];
    for (let x = bestL; x < bestL + best; x++) marks.push({ target: `a:${x}`, role: 'ket-qua' });
    yield mk('in-kq', best > 0 ? `Đoạn dài nhất [${bestL}, ${bestL + best - 1}] dài ${best}; có ${count} đoạn tổng ≤ S. Hai con trỏ đi tổng cộng ${visit} bước (≤ 2n = ${2 * n}).` : `Mọi phần tử đều lớn hơn S: đáp án 0 và 0.`, marks);
  }
  return [best, count];
}

export function* traceB11(input: B11Input): Generator<Step<B11State>, string, void> {
  return (yield* windowGen(input, true)).join('\n');
}

export const presetsB11: Preset[] = [
  { label: 'Ví dụ 1', kind: 'thuong', text: '7 9\n2 1 5 1 3 2 4' },
  { label: 'Nhiều số 0', kind: 'thuong', text: '8 4\n0 3 0 0 2 0 5 1' },
  { label: 'Mọi số lớn hơn S', kind: 'bien', text: '4 3\n5 4 6 7' },
  { label: 'S = 0', kind: 'bien', text: '6 0\n0 0 1 0 2 0' },
  { label: 'l phải chạy dài', kind: 'xau-nhat', text: '12 12\n1 1 1 1 1 1 1 1 1 1 1 12' },
];

export const coreB11: SimCore<B11Input, B11State> = {
  inputHelp: 'Dòng 1: n S (1 ≤ n ≤ 16, 0 ≤ S ≤ 9999). Dòng 2: n số a_i với 0 ≤ a_i ≤ 99.',
  parse: parseB11,
  presets: presetsB11,
  random: () => {
    const n = randInt(6, 14);
    const a = Array.from({ length: n }, () => randInt(0, 9));
    const S = randInt(5, 20);
    return `${n} ${S}\n${a.join(' ')}`;
  },
  trace: traceB11,
};

/** Giải trọn bài CUASO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  return runToEnd(windowGen({ S: t[1], a: t.slice(2, 2 + n) }, false)).join('\n') + '\n';
}
