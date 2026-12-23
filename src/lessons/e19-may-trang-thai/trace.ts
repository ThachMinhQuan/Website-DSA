// E19: QHĐ theo máy trạng thái (giữ, vừa bán, rảnh), mua bán cổ phiếu có ngày nghỉ sau khi bán.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E19Input {
  p: number[];
}

/** Các cạnh của sơ đồ trạng thái. */
export type E19Edge = 'mua' | 'giu' | 'ban' | 'cho' | 'nghi';

export interface E19State {
  p: number[];
  /** Giá trị cuối mỗi ngày, cột 0 là trước ngày đầu. null = âm vô cực. */
  hold: (number | null)[];
  sold: (number | null)[];
  rest: (number | null)[];
  day: number;
  /** Ô đang tính: 'hold' | 'sold' | 'rest'. */
  cell: string;
  used: E19Edge | '';
  other: E19Edge | '';
  plan: string[];
}

const DUMMY = { anchor: '', state: null as unknown as E19State, marks: [], vars: {}, counters: {}, message: '' } as Step<E19State>;

export function parseE19(text: string): ParseResult<E19Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng đầu cần số n.' };
  const nums = tok.map(Number);
  const bad = tok.findIndex((t, k) => !/^\d+$/.test(t) || !Number.isSafeInteger(nums[k]));
  if (bad >= 0) return { ok: false, error: `"${tok[bad]}" không phải số nguyên không âm.` };
  const n = nums[0];
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + n) return { ok: false, error: `Cần đúng ${n} giá ở dòng hai, đang có ${tok.length - 1}.` };
  const p = nums.slice(1);
  const big = p.findIndex((x) => x > 1e9);
  if (big >= 0) return { ok: false, error: `Giá ngày ${big + 1} = ${p[big]}: đề cho 0 ≤ p ≤ 10^9.` };
  return { ok: true, value: { p } };
}

const NEG = -Infinity;
const v = (x: number) => (x === NEG ? null : x);
const sh = (x: number) => (x === NEG ? '−∞' : String(x));

function* trade(input: E19Input, record: boolean): Generator<Step<E19State>, [number, number[], number[], number[]], void> {
  const { p } = input;
  const n = p.length;
  const H = [NEG];
  const S = [NEG];
  const R = [0];
  let hold = NEG;
  let sold = NEG;
  let rest = 0;
  let day = 0;
  let cell = '';
  let used: E19Edge | '' = '';
  let other: E19Edge | '' = '';
  let asked = false;
  // cột của ngày đang tính được điền dần: nh, ns, nr
  let nh: number | null = null;
  let ns: number | null = null;
  const mk = (anchor: string, message: string, extra: Partial<Step<E19State>> = {}): Step<E19State> => {
    if (!record) return DUMMY;
    const hold2 = H.map(v);
    const sold2 = S.map(v);
    const rest2 = R.map(v);
    if (day > H.length - 1) {
      hold2.push(nh === null ? null : v(nh));
      sold2.push(ns === null ? null : v(ns));
      rest2.push(null);
    }
    return {
      anchor,
      state: { p, hold: hold2, sold: sold2, rest: rest2, day, cell, used, other, plan: [] },
      marks: [],
      vars: { 'ngày': day, 'giá': p[day - 1], giữ: sh(hold), 'vừa bán': sh(sold), rảnh: sh(rest) },
      counters: {},
      message,
      ...extra,
    };
  };
  for (day = 1; day <= n; day++) {
    const price = p[day - 1];
    nh = null;
    ns = null;
    const buy = rest - price;
    const newHold = Math.max(hold, buy);
    cell = 'hold';
    used = buy > hold ? 'mua' : 'giu';
    other = used === 'mua' ? (hold === NEG ? '' : 'giu') : 'mua';
    const extra: Partial<Step<E19State>> = {};
    if (record && !asked && hold !== NEG) {
      asked = true;
      extra.ask = {
        prompt: `Ngày ${day}, giá ${price}. Hôm qua: giữ = ${sh(hold)}, rảnh = ${sh(rest)}. Giữ hôm nay = ?`,
        ...choices(newHold, [hold + price, buy === newHold ? hold : buy, rest].filter((x) => x !== newHold && Number.isFinite(x))),
        explain: `max(giữ tiếp ${sh(hold)}, rảnh rồi mua ${sh(rest)} − ${price} = ${sh(buy)}) = ${newHold}.`,
      };
    }
    nh = newHold;
    if (record) yield mk('mua', `Ngày ${day} (giá ${price}). Giữ = max(giữ tiếp ${sh(hold)}, rảnh hôm qua rồi mua: ${sh(rest)} − ${price} = ${sh(buy)}) = ${sh(newHold)}.`, extra);
    const newSold = hold + price;
    ns = newSold;
    cell = 'sold';
    used = hold === NEG ? '' : 'ban';
    other = '';
    if (record) yield mk('ban', hold === NEG ? `Hôm qua chưa giữ cổ phiếu nào nên hôm nay không thể bán: vừa bán = −∞.` : `Vừa bán = giữ hôm qua + giá = ${hold} + ${price} = ${newSold}.`);
    const newRest = Math.max(rest, sold);
    cell = 'rest';
    used = sold > rest ? 'nghi' : 'cho';
    other = used === 'nghi' ? 'cho' : sold === NEG ? '' : 'nghi';
    hold = newHold;
    sold = newSold;
    rest = newRest;
    H.push(hold);
    S.push(sold);
    R.push(rest);
    if (record) yield mk('nghi', `Rảnh = max(rảnh hôm qua ${sh(R[day - 1])}, hôm qua vừa bán nên nay nghỉ ${sh(S[day - 1])}) = ${sh(newRest)}.`);
  }
  return [Math.max(rest, sold), H, S, R];
}

