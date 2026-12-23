// C11: Karatsuba trên đa thức hệ số. Mô phỏng dùng ngưỡng 1 chữ số để thấy cả cây; solve() dùng ngưỡng 32 như code.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C11Input {
  x: string;
  y: string;
}

export type Kind = 'goc' | 'z0' | 'z1' | 'z2' | 'p';

export interface KNode {
  id: number;
  parent: number;
  kind: Kind;
  a: string;
  b: string;
  res: string | null;
  status: 'dang' | 'xong';
}

export interface C11State {
  /** đa thức của lời gọi hiện tại, viết từ hàng cao xuống hàng thấp */
  a: number[];
  b: number[];
  k: number;
  nodes: KNode[];
  baseMuls: number;
  karatsuba: boolean;
}

type Poly = number[];
const DUMMY = { anchor: '', state: null as unknown as C11State, marks: [], vars: {}, counters: {}, message: '' } as Step<C11State>;

export function parseC11(text: string): ParseResult<C11Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length !== 2) return { ok: false, error: 'Nhập hai số nguyên không âm, cách nhau bởi dấu cách hoặc xuống dòng.' };
  for (const t of tok) {
    if (!/^\d+$/.test(t)) return { ok: false, error: `"${t.slice(0, 20)}" không phải số nguyên không âm.` };
    if (t.length > 10000) return { ok: false, error: `Số có ${t.length} chữ số: đề cho tối đa 10^4 chữ số.` };
    if (t.length > 1 && t[0] === '0') return { ok: false, error: `"${t.slice(0, 20)}" có chữ số 0 ở đầu.` };
  }
  return { ok: true, value: { x: tok[0], y: tok[1] } };
}

/** giá trị của đa thức (hệ số có thể > 9 hoặc âm) dưới dạng xâu thập phân */
function polyValue(p: Poly): string {
  let v = 0n;
  for (let i = p.length - 1; i >= 0; i--) v = v * 10n + BigInt(p[i]);
  return v.toString();
}

function naive(a: Poly, b: Poly): Poly {
  const c = new Array<number>(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) if (a[i]) for (let j = 0; j < b.length; j++) c[i + j] += a[i] * b[j];
  return c;
}

