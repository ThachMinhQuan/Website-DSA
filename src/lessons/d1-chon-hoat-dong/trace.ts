// D1: chọn hoạt động. Ba cách sắp để so sánh: theo giờ kết thúc (đúng, như code), theo giờ bắt đầu, ngắn nhất trước.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface D1Input {
  s: number[];
  e: number[];
}

export type ActStatus = 'cho' | 'dang' | 'chon' | 'bo';

export interface Act {
  id: number;
  s: number;
  e: number;
  status: ActStatus;
}

export interface D1State {
  acts: Act[];
  lastEnd: number | null;
  count: number;
  mode: Mode;
}

type Mode = 'ket-thuc' | 'bat-dau' | 'ngan';

const DUMMY = { anchor: '', state: null as unknown as D1State, marks: [], vars: {}, counters: {}, message: '' } as Step<D1State>;

export function parseD1(text: string): ParseResult<D1Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, sau đó n dòng, mỗi dòng hai số s e.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + 2 * n) return { ok: false, error: `Cần đúng ${2 * n} số sau n, đang có ${tok.length - 1}.` };
  const v = tok.slice(1).map(Number);
  const s = v.filter((_, k) => k % 2 === 0);
  const e = v.filter((_, k) => k % 2 === 1);
  for (let i = 0; i < n; i++) {
    if (s[i] < 0 || e[i] > 1e9) return { ok: false, error: `Hoạt động ${i + 1}: đề cho 0 ≤ s < e ≤ 10^9.` };
    if (s[i] >= e[i]) return { ok: false, error: `Hoạt động ${i + 1}: bắt đầu ${s[i]} phải nhỏ hơn kết thúc ${e[i]}.` };
  }
  return { ok: true, value: { s, e } };
}

const ORDER_TEXT: Record<Mode, string> = { 'ket-thuc': 'giờ kết thúc tăng dần', 'bat-dau': 'giờ bắt đầu tăng dần', ngan: 'độ dài tăng dần' };

function* greedy(input: D1Input, mode: Mode, record: boolean): Generator<Step<D1State>, number, void> {
  const n = input.s.length;
  const acts: Act[] = Array.from({ length: n }, (_, i) => ({ id: i, s: input.s[i], e: input.e[i], status: 'cho' as ActStatus }));
  const key = (a: Act): [number, number] => (mode === 'ket-thuc' ? [a.e, a.s] : mode === 'bat-dau' ? [a.s, a.e] : [a.e - a.s, a.e]);
  acts.sort((x, y) => {
    const kx = key(x);
    const ky = key(y);
    return kx[0] - ky[0] || kx[1] - ky[1];
  });
  let lastEnd: number | null = null;
  let count = 0;
  let asked = false;
  let compares = 0;
  const chosen: Act[] = [];
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<D1State>> = {}): Step<D1State> =>
    record
      ? {
          anchor,
          state: { acts: acts.map((a) => ({ ...a })), lastEnd, count, mode },
          marks,
          vars: { 'đã chọn': count, ...(mode === 'ket-thuc' ? { lastEnd: lastEnd ?? '−∞' } : {}) },
          counters: { compare: compares },
          message,
          ...extra,
        }
      : DUMMY;
  if (record) yield mk('sap-xep', `Sắp các hoạt động theo ${ORDER_TEXT[mode]}. Rồi xét lần lượt từ trên xuống.`, []);
  for (let k = 0; k < n; k++) {
    const a = acts[k];
    a.status = 'dang';
    compares += mode === 'ket-thuc' ? 1 : Math.max(1, chosen.length);
    const clash = mode === 'ket-thuc' ? (lastEnd !== null && a.s < lastEnd ? chosen[chosen.length - 1] : null) : (chosen.find((c) => a.s < c.e && c.s < a.e) ?? null);
    if (clash) {
      a.status = 'bo';
      if (record) {
        const extra: Partial<Step<D1State>> = {};
        if (!asked && mode === 'ket-thuc') {
          asked = true;
          extra.ask = {
            prompt: `Hoạt động [${a.s}, ${a.e}) bắt đầu lúc ${a.s}, hoạt động vừa chọn kết thúc lúc ${lastEnd}. Chọn hay bỏ?`,
            options: ['Bỏ, vì nó bắt đầu trước khi hoạt động vừa chọn kết thúc', 'Chọn, vì nó kết thúc muộn hơn', 'Chọn rồi bỏ hoạt động vừa chọn'],
            answer: 0,
            explain: `${a.s} < ${lastEnd}: hai hoạt động chồng nhau. Hoạt động vừa chọn kết thúc sớm hơn nên giữ nó không bao giờ thiệt.`,
          };
        }
        yield mk(
          'bo',
          `[${a.s}, ${a.e}) chồng lên [${clash.s}, ${clash.e}) đã chọn (${a.s} < ${clash.e}${mode === 'ket-thuc' ? '' : ` và ${clash.s} < ${a.e}`}): bỏ.`,
          [
            { target: `a:${a.id}`, role: 'loai' },
            { target: `a:${clash.id}`, role: 'so-sanh' },
          ],
          extra,
        );
      }
      continue;
    }
    a.status = 'chon';
    chosen.push(a);
    count++;
    lastEnd = a.e;
    if (record) yield mk('chon', `[${a.s}, ${a.e}) không chồng lên hoạt động nào đã chọn: chọn. Đã có ${count} hoạt động${mode === 'ket-thuc' ? `, mốc kết thúc mới là ${a.e}` : ''}.`, [{ target: `a:${a.id}`, role: 'ket-qua' }]);
  }
  return count;
}

