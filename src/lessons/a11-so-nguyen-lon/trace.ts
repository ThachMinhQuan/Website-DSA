// A11: đặt tính theo cột trên xâu chữ số. Cộng/trừ đi từ hàng đơn vị sang trái với ô nhớ/mượn,
// nhân cộng dồn mọi tích a_i·b_j vào cột i + j rồi xử lý nhớ một lượt, chia số nhỏ đi từ trái sang phải.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Op = '+' | '-' | '*' | '/';

export interface A11Input {
  a: string;
  op: Op;
  b: string;
}

export interface A11State {
  op: Op;
  /** hai toán hạng theo thứ tự tính (phép trừ có thể đã đổi chỗ) */
  a: string;
  b: string;
  neg: boolean;
  /** theo vị trí k tính từ hàng đơn vị: ô nhớ hoặc mượn ghi phía trên cột k */
  top: string[];
  /** theo vị trí k: chữ số kết quả (cộng, trừ) hoặc c[k] (nhân) */
  res: string[];
  q: string;
  r: number;
  k: number;
  i: number;
  j: number;
  phase: 'so-sanh' | 'tinh' | 'nho' | 'xong';
  out: string | null;
}

const MAX_LEN = 30;
const MAX_MUL = 12;

export function parseA11(text: string): ParseResult<A11Input> {
  const t = text.trim().split(/\s+/).filter(Boolean);
  if (t.length !== 3) return { ok: false, error: `Cần đúng một dòng "A phép B" (ví dụ 999 + 1), đang có ${t.length} phần.` };
  const [a, op, b] = t;
  if (!['+', '-', '*', '/'].includes(op)) return { ok: false, error: `Phép "${op}" không hợp lệ: chỉ nhận + - * /.` };
  for (const [name, v] of [['A', a], ['B', b]] as const) {
    if (!/^\d+$/.test(v)) return { ok: false, error: `${name} = "${v}" không phải số nguyên không âm (chỉ gồm chữ số).` };
    if (v.length > 1 && v[0] === '0') return { ok: false, error: `${name} = ${v} có chữ số 0 ở đầu. Đề bài cho số không có 0 thừa.` };
    if (v.length > MAX_LEN) return { ok: false, error: `${name} có ${v.length} chữ số: mô phỏng nhận tối đa ${MAX_LEN} chữ số.` };
  }
  if (op === '*' && (a.length > MAX_MUL || b.length > MAX_MUL)) return { ok: false, error: `Phép nhân trong mô phỏng nhận mỗi số tối đa ${MAX_MUL} chữ số để bảng vừa màn hình.` };
  if (op === '/') {
    const bv = Number(b);
    if (bv < 1 || bv > 1e9) return { ok: false, error: `B = ${b}: phép chia cần 1 ≤ B ≤ 10^9.` };
  }
  return { ok: true, value: { a, op: op as Op, b } };
}

const dig = (s: string, k: number) => (k < s.length ? s.charCodeAt(s.length - 1 - k) - 48 : 0);

