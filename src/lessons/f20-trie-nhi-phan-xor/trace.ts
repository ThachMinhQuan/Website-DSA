// F20: Trie nhị phân. Thêm số, hỏi max(x XOR y) với y đã thêm; kho rỗng in -1.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F20Op {
  t: number;
  x: number;
}

export interface F20Input {
  ops: F20Op[];
}

export interface F20State {
  nxt: [number, number][];
  /** số được lưu ở lá (-1 nếu không phải lá) */
  leaf: number[];
  bits: number;
  ops: F20Op[];
  cur: number;
  /** bit đang xét (-1: chưa bắt đầu hoặc đã xong) */
  bit: number;
  path: number[];
  res: number;
  out: number[];
}

export const LIMIT_Q = 10;
export const LIMIT_X = 63;
const FULL = 30;

const DUMMY = { anchor: '', state: null as unknown as F20State, marks: [], vars: {}, counters: {}, message: '' } as Step<F20State>;

export const bin = (v: number, bits: number) => v.toString(2).padStart(bits, '0');

function* run(input: F20Input, record: boolean, bits: number): Generator<Step<F20State>, string, void> {
  const { ops } = input;
  const nxt: [number, number][] = [[0, 0]];
  const leaf: number[] = [-1];
  const out: number[] = [];
  let cur = 0;
  let bit = -1;
  let path: number[] = [];
  let res = 0;
  let asked = false;
  const counters = { visit: 0, assign: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F20State>> = {}): Step<F20State> =>
    record
      ? {
          anchor,
          state: { nxt: nxt.map((p) => [p[0], p[1]] as [number, number]), leaf: [...leaf], bits, ops, cur, bit, path: [...path], res, out: [...out] },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  let empty = true;
  for (cur = 0; cur < ops.length; cur++) {
    const { t, x } = ops[cur];
    let u = 0;
    path = [0];
    res = 0;
    bit = -1;
    if (t === 1) {
      empty = false;
      for (bit = bits - 1; bit >= 0; bit--) {
        const b = (x >> bit) & 1;
        const fresh = !nxt[u][b];
        if (fresh) {
          nxt[u][b] = nxt.length;
          nxt.push([0, 0]);
          leaf.push(-1);
          counters.assign++;
        }
        u = nxt[u][b];
        counters.visit++;
        path.push(u);
        if (bit === 0) leaf[u] = x;
        if (record)
          yield mk(
            fresh ? 'tao' : 'xuong',
            `Thêm ${x} = ${bin(x, bits)}: bit ${bit} là ${b}; ${fresh ? `chưa có nhánh ${b}, tạo nút mới` : `đã có nhánh ${b}, đi xuống`}.${bit === 0 ? ` Tới lá: lá này đại diện cho ${x}.` : ''}`,
            [{ target: `v:${u}`, role: fresh ? 'ket-qua' : 'dang-xet' }],
            { x, bit, 'bit của x': b },
          );
      }
      bit = -1;
    } else {
      if (empty) {
        out.push(-1);
        if (record) yield mk('rong', `Hỏi với x = ${x}: kho chưa có số nào, in -1.`, [], { x, 'đáp án': -1 });
        continue;
      }
      for (bit = bits - 1; bit >= 0; bit--) {
        const b = (x >> bit) & 1;
        const both = nxt[u][0] && nxt[u][1];
        let extra: Partial<Step<F20State>> = {};
        if (record && !asked && both) {
          asked = true;
          extra = {
            ask: {
              prompt: `x = ${bin(x, bits)}, đang xét bit ${bit} (bit của x là ${b}). Nút hiện tại có cả nhánh 0 và nhánh 1. Đi nhánh nào?`,
              ...choices(`nhánh ${b ^ 1}`, [`nhánh ${b}`, 'thử cả hai rồi chọn kết quả lớn hơn']),
              explain: `Đi nhánh ${b ^ 1} làm bit ${bit} của XOR bằng 1, tức được ít nhất 2^${bit}, lớn hơn tổng mọi bit thấp hơn (2^${bit} − 1). Nên không cần thử nhánh kia.`,
            },
          };
        }
        counters.visit++;
        if (nxt[u][b ^ 1]) {
          res |= 1 << bit;
          u = nxt[u][b ^ 1];
          path.push(u);
          if (record) yield mk('nguoc', `Bit ${bit}: x có ${b}, có nhánh ngược ${b ^ 1} → đi theo, bit ${bit} của kết quả là 1. Kết quả tạm ${bin(res, bits)}.`, [{ target: `v:${u}`, role: 'so-sanh' }], { x, bit, 'kết quả': bin(res, bits) }, extra);
        } else {
          u = nxt[u][b];
          path.push(u);
          if (record) yield mk('cung', `Bit ${bit}: x có ${b}, không có nhánh ${b ^ 1} → buộc đi nhánh ${b}, bit ${bit} của kết quả là 0.`, [{ target: `v:${u}`, role: 'so-sanh' }], { x, bit, 'kết quả': bin(res, bits) }, extra);
        }
      }
      bit = -1;
      out.push(res);
      if (record) yield mk('hoi', `Tới lá ${leaf[u]}: ${x} XOR ${leaf[u]} = ${res}. In ${res}.`, [{ target: `v:${u}`, role: 'ket-qua' }], { x, y: leaf[u], 'đáp án': res });
    }
  }
  path = [];
  return out.join('\n');
}

export function parseF20(text: string): ParseResult<F20Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  const q = Number(tok[0]);
  if (!Number.isInteger(q) || q < 1 || q > 100000) return { ok: false, error: `q = ${tok[0]}: đề cho 1 ≤ q ≤ 10^5.` };
  if (tok.length !== 1 + 2 * q) return { ok: false, error: `Cần đúng ${q} thao tác, mỗi thao tác "t x".` };
  const ops: F20Op[] = [];
  for (let k = 0; k < q; k++) {
    const t = Number(tok[1 + 2 * k]);
    const x = Number(tok[2 + 2 * k]);
    if (t !== 1 && t !== 2) return { ok: false, error: `Thao tác ${k + 1}: loại ${tok[1 + 2 * k]} không có (chỉ 1 hoặc 2).` };
    if (!Number.isInteger(x) || x < 0 || x >= 2 ** FULL) return { ok: false, error: `Thao tác ${k + 1}: x = ${tok[2 + 2 * k]} phải là số nguyên trong [0, 2^30).` };
    ops.push({ t, x });
  }
  if (!ops.some((o) => o.t === 2)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { ops } };
}

