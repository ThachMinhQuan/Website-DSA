// B3: phân hoạch Hoare trên dữ liệu thật. Chế độ "sort" chạy cả cây đệ quy của sắp xếp nhanh, chế độ
// "select" chỉ đi vào phía chứa vị trí k. Tùy chọn chốt "first" (phần tử đầu đoạn) để thấy ca xấu.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B3Input {
  a: number[];
  /** vị trí k đếm từ 1, null nếu không nhập */
  k: number | null;
}

export interface B3State {
  mode: 'sort' | 'select';
  a: number[];
  l: number;
  r: number;
  i: number | null;
  j: number | null;
  p: number | null;
  /** ô đã đúng vị trí cuối cùng */
  fixed: boolean[];
  /** chế độ select: ô đã bị loại khỏi vùng tìm */
  out: boolean[];
  k: number | null;
  stack: [number, number][];
  phase: 'partition' | 'split' | 'idle' | 'done';
  answer: number | null;
}

const MAX_N = 16;
const DUMMY = { anchor: '', state: null as unknown as B3State, marks: [], vars: {}, counters: {}, message: '' } as Step<B3State>;

export function parseB3(text: string): ParseResult<B3Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 1 || lines.length > 2) return { ok: false, error: `Cần 1 hoặc 2 dòng (dãy số, rồi k nếu tìm phần tử thứ k), đang có ${lines.length} dòng.` };
  const r = parseInts(lines[0]);
  if (!r.ok) return { ok: false, error: `Dòng 1: "${r.bad}" không phải số nguyên.` };
  const a = r.nums;
  if (a.length < 1 || a.length > MAX_N) return { ok: false, error: `Dòng 1: dãy cần từ 1 đến ${MAX_N} phần tử, đang có ${a.length}.` };
  const big = a.findIndex((v) => Math.abs(v) > 99);
  if (big >= 0) return { ok: false, error: `a[${big}] = ${a[big]}: mô phỏng nhận giá trị trong khoảng ±99.` };
  let k: number | null = null;
  if (lines.length === 2) {
    const r2 = parseInts(lines[1]);
    if (!r2.ok || r2.nums.length !== 1) return { ok: false, error: 'Dòng 2: cần đúng một số k.' };
    k = r2.nums[0];
    if (k < 1 || k > a.length) return { ok: false, error: `k = ${k}: cần 1 ≤ k ≤ n = ${a.length}.` };
  }
  return { ok: true, value: { a, k } };
}

interface Ctx {
  record: boolean;
  mode: 'sort' | 'select';
  first: boolean;
  compare: number;
  swap: number;
  fixed: boolean[];
  out: boolean[];
  stack: [number, number][];
  k: number | null;
  maxDepth: number;
}

function snapshot(a: number[], ctx: Ctx, l: number, r: number, i: number | null, j: number | null, p: number | null, phase: B3State['phase'], answer: number | null = null): B3State {
  return { mode: ctx.mode, a: [...a], l, r, i, j, p, fixed: [...ctx.fixed], out: [...ctx.out], k: ctx.k, stack: ctx.stack.map((s) => [...s] as [number, number]), phase, answer };
}

function marksFor(a: number[], ctx: Ctx, l: number, r: number, i: number | null, j: number | null, hl: Record<number, Mark['role']>): Mark[] {
  return a.map((_, x) => {
    let role: Mark['role'] = 'chua-xet';
    if (ctx.fixed[x]) role = 'da-chot';
    else if (ctx.out[x]) role = 'loai';
    else if (x >= l && x <= r) role = 'dang-xet';
    if (x === i || x === j) role = 'so-sanh';
    if (hl[x]) role = hl[x];
    return { target: `a:${x}`, role };
  });
}

