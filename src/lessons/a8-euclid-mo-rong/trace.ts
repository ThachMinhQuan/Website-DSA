// A8: Euclid mở rộng bằng đệ quy. Đi xuống ghi (a, b, a/b); quay lui điền x, y của từng tầng.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Frame, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A8Input {
  a: number;
  m: number;
}

export interface ExtRow {
  a: number;
  b: number;
  q: number | null;
  x: number | null;
  y: number | null;
}

export interface A8State {
  A: number;
  M: number;
  rows: ExtRow[];
  cur: number | null;
  g: number | null;
  ans: number | null;
  phase: 'xuong' | 'len' | 'xong';
}

export function parseA8(text: string): ParseResult<A8Input> {
  const r = parseInts(text.replace(/\n/g, ' '));
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== 2) return { ok: false, error: `Cần đúng hai số a và m, đang có ${r.nums.length} số.` };
  const [a, m] = r.nums;
  if (a < 0 || a > 1e9) return { ok: false, error: `a = ${a} cần nằm trong khoảng 0 đến 10^9.` };
  if (m < 2 || m > 1e9 + 7) return { ok: false, error: `m = ${m} cần nằm trong khoảng 2 đến 10^9 + 7.` };
  return { ok: true, value: { a, m } };
}

function* invTrace(A: number, M: number): Generator<Step<A8State>, number, void> {
  const rows: ExtRow[] = [];
  let compare = 0;
  let assign = 0;
  let g: number | null = null;
  let ans: number | null = null;
  const frames = (cur: number | null): Frame[] =>
    cur === null
      ? []
      : rows
          .slice(0, cur + 1)
          .map((r) => ({ name: `extGcd(${r.a}, ${r.b})`, detail: r.x !== null ? `x = ${r.x}, y = ${r.y ?? '?'}` : 'đang chờ tầng dưới' }))
          .reverse();
  const mk = (anchor: string, cur: number | null, phase: A8State['phase'], message: string, extra: Partial<Step<A8State>> = {}): Step<A8State> => ({
    anchor,
    state: { A, M, rows: rows.map((r) => ({ ...r })), cur, g, ans, phase },
    marks: rows.map((r, k) => ({ target: `r:${k}`, role: k === cur ? 'dang-xet' : r.x !== null ? (phase === 'xong' && k === 0 ? 'ket-qua' : 'da-chot') : 'chua-xet' })),
    vars: cur !== null ? { a: rows[cur].a, b: rows[cur].b, 'a / b': rows[cur].q ?? '–', x: rows[cur].x ?? '–', y: rows[cur].y ?? '–' } : { a: A, m: M, g: g ?? '–' },
    callStack: phase === 'xong' ? [] : frames(cur),
    counters: { compare, assign },
    message,
    ...extra,
  });

  // đệ quy viết bằng ngăn xếp tường minh để phát được từng bước
  function* rec(a: number, b: number): Generator<Step<A8State>, [number, number, number], void> {
    const k = rows.length;
    rows.push({ a, b, q: b ? Math.floor(a / b) : null, x: null, y: null });
    compare++;
    if (b === 0) {
      rows[k].x = 1;
      rows[k].y = 0;
      yield mk('dung', k, 'len', `b = 0: gcd(${a}, 0) = ${a}, và ${a}·1 + 0·0 = ${a}. Chọn x = 1, y = 0 rồi bắt đầu quay lui.`);
      return [a, 1, 0];
    }
    yield mk('goi', k, 'xuong', `a = ${a}, b = ${b}, a / b = ${Math.floor(a / b)}. Gọi tiếp extGcd(${b}, ${a} mod ${b} = ${a % b}).`);
    const [gg, x1, y1] = yield* rec(b, a % b);
    rows[k].x = y1;
    assign++;
    yield mk('gan-x', k, 'len', `Tầng dưới cho ${b}·(${x1}) + ${a % b}·(${y1}) = ${gg}. Gán x = y1 = ${y1}.`);
    const y = x1 - Math.floor(a / b) * y1;
    rows[k].y = y;
    assign++;
    yield mk('gan-y', k, 'len', `y = x1 − (a / b)·y1 = ${x1} − ${Math.floor(a / b)}·${y1} = ${y}. Kiểm tra: ${a}·(${y1}) + ${b}·(${y}) = ${BigInt(a) * BigInt(y1) + BigInt(b) * BigInt(y)}.`);
    yield mk('tra-ve', k, 'len', `Trả về g = ${gg} cho tầng trên.`);
    return [gg, y1, y];
  }

  yield mk('inv-goi', null, 'xuong', `Tìm x để ${A}·x ≡ 1 (mod ${M}). Gọi extGcd(${A}, ${M}) để tìm x, y với ${A}x + ${M}y = gcd.`);
  const [gg, x] = yield* rec(A, M);
  g = gg;
  compare++;
  if (gg !== 1) {
    yield mk('inv-kiem', 0, 'xong', `gcd(${A}, ${M}) = ${gg} ≠ 1: ${A}·x luôn chia hết cho ${gg}, không thể đồng dư với 1 theo modulo ${M}. Trả về −1.`);
    return -1;
  }
  yield mk('inv-kiem', 0, 'len', `gcd = 1: ${A}·(${x}) + ${M}·(${rows[0].y}) = 1, lấy modulo ${M} được ${A}·(${x}) ≡ 1.`);
  ans = ((x % M) + M) % M;
  yield mk('inv-chuan', 0, 'xong', `x = ${x} có thể âm. Đưa về [0, ${M}): (${x} mod ${M} + ${M}) mod ${M} = ${ans}. Kiểm tra: ${A}·${ans} mod ${M} = ${Number((BigInt(A) * BigInt(ans)) % BigInt(M))}.`);
  return ans;
}

export function* traceA8(input: A8Input): Generator<Step<A8State>, number, void> {
  return yield* invTrace(input.a, input.m);
}

export const presetsA8: Preset[] = [
  { label: '3 theo modulo 11', kind: 'thuong', text: '3 11' },
  { label: '10 theo modulo 17', kind: 'thuong', text: '10 17' },
  { label: 'Không tồn tại: 6 và 9', kind: 'bien', text: '6 9' },
  { label: 'a lớn hơn m: 25 và 7', kind: 'bien', text: '25 7' },
  { label: 'Fibonacci 89 và 144', kind: 'xau-nhat', text: '89 144' },
];

export const coreA8: SimCore<A8Input, A8State> = {
  inputHelp: 'Hai số a và m: 0 ≤ a ≤ 10^9, 2 ≤ m ≤ 10^9 + 7. Tìm x trong [0, m) với a·x ≡ 1 (mod m).',
  parse: parseA8,
  presets: presetsA8,
  random: () => `${randInt(2, 200)} ${randInt(50, 400)}`,
  trace: traceA8,
};

/** Giải trọn bài NGHICHDAO bằng generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const out: string[] = [];
  for (let k = 0; k < t[0]; k++) out.push(String(runToEnd(invTrace(t[1 + 2 * k], t[2 + 2 * k]))));
  return out.join('\n') + '\n';
}
