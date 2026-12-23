// B1: ba thuật toán sắp xếp O(n^2) chạy thật trên dãy người dùng nhập. Mỗi phép so sánh, đổi chỗ,
// dời phần tử là một bước; vùng đã sắp được đánh dấu để thấy bất biến của từng thuật toán.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B1Input {
  a: number[];
}

export type B1Mode = 'bubble' | 'selection' | 'insertion';

export interface B1State {
  mode: B1Mode;
  a: (number | null)[];
  /** vùng đã sắp: [sortedFrom, sortedTo] (bao gồm), rỗng khi to < from */
  sortedFrom: number;
  sortedTo: number;
  i: number | null;
  j: number | null;
  best: number | null;
  /** giá trị key đang cầm trên tay (sắp xếp chèn) */
  key: number | null;
  done: boolean;
}

const MAX_N = 12;
const DUMMY = { anchor: '', state: null as unknown as B1State, marks: [], vars: {}, counters: {}, message: '' } as Step<B1State>;

export function parseB1(text: string): ParseResult<B1Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length !== 1) return { ok: false, error: `Cần đúng 1 dòng là dãy số, đang có ${lines.length} dòng.` };
  const r = parseInts(lines[0]);
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  const a = r.nums;
  if (a.length < 1 || a.length > MAX_N) return { ok: false, error: `Dãy cần từ 1 đến ${MAX_N} phần tử, đang có ${a.length}.` };
  const big = a.findIndex((v) => Math.abs(v) > 99);
  if (big >= 0) return { ok: false, error: `a[${big}] = ${a[big]}: mô phỏng nhận giá trị trong khoảng ±99.` };
  return { ok: true, value: { a } };
}

interface Ctx {
  record: boolean;
  compare: number;
  swap: number;
}

function* bubbleGen(a: number[], ctx: Ctx): Generator<Step<B1State>, number, void> {
  const n = a.length;
  let i: number | null = null;
  let j: number | null = null;
  let sortedFrom = n;
  const mk = (anchor: string, message: string, hl: Record<number, Mark['role']> = {}, extra: Partial<Step<B1State>> = {}): Step<B1State> => {
    if (!ctx.record) return DUMMY;
    const marks: Mark[] = a.map((_, k) => ({ target: `a:${k}`, role: hl[k] ?? (k >= sortedFrom ? 'da-chot' : 'chua-xet') }));
    return {
      anchor,
      state: { mode: 'bubble', a: [...a], sortedFrom, sortedTo: n - 1, i, j, best: null, key: null, done: sortedFrom === 0 },
      marks,
      vars: { i: i ?? '–', j: j ?? '–', 'a[j]': j !== null ? a[j] : '–', 'a[j+1]': j !== null && j + 1 < n ? a[j + 1] : '–' },
      counters: { compare: ctx.compare, swap: ctx.swap },
      message,
      ...extra,
    };
  };
  for (i = 0; i < n - 1; i++) {
    j = null;
    yield mk('b-vong', `Lượt ${i + 1}: duyệt các cặp kề nhau trong a[0..${n - 1 - i}], phần tử lớn nhất sẽ nổi về vị trí ${n - 1 - i}.`);
    let swapped = false;
    for (j = 0; j + 1 < n - i; j++) {
      ctx.compare++;
      const sw = a[j] > a[j + 1];
      yield mk('b-so-sanh', `So sánh a[${j}] = ${a[j]} với a[${j + 1}] = ${a[j + 1]}: ${sw ? 'lớn hơn, phải đổi chỗ' : 'không lớn hơn, giữ nguyên'}.`, { [j]: 'so-sanh', [j + 1]: 'so-sanh' }, {
        ask: { prompt: `a[${j}] = ${a[j]}, a[${j + 1}] = ${a[j + 1]}. Có đổi chỗ không?`, options: ['Đổi chỗ', 'Giữ nguyên'], answer: sw ? 0 : 1, explain: 'Nổi bọt chỉ đổi khi phần tử trái lớn hơn hẳn phần tử phải (bằng nhau thì giữ, để sắp xếp ổn định).' },
      });
      if (sw) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        ctx.swap++;
        swapped = true;
        yield mk('b-doi', `Đổi chỗ: a[${j}] = ${a[j]}, a[${j + 1}] = ${a[j + 1]}.`, { [j]: 'dang-xet', [j + 1]: 'dang-xet' });
      }
    }
    sortedFrom = n - 1 - i;
    j = null;
    if (!swapped) {
      sortedFrom = 0;
      yield mk('b-som', `Lượt ${i + 1} không đổi chỗ lần nào: dãy đã sắp xong, dừng sớm.`);
      return ctx.swap;
    }
  }
  sortedFrom = 0;
  i = null;
  yield mk('in-kq', `Xong: ${ctx.compare} phép so sánh, ${ctx.swap} lần đổi chỗ (bằng số nghịch thế của dãy ban đầu).`);
  return ctx.swap;
}

