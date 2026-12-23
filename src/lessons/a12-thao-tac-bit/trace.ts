// A12: mỗi phép bit xử lý mọi vị trí bit cùng lúc. Mô phỏng tách ra từng cột bit để thấy quy tắc,
// và chạy từng vòng của mẹo x & (x - 1) khi đếm bit 1.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export const OPS = ['and', 'or', 'xor', 'shl', 'shr', 'cnt', 'low', 'get', 'set', 'clr', 'flip'] as const;
export type BitOp = (typeof OPS)[number];

export interface A12Input {
  op: BitOp;
  a: bigint;
  b: bigint;
}

export interface BitRow {
  label: string;
  /** bit từ trái (cao) sang phải (thấp), '' là chưa tính */
  bits: string[];
  value: string;
}

export interface A12State {
  op: BitOp;
  W: number;
  rows: BitRow[];
  /** chỉ số hàng kết quả, -1 nếu không có */
  res: number;
  /** cột bit đang xét (đếm từ bit 0 bên phải) */
  hl: number[];
  /** cột bit bị đẩy ra ngoài hoặc là bit 0 mới chèn vào */
  edge: number[];
  done: boolean;
}

const MAX_V = 65535n;
const TWO = new Set<BitOp>(['and', 'or', 'xor']);
const NEED_B = new Set<BitOp>(['and', 'or', 'xor', 'shl', 'shr', 'get', 'set', 'clr', 'flip']);

export function parseA12(text: string): ParseResult<A12Input> {
  const t = text.trim().split(/\s+/).filter(Boolean);
  if (t.length === 0) return { ok: false, error: 'Chưa có phép tính. Ví dụ: xor 12 10' };
  const op = t[0] as BitOp;
  if (!OPS.includes(op)) return { ok: false, error: `Phép "${t[0]}" không có. Chọn một trong: ${OPS.join(', ')}.` };
  const need = NEED_B.has(op) ? 3 : 2;
  if (t.length !== need) return { ok: false, error: `Phép ${op} cần ${need - 1} số sau tên phép, đang có ${t.length - 1}.` };
  for (const v of t.slice(1)) if (!/^\d+$/.test(v)) return { ok: false, error: `"${v}" không phải số nguyên không âm.` };
  const a = BigInt(t[1]);
  const b = need === 3 ? BigInt(t[2]) : 0n;
  if (a > MAX_V) return { ok: false, error: `a = ${a}: mô phỏng nhận a ≤ 65535 (16 bit) để các cột bit vừa màn hình.` };
  if (TWO.has(op) && b > MAX_V) return { ok: false, error: `b = ${b}: mô phỏng nhận b ≤ 65535.` };
  if (!TWO.has(op) && need === 3) {
    const lim = op === 'shl' ? 8n : 15n;
    if (b > lim) return { ok: false, error: `k = ${b}: với phép ${op}, mô phỏng nhận k từ 0 đến ${lim}.` };
  }
  return { ok: true, value: { op, a, b } };
}

const bitLen = (x: bigint) => (x === 0n ? 1 : x.toString(2).length);
const bitsOf = (x: bigint, W: number) => x.toString(2).padStart(W, '0').slice(-W).split('');
const bitAt = (x: bigint, i: number) => Number((x >> BigInt(i)) & 1n);
/** vị trí bit 1 thấp nhất của x > 0 */
const lowBit = (x: bigint) => {
  const s = x.toString(2);
  return s.length - 1 - s.lastIndexOf('1');
};

