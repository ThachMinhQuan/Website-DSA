// B4: sắp xếp vun đống trên dữ liệu thật. Mảng và cây heap là cùng một dữ liệu: nút i có con 2i + 1
// và 2i + 2. Pha 1 dựng heap từ dưới lên, pha 2 đổi gốc về cuối rồi vun lại.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B4Input {
  a: number[];
}

export interface B4State {
  a: number[];
  /** kích thước heap hiện tại: a[0..size) là heap, a[size..n) đã sắp */
  size: number;
  phase: 'build' | 'sort' | 'done';
  cur: number | null;
  child: number | null;
  /** đường đi của lần vun hiện tại */
  path: number[];
}

const MAX_N = 15;
const DUMMY = { anchor: '', state: null as unknown as B4State, marks: [], vars: {}, counters: {}, message: '' } as Step<B4State>;

export function parseB4(text: string): ParseResult<B4Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length !== 1) return { ok: false, error: `Cần đúng 1 dòng là dãy số, đang có ${lines.length} dòng.` };
  const r = parseInts(lines[0]);
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  const a = r.nums;
  if (a.length < 1 || a.length > MAX_N) return { ok: false, error: `Dãy cần từ 1 đến ${MAX_N} phần tử (cây 4 tầng), đang có ${a.length}.` };
  const big = a.findIndex((v) => Math.abs(v) > 99);
  if (big >= 0) return { ok: false, error: `a[${big}] = ${a[big]}: mô phỏng nhận giá trị trong khoảng ±99.` };
  return { ok: true, value: { a } };
}

interface Ctx {
  record: boolean;
  compare: number;
  swap: number;
  phase: B4State['phase'];
  size: number;
}

function mkStep(a: number[], ctx: Ctx, anchor: string, message: string, cur: number | null, child: number | null, path: number[], hl: Record<number, Mark['role']> = {}, extra: Partial<Step<B4State>> = {}): Step<B4State> {
  if (!ctx.record) return DUMMY;
  const marks: Mark[] = a.map((_, x) => {
    let role: Mark['role'] = x >= ctx.size ? 'da-chot' : 'chua-xet';
    if (path.includes(x)) role = 'dang-xet';
    if (hl[x]) role = hl[x];
    return { target: `a:${x}`, role };
  });
  return {
    anchor,
    state: { a: [...a], size: ctx.size, phase: ctx.phase, cur, child, path: [...path] },
    marks,
    vars: { 'kích thước heap': ctx.size, i: cur ?? '–', c: child ?? '–', 'a[i]': cur !== null ? a[cur] : '–', 'a[c]': child !== null ? a[child] : '–' },
    counters: { compare: ctx.compare, swap: ctx.swap },
    message,
    ...extra,
  };
}

function* siftGen(a: number[], i: number, n: number, ctx: Ctx): Generator<Step<B4State>, void, void> {
  const path = [i];
  while (2 * i + 1 < n) {
    let c = 2 * i + 1;
    ctx.compare++;
    const hasRight = c + 1 < n;
    if (hasRight && a[c + 1] > a[c]) c++;
    if (ctx.record) {
      const msg = hasRight
        ? `Hai con của nút ${i}: a[${2 * i + 1}] = ${a[2 * i + 1]} và a[${2 * i + 2}] = ${a[2 * i + 2]}. Con lớn hơn là c = ${c}.`
        : `Nút ${i} chỉ có con trái c = ${c}, a[c] = ${a[c]}.`;
      yield mkStep(a, ctx, 'con-lon', msg, i, c, path, { [2 * i + 1]: 'so-sanh', ...(hasRight ? { [2 * i + 2]: 'so-sanh' } : {}) });
    }
    ctx.compare++;
    if (a[c] <= a[i]) {
      if (ctx.record)
        yield mkStep(a, ctx, 'dung', `a[${c}] = ${a[c]} ≤ a[${i}] = ${a[i]}: nút ${i} không nhỏ hơn con nào, dừng vun.`, i, c, path, { [i]: 'ket-qua' }, {
          ask: { prompt: `a[i] = ${a[i]}, con lớn hơn a[c] = ${a[c]}. Có đổi chỗ không?`, options: ['Đổi a[i] với a[c]', 'Dừng'], answer: 1, explain: 'Cha đã không nhỏ hơn con lớn nhất: tính chất heap đã đúng ở đây.' },
        });
      return;
    }
    [a[i], a[c]] = [a[c], a[i]];
    ctx.swap++;
    if (ctx.record)
      yield mkStep(a, ctx, 'doi', `a[${c}] lớn hơn cha: đổi chỗ, ${a[i]} lên nút ${i}, ${a[c]} xuống nút ${c} rồi tiếp tục vun từ nút ${c}.`, i, c, path, { [i]: 'ket-qua', [c]: 'ket-qua' }, {
        ask: { prompt: `a[i] = ${a[c]}, con lớn hơn a[c] = ${a[i]}. Có đổi chỗ không?`, options: ['Đổi a[i] với a[c]', 'Dừng'], answer: 0, explain: 'Cha nhỏ hơn con lớn nhất: đổi để cha lớn hơn cả hai con.' },
      });
    i = c;
    path.push(i);
  }
}