function* kara(x: Poly, y: Poly, useKara: boolean, threshold: number, record: boolean): Generator<Step<C11State>, { c: Poly; baseMuls: number; nodes: KNode[] }, void> {
  const nodes: KNode[] = [];
  let baseMuls = 0;
  let calls = 0;
  let asked = false;
  const mk = (anchor: string, message: string, a: Poly, b: Poly, k: number, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<C11State>> = {}): Step<C11State> =>
    record
      ? {
          anchor,
          state: { a: [...a].reverse(), b: [...b].reverse(), k, nodes: nodes.map((x) => ({ ...x })), baseMuls, karatsuba: useKara },
          marks,
          vars: { ...vars, 'phép nhân cơ sở': baseMuls },
          counters: { visit: calls },
          message,
          ...extra,
        }
      : DUMMY;

  const rec = function* (a: Poly, b: Poly, parent: number, kind: Kind): Generator<Step<C11State>, Poly, void> {
    calls++;
    const n = a.length;
    const id = nodes.length;
    if (record) nodes.push({ id, parent, kind, a: polyValue(a), b: polyValue(b), res: null, status: 'dang' });
    if (n <= threshold) {
      const c = naive(a, b);
      baseMuls += n * n;
      if (record) {
        nodes[id].res = polyValue(c);
        nodes[id].status = 'xong';
        yield mk('co-so', `Đủ nhỏ: nhân trực tiếp ${polyValue(a)} · ${polyValue(b)} = ${polyValue(c)}.`, a, b, 0, [{ target: `node:${id}`, role: 'ket-qua' }], { 'lời gọi': `${polyValue(a)}·${polyValue(b)}`, 'kết quả': polyValue(c) });
      }
      return c;
    }
    const k = Math.floor(n / 2);
    const a0 = a.slice(0, k);
    const a1 = a.slice(k);
    const b0 = b.slice(0, k);
    const b1 = b.slice(k);
    if (record)
      yield mk(
        'chia',
        `Tách theo 10^${k}: ${polyValue(a)} = ${polyValue(a1)}·10^${k} + ${polyValue(a0)}, ${polyValue(b)} = ${polyValue(b1)}·10^${k} + ${polyValue(b0)}. ${useKara ? 'Cần ba phép nhân con: z0 = a0·b0, z2 = a1·b1, z1 = (a0 + a1)(b0 + b1).' : 'Cách chia thường: bốn phép nhân con a0·b0, a0·b1, a1·b0, a1·b1.'}`,
        a,
        b,
        k,
        [{ target: `node:${id}`, role: 'dang-xet' }],
        { 'lời gọi': `${polyValue(a)}·${polyValue(b)}`, a1: polyValue(a1), a0: polyValue(a0), b1: polyValue(b1), b0: polyValue(b0) },
      );
    const c = new Array<number>(2 * n - 1).fill(0);
    if (!useKara) {
      const p00 = yield* rec(a0, b0, id, 'p');
      const p01 = yield* rec(a0.concat(new Array(n - 2 * k).fill(0)), b1, id, 'p');
      const p10 = yield* rec(a1, b0.concat(new Array(n - 2 * k).fill(0)), id, 'p');
      const p11 = yield* rec(a1, b1, id, 'p');
      p00.forEach((v, i) => (c[i] += v));
      p01.forEach((v, i) => (c[i + k] += v));
      p10.forEach((v, i) => (c[i + k] += v));
      p11.forEach((v, i) => (c[i + 2 * k] += v));
      if (record) {
        nodes[id].res = polyValue(c);
        nodes[id].status = 'xong';
        yield mk('gop', `Ghép bốn tích: a1b1·10^${2 * k} + (a0b1 + a1b0)·10^${k} + a0b0 = ${polyValue(c)}.`, a, b, k, [{ target: `node:${id}`, role: 'ket-qua' }], { 'lời gọi': `${polyValue(a)}·${polyValue(b)}`, 'kết quả': polyValue(c) });
      }
      return c;
    }
    const z0 = yield* rec(a0, b0, id, 'z0');
    const z2 = yield* rec(a1, b1, id, 'z2');
    const sa = [...a1];
    const sb = [...b1];
    for (let i = 0; i < k; i++) {
      sa[i] += a0[i];
      sb[i] += b0[i];
    }
    const z1 = yield* rec(sa, sb, id, 'z1');
    const z1raw = polyValue(z1);
    for (let i = 0; i < z0.length; i++) z1[i] -= z0[i];
    for (let i = 0; i < z2.length; i++) z1[i] -= z2[i];
    if (record) {
      const extra: Partial<Step<C11State>> = {};
      if (!asked) {
        asked = true;
        const want = polyValue(z1);
        const opts = [...new Set([want, z1raw, (BigInt(z1raw) - BigInt(polyValue(z0))).toString(), (BigInt(polyValue(a0)) * BigInt(polyValue(b0)) + BigInt(polyValue(a1)) * BigInt(polyValue(b1))).toString()])];
        extra.ask = {
          prompt: `(a0 + a1)(b0 + b1) = ${z1raw}, z0 = ${polyValue(z0)}, z2 = ${polyValue(z2)}. z1 = a0·b1 + a1·b0 bằng bao nhiêu?`,
          options: opts,
          answer: 0,
          explain: `(a0 + a1)(b0 + b1) = a0b0 + a0b1 + a1b0 + a1b1, nên a0b1 + a1b0 = ${z1raw} − ${polyValue(z0)} − ${polyValue(z2)} = ${want}.`,
        };
      }
      yield mk('tru', `z1 = (a0 + a1)(b0 + b1) − z0 − z2 = ${z1raw} − ${polyValue(z0)} − ${polyValue(z2)} = ${polyValue(z1)} (chính là a0·b1 + a1·b0, không cần nhân riêng).`, a, b, k, [{ target: `node:${id}`, role: 'dang-xet' }], { 'lời gọi': `${polyValue(a)}·${polyValue(b)}`, z0: polyValue(z0), z1: polyValue(z1), z2: polyValue(z2) }, extra);
    }
    z0.forEach((v, i) => (c[i] += v));
    z1.forEach((v, i) => (c[i + k] += v));
    z2.forEach((v, i) => (c[i + 2 * k] += v));
    if (record) {
      nodes[id].res = polyValue(c);
      nodes[id].status = 'xong';
      yield mk('gop', `Ghép: z2·10^${2 * k} + z1·10^${k} + z0 = ${polyValue(z2)}·10^${2 * k} + ${polyValue(z1)}·10^${k} + ${polyValue(z0)} = ${polyValue(c)}.`, a, b, k, [{ target: `node:${id}`, role: 'ket-qua' }], { 'lời gọi': `${polyValue(a)}·${polyValue(b)}`, z0: polyValue(z0), z1: polyValue(z1), z2: polyValue(z2), 'kết quả': polyValue(c) });
    }
    return c;
  };

  const c = yield* rec(x, y, -1, 'goc');
  return { c, baseMuls, nodes };
}

function toPolys(input: C11Input): [Poly, Poly] {
  const n = Math.max(input.x.length, input.y.length);
  const conv = (s: string) => {
    const p = new Array<number>(n).fill(0);
    for (let i = 0; i < s.length; i++) p[i] = s.charCodeAt(s.length - 1 - i) - 48;
    return p;
  };
  return [conv(input.x), conv(input.y)];
}