function* compute(input: A12Input, record: boolean): Generator<Step<A12State>, string, void> {
  const { op, a, b } = input;
  let compare = 0;
  let assign = 0;
  // Độ rộng hiển thị: đủ cho mọi giá trị xuất hiện, làm tròn lên bội của 4
  let maxV = a > b || !TWO.has(op) ? a : b;
  if (op === 'shl') maxV = a << b;
  if (op === 'set' || op === 'clr' || op === 'flip' || op === 'get') maxV = a > 1n << b ? a : 1n << b;
  let W = Math.max(8, bitLen(maxV) + (op === 'low' ? 1 : 0));
  W = Math.ceil(W / 4) * 4;
  const mask = (1n << BigInt(W)) - 1n;
  const row = (label: string, v: bigint | null, show = W): BitRow => ({
    label,
    bits: v === null ? Array<string>(W).fill('') : bitsOf(v, W).map((c, idx) => (W - 1 - idx < show ? c : '')),
    value: v === null ? '' : String(v),
  });
  const DUMMY = { anchor: '', state: null as unknown as A12State, marks: [], vars: {}, counters: {}, message: '' } as Step<A12State>;
  const mk = (anchor: string, rows: BitRow[], res: number, hl: number[], vars: Record<string, string | number>, message: string, extra: Partial<Step<A12State>> = {}, edge: number[] = [], done = false): Step<A12State> =>
    record ? { anchor, state: { op, W, rows, res, hl, edge, done }, marks: [], vars, counters: { compare, assign }, message, ...extra } : DUMMY;

  let ans: bigint;
  if (TWO.has(op)) {
    ans = op === 'and' ? a & b : op === 'or' ? a | b : a ^ b;
    const rule = op === 'and' ? 'chỉ 1 khi cả hai bit là 1' : op === 'or' ? '1 khi có ít nhất một bit 1' : '1 khi hai bit khác nhau';
    const sym = op === 'and' ? '&' : op === 'or' ? '|' : '^';
    for (let i = 0; i < W; i++) {
      const x = bitAt(a, i);
      const y = bitAt(b, i);
      const z = bitAt(ans, i);
      compare++;
      assign++;
      const partial = row(`a ${sym} b`, ans, i + 1);
      partial.value = '';
      yield mk(op, [row('a', a), row('b', b), partial], 2, [i], { bit: i, 'a[bit]': x, 'b[bit]': y, 'kết quả[bit]': z }, `Bit ${i}: ${x} ${sym} ${y} = ${z} (${op.toUpperCase()} ${rule}).`, {
        ask: { prompt: `Bit ${i}: a có ${x}, b có ${y}. Bit ${i} của a ${sym} b?`, ...choices(z, [1 - z]), explain: `${op.toUpperCase()}: ${rule}.` },
      });
    }
    const rows = [row('a', a), row('b', b), row(`a ${sym} b`, ans)];
    yield mk('in-kq', rows, 2, [], { bit: '–', 'a[bit]': '–', 'b[bit]': '–', 'kết quả[bit]': '–' }, `a ${sym} b = ${ans}. Máy tính làm cả ${W} cột (thật ra 64 cột) trong một phép tính.`, {}, [], true);
    return String(ans);
  }

  if (op === 'shl' || op === 'shr') {
    const k = Number(b);
    ans = op === 'shl' ? a << b : a >> b;
    const rows = [row('a', a), row(op === 'shl' ? `a << ${k}` : `a >> ${k}`, ans)];
    // shl: k bit 0 mới ở hàng kết quả; shr: k bit thấp của a bị bỏ
    const edge = Array.from({ length: k }, (_, t) => t);
    assign++;
    yield mk(
      op,
      rows,
      1,
      [],
      { k },
      op === 'shl'
        ? `Mọi bit dời sang trái ${k} vị trí, ${k} bit thấp mới là 0. Giá trị nhân 2^${k} = ${1 << k}: ${a} · ${1 << k} = ${ans}.`
        : `Mọi bit dời sang phải ${k} vị trí, ${k} bit thấp nhất của a bị bỏ. Giá trị chia nguyên cho 2^${k} = ${1 << k}: ⌊${a} / ${1 << k}⌋ = ${ans}.`,
      { ask: { prompt: `${a} ${op === 'shl' ? '<<' : '>>'} ${k} bằng bao nhiêu?`, ...choices(ans, op === 'shl' ? [a * b, a + b, a >> b] : [a / (b + 1n), a - b, a << b]), explain: op === 'shl' ? `Nhân với 2^${k}.` : `Chia nguyên cho 2^${k}.` } },
      edge,
    );
    yield mk('in-kq', rows, 1, [], { k }, `Kết quả ${ans}.`, {}, [], true);
    return String(ans);
  }

  if (op === 'get' || op === 'set' || op === 'clr' || op === 'flip') {
    const k = Number(b);
    const one = 1n << b;
    if (op === 'get') {
      const sh = a >> b;
      ans = sh & 1n;
      const rows = [row('a', a), row(`a >> ${k}`, sh), row('& 1', ans)];
      assign++;
      yield mk('get', rows, 2, [k], { k }, `Dời bit ${k} về vị trí 0 rồi AND với 1 để bỏ mọi bit khác: bit ${k} của ${a} là ${ans}.`, {
        ask: { prompt: `Bit ${k} của ${a} (viết nhị phân ${a.toString(2)}) là mấy?`, ...choices(Number(ans), [1 - Number(ans)]), explain: `Đếm từ bit 0 ở bên phải.` },
      });
      yield mk('in-kq', rows, 2, [], { k }, `Kết quả ${ans}.`, {}, [], true);
      return String(ans);
    }
    const m = op === 'clr' ? ~one & mask : one;
    ans = op === 'set' ? a | one : op === 'clr' ? a & ~one : a ^ one;
    const sym = op === 'set' ? '|' : op === 'clr' ? '&' : '^';
    const mLabel = op === 'clr' ? `~(1 << ${k})` : `1 << ${k}`;
    const rows = [row('a', a), row(mLabel, m), row(`a ${sym} mặt nạ`, ans)];
    if (op === 'clr') rows[1].value = `(${W} bit thấp)`;
    const what = op === 'set' ? 'bật bit (thành 1)' : op === 'clr' ? 'tắt bit (thành 0)' : 'đảo bit';
    assign++;
    yield mk(op, rows, 2, [k], { k }, `Mặt nạ ${mLabel} ${op === 'clr' ? 'có 0 duy nhất' : 'có 1 duy nhất'} ở bit ${k}. a ${sym} mặt nạ chỉ ${what} ${k}, các bit khác giữ nguyên: ${ans}.`, {
      ask: { prompt: `a = ${a} (${a.toString(2)}). Kết quả sau khi ${what} ${k}?`, ...choices(ans, [a ^ one, a | one, a & ~one, a + one].filter((v) => v !== ans && v >= 0n)), explain: `Chỉ bit ${k} có thể đổi.` },
    });
    yield mk('in-kq', rows, 2, [], { k }, `Kết quả ${ans}.`, {}, [], true);
    return String(ans);
  }

  if (op === 'low') {
    ans = a & -a;
    const neg = -a & mask;
    const notA = ~a & mask;
    const rows1 = [row('a', a), row('~a', notA), row('-a = ~a + 1', neg), row('a & -a', null)];
    rows1[1].value = '';
    rows1[2].value = `(bù hai, ${W} bit)`;
    const lowIdx = a === 0n ? -1 : lowBit(a);
    yield mk('low', rows1, 3, lowIdx >= 0 ? [lowIdx] : [], { 'bit thấp nhất': lowIdx >= 0 ? lowIdx : '–' }, a === 0n ? 'a = 0: không có bit 1 nào, a & −a = 0.' : `−a = ~a + 1: đảo mọi bit rồi cộng 1. Phép cộng 1 lan qua các bit 1 của ~a (là các bit 0 thấp của a) và dừng ở bit ${lowIdx}. Vì vậy a và −a giống nhau ở bit ${lowIdx} và các bit thấp hơn, ngược nhau ở mọi bit cao hơn.`);
    const rows2 = [row('a', a), row('~a', notA), row('-a = ~a + 1', neg), row('a & -a', ans)];
    rows2[1].value = '';
    rows2[2].value = `(bù hai, ${W} bit)`;
    assign++;
    yield mk('low', rows2, 3, lowIdx >= 0 ? [lowIdx] : [], { 'bit thấp nhất': lowIdx >= 0 ? lowIdx : '–' }, `a & −a giữ đúng bit 1 thấp nhất: ${ans}.`, {
      ask: { prompt: `a = ${a} (${a.toString(2)}). a & −a bằng bao nhiêu?`, ...choices(ans, [a - 1n, a & (a - 1n), 1n].filter((v) => v >= 0n)), explain: `Giá trị của bit 1 thấp nhất của a.` },
    });
    yield mk('in-kq', rows2, 3, [], { 'bit thấp nhất': lowIdx >= 0 ? lowIdx : '–' }, `Kết quả ${ans}.`, {}, [], true);
    return String(ans);
  }

  // cnt: Kernighan
  let x = a;
  let c = 0;
  for (;;) {
    compare++;
    if (x === 0n) {
      yield mk('cnt-vong', [row('a', a), row('x', x)], -1, [], { x: String(x), c }, `x = 0: hết bit 1. a có ${c} bit 1.`);
      break;
    }
    yield mk('cnt-vong', [row('a', a), row('x', x)], -1, [], { x: String(x), c }, `x = ${x} ≠ 0: còn bit 1.`);
    const nx = x & (x - 1n);
    const lowIdx = lowBit(x);
    c++;
    assign += 2;
    yield mk('cnt-xoa', [row('x', x), row('x − 1', x - 1n), row('x & (x − 1)', nx)], 2, [lowIdx], { x: String(nx), c }, `x − 1 đảo bit 1 thấp nhất (bit ${lowIdx}) và các bit 0 bên phải nó. AND với x tắt đúng bit ${lowIdx}: x = ${nx}, c = ${c}.`, {
      ask: { prompt: `x = ${x} (${x.toString(2)}). x & (x − 1) = ?`, ...choices(nx, [x - 1n, x >> 1n, x ^ 1n].filter((v) => v !== nx && v >= 0n)), explain: `Tắt bit 1 thấp nhất của x.` },
    });
    x = nx;
  }
  yield mk('in-kq', [row('a', a)], -1, [], { x: '0', c }, `cnt = ${c}: vòng lặp chạy đúng ${c} lần, không phải ${W} lần.`, {}, [], true);
  return String(c);
}

