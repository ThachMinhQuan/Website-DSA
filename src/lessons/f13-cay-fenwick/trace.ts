// F13: cây Fenwick, dựng O(n), cộng một ô, tổng đoạn = prefix(r) - prefix(l - 1).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F13Op {
  t: number;
  u: number;
  v: number;
}

export interface F13Input {
  a: number[];
  ops: F13Op[];
}

export interface F13State {
  /** Mảng gốc hiện tại (đánh số từ 1, a[0] bỏ). */
  a: number[];
  bit: number[];
  ops: F13Op[];
  cur: number;
  out: string[];
  /** Tổng đang cộng dồn trong lần hỏi (chuỗi để giữ chính xác). */
  acc: string;
}

export const LIMIT_N = 16;
export const LIMIT_Q = 8;

const DUMMY = { anchor: '', state: null as unknown as F13State, marks: [], vars: {}, counters: {}, message: '' } as Step<F13State>;

const low = (i: number) => i & -i;

function* run(input: F13Input, record: boolean): Generator<Step<F13State>, string, void> {
  const n = input.a.length;
  const { ops } = input;
  // |tổng| ≤ (n + q)·10^9 = 2·10^14 < 2^53: số thực double vẫn chính xác
  const a = [0, ...input.a];
  const bit = a.slice();
  const out: string[] = [];
  let cur = -1;
  let acc = '';
  let asked = false;
  const counters = { visit: 0, assign: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F13State>> = {}): Step<F13State> =>
    record
      ? {
          anchor,
          state: { a: [...a], bit: [...bit], ops, cur, out: [...out], acc },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  for (let i = 1; i <= n; i++) {
    const p = i + low(i);
    if (p <= n) {
      bit[p] += bit[i];
      counters.assign++;
      if (record) yield mk('dung', `bit[${i}] đã đủ (đoạn ${i - low(i) + 1}..${i}). Cộng nó vào ô cha ${i} + ${low(i)} = ${p}: bit[${p}] = ${bit[p]}.`, [{ target: `b:${i}`, role: 'so-sanh' }, { target: `b:${p}`, role: 'ket-qua' }], { i, 'cha': p });
    } else if (record) yield mk('dung', `bit[${i}] đã đủ (đoạn ${i - low(i) + 1}..${i}). Ô cha ${p} > n nên dừng.`, [{ target: `b:${i}`, role: 'so-sanh' }], { i, 'cha': p });
  }
  // prefix có ghi bước
  function* prefix(r: number, sign: string): Generator<Step<F13State>, number, void> {
    let s = 0;
    for (let i = r; i > 0; i -= low(i)) {
      s += bit[i];
      counters.visit++;
      acc = `${sign}${s}`;
      if (record) yield mk('tong', `prefix(${r}): cộng bit[${i}] (đoạn ${i - low(i) + 1}..${i}) = ${bit[i]}, được ${s}. Đi xuống ${i} − ${low(i)} = ${i - low(i)}.`, [{ target: `b:${i}`, role: 'dang-xet' }], { i, 'lowbit': low(i), 'tổng': s });
    }
    return s;
  }
  for (cur = 0; cur < ops.length; cur++) {
    const { t, u, v } = ops[cur];
    acc = '';
    if (t === 1) {
      const x = v;
      a[u] += x;
      for (let i = u; i <= n; i += low(i)) {
        bit[i] += x;
        counters.assign++;
        if (record) {
          let extra: Partial<Step<F13State>> = {};
          const nx = i + low(i);
          if (!asked && nx <= n && low(i) > 1) {
            asked = true;
            extra = {
              ask: {
                prompt: `Vừa cộng ${v} vào bit[${i}]. Ô nào cần cộng tiếp?`,
                ...choices(String(nx), [String(i + 1), String(i - low(i) > 0 ? i - low(i) : i * 2 + 1)]),
                explain: `Ô tiếp theo chứa ${i} là ${i} + lowbit(${i}) = ${i} + ${low(i)} = ${nx}. Các ô ${i + 1}..${nx - 1} có đoạn ngắn hơn, không phủ tới ${u}.`,
              },
            };
          }
          yield mk('cong', `Cộng ${v} vào a[${u}]: bit[${i}] phủ đoạn ${i - low(i) + 1}..${i} có chứa ${u}, cộng thành ${bit[i]}. Đi lên ${i} + ${low(i)} = ${nx}.`, [{ target: `b:${i}`, role: 'ket-qua' }, { target: `a:${u}`, role: 'dang-xet' }], { i, 'lowbit': low(i) }, extra);
        }
      }
    } else {
      const sr = yield* prefix(v, '');
      const sl = yield* prefix(u - 1, `${sr} − `);
      const res = sr - sl;
      out.push(String(res));
      acc = '';
      if (record) yield mk('hoi', `Tổng ${u}..${v} = prefix(${v}) − prefix(${u - 1}) = ${sr} − ${sl} = ${res}.`, [], { l: u, r: v, 'tổng': res });
    }
  }
  return out.join('\n');
}

export function parseF13(text: string): ParseResult<F13Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n và q.' };
  if (!tok.every((t) => /^-?\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên.' };
  const n = Number(tok[0]);
  const q = Number(tok[1]);
  if (n < 1 || n > 100000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (q < 1 || q > 100000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^5.` };
  if (tok.length !== 2 + n + 3 * q) return { ok: false, error: `Cần ${n} số tiền rồi ${q} thao tác "t u v".` };
  const a = tok.slice(2, 2 + n).map(Number);
  if (a.some((x) => Math.abs(x) > 1e9)) return { ok: false, error: 'Số tiền ban đầu phải trong [−10^9, 10^9].' };
  const ops: F13Op[] = [];
  for (let k = 0; k < q; k++) {
    const t = Number(tok[2 + n + 3 * k]);
    const u = Number(tok[3 + n + 3 * k]);
    const v = Number(tok[4 + n + 3 * k]);
    if (t === 1) {
      if (u < 1 || u > n) return { ok: false, error: `Thao tác ${k + 1}: ô ${u} ngoài [1, ${n}].` };
      if (Math.abs(v) > 1e9) return { ok: false, error: `Thao tác ${k + 1}: x phải trong [−10^9, 10^9].` };
    } else if (t === 2) {
      if (u < 1 || v > n || u > v) return { ok: false, error: `Thao tác ${k + 1}: cần 1 ≤ l ≤ r ≤ ${n}.` };
    } else return { ok: false, error: `Thao tác ${k + 1}: loại ${t} không có (chỉ 1 hoặc 2).` };
    ops.push({ t, u, v });
  }
  if (!ops.some((o) => o.t === 2)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { a, ops } };
}

export function* traceF13(input: F13Input): Generator<Step<F13State>, string, void> {
  if (input.a.length > LIMIT_N || input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'hoi',
      state: { a: [], bit: [], ops: [], cur: 0, out: [], acc: '' },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF13: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '8 4\n3 1 4 1 5 9 2 6\n2 2 6\n1 4 10\n2 1 8\n2 4 4' },
  { label: 'Có tiền âm', kind: 'thuong', text: '6 4\n5 -2 7 -3 4 1\n2 1 6\n1 2 -5\n2 2 5\n2 3 3' },
  { label: 'Một ô', kind: 'bien', text: '1 3\n7\n2 1 1\n1 1 -7\n2 1 1' },
  { label: 'Cập nhật ô 1, n = 16', kind: 'xau-nhat', text: `16 3\n${Array.from({ length: 16 }, (_, k) => k + 1).join(' ')}\n1 1 100\n2 1 15\n2 2 16` },
  { label: 'Số lớn', kind: 'bien', text: '4 3\n1000000000 1000000000 1000000000 1000000000\n1 3 1000000000\n2 1 4\n2 3 3' },
];

export const coreF13: SimCore<F13Input, F13State> = {
  inputHelp: 'Dòng đầu n q (≤ 10^5); dòng hai n số tiền; mỗi dòng sau "1 i x" (cộng x vào ô i) hoặc "2 l r" (hỏi tổng). Có ít nhất một câu hỏi. Hình được vẽ khi n ≤ 16 và q ≤ 8.',
  parse: parseF13,
  presets: presetsF13,
  random: () => {
    const n = randInt(6, 14);
    const q = randInt(3, 6);
    const a = Array.from({ length: n }, () => randInt(-9, 20));
    const ops = Array.from({ length: q }, (_, k) => {
      if (k < q - 1 && randInt(0, 1)) return `1 ${randInt(1, n)} ${randInt(-9, 9)}`;
      const l = randInt(1, n);
      return `2 ${l} ${randInt(l, n)}`;
    });
    return `${n} ${q}\n${a.join(' ')}\n${ops.join('\n')}`;
  },
  trace: traceF13,
};

/** Giải trọn bài QUYLOP bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF13(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