function* selectionGen(a: number[], ctx: Ctx): Generator<Step<B1State>, number, void> {
  const n = a.length;
  let i: number | null = null;
  let j: number | null = null;
  let best: number | null = null;
  let sortedTo = -1;
  const mk = (anchor: string, message: string, hl: Record<number, Mark['role']> = {}, extra: Partial<Step<B1State>> = {}): Step<B1State> => {
    if (!ctx.record) return DUMMY;
    const marks: Mark[] = a.map((_, k) => ({ target: `a:${k}`, role: hl[k] ?? (k <= sortedTo ? 'da-chot' : k === best ? 'ket-qua' : 'chua-xet') }));
    return {
      anchor,
      state: { mode: 'selection', a: [...a], sortedFrom: 0, sortedTo, i, j, best, key: null, done: sortedTo === n - 1 },
      marks,
      vars: { i: i ?? '–', j: j ?? '–', best: best ?? '–', 'a[best]': best !== null ? a[best] : '–' },
      counters: { compare: ctx.compare, swap: ctx.swap },
      message,
      ...extra,
    };
  };
  for (i = 0; i < n - 1; i++) {
    best = i;
    j = null;
    yield mk('s-vong', `Lượt ${i + 1}: tìm phần tử nhỏ nhất trong a[${i}..${n - 1}]. Tạm coi best = ${i}.`);
    for (j = i + 1; j < n; j++) {
      ctx.compare++;
      const better = a[j] < a[best];
      const old = best;
      if (better) best = j;
      yield mk('s-tim', better ? `a[${j}] = ${a[j]} < a[${old}] = ${a[old]}: cập nhật best = ${j}.` : `a[${j}] = ${a[j]} ≥ a[${best}] = ${a[best]}: best giữ nguyên.`, { [j]: 'so-sanh' }, {
        ask: { prompt: `best = ${old} (a[best] = ${a[old]}), a[${j}] = ${a[j]}. best có đổi không?`, options: [`best = ${j}`, `Giữ best = ${old}`], answer: better ? 0 : 1, explain: 'Chỉ cập nhật khi nhỏ hơn hẳn, nên với các giá trị bằng nhau, best là vị trí xuất hiện đầu tiên.' },
      });
    }
    j = null;
    if (best !== i) {
      [a[i], a[best]] = [a[best], a[i]];
      ctx.swap++;
      yield mk('s-doi', `Đổi a[${i}] với a[${best}]: phần tử nhỏ nhất ${a[i]} về vị trí ${i}.`, { [i]: 'dang-xet', [best]: 'dang-xet' });
    } else {
      yield mk('s-doi', `best = i = ${i}: phần tử nhỏ nhất đã đứng đúng chỗ, không cần đổi.`, { [i]: 'dang-xet' });
    }
    sortedTo = i;
    best = null;
  }
  sortedTo = n - 1;
  i = null;
  yield mk('in-kq', `Xong: ${ctx.compare} phép so sánh (luôn là n(n − 1)/2 = ${(n * (n - 1)) / 2}), ${ctx.swap} lần đổi chỗ.`);
  return ctx.swap;
}