export function* traceF20(input: F20Input): Generator<Step<F20State>, string, void> {
  const mx = Math.max(...input.ops.map((o) => o.x));
  if (input.ops.length > LIMIT_Q || mx > LIMIT_X) {
    const res = runToEnd(run(input, false, FULL));
    yield {
      anchor: 'hoi',
      state: { nxt: [], leaf: [], bits: 0, ops: [], cur: 0, bit: -1, path: [], res: 0, out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi q ≤ ${LIMIT_Q} và mọi x ≤ ${LIMIT_X}. Đã in kết quả.`,
    };
    return res;
  }
  // Các bit cao hơn bit lớn nhất đều bằng 0 ở mọi số: đi chung một nhánh, bỏ khỏi hình.
  const bits = Math.max(3, mx.toString(2).length);
  return yield* run(input, true, bits);
}

export const presetsF20: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '6\n2 5\n1 3\n1 10\n2 5\n1 12\n2 9' },
  { label: 'Năm số, ba câu hỏi', kind: 'thuong', text: '8\n1 8\n1 1\n1 6\n2 7\n1 13\n2 2\n1 4\n2 11' },
  { label: 'Hỏi đúng số đã có', kind: 'bien', text: '4\n1 6\n2 6\n1 6\n2 6' },
  { label: 'Kho rỗng', kind: 'bien', text: '3\n2 0\n1 0\n2 0' },
  { label: 'Cây đầy (mọi số 0..7)', kind: 'xau-nhat', text: '10\n1 0\n1 1\n1 2\n1 3\n1 4\n1 5\n1 6\n1 7\n2 5\n2 0' },
];

export const coreF20: SimCore<F20Input, F20State> = {
  inputHelp: 'Dòng đầu q (≤ 10^5); mỗi dòng sau "t x" với 0 ≤ x < 2^30: 1 thêm x vào kho, 2 in max(x XOR y) với y trong kho (kho rỗng in -1). Hình được vẽ khi q ≤ 10 và x ≤ 63.',
  parse: parseF20,
  presets: presetsF20,
  random: () => {
    const hi = randInt(0, 1) ? 15 : 31;
    const n = randInt(3, 6);
    const ops = Array.from({ length: n }, () => `1 ${randInt(0, hi)}`);
    ops.push(`2 ${randInt(0, hi)}`);
    ops.splice(randInt(1, n - 1), 0, `2 ${randInt(0, hi)}`);
    return `${ops.length}\n${ops.join('\n')}`;
  },
  trace: traceF20,
};

/** Giải trọn bài MAKHOA bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF20(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false, FULL))}\n`;
}
