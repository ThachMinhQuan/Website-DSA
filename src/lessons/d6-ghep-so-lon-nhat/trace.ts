// D6: ghép số lớn nhất. Mô phỏng bằng sắp xếp chèn để thấy từng phép so sánh x+y với y+x.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface D6Input {
  a: string[];
}

export type D6Mode = 'ghep' | 'tu-dien' | 'so';

export interface D6State {
  arr: string[];
  sortedTo: number; // a[0..sortedTo] đã có thứ tự
  pair: { x: string; y: string; first: string } | null; // phép so đang xét: x đứng trước y?
  result: string | null;
  best: string | null;
  mode: D6Mode;
}

const DUMMY = { anchor: '', state: null as unknown as D6State, marks: [], vars: {}, counters: {}, message: '' } as Step<D6State>;

export function parseD6(text: string): ParseResult<D6Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, dòng sau n số nguyên không âm.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 100000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (tok.length !== 1 + n) return { ok: false, error: `Cần đúng ${n} số sau n, đang có ${tok.length - 1}.` };
  const a = tok.slice(1);
  for (const s of a) {
    if (s.startsWith('-') || Number(s) > 1e9) return { ok: false, error: `${s}: đề cho 0 ≤ a_i ≤ 10^9.` };
    if (s.length > 1 && s[0] === '0') return { ok: false, error: `${s}: số không được có chữ số 0 ở đầu.` };
  }
  return { ok: true, value: { a } };
}

/** x phải đứng trước y (thật sự, không tính bằng nhau) theo từng cách so */
function goesFirst(x: string, y: string, mode: D6Mode): boolean {
  if (mode === 'ghep') return x + y > y + x;
  if (mode === 'tu-dien') return x > y;
  return Number(x) > Number(y);
}

const MODE_TEXT: Record<D6Mode, string> = {
  ghep: 'so x+y với y+x',
  'tu-dien': 'so xâu theo thứ tự từ điển (cách sai)',
  so: 'so giá trị số (cách sai)',
};

function* arrange(input: D6Input, mode: D6Mode, record: boolean): Generator<Step<D6State>, string, void> {
  const arr = [...input.a];
  const n = arr.length;
  let sortedTo = 0;
  let pair: D6State['pair'] = null;
  let result: string | null = null;
  let cmp = 0;
  let swaps = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<D6State>> = {}): Step<D6State> =>
    record
      ? {
          anchor,
          state: { arr: [...arr], sortedTo, pair, result, best: null, mode },
          marks,
          vars: { 'dãy': arr.join(' ') },
          counters: { compare: cmp, swap: swaps },
          message,
          ...extra,
        }
      : DUMMY;

  if (!record) {
    if (mode === 'ghep') arr.sort((x, y) => (x + y > y + x ? -1 : x + y < y + x ? 1 : 0));
    else arr.sort((x, y) => (goesFirst(x, y, mode) ? -1 : goesFirst(y, x, mode) ? 1 : 0));
  } else {
    for (let i = 1; i < n; i++) {
      let j = i;
      while (j > 0) {
        const x = arr[j - 1];
        const y = arr[j];
        cmp++;
        const swap = goesFirst(y, x, mode);
        pair = { x, y, first: swap ? y : x };
        const extra: Partial<Step<D6State>> = {};
        if (mode === 'ghep' && !asked && x + y !== y + x && x.length !== y.length) {
          asked = true;
          extra.ask = {
            prompt: `Hai số kề nhau "${x}" và "${y}". Số nào nên đứng trước?`,
            options: [`"${x}" trước (được ${x + y})`, `"${y}" trước (được ${y + x})`],
            answer: swap ? 1 : 0,
            explain: `${x + y} ${swap ? '<' : '>'} ${y + x}, nên "${swap ? y : x}" đứng trước.`,
          };
        }
        const how = mode === 'ghep' ? `${x}|${y} = ${x + y} ${swap ? '<' : '≥'} ${y}|${x} = ${y + x}` : mode === 'tu-dien' ? `xâu "${x}" ${swap ? '<' : '≥'} "${y}"` : `${x} ${swap ? '<' : '≥'} ${y}`;
        if (swap) {
          [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
          swaps++;
          sortedTo = i;
          yield mk('so-sanh', `${how}: đổi chỗ, "${y}" lên trước.`, [{ target: `a:${j - 1}`, role: 'dang-xet' }, { target: `a:${j}`, role: 'so-sanh' }], extra);
          j--;
        } else {
          sortedTo = i;
          yield mk('so-sanh', `${how}: giữ nguyên, "${y}" đã đúng chỗ.`, [{ target: `a:${j - 1}`, role: 'so-sanh' }, { target: `a:${j}`, role: 'dang-xet' }], extra);
          break;
        }
      }
    }
    pair = null;
  }
  if (arr[0] === '0') {
    result = '0';
    if (record) yield mk('toan-0', 'Số đứng đầu là 0, tức mọi số đều bằng 0. In "0", không in "00...0".', [{ target: 'a:0', role: 'dang-xet' }]);
    return '0';
  }
  result = arr.join('');
  if (record) yield mk('ghep', `Ghép các số theo thứ tự đã sắp: ${arr.join(' | ')}.`, arr.map((_, k) => ({ target: `a:${k}`, role: 'da-chot' as const })));
  return result;
}

