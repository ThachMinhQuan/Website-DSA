// D4: cái túi phân số. Sắp theo v/w giảm dần, lấy trọn cho tới khi túi không đủ, món cuối cắt một phần.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface D4Input {
  cap: number;
  v: number[];
  w: number[];
}

export type D4Mode = 'ti-le' | 'gia-tri' | 'nhe';

export interface D4Item {
  id: number;
  v: number;
  w: number;
  /** phần đã lấy: tử / mẫu (mẫu = w khi cắt, 1 khi lấy trọn hoặc không lấy) */
  tp: number;
  tq: number;
  done: boolean;
}

export interface D4State {
  items: D4Item[]; // theo thứ tự xét
  cap: number;
  rest: number;
  num: number;
  den: number;
  cur: number;
  mode: D4Mode;
  /** chỉ ở bước cuối của chế độ sai: đáp án đúng để so */
  best: string | null;
}

const DUMMY = { anchor: '', state: null as unknown as D4State, marks: [], vars: {}, counters: {}, message: '' } as Step<D4State>;

export function parseD4(text: string): ParseResult<D4Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2 || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n W, sau đó n dòng v w.' };
  const n = Number(tok[0]);
  const cap = Number(tok[1]);
  if (n < 1 || n > 100000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (cap < 1 || cap > 1e9) return { ok: false, error: `W = ${cap}: đề cho 1 ≤ W ≤ 10^9.` };
  if (tok.length !== 2 + 2 * n) return { ok: false, error: `Cần đúng ${2 * n} số sau dòng đầu, đang có ${tok.length - 2}.` };
  const a = tok.slice(2).map(Number);
  const v = a.filter((_, k) => k % 2 === 0);
  const w = a.filter((_, k) => k % 2 === 1);
  for (let i = 0; i < n; i++) if (v[i] < 1 || v[i] > 10000 || w[i] < 1 || w[i] > 10000) return { ok: false, error: `Món ${i + 1}: đề cho 1 ≤ v, w ≤ 10^4 (đang là ${v[i]} ${w[i]}).` };
  return { ok: true, value: { cap, v, w } };
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
export function frac(p: number, q: number): string {
  const g = gcd(p, q) || 1;
  return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`;
}

function order(items: D4Item[], mode: D4Mode) {
  if (mode === 'ti-le') items.sort((a, b) => b.v * a.w - a.v * b.w || a.id - b.id);
  else if (mode === 'gia-tri') items.sort((a, b) => b.v - a.v || a.id - b.id);
  else items.sort((a, b) => a.w - b.w || a.id - b.id);
}

const MODE_TEXT: Record<D4Mode, string> = {
  'ti-le': 'giá trị trên khối lượng v/w giảm dần',
  'gia-tri': 'giá trị v giảm dần (cách sai)',
  nhe: 'khối lượng w tăng dần (cách sai)',
};

function* fill(input: D4Input, mode: D4Mode, record: boolean): Generator<Step<D4State>, string, void> {
  const n = input.v.length;
  const items: D4Item[] = Array.from({ length: n }, (_, i) => ({ id: i, v: input.v[i], w: input.w[i], tp: 0, tq: 1, done: false }));
  order(items, mode);
  let rest = input.cap;
  let num = 0;
  let den = 1;
  let cur = -1;
  let cmp = 0;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<D4State>> = {}): Step<D4State> =>
    record
      ? {
          anchor,
          state: { items: items.map((x) => ({ ...x })), cap: input.cap, rest, num, den, cur, mode, best: null },
          marks,
          vars: { 'túi còn': rest, 'giá trị': frac(num, den) },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  cmp = n > 1 ? Math.round(n * Math.log2(n)) : 0;
  if (record) yield mk('sap-xep', `Sắp các món theo ${MODE_TEXT[mode]}. Túi chứa được ${input.cap}.`, []);
  for (let k = 0; k < n; k++) {
    if (rest === 0) break;
    const it = items[k];
    cur = k;
    if (it.w <= rest) {
      num += it.v;
      rest -= it.w;
      it.tp = 1;
      it.done = true;
      if (record) yield mk('lay-het', `Món ${it.id + 1} (v = ${it.v}, w = ${it.w}) vừa túi: lấy trọn. Túi còn ${rest}, tổng giá trị ${frac(num, den)}.`, [{ target: `i:${it.id}`, role: 'dang-xet' }]);
    } else {
      const before = frac(num, den);
      num = num * it.w + it.v * rest;
      den = it.w;
      it.tp = rest;
      it.tq = it.w;
      it.done = true;
      const r = rest;
      rest = 0;
      if (record) {
        const extra: Partial<Step<D4State>> = {
          ask: {
            prompt: `Túi còn ${r}, món ${it.id + 1} nặng ${it.w} (giá trị ${it.v}). Lấy phần nào của món này?`,
            options: [`${frac(r, it.w)} món`, 'Cả món', 'Không lấy, xét món sau', `${frac(Math.max(1, r - 1), it.w)} món`].filter((s, i, a) => a.indexOf(s) === i),
            answer: 0,
            explain: `Lấy đúng ${r}/${it.w} món để túi vừa đầy, được thêm ${it.v}·${r}/${it.w} = ${frac(it.v * r, it.w)}.`,
          },
        };
        yield mk(
          'lay-mot-phan',
          `Món ${it.id + 1} nặng ${it.w} > ${r}: cắt lấy ${frac(r, it.w)} món, thêm ${frac(it.v * r, it.w)}. Tổng ${before} + ${frac(it.v * r, it.w)} = ${frac(num, den)}. Túi đầy.`,
          [{ target: `i:${it.id}`, role: 'dang-xet' }],
          extra,
        );
      }
    }
  }
  cur = -1;
  return frac(num, den);
}

export const LIMIT = 12;

export function* traceD4(input: D4Input, opts?: Record<string, string>): Generator<Step<D4State>, string, void> {
  const mode = (opts?.mode as D4Mode) ?? 'ti-le';
  const n = input.v.length;
  const best = mode === 'ti-le' ? null : runToEnd(fill(input, 'ti-le', false));
  if (n > LIMIT) {
    const res = runToEnd(fill(input, mode, false));
    yield {
      anchor: 'in-kq',
      state: { items: [], cap: input.cap, rest: 0, num: 0, den: 1, cur: -1, mode, best },
      marks: [],
      vars: { n, 'giá trị': res },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Theo ${MODE_TEXT[mode]}: ${res}.${best !== null ? ` Cách đúng (theo v/w) được ${best}.` : ''}`,
    };
    return res;
  }
  let last: D4State | null = null;
  let counters: Step<D4State>['counters'] = {};
  const gen = fill(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as D4State;
  const chosen = st.items.filter((x) => x.tp > 0);
  let msg = `Giá trị lớn nhất: ${res}${chosen.length ? ` = ${chosen.map((x) => (x.tq === 1 ? String(x.v) : `${x.v}·${frac(x.tp, x.tq)}`)).join(' + ')}` : ''}.`;
  if (st.rest > 0) msg += ` Lấy hết mọi món mà túi vẫn còn trống ${st.rest}.`;
  if (best !== null) msg = best === res ? `Lần này cách sai vẫn ra ${res}, bằng cách đúng. Thử bộ "Nặng mà quý" để thấy nó sai.` : `Theo ${MODE_TEXT[mode]} chỉ được ${res}, còn theo v/w được ${best}. Cách này sai!`;
  yield {
    anchor: 'in-kq',
    state: { ...st, cur: -1, best },
    marks: st.items.filter((x) => x.tp > 0).map((x) => ({ target: `i:${x.id}`, role: 'ket-qua' as const })),
    vars: { 'giá trị': res },
    counters,
    message: msg,
  };
  return res;
}