function* compute(input: A11Input, record: boolean): Generator<Step<A11State>, string, void> {
  const { op } = input;
  let a = input.a;
  let b = input.b;
  let neg = false;
  const top: string[] = [];
  const res: string[] = [];
  let q = '';
  let r = 0;
  let k = -1;
  let i = -1;
  let j = -1;
  let phase: A11State['phase'] = 'tinh';
  let out: string | null = null;
  let compare = 0;
  let assign = 0;
  const DUMMY = { anchor: '', state: null as unknown as A11State, marks: [], vars: {}, counters: {}, message: '' } as Step<A11State>;
  const mk = (anchor: string, vars: Record<string, string | number>, message: string, extra: Partial<Step<A11State>> = {}): Step<A11State> =>
    record
      ? {
          anchor,
          state: { op, a, b, neg, top: [...top], res: [...res], q, r, k, i, j, phase, out },
          marks: [],
          vars,
          counters: { compare, assign },
          message,
          ...extra,
        }
      : DUMMY;

  if (op === '+') {
    let carry = 0;
    for (k = 0; k < a.length || k < b.length || carry; k++) {
      compare++;
      yield mk('cong-vong', { k, nhớ: carry }, `Cột ${k} (hàng 10^${k}): ${k < a.length || k < b.length ? 'còn chữ số' : 'hết chữ số nhưng còn nhớ'}.`);
      const s = carry + dig(a, k) + dig(b, k);
      yield mk('cong-tinh', { k, nhớ: carry, s }, `s = ${carry} (nhớ) + ${dig(a, k)} + ${dig(b, k)} = ${s}.`);
      res[k] = String(s % 10);
      assign++;
      yield mk('cong-ghi', { k, nhớ: carry, s }, `Ghi ${s % 10} ở cột ${k}.`, {
        ask: { prompt: `Tổng cột ${k} là s = ${s}. Ghi xuống chữ số nào?`, ...choices(s % 10, [s, Math.floor(s / 10), (s + 1) % 10]), explain: `Ghi s mod 10 = ${s % 10}.` },
      });
      carry = Math.floor(s / 10);
      if (carry) top[k + 1] = String(carry);
      assign++;
      yield mk('cong-nho', { k, nhớ: carry, s }, carry ? `Nhớ ${carry} sang cột ${k + 1}.` : 'Không nhớ.');
    }
    out = res.slice().reverse().join('');
    k = -1;
    phase = 'xong';
    yield mk('cong-dao', { k: '–', nhớ: carry }, `Các chữ số được ghi từ hàng đơn vị nên phải đảo xâu: ${out}.`);
    return out;
  }

  if (op === '-') {
    compare++;
    phase = 'so-sanh';
    const swap = a.length !== b.length ? a.length < b.length : a < b;
    yield mk(
      'so-sanh',
      { k: '–', mượn: 0 },
      a.length !== b.length
        ? `A có ${a.length} chữ số, B có ${b.length}: số nhiều chữ số hơn lớn hơn. ${swap ? 'A < B' : 'A ≥ B'}.`
        : `Cùng ${a.length} chữ số: so như xâu từ trái sang. ${swap ? 'A < B' : 'A ≥ B'}.`,
    );
    if (swap) {
      [a, b] = [b, a];
      neg = true;
    }
    phase = 'tinh';
    yield mk('main-tru', { k: '–', mượn: 0 }, swap ? `A < B: tính B − A rồi thêm dấu trừ.` : 'A ≥ B: tính A − B trực tiếp.');
    let borrow = 0;
    for (k = 0; k < a.length; k++) {
      compare++;
      yield mk('tru-vong', { k, mượn: borrow }, `Cột ${k}.`);
      const d = dig(a, k) - borrow - dig(b, k);
      yield mk('tru-tinh', { k, mượn: borrow, d }, `d = ${dig(a, k)} − ${borrow} (mượn) − ${dig(b, k)} = ${d}.`);
      borrow = d < 0 ? 1 : 0;
      if (borrow) top[k + 1] = '-1';
      assign++;
      yield mk('tru-muon', { k, mượn: borrow, d }, borrow ? `d < 0: mượn 1 ở cột ${k + 1}, cột này được cộng thêm 10.` : 'd ≥ 0: không mượn.');
      res[k] = String(d + 10 * borrow);
      assign++;
      yield mk('tru-ghi', { k, mượn: borrow, d }, `Ghi ${d + 10 * borrow}.`, {
        ask: { prompt: `d = ${d}. Ghi xuống chữ số nào ở cột ${k}?`, ...choices(d + 10 * borrow, [Math.abs(d), d + 10 * (1 - borrow), 0].filter((v) => v >= 0)), explain: d < 0 ? `d âm nên ghi d + 10 = ${d + 10}.` : `d không âm, ghi ${d}.` },
      });
    }
    let len = res.length;
    while (len > 1 && res[len - 1] === '0') len--;
    const body = res.slice(0, len).reverse().join('');
    out = (neg ? '-' : '') + body;
    k = -1;
    phase = 'xong';
    yield mk('tru-xoa0', { k: '–', mượn: borrow }, `${len < res.length ? `Bỏ ${res.length - len} chữ số 0 ở đầu. ` : ''}Kết quả: ${out}.`);
    return out;
  }

  if (op === '*') {
    const n = a.length;
    const m = b.length;
    for (let t = 0; t < n + m; t++) res[t] = '0';
    const c = new Array<number>(n + m).fill(0);
    for (i = 0; i < n; i++) {
      j = -1;
      yield mk('nhan-vong', { i, j: '–', 'a[i]': dig(a, i) }, `Lấy chữ số hàng 10^${i} của A: ${dig(a, i)}. Nhân với từng chữ số của B.`);
      for (j = 0; j < m; j++) {
        const before = c[i + j];
        c[i + j] += dig(a, i) * dig(b, j);
        res[i + j] = String(c[i + j]);
        assign++;
        yield mk('nhan-cong', { i, j, 'a[i]': dig(a, i), 'b[j]': dig(b, j), 'c[i+j]': c[i + j] }, `c[${i + j}] += ${dig(a, i)} · ${dig(b, j)}: ${before} → ${c[i + j]}. Tích của hàng 10^${i} và 10^${j} nằm ở hàng 10^${i + j}.`, {
          ask: { prompt: `c[${i + j}] = ${before}, a[${i}] = ${dig(a, i)}, b[${j}] = ${dig(b, j)}. c[${i + j}] mới?`, ...choices(c[i + j], [before + dig(a, i) + dig(b, j), dig(a, i) * dig(b, j), c[i + j] % 10]), explain: `${before} + ${dig(a, i)}·${dig(b, j)} = ${c[i + j]}.` },
        });
      }
    }
    i = -1;
    j = -1;
    phase = 'nho';
    for (k = 0; k + 1 < n + m; k++) {
      const carry = Math.floor(c[k] / 10);
      const old = c[k];
      c[k + 1] += carry;
      c[k] %= 10;
      res[k] = String(c[k]);
      res[k + 1] = String(c[k + 1]);
      if (carry) top[k + 1] = String(carry);
      assign += 2;
      yield mk('nhan-nho', { k, 'c[k]': c[k], nhớ: carry }, carry ? `c[${k}] = ${old}: giữ ${c[k]}, nhớ ${carry} sang c[${k + 1}] = ${c[k + 1]}.` : `c[${k}] = ${old} < 10: không nhớ.`);
    }
    k = -1;
    phase = 'xong';
    let len = n + m;
    while (len > 1 && c[len - 1] === 0) len--;
    out = c.slice(0, len).reverse().join('');
    yield mk('nhan-xoa0', { k: '–' }, `${len < n + m ? `Bỏ ${n + m - len} chữ số 0 ở đầu. ` : ''}Kết quả: ${out}.`);
    return out;
  }

  // chia cho số nhỏ
  const bv = Number(b);
  for (k = 0; k < a.length; k++) {
    compare++;
    const d = a.charCodeAt(k) - 48;
    yield mk('chia-vong', { 'vị trí': k, r }, `Hạ chữ số thứ ${k + 1} từ trái: ${d}.`);
    const old = r;
    r = r * 10 + d;
    assign++;
    yield mk('chia-ha', { 'vị trí': k, r }, `r = ${old} · 10 + ${d} = ${r}.`);
    const qd = Math.floor(r / bv);
    q += String(qd);
    assign++;
    yield mk('chia-thuong', { 'vị trí': k, r }, `${r} / ${bv} = ${qd}: ghi ${qd} vào thương.`, {
      ask: { prompt: `r = ${r}, B = ${bv}. Chữ số tiếp theo của thương?`, ...choices(qd, [qd + 1, Math.max(0, qd - 1), r % 10]), explain: `⌊${r} / ${bv}⌋ = ${qd}. Luôn nhỏ hơn 10 vì r cũ < B.` },
    });
    r %= bv;
    assign++;
    yield mk('chia-du', { 'vị trí': k, r }, `r = ${old * 10 + d} mod ${bv} = ${r}.`);
  }
  k = -1;
  phase = 'xong';
  const stripped = q.replace(/^0+/, '') || '0';
  out = `${stripped} ${r}`;
  yield mk('chia-xoa0', { 'vị trí': '–', r }, `${stripped.length < q.length ? `Bỏ ${q.length - stripped.length} chữ số 0 ở đầu thương. ` : ''}Thương ${stripped}, dư ${r}.`);
  return out;
}

