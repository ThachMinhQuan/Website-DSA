// A7: thuật toán Euclid, minh họa bằng cách lấp hình chữ nhật a × b bằng các hình vuông lớn nhất có thể.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A7Input {
  a: number;
  b: number;
}

export interface Square {
  x: number;
  y: number;
  s: number;
  round: number;
}

export interface A7State {
  A: number;
  B: number;
  a: number;
  b: number;
  r: number | null;
  squares: Square[];
  /** Phần hình chữ nhật chưa lấp: x, y, rộng, cao. */
  rest: [number, number, number, number];
  round: number;
  done: boolean;
}

const MAX_V = 80;

export function parseA7(text: string): ParseResult<A7Input> {
  const r = parseInts(text.replace(/\n/g, ' '));
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== 2) return { ok: false, error: `Cần đúng hai số a và b, đang có ${r.nums.length} số.` };
  const [a, b] = r.nums;
  if (a < 1 || b < 1) return { ok: false, error: 'a và b phải là số nguyên dương.' };
  if (a > MAX_V || b > MAX_V) return { ok: false, error: `Mô phỏng vẽ hình chữ nhật a × b nên giới hạn a, b ≤ ${MAX_V}.` };
  return { ok: true, value: { a, b } };
}

function* euclidTrace(A: number, B: number, record: boolean): Generator<Step<A7State>, number, void> {
  let a = A;
  let b = B;
  let r: number | null = null;
  let compare = 0;
  let assign = 0;
  let round = 0;
  const squares: Square[] = [];
  // a nằm theo chiều ngang, b theo chiều dọc
  let rest: [number, number, number, number] = [0, 0, A, B];
  const mk = (anchor: string, message: string, extra: Partial<Step<A7State>> = {}, done = false): Step<A7State> => ({
    anchor,
    state: { A, B, a, b, r, squares: record ? [...squares] : [], rest: [...rest] as [number, number, number, number], round, done },
    marks: record ? squares.map((sq, k) => ({ target: `q:${k}`, role: done ? (sq.s === a ? 'ket-qua' : 'da-chot') : sq.round === round ? 'dang-xet' : 'da-chot' })) : [],
    vars: { a, b, r: r ?? '–', 'a / b': b ? Math.floor(a / b) : '–' },
    counters: { compare, assign },
    message,
    ...extra,
  });
  for (;;) {
    compare++;
    if (b === 0) {
      yield mk('vong', `b = 0: dừng. Phần còn lại đã lấp kín.`);
      break;
    }
    yield mk('vong', `b = ${b} ≠ 0: còn lặp.`);
    round++;
    const qt = Math.floor(a / b);
    const rr = a % b;
    if (record) {
      const [x, y, w, h] = rest;
      // cạnh dài của phần còn lại ứng với a, cạnh ngắn ứng với b
      if (w >= h) {
        for (let k = 0; k < qt; k++) squares.push({ x: x + k * b, y, s: b, round });
        rest = [x + qt * b, y, w - qt * b, h];
      } else {
        for (let k = 0; k < qt; k++) squares.push({ x, y: y + k * b, s: b, round });
        rest = [x, y + qt * b, w, h - qt * b];
      }
    }
    r = rr;
    assign++;
    yield mk(
      'du',
      qt > 0
        ? `Cắt ${qt} hình vuông cạnh ${b} khỏi hình ${a} × ${b}. Phần thừa có cạnh r = ${a} mod ${b} = ${rr}.`
        : `a = ${a} < b = ${b}: không cắt được hình vuông nào, r = a = ${a}. Bước sau chỉ đổi chỗ a và b.`,
      {
        ask: { prompt: `a = ${a}, b = ${b}. r = a mod b bằng bao nhiêu?`, ...choices(rr, [b - rr, Math.max(0, rr - 1), qt]), explain: `${a} = ${qt} · ${b} + ${rr}.` },
      },
    );
    a = b;
    b = rr;
    r = null;
    assign += 2;
    yield mk('doi', `Gán a = ${a}, b = ${b}: phần còn lại là hình ${a} × ${b}. Mọi ước chung của hai số cũ cũng là ước chung của hai số mới, và ngược lại.`);
  }
  yield mk('tra-ve', `ƯCLN(${A}, ${B}) = ${a}: hình vuông nhỏ nhất (cạnh ${a}) lát kín cả hình chữ nhật ban đầu.`, {}, true);
  const l = (A / a) * B;
  yield mk('bcnn', `BCNN = ${A} / ${a} · ${B} = ${l}. Chia trước rồi nhân để tránh tràn số.`, { vars: { 'ƯCLN': a, 'BCNN': l } }, true);
  return a;
}

export function* traceA7(input: A7Input): Generator<Step<A7State>, number, void> {
  return yield* euclidTrace(input.a, input.b, true);
}

export const presetsA7: Preset[] = [
  { label: '48 và 18', kind: 'thuong', text: '48 18' },
  { label: '30 và 42', kind: 'thuong', text: '30 42' },
  { label: 'Nguyên tố cùng nhau: 13 và 8', kind: 'bien', text: '13 8' },
  { label: 'Bằng nhau: 24 và 24', kind: 'bien', text: '24 24' },
  { label: 'Fibonacci 55 và 34: nhiều bước nhất', kind: 'xau-nhat', text: '55 34' },
];

export const coreA7: SimCore<A7Input, A7State> = {
  inputHelp: `Hai số nguyên dương a và b, mỗi số ≤ ${MAX_V}. Hình chữ nhật có chiều ngang a, chiều dọc b.`,
  parse: parseA7,
  presets: presetsA7,
  random: () => {
    const g = randInt(1, 8);
    return `${g * randInt(2, 10)} ${g * randInt(1, 9)}`;
  },
  trace: traceA7,
};

/** Giải trọn bài UCLN bằng generator ở trên; BCNN tính bằng BigInt vì có thể vượt 2^53. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const q = Number(t[0]);
  const out: string[] = [];
  for (let k = 0; k < q; k++) {
    const a = Number(t[1 + 2 * k]);
    const b = Number(t[2 + 2 * k]);
    const g = runToEnd(euclidTrace(a, b, false));
    out.push(`${g} ${(BigInt(a) / BigInt(g)) * BigInt(b)}`);
  }
  return out.join('\n') + '\n';
}