function* partitionGen(a: number[], l: number, r: number, ctx: Ctx): Generator<Step<B3State>, [number, number], void> {
  const pIdx = ctx.first ? l : l + Math.floor((r - l) / 2);
  const p = a[pIdx];
  let i = l;
  let j = r;
  const mk = (anchor: string, message: string, hl: Record<number, Mark['role']> = {}, extra: Partial<Step<B3State>> = {}, phase: B3State['phase'] = 'partition'): Step<B3State> =>
    ctx.record
      ? {
          anchor,
          state: snapshot(a, ctx, l, r, phase === 'partition' ? i : null, phase === 'partition' ? j : null, p, phase),
          marks: marksFor(a, ctx, l, r, phase === 'partition' ? i : null, phase === 'partition' ? j : null, hl),
          vars: { l, r, p, i, j, 'số tầng': ctx.maxDepth },
          counters: { compare: ctx.compare, swap: ctx.swap },
          message,
          ...extra,
        }
      : DUMMY;
  yield mk('chon-chot', `Phân hoạch a[${l}..${r}]. Chốt p = a[${pIdx}] = ${p}${ctx.first ? ' (phần tử đầu đoạn)' : ' (phần tử giữa đoạn)'}. i = ${l} chạy từ trái, j = ${r} chạy từ phải.`, { [pIdx]: 'ket-qua' });
  while (i <= j) {
    const i0 = i;
    ctx.compare++;
    while (a[i] < p) {
      i++;
      ctx.compare++;
    }
    if (ctx.record) yield mk('tien-i', i === i0 ? `a[${i}] = ${a[i]} ≥ p: i đứng yên ở ${i}.` : `i bỏ qua a[${i0}..${i - 1}] (đều < p), dừng ở a[${i}] = ${a[i]} ≥ p.`);
    const j0 = j;
    ctx.compare++;
    while (a[j] > p) {
      j--;
      ctx.compare++;
    }
    if (ctx.record) yield mk('lui-j', j === j0 ? `a[${j}] = ${a[j]} ≤ p: j đứng yên ở ${j}.` : `j bỏ qua a[${j + 1}..${j0}] (đều > p), dừng ở a[${j}] = ${a[j]} ≤ p.`);
    const willSwap = i <= j;
    if (willSwap) {
      [a[i], a[j]] = [a[j], a[i]];
      ctx.swap++;
      const si = i;
      const sj = j;
      i++;
      j--;
      yield mk(
        'doi',
        si === sj ? `i = j = ${si}: "đổi" ô với chính nó rồi i tiến, j lùi.` : `i = ${si} ≤ j = ${sj}: đổi a[${si}] với a[${sj}], được a[${si}] = ${a[si]} ≤ p và a[${sj}] = ${a[sj]} ≥ p. Rồi i = ${i}, j = ${j}.`,
        { [si]: 'ket-qua', [sj]: 'ket-qua' },
        { ask: { prompt: `i = ${si}, j = ${sj}. Bước tiếp theo?`, options: ['Đổi a[i] với a[j]', 'Dừng vì i > j'], answer: 0, explain: 'Còn i ≤ j thì a[i] ≥ p nằm bên trái, a[j] ≤ p nằm bên phải: đổi chỗ chúng.' } },
      );
    } else if (ctx.record) {
      yield mk('doi', `i = ${i} > j = ${j}: hai con trỏ đã vượt qua nhau, không đổi nữa.`, {}, { ask: { prompt: `i = ${i}, j = ${j}. Bước tiếp theo?`, options: ['Đổi a[i] với a[j]', 'Dừng vì i > j'], answer: 1, explain: 'i > j: mọi ô đã được xếp về đúng phía, kết thúc phân hoạch.' } });
    }
  }
  // các ô j+1..i−1 (nếu có) bằng đúng p: đã ở vị trí cuối cùng
  for (let x = j + 1; x < i; x++) ctx.fixed[x] = true;
  if (ctx.record) {
    const mid = i - j - 1;
    const parts = [j >= l ? `a[${l}..${j}] ≤ ${p}` : `bên trái rỗng`, i <= r ? `a[${i}..${r}] ≥ ${p}` : `bên phải rỗng`];
    if (mid > 0) parts.push(`${mid} ô ở giữa bằng ${p}, đã đúng chỗ`);
    yield mk('chia-xong', `Xong phân hoạch: ${parts.join('; ')}.`, {}, {}, 'split');
  }
  return [i, j];
}