export function* traceA11(input: A11Input): Generator<Step<A11State>, string, void> {
  return yield* compute(input, true);
}

export const presetsA11: Preset[] = [
  { label: '4789 + 356', kind: 'thuong', text: '4789 + 356' },
  { label: '5203 - 1748', kind: 'thuong', text: '5203 - 1748' },
  { label: '327 * 46', kind: 'thuong', text: '327 * 46' },
  { label: '98765 / 7', kind: 'thuong', text: '98765 / 7' },
  { label: '999 + 1: nhớ dây chuyền', kind: 'bien', text: '999 + 1' },
  { label: '100000 - 1: mượn dây chuyền', kind: 'bien', text: '100000 - 1' },
  { label: '12 - 345: kết quả âm', kind: 'bien', text: '12 - 345' },
  { label: '999999999999 * 999999999999', kind: 'xau-nhat', text: '999999999999 * 999999999999' },
];

const rndNum = (len: number) => String(randInt(1, 9)) + Array.from({ length: len - 1 }, () => randInt(0, 9)).join('');

export const coreA11: SimCore<A11Input, A11State> = {
  inputHelp: `Một dòng "A phép B", phép là + - * hoặc /. A, B không âm, tối đa ${MAX_LEN} chữ số (phép nhân: ${MAX_MUL} chữ số), phép chia cần 1 ≤ B ≤ 10^9.\nCác cột được đánh số từ hàng đơn vị: cột 0 ở bên phải.`,
  parse: parseA11,
  presets: presetsA11,
  random: () => {
    const op = (['+', '-', '*', '/'] as const)[randInt(0, 3)];
    if (op === '*') return `${rndNum(randInt(2, 5))} * ${rndNum(randInt(2, 4))}`;
    if (op === '/') return `${rndNum(randInt(4, 10))} / ${randInt(2, 99)}`;
    return `${rndNum(randInt(3, 8))} ${op} ${rndNum(randInt(3, 8))}`;
  },
  trace: traceA11,
};

/** Giải trọn bài SOLON bằng generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const q = Number(t[0]);
  const out: string[] = [];
  for (let s = 0; s < q; s++) out.push(runToEnd(compute({ a: t[1 + 3 * s], op: t[2 + 3 * s] as Op, b: t[3 + 3 * s] }, false)));
  return out.join('\n') + '\n';
}