function* insertionGen(a: number[], ctx: Ctx): Generator<Step<B1State>, number, void> {
  const n = a.length;
  const view: (number | null)[] = [...a];
  let i: number | null = null;
  let j: number | null = null;
  let key: number | null = null;
  let sortedTo = 0;
  const mk = (anchor: string, message: string, hl: Record<number, Mark['role']> = {}, extra: Partial<Step<B1State>> = {}): Step<B1State> => {
    if (!ctx.record) return DUMMY;
    const marks: Mark[] = view.map((_, k) => ({ target: `a:${k}`, role: hl[k] ?? (k <= sortedTo ? 'da-chot' : 'chua-xet') }));
    return {
      anchor,
      state: { mode: 'insertion', a: [...view], sortedFrom: 0, sortedTo, i, j, best: null, key, done: sortedTo === n - 1 && key === null },
      marks,
      vars: { i: i ?? '–', j: j ?? '–', key: key ?? '–' },
      counters: { compare: ctx.compare, swap: ctx.swap },
      message,
      ...extra,
    };
  };
  for (i = 1; i < n; i++) {
    key = a[i];
    view[i] = null;
    j = i - 1;
    yield mk('i-lay', `Cầm key = a[${i}] = ${key} lên tay. Phần a[0..${i - 1}] đã sắp; cần chèn key vào đúng chỗ trong đó.`, { [i]: 'dang-xet' });
    for (;;) {
      if (j < 0) break;
      ctx.compare++;
      if (!(a[j] > key)) break;
      a[j + 1] = a[j];
      view[j + 1] = a[j];
      view[j] = null;
      ctx.swap++;
      yield mk('i-dich', `a[${j}] = ${a[j]} > key = ${key}: dời ${a[j]} sang phải một ô.`, { [j + 1]: 'so-sanh', [j]: 'dang-xet' });
      j--;
    }
    a[j + 1] = key;
    view[j + 1] = key;
    const stopMsg = j < 0 ? 'đã tới đầu dãy' : `a[${j}] = ${a[j]} ≤ key`;
    const placed = j + 1;
    key = null;
    sortedTo = i;
    yield mk('i-dat', `Dừng vì ${stopMsg}. Đặt ${a[placed]} vào ô ${placed}: a[0..${i}] đã sắp.`, { [placed]: 'ket-qua' });
  }
  i = null;
  j = null;
  yield mk('in-kq', `Xong: ${ctx.compare} phép so sánh, ${ctx.swap} lần dời phần tử (bằng số nghịch thế, giống số lần đổi chỗ của nổi bọt).`);
  return ctx.swap;
}

export function* traceB1(input: B1Input, opts: Record<string, string>): Generator<Step<B1State>, string, void> {
  const a = [...input.a];
  const ctx: Ctx = { record: true, compare: 0, swap: 0 };
  const mode = (opts.mode ?? 'bubble') as B1Mode;
  if (mode === 'selection') yield* selectionGen(a, ctx);
  else if (mode === 'insertion') yield* insertionGen(a, ctx);
  else yield* bubbleGen(a, ctx);
  return a.join(' ');
}

export const presetsB1: Preset[] = [
  { label: '5 2 4 1 3', kind: 'thuong', text: '5 2 4 1 3' },
  { label: 'Có giá trị trùng', kind: 'thuong', text: '3 3 1 2 2 1' },
  { label: 'Đã sắp sẵn', kind: 'bien', text: '1 2 3 4 5 6' },
  { label: 'Một phần tử', kind: 'bien', text: '7' },
  { label: 'Giảm dần 8 phần tử', kind: 'xau-nhat', text: '8 7 6 5 4 3 2 1' },
];

export const coreB1: SimCore<B1Input, B1State> = {
  inputHelp: `Một dòng: dãy từ 1 đến ${MAX_N} số nguyên, mỗi số trong khoảng ±99. Chọn thuật toán ở ô Thuật toán.`,
  parse: parseB1,
  presets: presetsB1,
  random: () => Array.from({ length: randInt(5, 9) }, () => randInt(-20, 40)).join(' '),
  options: [
    {
      id: 'mode',
      label: 'Thuật toán',
      choices: [
        { value: 'bubble', label: 'Nổi bọt' },
        { value: 'selection', label: 'Chọn' },
        { value: 'insertion', label: 'Chèn' },
      ],
    },
  ],
  trace: traceB1,
};

/** Giải trọn bài SAPXEP bằng chính ba generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  const a = t.slice(1, 1 + n);
  const b = [...a];
  const c = [...a];
  const sb = runToEnd(bubbleGen(b, { record: false, compare: 0, swap: 0 }));
  const ss = runToEnd(selectionGen(c, { record: false, compare: 0, swap: 0 }));
  runToEnd(insertionGen(a, { record: false, compare: 0, swap: 0 }));
  return `${a.join(' ')}\n${sb} ${ss}\n`;
}