export const LIMIT = 12;

export function* traceD6(input: D6Input, opts: Record<string, string>): Generator<Step<D6State>, string, void> {
  const mode = (opts.mode as D6Mode) || 'ghep';
  const n = input.a.length;
  const best = mode === 'ghep' ? null : runToEnd(arrange(input, 'ghep', false));
  const short = (s: string) => (s.length > 60 ? `${s.slice(0, 30)}…${s.slice(-20)} (${s.length} chữ số)` : s);
  if (n > LIMIT) {
    const res = runToEnd(arrange(input, mode, false));
    yield {
      anchor: 'in-kq',
      state: { arr: [], sortedTo: -1, pair: null, result: res, best, mode },
      marks: [],
      vars: { n, 'kết quả': short(res) },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Kết quả: ${short(res)}.${best !== null && best !== res ? ` Cách đúng được ${short(best)}.` : ''}`,
    };
    return res;
  }
  let last: D6State | null = null;
  let counters: Step<D6State>['counters'] = {};
  const gen = arrange(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last ?? { arr: [...input.a], sortedTo: 0, pair: null, result: res, best: null, mode };
  let msg = `In ${res}.`;
  if (best !== null) msg = best === res ? `Lần này ${MODE_TEXT[mode]} vẫn ra ${res}. Thử bộ "3, 30, 34".` : `Theo ${MODE_TEXT[mode]} được ${res}, nhưng số lớn nhất là ${best}. Cách này sai!`;
  yield {
    anchor: 'in-kq',
    state: { ...st, pair: null, result: res, best },
    marks: st.arr.map((_, k) => ({ target: `a:${k}`, role: 'ket-qua' as const })),
    vars: { 'kết quả': res },
    counters,
    message: msg,
  };
  return res;
}

export const presetsD6: Preset[] = [
  { label: '3 30 34 5 9', kind: 'thuong', text: '5\n3 30 34 5 9', options: { mode: 'ghep' } },
  { label: 'Tiền tố của nhau', kind: 'thuong', text: '4\n121 12 10 100', options: { mode: 'ghep' } },
  { label: 'Toàn số 0', kind: 'bien', text: '3\n0 0 0', options: { mode: 'ghep' } },
  { label: 'n = 1', kind: 'bien', text: '1\n7', options: { mode: 'ghep' } },
  { label: 'Từ điển sai', kind: 'xau-nhat', text: '3\n3 30 34', options: { mode: 'tu-dien' } },
  { label: 'Giá trị sai', kind: 'xau-nhat', text: '4\n9 81 7 100', options: { mode: 'so' } },
  { label: 'Ngược hoàn toàn', kind: 'xau-nhat', text: '7\n1 2 3 4 5 6 7', options: { mode: 'ghep' } },
];

export const coreD6: SimCore<D6Input, D6State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 10^5), dòng sau n số nguyên 0 ≤ a_i ≤ 10^9. Hình được vẽ khi n ≤ 12.',
  parse: parseD6,
  presets: presetsD6,
  options: [
    {
      id: 'mode',
      label: 'So sánh',
      choices: [
        { value: 'ghep', label: 'x+y với y+x (như code)' },
        { value: 'tu-dien', label: 'Thứ tự từ điển' },
        { value: 'so', label: 'Giá trị số' },
      ],
    },
  ],
  random: () => {
    const n = randInt(4, 7);
    const pool = ['3', '30', '34', '303', '330', '5', '9', '91', '98', '12', '121', '10', '0', '8', '89'];
    return `${n}\n${Array.from({ length: n }, () => pool[randInt(0, pool.length - 1)]).join(' ')}`;
  },
  trace: traceD6,
};

/** Giải trọn bài GHEPSO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseD6(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(arrange(p.value, 'ghep', false))}\n`;
}
