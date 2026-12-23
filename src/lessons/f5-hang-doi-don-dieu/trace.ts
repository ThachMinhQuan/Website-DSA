// F5: min, max trên mọi cửa sổ độ dài k bằng hai hàng đợi đơn điệu.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F5Input {
  k: number;
  a: number[];
}

export interface F5State {
  k: number;
  a: number[];
  i: number;
  mn: number[];
  mx: number[];
  lo: number[];
  hi: number[];
  /** Chỉ số vừa bị bỏ khỏi deque min / max ở bước này. */
  outMn: number[];
  outMx: number[];
}

const DUMMY = { anchor: '', state: null as unknown as F5State, marks: [], vars: {}, counters: {}, message: '' } as Step<F5State>;

export function parseF5(text: string): ParseResult<F5Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n k.' };
  if (!tok.every((t) => /^-?\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên.' };
  const n = Number(tok[0]);
  const k = Number(tok[1]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (k < 1 || k > n) return { ok: false, error: `k = ${k}: đề cho 1 ≤ k ≤ n.` };
  if (tok.length !== n + 2) return { ok: false, error: `Cần đúng ${n} số a_i, đang có ${tok.length - 2}.` };
  const a = tok.slice(2).map(Number);
  const bad = a.findIndex((x) => Math.abs(x) > 1e9);
  if (bad >= 0) return { ok: false, error: `a_${bad + 1} = ${a[bad]}: đề cho |a_i| ≤ 10^9.` };
  return { ok: true, value: { k, a } };
}

function* windows(input: F5Input, record: boolean): Generator<Step<F5State>, string, void> {
  const { k, a } = input;
  const n = a.length;
  // deque bằng mảng + con trỏ đầu
  const mn = new Int32Array(n);
  const mx = new Int32Array(n);
  let h1 = 0;
  let t1 = 0;
  let h2 = 0;
  let t2 = 0;
  const lo: number[] = [];
  const hi: number[] = [];
  let i = -1;
  let outMn: number[] = [];
  let outMx: number[] = [];
  let asked = false;
  const show = (q: Int32Array, h: number, t: number) => Array.from(q.subarray(h, t));
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<F5State>> = {}): Step<F5State> =>
    record
      ? {
          anchor,
          state: { k, a, i, mn: show(mn, h1, t1), mx: show(mx, h2, t2), lo: [...lo], hi: [...hi], outMn, outMx },
          marks,
          vars: { i: i + 1, 'cửa sổ': `${Math.max(1, i - k + 2)}..${i + 1}`, 'deque min': show(mn, h1, t1).map((t) => a[t]).join(' '), 'deque max': show(mx, h2, t2).map((t) => a[t]).join(' ') },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (i = 0; i < n; i++) {
    const x = a[i];
    outMn = [];
    while (t1 > h1 && a[mn[t1 - 1]] >= x) {
      if (record) outMn.push(mn[t1 - 1]);
      t1--;
    }
    mn[t1++] = i;
    if (record)
      yield mk(
        'bo-min',
        outMn.length
          ? `Deque min: ${outMn.map((t) => `a[${t + 1}] = ${a[t]}`).join(', ')} ≥ ${x} là vô ích (cũ hơn mà không nhỏ hơn a[${i + 1}]): bỏ ở cuối, rồi thêm ${i + 1}.`
          : `Deque min: cuối deque nhỏ hơn ${x}, không bỏ gì; thêm ${i + 1} vào cuối.`,
        [{ target: `a:${i}`, role: 'dang-xet' }],
      );
    outMn = [];
    outMx = [];
    while (t2 > h2 && a[mx[t2 - 1]] <= x) {
      if (record) outMx.push(mx[t2 - 1]);
      t2--;
    }
    mx[t2++] = i;
    if (record)
      yield mk(
        'bo-max',
        outMx.length
          ? `Deque max: ${outMx.map((t) => `a[${t + 1}] = ${a[t]}`).join(', ')} ≤ ${x} là vô ích: bỏ ở cuối, rồi thêm ${i + 1}.`
          : `Deque max: cuối deque lớn hơn ${x}, không bỏ gì; thêm ${i + 1} vào cuối.`,
        [{ target: `a:${i}`, role: 'dang-xet' }],
      );
    outMx = [];
    if (mn[h1] <= i - k) {
      if (record) outMn = [mn[h1]];
      h1++;
    }
    if (mx[h2] <= i - k) {
      if (record) outMx = [mx[h2]];
      h2++;
    }
    if (record) {
      const gone = [...outMn, ...outMx];
      yield mk(
        'het-han',
        i < k - 1
          ? `Cửa sổ chưa đủ ${k} phần tử, chưa có gì hết hạn.`
          : gone.length
            ? `Cửa sổ giờ là ${i - k + 2}..${i + 1}. Đầu deque ${outMn.length ? `min (vị trí ${outMn[0] + 1})` : ''}${outMn.length && outMx.length ? ' và ' : ''}${outMx.length ? `max (vị trí ${outMx[0] + 1})` : ''} đã ra khỏi cửa sổ: bỏ ở đầu.`
            : `Cửa sổ giờ là ${i - k + 2}..${i + 1}. Hai đầu deque vẫn trong cửa sổ.`,
        gone.map((t) => ({ target: `a:${t}`, role: 'loai' as const })),
      );
    }
    outMn = [];
    outMx = [];
    if (i >= k - 1) {
      const vMin = a[mn[h1]];
      const vMax = a[mx[h2]];
      if (record) {
        const extra: Partial<Step<F5State>> = {};
        if (!asked && t2 - h2 >= 2) {
          asked = true;
          extra.ask = {
            prompt: `Deque max (từ đầu) chứa các giá trị ${show(mx, h2, t2).map((t) => a[t]).join(', ')}. Max của cửa sổ ${i - k + 2}..${i + 1} là?`,
            ...choices(vMax, [a[mx[t2 - 1]], a[i], vMin].filter((v, j, arr) => v !== vMax && arr.indexOf(v) === j)),
            explain: 'Deque max giảm dần từ đầu, và chỉ chứa phần tử trong cửa sổ: đầu deque là max.',
          };
        }
        lo.push(vMin);
        hi.push(vMax);
        yield mk('ghi', `Cửa sổ ${i - k + 2}..${i + 1}: min = đầu deque min = ${vMin}, max = đầu deque max = ${vMax}.`, [
          { target: `a:${mn[h1]}`, role: 'ket-qua' },
          { target: `a:${mx[h2]}`, role: 'ket-qua' },
        ], extra);
      } else {
        lo.push(vMin);
        hi.push(vMax);
      }
    }
  }
  i = n - 1;
  if (record) yield mk('in-kq', `In ${lo.length} giá trị min trên dòng 1 và ${hi.length} giá trị max trên dòng 2.`, []);
  return `${lo.join(' ')}\n${hi.join(' ')}`;
}

export const LIMIT_N = 14;

export function* traceF5(input: F5Input): Generator<Step<F5State>, string, void> {
  if (input.a.length > LIMIT_N) {
    const res = runToEnd(windows(input, false));
    yield {
      anchor: 'in-kq',
      state: { k: 0, a: [], i: -1, mn: [], mx: [], lo: [], hi: [], outMn: [], outMx: [] },
      marks: [],
      vars: { 'số cửa sổ': input.a.length - input.k + 1 },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N}. Đã tính ${input.a.length - input.k + 1} cửa sổ.`,
    };
    return res;
  }
  return yield* windows(input, true);
}

export const presetsF5: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '8 3\n1 3 -1 -3 5 3 6 7' },
  { label: 'Lên xuống', kind: 'thuong', text: '10 4\n4 2 12 3 8 1 9 7 6 5' },
  { label: 'k = 1', kind: 'bien', text: '4 1\n5 -2 7 0' },
  { label: 'k = n', kind: 'bien', text: '5 5\n3 1 4 1 5' },
  { label: 'Giảm dần', kind: 'xau-nhat', text: '9 3\n9 8 7 6 5 4 3 2 1' },
];

export const coreF5: SimCore<F5Input, F5State> = {
  inputHelp: 'Dòng đầu n k (1 ≤ k ≤ n ≤ 2·10^5), dòng sau n số |a_i| ≤ 10^9. Hình được vẽ khi n ≤ 14.',
  parse: parseF5,
  presets: presetsF5,
  random: () => {
    const n = randInt(7, 12);
    return `${n} ${randInt(2, 4)}\n${Array.from({ length: n }, () => randInt(-9, 9)).join(' ')}`;
  },
  trace: traceF5,
};

/** Giải trọn bài CUASO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF5(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(windows(p.value, false))}\n`;
}
