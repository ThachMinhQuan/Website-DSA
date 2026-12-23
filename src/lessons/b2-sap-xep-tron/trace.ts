// B2: sắp xếp trộn đệ quy trên dữ liệu thật. Mỗi lần chia, mỗi lần lấy một phần tử khi trộn và mỗi
// lần cộng nghịch thế là một bước; ngăn xếp các đoạn đang xử lý cho thấy cây đệ quy.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B2Input {
  a: number[];
}

export interface B2State {
  a: number[];
  /** hàng tạm: các phần tử đã trộn vào tmp ở đoạn [l, r), null là chưa có */
  tmp: (number | null)[];
  l: number;
  m: number;
  r: number;
  i: number | null;
  j: number | null;
  inv: number;
  /** các đoạn [l, r) trên ngăn xếp đệ quy, từ ngoài vào trong */
  stack: [number, number][];
  /** các đoạn đã sắp xong (để tô) */
  merging: boolean;
  done: boolean;
}

const MAX_N = 16;
const DUMMY = { anchor: '', state: null as unknown as B2State, marks: [], vars: {}, counters: {}, message: '' } as Step<B2State>;

export function parseB2(text: string): ParseResult<B2Input> {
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
  stack: [number, number][];
  total: number;
}

function* mergeGen(a: number[], tmp: number[], l: number, r: number, ctx: Ctx): Generator<Step<B2State>, number, void> {
  const n = a.length;
  let m = Math.floor((l + r) / 2);
  let i: number | null = null;
  let j: number | null = null;
  let filled = l; // tmp[l..filled) đã có giá trị
  let merging = false;
  const mk = (anchor: string, message: string, hl: Record<number, Mark['role']> = {}, extra: Partial<Step<B2State>> = {}): Step<B2State> => {
    if (!ctx.record) return DUMMY;
    const marks: Mark[] = [];
    for (let k = 0; k < n; k++) {
      let role: Mark['role'] = k < l || k >= r ? 'chua-xet' : merging ? 'chua-xet' : 'dang-xet';
      if (merging && i !== null && j !== null && ((k >= l && k < i) || (k >= m && k < j))) role = 'loai';
      if (hl[k]) role = hl[k];
      marks.push({ target: `a:${k}`, role });
    }
    for (let k = l; k < filled; k++) marks.push({ target: `t:${k}`, role: k === filled - 1 && anchor !== 'chep-lai' ? 'ket-qua' : 'da-chot' });
    const tview: (number | null)[] = a.map(() => null);
    if (merging) for (let k = l; k < filled; k++) tview[k] = tmp[k];
    return {
      anchor,
      state: { a: [...a], tmp: tview, l, m, r, i, j, inv: ctx.total, stack: ctx.stack.map((s) => [...s] as [number, number]), merging, done: false },
      marks,
      vars: { l, r, m: r - l > 1 ? m : '–', i: i ?? '–', j: j ?? '–', 'nghịch thế': ctx.total },
      counters: { compare: ctx.compare },
      message,
      ...extra,
    };
  };
  ctx.stack.push([l, r]);
  if (r - l <= 1) {
    yield mk('co-so', `Đoạn [${l}, ${r}) có ${r - l} phần tử: đã sắp sẵn, không có nghịch thế bên trong.`);
    ctx.stack.pop();
    return 0;
  }
  m = Math.floor((l + r) / 2);
  yield mk('chia', `Chia [${l}, ${r}) thành [${l}, ${m}) và [${m}, ${r}), sắp từng nửa (đệ quy) rồi trộn.`);
  // ctx.total là tổng nghịch thế đã đếm trên toàn dãy; phần của đoạn này là ctx.total − start
  const start = ctx.total;
  yield* mergeGen(a, tmp, l, m, ctx);
  yield* mergeGen(a, tmp, m, r, ctx);
  merging = true;
  i = l;
  j = m;
  let k = l;
  while (i < m && j < r) {
    ctx.compare++;
    const takeLeft = a[i] <= a[j];
    const add = m - i;
    if (takeLeft) {
      tmp[k++] = a[i++];
      filled = k;
      yield mk('lay-trai', `a[${i - 1}] = ${a[i - 1]} ≤ a[${j}] = ${a[j]}: lấy phần tử bên trái. Không sinh nghịch thế mới.`, { [i - 1]: 'so-sanh', [j]: 'so-sanh' }, {
        ask: { prompt: `Trái a[${i - 1}] = ${a[i - 1]}, phải a[${j}] = ${a[j]}. Lấy bên nào, cộng thêm bao nhiêu nghịch thế?`, ...choices('Trái, cộng 0', [`Phải, cộng ${add}`, 'Phải, cộng 1', `Trái, cộng ${add}`].filter((v) => v !== 'Trái, cộng 0')), explain: 'Bằng nhau thì lấy bên trái (dấu ≤): giữ ổn định và không đếm cặp bằng nhau là nghịch thế.' },
      });
    } else {
      ctx.total += add;
      tmp[k++] = a[j++];
      filled = k;
      yield mk('lay-phai', `a[${j - 1}] = ${a[j - 1]} < a[${i}] = ${a[i]}: lấy bên phải. Nó nhỏ hơn cả ${add} phần tử còn lại bên trái a[${i}..${m - 1}], cộng ${add} nghịch thế.`, { [i]: 'so-sanh', [j - 1]: 'so-sanh' }, {
        ask: { prompt: `Trái a[${i}] = ${a[i]}, phải a[${j - 1}] = ${a[j - 1]}. Lấy bên nào, cộng thêm bao nhiêu nghịch thế?`, ...choices(`Phải, cộng ${add}`, ['Trái, cộng 0', 'Phải, cộng 1', `Phải, cộng ${add + 1}`].filter((v) => v !== `Phải, cộng ${add}`)), explain: `Bên trái đã sắp nên mọi phần tử a[${i}..${m - 1}] đều ≥ a[${i}] > phần tử bên phải: ${add} nghịch thế.` },
      });
    }
  }
  if (i < m) {
    while (i < m) tmp[k++] = a[i++];
    filled = k;
    yield mk('het-phai', `Bên phải đã hết: chép nốt phần còn lại của bên trái.`);
  }
  if (j < r) {
    while (j < r) tmp[k++] = a[j++];
    filled = k;
    yield mk('het-trai', `Bên trái đã hết: chép nốt phần còn lại của bên phải (không sinh nghịch thế).`);
  }
  for (let t = l; t < r; t++) a[t] = tmp[t];
  merging = false;
  i = j = null;
  yield mk('chep-lai', `Chép lại vào a: đoạn [${l}, ${r}) đã sắp, bên trong có ${ctx.total - start} nghịch thế. Tổng đã đếm: ${ctx.total}.`);
  ctx.stack.pop();
  return ctx.total - start;
}