const LIMIT = 16;

export function* traceD1(input: D1Input, opts: Record<string, string>): Generator<Step<D1State>, string, void> {
  const mode = (opts.mode as Mode) || 'ket-thuc';
  const best = runToEnd(greedy(input, 'ket-thuc', false));
  const n = input.s.length;
  if (n > LIMIT) {
    const res = runToEnd(greedy(input, mode, false));
    yield {
      anchor: 'in-kq',
      state: { acts: [], lastEnd: null, count: res, mode },
      marks: [],
      vars: { n, 'kết quả': res, 'tối ưu': best },
      counters: {},
      message: `Hình được vẽ tới n = ${LIMIT}. Với n = ${n}: sắp theo ${ORDER_TEXT[mode]} chọn được ${res} hoạt động; tối ưu (theo giờ kết thúc) là ${best}.`,
    };
    return String(res);
  }
  let finalActs: Act[] = [];
  let finalEnd: number | null = null;
  const gen = greedy(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    finalActs = it.value.state.acts;
    finalEnd = it.value.state.lastEnd;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  yield {
    anchor: 'in-kq',
    state: { acts: finalActs, lastEnd: finalEnd, count: res, mode },
    marks: [],
    vars: { 'kết quả': res, 'tối ưu': best },
    counters: {},
    message: mode === 'ket-thuc' ? `In ${res}.` : res < best ? `Cách sắp này chỉ chọn được ${res} hoạt động, trong khi tối ưu là ${best}: tham lam theo tiêu chí này sai.` : `Lần này được ${res} hoạt động, bằng tối ưu; nhưng có dữ liệu làm cách này sai (thử bộ phản ví dụ).`,
  };
  return String(res);
}

export const presetsD1: Preset[] = [
  { label: '7 hoạt động', kind: 'thuong', text: '7\n1 4\n3 5\n0 6\n5 7\n3 8\n5 9\n8 11', options: { mode: 'ket-thuc' } },
  { label: 'Phản ví dụ: theo giờ bắt đầu', kind: 'thuong', text: '4\n0 10\n1 3\n4 6\n7 9', options: { mode: 'bat-dau' } },
  { label: 'Phản ví dụ: ngắn nhất trước', kind: 'thuong', text: '3\n0 5\n4 7\n6 11', options: { mode: 'ngan' } },
  { label: 'Kết thúc đúng lúc bắt đầu', kind: 'bien', text: '3\n1 3\n3 5\n5 7', options: { mode: 'ket-thuc' } },
  { label: 'Mọi hoạt động chồng nhau', kind: 'xau-nhat', text: '5\n0 10\n1 11\n2 12\n3 13\n4 14', options: { mode: 'ket-thuc' } },
];

export const coreD1: SimCore<D1Input, D1State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 2·10^5), sau đó n dòng s e (0 ≤ s < e ≤ 10^9): hoạt động chiếm [s, e). Hình được vẽ khi n ≤ 16.',
  parse: parseD1,
  presets: presetsD1,
  options: [
    {
      id: 'mode',
      label: 'Sắp theo',
      choices: [
        { value: 'ket-thuc', label: 'Giờ kết thúc (như code)' },
        { value: 'bat-dau', label: 'Giờ bắt đầu' },
        { value: 'ngan', label: 'Ngắn nhất trước' },
      ],
    },
  ],
  random: () => {
    const n = randInt(6, 10);
    return `${n}\n${Array.from({ length: n }, () => {
      const s = randInt(0, 16);
      return `${s} ${s + randInt(1, 6)}`;
    }).join('\n')}`;
  },
  trace: traceD1,
};

/** Giải trọn bài HOATDONG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseD1(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(greedy(p.value, 'ket-thuc', false))}\n`;
}