export function* traceB4(input: B4Input): Generator<Step<B4State>, string, void> {
  const a = [...input.a];
  const n = a.length;
  const ctx: Ctx = { record: true, compare: 0, swap: 0, phase: 'build', size: n };
  yield* buildGen(a, ctx);
  yield* sortGen(a, ctx);
  return a.join(' ');
}

function* buildGen(a: number[], ctx: Ctx): Generator<Step<B4State>, void, void> {
  const n = a.length;
  ctx.phase = 'build';
  ctx.size = n;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    if (ctx.record) yield mkStep(a, ctx, 'xay-dong', `Dựng heap: vun nút ${i} (a[${i}] = ${a[i]}). Các cây con của nó đã là heap.`, i, null, [i]);
    yield* siftGen(a, i, n, ctx);
  }
  if (ctx.record) yield mkStep(a, ctx, 'xay-dong', n > 1 ? `Đã dựng xong max-heap: gốc a[0] = ${a[0]} là phần tử lớn nhất.` : 'Một phần tử: đã là heap.', null, null, []);
}

function* sortGen(a: number[], ctx: Ctx): Generator<Step<B4State>, void, void> {
  const n = a.length;
  ctx.phase = 'sort';
  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    ctx.swap++;
    ctx.size = end;
    if (ctx.record) yield mkStep(a, ctx, 'lay-max', `Đổi gốc (lớn nhất) với a[${end}]: ${a[end]} về đúng vị trí cuối. Heap còn ${end} phần tử.`, null, null, [], { [0]: 'ket-qua', [end]: 'ket-qua' });
    if (ctx.record) yield mkStep(a, ctx, 'vun-lai', `Gốc mới a[0] = ${a[0]} có thể nhỏ hơn con: vun xuống.`, 0, null, [0]);
    yield* siftGen(a, 0, end, ctx);
  }
  ctx.size = 0;
  ctx.phase = 'done';
  if (ctx.record) yield mkStep(a, ctx, 'in-kq', `Đã sắp xong: ${ctx.compare} phép so sánh, ${ctx.swap} lần đổi chỗ.`, null, null, []);
}

export const presetsB4: Preset[] = [
  { label: '4 10 3 5 1 8 6', kind: 'thuong', text: '4 10 3 5 1 8 6' },
  { label: 'Có giá trị trùng', kind: 'thuong', text: '3 1 3 2 3 1 2' },
  { label: 'Đã sắp tăng', kind: 'bien', text: '1 2 3 4 5' },
  { label: 'Hai phần tử', kind: 'bien', text: '2 9' },
  { label: '15 phần tử tăng dần', kind: 'xau-nhat', text: '1 2 3 4 5 6 7 8 9 10 11 12 13 14 15' },
];

export const coreB4: SimCore<B4Input, B4State> = {
  inputHelp: `Một dòng: dãy từ 1 đến ${MAX_N} số nguyên, mỗi số trong khoảng ±99.`,
  parse: parseB4,
  presets: presetsB4,
  random: () => Array.from({ length: randInt(6, 12) }, () => randInt(0, 40)).join(' '),
  trace: traceB4,
};

/** Giải trọn bài VUNDONG bằng chính các generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  const a = t.slice(1, 1 + n);
  const ctx: Ctx = { record: false, compare: 0, swap: 0, phase: 'build', size: n };
  runToEnd(buildGen(a, ctx));
  const heap = a.join(' ');
  runToEnd(sortGen(a, ctx));
  return `${heap}\n${a.join(' ')}\n`;
}