export function* traceA12(input: A12Input): Generator<Step<A12State>, string, void> {
  return yield* compute(input, true);
}

export const presetsA12: Preset[] = [
  { label: 'and 12 10', kind: 'thuong', text: 'and 12 10' },
  { label: 'xor 12 10', kind: 'thuong', text: 'xor 12 10' },
  { label: 'cnt 180', kind: 'thuong', text: 'cnt 180' },
  { label: 'low 40', kind: 'thuong', text: 'low 40' },
  { label: 'clr 255 3', kind: 'thuong', text: 'clr 255 3' },
  { label: 'shl 3 4', kind: 'thuong', text: 'shl 3 4' },
  { label: 'cnt 0', kind: 'bien', text: 'cnt 0' },
  { label: 'shr 5 3: mọi bit rơi ra', kind: 'bien', text: 'shr 5 3' },
  { label: 'cnt 65535: 16 vòng', kind: 'xau-nhat', text: 'cnt 65535' },
];

export const coreA12: SimCore<A12Input, A12State> = {
  inputHelp: `Một dòng: tên phép rồi các số. and/or/xor a b; shl/shr a k; get/set/clr/flip a k; cnt a; low a.\nMô phỏng nhận a, b ≤ 65535, k ≤ 15 (shl: k ≤ 8). Bit 0 ở bên phải.`,
  parse: parseA12,
  presets: presetsA12,
  random: () => {
    const op = OPS[randInt(0, OPS.length - 1)];
    const a = randInt(1, 255);
    if (op === 'cnt' || op === 'low') return `${op} ${a}`;
    if (TWO.has(op)) return `${op} ${a} ${randInt(1, 255)}`;
    return `${op} ${a} ${randInt(0, op === 'shl' ? 8 : 7)}`;
  },
  trace: traceA12,
};

/** Giải trọn bài BIT bằng generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const q = Number(t[0]);
  let pos = 1;
  const out: string[] = [];
  for (let s = 0; s < q; s++) {
    const op = t[pos] as BitOp;
    const a = BigInt(t[pos + 1]);
    pos += 2;
    let b = 0n;
    if (NEED_B.has(op)) b = BigInt(t[pos++]);
    out.push(runToEnd(compute({ op, a, b }, false)));
  }
  return out.join('\n') + '\n';
}