export function* traceB2(input: B2Input): Generator<Step<B2State>, string, void> {
  const a = [...input.a];
  const ctx: Ctx = { record: true, compare: 0, stack: [], total: 0 };
  const inv = yield* mergeGen(a, new Array(a.length).fill(0), 0, a.length, ctx);
  yield {
    anchor: 'in-kq',
    state: { a: [...a], tmp: a.map(() => null), l: 0, m: 0, r: a.length, i: null, j: null, inv, stack: [], merging: false, done: true },
    marks: a.map((_, k) => ({ target: `a:${k}`, role: 'da-chot' as const })),
    vars: { l: 0, r: a.length, m: '–', i: '–', j: '–', 'nghịch thế': inv },
    counters: { compare: ctx.compare },
    message: `Dãy đã sắp, tổng cộng ${inv} nghịch thế, ${ctx.compare} phép so sánh.`,
  };
  return String(inv);
}

export const presetsB2: Preset[] = [
  { label: '3 7 1 8 2 6 4 5', kind: 'thuong', text: '3 7 1 8 2 6 4 5' },
  { label: 'Có giá trị trùng', kind: 'thuong', text: '2 2 1 1 3 3' },
  { label: 'Đã sắp sẵn', kind: 'bien', text: '1 2 3 4 5 6 7 8' },
  { label: 'n lẻ, 5 phần tử', kind: 'bien', text: '5 4 1 3 2' },
  { label: 'Giảm dần 16 phần tử', kind: 'xau-nhat', text: '16 15 14 13 12 11 10 9 8 7 6 5 4 3 2 1' },
];

export const coreB2: SimCore<B2Input, B2State> = {
  inputHelp: `Một dòng: dãy từ 1 đến ${MAX_N} số nguyên, mỗi số trong khoảng ±99.`,
  parse: parseB2,
  presets: presetsB2,
  random: () => Array.from({ length: randInt(6, 10) }, () => randInt(0, 30)).join(' '),
  trace: traceB2,
};

/** Giải trọn bài NGHICHTHE bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  const a = t.slice(1, 1 + n);
  const inv = runToEnd(mergeGen(a, new Array(n).fill(0), 0, n, { record: false, compare: 0, stack: [], total: 0 }));
  return `${inv}\n`;
}
