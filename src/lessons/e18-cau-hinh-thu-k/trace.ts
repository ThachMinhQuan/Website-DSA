// E18: đếm xâu nhị phân không có "11" và tìm xâu thứ k bằng cách trừ dần số cấu hình của từng nhánh.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E18Input {
  n: number;
  k: bigint;
}

export interface E18Branch {
  /** Số xâu của nhánh '0' và nhánh '1' (null nếu nhánh bị cấm). */
  zero: string;
  one: string | null;
  pick: '0' | '1';
}

export interface E18State {
  n: number;
  c: string[];
  s: string;
  k: string;
  branches: E18Branch[];
  /** Toàn bộ cây quyết định (để bố cục không đổi giữa các bước). */
  full: E18Branch[];
  done: boolean;
}

const DUMMY = { anchor: '', state: null as unknown as E18State, marks: [], vars: {}, counters: {}, message: '' } as Step<E18State>;

export function parseE18(text: string): ParseResult<E18Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length !== 2) return { ok: false, error: 'Cần đúng hai số n k.' };
  if (!/^\d+$/.test(tok[0]) || !/^\d+$/.test(tok[1])) return { ok: false, error: 'n và k phải là số nguyên dương.' };
  const n = Number(tok[0]);
  const k = BigInt(tok[1]);
  if (n < 1 || n > 85) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 85.` };
  if (k < 1n || k > 10n ** 18n) return { ok: false, error: 'k phải trong 1..10^18.' };
  return { ok: true, value: { n, k } };
}

function* kth(input: E18Input, record: boolean): Generator<Step<E18State>, [bigint, string, E18Branch[]], void> {
  const { n } = input;
  let k = input.k;
  const c = new Array<bigint>(n + 1).fill(0n);
  const shown: string[] = [];
  let s = '';
  const branches: E18Branch[] = [];
  let asked = false;
  const mk = (anchor: string, message: string, extra: Partial<Step<E18State>> = {}): Step<E18State> =>
    record
      ? {
          anchor,
          state: { n, c: [...shown], s, k: String(k), branches: branches.map((b) => ({ ...b })), full: [], done: false },
          marks: [],
          vars: { k: String(k), 'xâu': s || '∅' },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  c[0] = 1n;
  shown.push('1');
  if (n >= 1) {
    c[1] = 2n;
    shown.push('2');
  }
  for (let m = 2; m <= n; m++) {
    c[m] = c[m - 1] + c[m - 2];
    shown.push(String(c[m]));
    if (record) yield mk('dem', `c[${m}] = c[${m - 1}] + c[${m - 2}] = ${c[m]}: xâu tốt dài ${m} bắt đầu bằng 0 (còn ${m - 1} chỗ tùy ý) hoặc bằng "10" (còn ${m - 2} chỗ).`);
  }
  if (k > c[n]) return [c[n], '-1', branches];
  let prevOne = false;
  for (let pos = 0; pos < n; pos++) {
    const zero = c[n - pos - 1];
    if (prevOne) {
      s += '0';
      prevOne = false;
      branches.push({ zero: String(zero), one: null, pick: '0' });
      if (record) yield mk('ep-0', `Vị trí ${pos + 1}: ngay trước là 1 nên bắt buộc đặt 0. k giữ nguyên ${k}.`);
      continue;
    }
    const one = pos + 1 < n ? c[n - pos - 2] : 1n;
    if (k <= zero) {
      s += '0';
      branches.push({ zero: String(zero), one: String(one), pick: '0' });
      if (record) yield mk('chon-0', `Vị trí ${pos + 1}: nhánh '0' có ${zero} xâu, k = ${k} ≤ ${zero} nên xâu cần tìm nằm trong nhánh này. Đặt 0.`);
    } else {
      const extra: Partial<Step<E18State>> = {};
      if (record && !asked) {
        asked = true;
        extra.ask = {
          prompt: `Vị trí ${pos + 1}: nhánh '0' có ${zero} xâu, k = ${k} > ${zero}. Đặt 1, và k mới (thứ tự trong nhánh '1') = ?`,
          ...choices(String(k - zero), [String(k), String(k - zero + 1n), String(zero)].filter((x) => x !== String(k - zero))),
          explain: `Bỏ qua cả ${zero} xâu của nhánh '0': ${k} − ${zero} = ${k - zero}.`,
        };
      }
      const old = k;
      k -= zero;
      s += '1';
      prevOne = true;
      branches.push({ zero: String(zero), one: String(one), pick: '1' });
      if (record) yield mk('chon-1', `Vị trí ${pos + 1}: nhánh '0' chỉ có ${zero} xâu mà k = ${old}. Bỏ qua cả nhánh: k = ${old} − ${zero} = ${k}, đặt 1.`, extra);
    }
  }
  return [c[n], s, branches];
}

export const LIMIT = 10;

export function* traceE18(input: E18Input): Generator<Step<E18State>, string, void> {
  if (input.n > LIMIT) {
    const [cnt, s] = runToEnd(kth(input, false));
    yield {
      anchor: 'in-kq',
      state: { n: 0, c: [], s: '', k: '', branches: [], full: [], done: true },
      marks: [],
      vars: {},
      counters: {},
      message: `Cây được vẽ khi n ≤ ${LIMIT}. Có ${cnt} xâu tốt; xâu thứ ${input.k}: ${s}.`,
    };
    return `${cnt}\n${s}`;
  }
  const full = runToEnd(kth(input, false))[2];
  let last: E18State | null = null;
  const gen = kth(input, true);
  let it = gen.next();
  while (!it.done) {
    last = { ...it.value.state, full };
    yield { ...it.value, state: last };
    it = gen.next();
  }
  const [cnt, s] = it.value;
  const c: string[] = [];
  {
    let a = 1n;
    let b = 2n;
    c.push('1');
    if (input.n >= 1) c.push('2');
    for (let m = 2; m <= input.n; m++) {
      [a, b] = [b, a + b];
      c.push(String(b));
    }
  }
  yield {
    anchor: 'in-kq',
    state: { ...(last ?? { n: input.n, c, s: '', k: String(input.k), branches: [], full, done: true }), c, done: true },
    marks: [],
    vars: { 'số xâu': String(cnt), 'xâu': s },
    counters: {},
    message: s === '-1' ? `Chỉ có ${cnt} xâu tốt, k = ${input.k} quá lớn: in ${cnt} rồi −1.` : `In ${cnt} và xâu thứ ${input.k}: ${s}.`,
  };
  return `${cnt}\n${s}`;
}

export const presetsE18: Preset[] = [
  { label: 'n = 4, k = 5', kind: 'thuong', text: '4 5' },
  { label: 'n = 6, k = 13', kind: 'thuong', text: '6 13' },
  { label: 'Xâu cuối cùng', kind: 'bien', text: '5 13' },
  { label: 'k quá lớn', kind: 'bien', text: '3 9' },
  { label: 'n = 10, k = 100', kind: 'xau-nhat', text: '10 100' },
];

export const coreE18: SimCore<E18Input, E18State> = {
  inputHelp: 'Một dòng n k (1 ≤ n ≤ 85, 1 ≤ k ≤ 10^18). Cây được vẽ khi n ≤ 10.',
  parse: parseE18,
  presets: presetsE18,
  random: () => {
    const n = randInt(4, 8);
    let a = 1;
    let b = 2;
    for (let m = 2; m <= n; m++) [a, b] = [b, a + b];
    return `${n} ${randInt(1, b)}`;
  },
  trace: traceE18,
};

/** Giải trọn bài THUK bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE18(text);
  if (!p.ok) throw new Error(p.error);
  const [cnt, s] = runToEnd(kth(p.value, false));
  return `${cnt}\n${s}\n`;
}