function carry(c: Poly): string {
  const digits: number[] = [];
  let cr = 0;
  for (let i = 0; i < c.length || cr; i++) {
    const cur = cr + (i < c.length ? c[i] : 0);
    digits.push(((cur % 10) + 10) % 10);
    cr = Math.floor(cur / 10);
  }
  while (digits.length > 1 && digits[digits.length - 1] === 0) digits.pop();
  return digits.reverse().join('');
}

/** số phép nhân một chữ số khi chia tới ngưỡng 1 */
function countBase(n: number, useKara: boolean): number {
  if (n <= 1) return 1;
  const k = Math.floor(n / 2);
  // z0 (hoặc a0·b0) có độ dài k, ba lời gọi còn lại độ dài n − k
  return countBase(k, useKara) + (useKara ? 2 : 3) * countBase(n - k, useKara);
}

const LIMIT = { kara: 4, bon: 4 };

export function* traceC11(input: C11Input, opts: Record<string, string>): Generator<Step<C11State>, string, void> {
  const useKara = opts.mode !== 'bon';
  const [a, b] = toPolys(input);
  const n = a.length;
  const lim = useKara ? LIMIT.kara : LIMIT.bon;
  if (n > lim) {
    const res = runToEnd(kara(a, b, true, 32, false));
    const out = carry(res.c);
    yield {
      anchor: 'in-kq',
      state: { a: [], b: [], k: 0, nodes: [], baseMuls: 0, karatsuba: useKara },
      marks: [],
      vars: { 'số chữ số': n, 'nhân 1 chữ số (Karatsuba)': countBase(n, true), 'nhân 1 chữ số (4 phép con)': countBase(n, false) },
      counters: {},
      message: `Cây được vẽ tới ${lim} chữ số. Với ${n} chữ số, chia tới 1 chữ số thì Karatsuba cần ${countBase(n, true)} phép nhân một chữ số, cách chia bốn phần cần ${countBase(n, false)}. Kết quả có ${out.length} chữ số.`,
    };
    return out;
  }
  const res = yield* kara(a, b, useKara, 1, true);
  const out = carry(res.c);
  yield {
    anchor: 'nho',
    state: { a: [...a].reverse(), b: [...b].reverse(), k: 0, nodes: res.nodes, baseMuls: res.baseMuls, karatsuba: useKara },
    marks: [],
    vars: { 'hệ số': `[${[...res.c].reverse().join(', ')}]`, 'kết quả': out, 'phép nhân cơ sở': res.baseMuls },
    counters: {},
    message: `Hệ số (từ hàng cao): ${[...res.c].reverse().join(', ')}. Xử lý nhớ từ hàng đơn vị lên: ${out}. Tổng cộng ${res.baseMuls} phép nhân một chữ số (${useKara ? 'cách chia bốn phần cần ' + countBase(n, false) : 'Karatsuba cần ' + countBase(n, true)}).`,
  };
  return out;
}

export const presetsC11: Preset[] = [
  { label: '1234 × 5678', kind: 'thuong', text: '1234 5678', options: { mode: 'kara' } },
  { label: 'Cùng số, chia bốn phần', kind: 'thuong', text: '1234 5678', options: { mode: 'bon' } },
  { label: 'Độ dài khác nhau', kind: 'thuong', text: '97 123456', options: { mode: 'kara' } },
  { label: 'Nhân với 0', kind: 'bien', text: '0 4096', options: { mode: 'kara' } },
  { label: '9999 × 9999 (nhớ nhiều)', kind: 'xau-nhat', text: '9999 9999', options: { mode: 'kara' } },
  { label: 'Hai số 12 chữ số', kind: 'xau-nhat', text: '123456789012 987654321098', options: { mode: 'kara' } },
];

export const coreC11: SimCore<C11Input, C11State> = {
  inputHelp: 'Hai số nguyên không âm, mỗi số tối đa 10^4 chữ số. Cây được vẽ khi số dài nhất có ≤ 4 chữ số; dài hơn thì chỉ so số phép nhân.',
  parse: parseC11,
  presets: presetsC11,
  options: [
    {
      id: 'mode',
      label: 'Cách chia',
      choices: [
        { value: 'kara', label: 'Karatsuba, 3 phép con (như code)' },
        { value: 'bon', label: 'Chia thường, 4 phép con' },
      ],
    },
  ],
  random: () => {
    const len = () => randInt(2, 4);
    const num = (l: number) => String(randInt(1, 9)) + Array.from({ length: l - 1 }, () => randInt(0, 9)).join('');
    return `${num(len())} ${num(len())}`;
  },
  trace: traceC11,
};

/** Giải trọn bài NHANLON bằng chính generator ở trên (record = false, ngưỡng 32 như code). */
export function solve(text: string): string {
  const p = parseC11(text);
  if (!p.ok) throw new Error(p.error);
  const [a, b] = toPolys(p.value);
  return carry(runToEnd(kara(a, b, true, 32, false)).c) + '\n';
}