function* quickGen(a: number[], l: number, r: number, ctx: Ctx, depth: number): Generator<Step<B3State>, void, void> {
  if (l >= r) {
    if (l === r) ctx.fixed[l] = true;
    if (ctx.record && l === r)
      yield {
        anchor: 'qs-dung',
        state: snapshot(a, ctx, l, r, null, null, null, 'idle'),
        marks: marksFor(a, ctx, l, r, null, null, {}),
        vars: { l, r, p: '–', i: '–', j: '–', 'số tầng': ctx.maxDepth },
        counters: { compare: ctx.compare, swap: ctx.swap },
        message: `Đoạn [${l}, ${r}] chỉ có 1 phần tử: đã đúng chỗ.`,
      };
    return;
  }
  ctx.stack.push([l, r]);
  ctx.maxDepth = Math.max(ctx.maxDepth, depth);
  const [i, j] = yield* partitionGen(a, l, r, ctx);
  if (ctx.record)
    yield {
      anchor: 'qs-de-quy',
      state: snapshot(a, ctx, l, r, null, null, null, 'split'),
      marks: marksFor(a, ctx, l, r, null, null, {}),
      vars: { l, r, p: '–', i, j, 'số tầng': ctx.maxDepth },
      counters: { compare: ctx.compare, swap: ctx.swap },
      message: `Sắp tiếp hai phần: [${l}, ${j}] có ${Math.max(0, j - l + 1)} phần tử, [${i}, ${r}] có ${Math.max(0, r - i + 1)} phần tử.`,
    };
  yield* quickGen(a, l, j, ctx, depth + 1);
  yield* quickGen(a, i, r, ctx, depth + 1);
  ctx.stack.pop();
}

function* kthGen(a: number[], k: number, ctx: Ctx): Generator<Step<B3State>, number, void> {
  let l = 0;
  let r = a.length - 1;
  const mk = (anchor: string, message: string, answer: number | null = null): Step<B3State> =>
    ctx.record
      ? {
          anchor,
          state: snapshot(a, ctx, l, r, null, null, null, answer === null ? 'split' : 'done', answer),
          marks: marksFor(a, ctx, l, r, null, null, answer !== null ? { [k]: 'ket-qua' } : {}),
          vars: { l, r, p: '–', i: '–', j: '–', 'số tầng': ctx.maxDepth },
          counters: { compare: ctx.compare, swap: ctx.swap },
          message,
        }
      : DUMMY;
  while (l < r) {
    ctx.stack = [[l, r]];
    ctx.maxDepth++;
    const [i, j] = yield* partitionGen(a, l, r, ctx);
    if (k <= j) {
      for (let x = j + 1; x <= r; x++) ctx.out[x] = true;
      r = j;
      yield mk('k-thu-hep', `Vị trí k = ${k} ≤ j = ${j}: phần tử cần tìm nằm trong a[${l}..${r}], bỏ hẳn phía phải.`);
    } else if (k >= i) {
      for (let x = l; x < i; x++) ctx.out[x] = true;
      l = i;
      yield mk('k-thu-hep', `Vị trí k = ${k} ≥ i = ${i}: phần tử cần tìm nằm trong a[${l}..${r}], bỏ hẳn phía trái.`);
    } else {
      ctx.fixed[k] = true;
      yield mk('k-giua', `j < k = ${k} < i: ô k nằm giữa, bằng chốt và đã đúng chỗ. Đáp án a[${k}] = ${a[k]}.`, a[k]);
      return a[k];
    }
  }
  ctx.fixed[l] = true;
  yield mk('k-tra-ve', `Vùng tìm chỉ còn một ô ${l}: đáp án a[${l}] = ${a[l]}.`, a[l]);
  return a[l];
}