/** Truy vết một kế hoạch mua bán tối ưu từ các bảng. */
function plan(p: number[], H: number[], S: number[], R: number[]): string[] {
  const n = p.length;
  const acts: string[] = [];
  let st: 'h' | 's' | 'r' = S[n] > R[n] ? 's' : 'r';
  for (let i = n; i >= 1; i--) {
    if (st === 'h') {
      if (H[i] === H[i - 1]) st = 'h';
      else {
        acts.push(`mua ngày ${i} (${p[i - 1]})`);
        st = 'r';
      }
    } else if (st === 's') {
      acts.push(`bán ngày ${i} (${p[i - 1]})`);
      st = 'h';
    } else if (R[i] === R[i - 1]) st = 'r';
    else st = 's';
  }
  return acts.reverse();
}

export const LIMIT = 10;

export function* traceE19(input: E19Input): Generator<Step<E19State>, string, void> {
  if (input.p.length > LIMIT) {
    const [res] = runToEnd(trade(input, false));
    yield {
      anchor: 'in-kq',
      state: { p: [], hold: [], sold: [], rest: [], day: 0, cell: '', used: '', other: '', plan: [] },
      marks: [],
      vars: { 'lãi': res },
      counters: {},
      message: `Bảng được vẽ khi n ≤ ${LIMIT}. Lãi lớn nhất: ${res}.`,
    };
    return String(res);
  }
  let last: E19State | null = null;
  const gen = trade(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const [res, H, S, R] = it.value;
  const acts = plan(input.p, H, S, R);
  yield {
    anchor: 'in-kq',
    state: { ...(last as E19State), cell: '', used: '', other: '', plan: acts },
    marks: [],
    vars: { 'lãi': res },
    counters: {},
    message: `Cuối cùng không nên còn giữ cổ phiếu: lãi = max(rảnh, vừa bán) = ${res}.${acts.length ? ` Một kế hoạch: ${acts.join(', ')}.` : ' Không giao dịch là tốt nhất.'}`,
  };
  return String(res);
}

export const presetsE19: Preset[] = [
  { label: '1 2 3 0 2', kind: 'thuong', text: '5\n1 2 3 0 2' },
  { label: 'Phải bỏ một lần bán', kind: 'thuong', text: '6\n1 4 2 7 1 5' },
  { label: 'Giá chỉ giảm', kind: 'bien', text: '5\n9 7 5 3 1' },
  { label: 'Một ngày', kind: 'bien', text: '1\n5' },
  { label: 'Lên xuống liên tục', kind: 'xau-nhat', text: '8\n1 5 1 5 1 5 1 5' },
];

export const coreE19: SimCore<E19Input, E19State> = {
  inputHelp: 'Dòng đầu n; dòng hai n giá. Bảng được vẽ khi n ≤ 10.',
  parse: parseE19,
  presets: presetsE19,
  random: () => {
    const n = randInt(5, 8);
    return `${n}\n${Array.from({ length: n }, () => randInt(1, 9)).join(' ')}`;
  },
  trace: traceE19,
};

/** Giải trọn bài COPHIEU2 bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE19(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(trade(p.value, false))[0]}\n`;
}
