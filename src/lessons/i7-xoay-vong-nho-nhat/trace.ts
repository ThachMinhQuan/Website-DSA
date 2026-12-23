// I7: hai ứng viên i, j so từng ký tự thứ k; bên lớn hơn bị loại cùng k vị trí sau nó, nhảy qua k + 1 ô.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface I7Input {
  s: string;
}

export interface I7State {
  s: string;
  i: number;
  j: number;
  k: number;
  /** Vị trí bắt đầu đã bị loại. */
  elim: boolean[];
  /** Kết quả so ở ô k: 'eq' (đã khớp k ô), 'gt' (bên i lớn hơn), 'lt' (bên j lớn hơn), '' chưa so. */
  cmp: '' | 'eq' | 'gt' | 'lt';
  /** Vị trí trả lời, −1 khi chưa xong. */
  ans: number;
}

export const LIMIT = 16;

export function parseI7(text: string): ParseResult<I7Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length !== 1) return { ok: false, error: `Cần đúng một xâu (đang có ${tok.length} phần).` };
  const s = tok[0];
  if (s.length > 200000) return { ok: false, error: `Xâu dài ${s.length}: đề cho 1..2·10^5 ký tự.` };
  const k = s.search(/[^a-z]/);
  if (k >= 0) return { ok: false, error: `Ký tự "${s[k]}" ở vị trí ${k + 1}: chỉ dùng chữ thường a–z.` };
  return { ok: true, value: { s } };
}

function* run(input: I7Input, record: boolean): Generator<Step<I7State>, string, void> {
  const { s } = input;
  const n = s.length;
  const ss = s + s;
  const elim = record ? new Array<boolean>(n).fill(false) : [];
  let i = 0;
  let j = 1;
  let k = 0;
  const counters = { compare: 0 };
  let asked = false;
  const mk = (anchor: string, message: string, c: Partial<I7State>, vars: Record<string, string | number>, extra: Partial<Step<I7State>> = {}): Step<I7State> => ({
    anchor,
    state: { s, i, j, k, elim: [...elim], cmp: '', ans: -1, ...c },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  while (i < n && j < n && k < n) {
    const k0 = k;
    while (k < n && ss[i + k] === ss[j + k]) {
      counters.compare++;
      k++;
    }
    if (record && k > k0)
      yield mk(
        'bang',
        k === n
          ? `Cả ${n} ký tự từ ${i + 1} và từ ${j + 1} đều bằng nhau: hai cách cắt cho cùng một xâu (xâu có chu kỳ). Dừng.`
          : `${k} ký tự đầu đọc từ ${i + 1} và từ ${j + 1} bằng nhau ("${ss.slice(i, i + k)}"). k = ${k}.`,
        { k, cmp: 'eq' },
        { i: i + 1, j: j + 1, k },
      );
    if (k === n) break;
    counters.compare++;
    const a = ss[i + k];
    const b = ss[j + k];
    const iLoses = a > b;
    if (record) {
      let extra: Partial<Step<I7State>> = {};
      if (!asked) {
        asked = true;
        extra = {
          ask: {
            prompt: `Đọc từ ${i + 1} và từ ${j + 1}: ${k} ký tự đầu bằng nhau, ký tự tiếp theo là ${a} và ${b}. Bên nào bị loại, và loại bao nhiêu vị trí?`,
            ...choices(`bên ${iLoses ? 'i' : 'j'}, ${k + 1} vị trí`, [`bên ${iLoses ? 'j' : 'i'}, ${k + 1} vị trí`, `bên ${iLoses ? 'i' : 'j'}, 1 vị trí`, `bên ${iLoses ? 'j' : 'i'}, 1 vị trí`].filter((x, q, arr) => arr.indexOf(x) === q && x !== `bên ${iLoses ? 'i' : 'j'}, ${k + 1} vị trí`)),
            explain: `${iLoses ? `${a} > ${b}` : `${a} < ${b}`} nên đọc từ ${(iLoses ? i : j) + 1} lớn hơn. Hơn nữa, với mọi d ≤ ${k}, đọc từ ${(iLoses ? i : j) + 1} + d cũng thua đọc từ ${(iLoses ? j : i) + 1} + d (cùng phần đuôi). Loại ${k + 1} vị trí.`,
          },
        };
      }
      const lo = iLoses ? i : j;
      for (let d = 0; d <= k && lo + d < n; d++) elim[lo + d] = true;
      const ni = iLoses ? i + k + 1 : i;
      const nj = iLoses ? j : j + k + 1;
      const jump = iLoses ? `i nhảy tới ${ni + 1}` : `j nhảy tới ${nj + 1}`;
      const clash = ni === nj ? `, trùng ứng viên còn lại nên j tiến tới ${nj + 2}` : '';
      yield mk(
        'loai',
        `Ký tự thứ ${k + 1}: ${a} ${iLoses ? '>' : '<'} ${b}. Loại các vị trí ${lo + 1}..${Math.min(n, lo + k + 1)}; ${jump}${clash}. k = 0.`,
        { k, cmp: iLoses ? 'gt' : 'lt' },
        { i: i + 1, j: j + 1, k, 'loại': `${lo + 1}..${Math.min(n, lo + k + 1)}` },
        extra,
      );
    }
    if (iLoses) i = i + k + 1;
    else j = j + k + 1;
    if (i === j) j++;
    k = 0;
  }
  const start = Math.min(i, j);
  const res = ss.slice(start, start + n);
  if (record) {
    yield mk(
      'in',
      `Một ứng viên đã vượt n${k === n ? ' hoặc đã so đủ n ký tự' : ''}: đáp án là vị trí ${start + 1}, xâu "${res}".`,
      { ans: start, cmp: '' },
      { 'vị trí': start + 1 },
    );
  }
  return `${start + 1}\n${res}`;
}

export function* traceI7(input: I7Input): Generator<Step<I7State>, string, void> {
  if (input.s.length > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { s: '', i: 0, j: 0, k: 0, elim: [], cmp: '', ans: -1 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi xâu dài ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI7: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: 'cabcab' },
  { label: 'Nhiều chữ a', kind: 'thuong', text: 'baabaaab' },
  { label: 'Một hạt', kind: 'bien', text: 'z' },
  { label: 'Đã nhỏ nhất', kind: 'bien', text: 'abcd' },
  { label: 'Gần tuần hoàn', kind: 'xau-nhat', text: 'aaabaaabaaabaaac' },
];

export const coreI7: SimCore<I7Input, I7State> = {
  inputHelp: 'Một xâu chữ thường dài 1..2·10^5: các hạt theo chiều kim đồng hồ. Hình được vẽ khi xâu dài ≤ 16.',
  parse: parseI7,
  presets: presetsI7,
  random: () => {
    const alpha = randInt(0, 1) ? 'ab' : 'abc';
    const per = Array.from({ length: randInt(2, 4) }, () => alpha[randInt(0, alpha.length - 1)]).join('');
    const n = randInt(7, 14);
    const t = [...per.repeat(n)].slice(0, n);
    for (let q = randInt(0, 2); q > 0; q--) t[randInt(0, n - 1)] = alpha[randInt(0, alpha.length - 1)];
    return t.join('');
  },
  trace: traceI7,
};

/** Giải trọn bài VONGHAT bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI7(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