export const presetsD4: Preset[] = [
  { label: '4 món', kind: 'thuong', text: '4 10\n60 5\n50 4\n70 6\n30 3', options: { mode: 'ti-le' } },
  { label: '3 món kinh điển', kind: 'thuong', text: '3 50\n60 10\n100 20\n120 30', options: { mode: 'ti-le' } },
  { label: 'Túi rộng hơn tổng', kind: 'bien', text: '2 100\n5 3\n7 4', options: { mode: 'ti-le' } },
  { label: 'Một món, cắt', kind: 'bien', text: '1 3\n10 7', options: { mode: 'ti-le' } },
  { label: 'Nặng mà quý', kind: 'xau-nhat', text: '4 10\n100 10\n30 2\n30 2\n30 2', options: { mode: 'gia-tri' } },
  { label: 'Nhẹ mà rẻ', kind: 'xau-nhat', text: '4 6\n1 1\n1 1\n1 1\n60 5', options: { mode: 'nhe' } },
];

export const coreD4: SimCore<D4Input, D4State> = {
  inputHelp: 'Dòng đầu n W (1 ≤ n ≤ 10^5, 1 ≤ W ≤ 10^9), sau đó n dòng v w (1 ≤ v, w ≤ 10^4). Hình được vẽ khi n ≤ 12.',
  parse: parseD4,
  presets: presetsD4,
  options: [
    {
      id: 'mode',
      label: 'Thứ tự xét',
      choices: [
        { value: 'ti-le', label: 'v/w giảm dần (như code)' },
        { value: 'gia-tri', label: 'Giá trị lớn trước' },
        { value: 'nhe', label: 'Nhẹ trước' },
      ],
    },
  ],
  random: () => {
    const n = randInt(4, 7);
    const items = Array.from({ length: n }, () => `${randInt(5, 60)} ${randInt(1, 10)}`);
    return `${n} ${randInt(8, 20)}\n${items.join('\n')}`;
  },
  trace: traceD4,
};

/** Giải trọn bài TUIPHANSO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseD4(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(fill(p.value, 'ti-le', false))}\n`;
}