export function* traceB3(input: B3Input, opts: Record<string, string>): Generator<Step<B3State>, string, void> {
  const a = [...input.a];
  const n = a.length;
  const mode = opts.mode === 'select' ? 'select' : 'sort';
  const k = input.k ?? Math.ceil(n / 2);
  const ctx: Ctx = { record: true, mode, first: opts.pivot === 'first', compare: 0, swap: 0, fixed: new Array(n).fill(false), out: new Array(n).fill(false), stack: [], k: mode === 'select' ? k - 1 : null, maxDepth: 0 };
  if (mode === 'select') {
    const v = yield* kthGen(a, k - 1, ctx);
    return String(v);
  }
  yield* quickGen(a, 0, n - 1, ctx, 1);
  ctx.fixed.fill(true);
  yield {
    anchor: 'in-kq',
    state: snapshot(a, ctx, 0, n - 1, null, null, null, 'done'),
    marks: marksFor(a, ctx, 0, n - 1, null, null, {}),
    vars: { l: 0, r: n - 1, p: '–', i: '–', j: '–', 'số tầng': ctx.maxDepth },
    counters: { compare: ctx.compare, swap: ctx.swap },
    message: `Đã sắp xong: ${ctx.compare} phép so sánh, ${ctx.swap} lần đổi chỗ, đệ quy sâu nhất ${ctx.maxDepth} tầng.`,
  };
  return a.join(' ');
}

export const presetsB3: Preset[] = [
  { label: '5 3 8 1 9 2 7 4', kind: 'thuong', text: '5 3 8 1 9 2 7 4\n3' },
  { label: 'Tìm thứ 3', kind: 'thuong', text: '5 3 8 1 9 2 7 4\n3', options: { mode: 'select', pivot: 'mid' } },
  { label: 'Nhiều số bằng nhau', kind: 'bien', text: '2 2 2 1 2 1\n4' },
  { label: 'Đã sắp, chốt giữa', kind: 'bien', text: '1 2 3 4 5 6 7 8 9 10 11 12', options: { mode: 'sort', pivot: 'mid' } },
  { label: 'Đã sắp, chốt đầu: ca xấu', kind: 'xau-nhat', text: '1 2 3 4 5 6 7 8 9 10 11 12', options: { mode: 'sort', pivot: 'first' } },
];

export const coreB3: SimCore<B3Input, B3State> = {
  inputHelp: `Dòng 1: dãy từ 1 đến ${MAX_N} số nguyên, mỗi số trong khoảng ±99.\nDòng 2 (không bắt buộc): k cho chế độ tìm phần tử nhỏ thứ k; bỏ trống thì lấy k ở giữa dãy.`,
  parse: parseB3,
  presets: presetsB3,
  random: () => Array.from({ length: randInt(7, 11) }, () => randInt(0, 30)).join(' '),
  options: [
    {
      id: 'mode',
      label: 'Chế độ',
      choices: [
        { value: 'sort', label: 'Sắp xếp nhanh' },
        { value: 'select', label: 'Tìm phần tử thứ k' },
      ],
    },
    {
      id: 'pivot',
      label: 'Chốt',
      choices: [
        { value: 'mid', label: 'Phần tử giữa (như code)' },
        { value: 'first', label: 'Phần tử đầu (để thấy ca xấu)' },
      ],
    },
  ],
  trace: traceB3,
};

/** Giải trọn bài SAPNHANH bằng chính các generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const [n, k] = t;
  const a = t.slice(2, 2 + n);
  const mkCtx = (mode: 'sort' | 'select'): Ctx => ({ record: false, mode, first: false, compare: 0, swap: 0, fixed: new Array(n).fill(false), out: new Array(n).fill(false), stack: [], k: null, maxDepth: 0 });
  const kv = runToEnd(kthGen([...a], k - 1, mkCtx('select')));
  runToEnd(quickGen(a, 0, n - 1, mkCtx('sort'), 1));
  return `${a.join(' ')}\n${kv}\n`;
}
