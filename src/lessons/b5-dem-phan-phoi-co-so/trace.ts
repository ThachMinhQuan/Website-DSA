// B5: đếm phân phối chạy thật trên dãy người dùng nhập. Chế độ "count": một lượt với chữ số là chính giá
// trị (cơ số = max + 1). Chế độ "radix": cơ số 10 để dễ nhìn (code bài thi dùng cơ số 1000), mỗi lượt một chữ số.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B5Input {
  a: number[];
}

export interface B5State {
  mode: 'count' | 'radix';
  a: number[];
  out: (number | null)[];
  cnt: number[];
  exp: number;
  base: number;
  pass: number;
  cur: number | null;
  digit: number | null;
  phase: 'dem' | 'cong-don' | 'dat' | 'xong';
  /** chiều dài số để vẽ chữ số (chế độ radix) */
  width: number;
}

const MAX_N = 12;
const COUNT_MAX = 49;
const DUMMY = { anchor: '', state: null as unknown as B5State, marks: [], vars: {}, counters: {}, message: '' } as Step<B5State>;

export function parseB5(text: string): ParseResult<B5Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length !== 1) return { ok: false, error: `Cần đúng 1 dòng là dãy số, đang có ${lines.length} dòng.` };
  const r = parseInts(lines[0]);
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  const a = r.nums;
  if (a.length < 1 || a.length > MAX_N) return { ok: false, error: `Dãy cần từ 1 đến ${MAX_N} phần tử, đang có ${a.length}.` };
  const bad = a.findIndex((v) => v < 0 || v > 999);
  if (bad >= 0) return { ok: false, error: `a[${bad}] = ${a[bad]}: mô phỏng nhận số nguyên từ 0 đến 999 (đếm phân phối cần giá trị không âm).` };
  return { ok: true, value: { a } };
}

interface Ctx {
  record: boolean;
  mode: 'count' | 'radix';
  assign: number;
  width: number;
}

function* passGen(a: number[], exp: number, base: number, pass: number, ctx: Ctx): Generator<Step<B5State>, number[], void> {
  const n = a.length;
  const cnt = new Array(base + 1).fill(0);
  const out: (number | null)[] = new Array(n).fill(null);
  const dig = (v: number) => Math.floor(v / exp) % base;
  const mk = (anchor: string, phase: B5State['phase'], cur: number | null, message: string, hlCnt: number | null, hlOut: number | null, extra: Partial<Step<B5State>> = {}): Step<B5State> => {
    if (!ctx.record) return DUMMY;
    const marks: Mark[] = a.map((_, x) => ({ target: `a:${x}`, role: x === cur ? 'dang-xet' : phase === 'dat' && cur !== null && x < cur ? 'loai' : 'chua-xet' }));
    cnt.forEach((_, d) => marks.push({ target: `c:${d}`, role: d === hlCnt ? 'so-sanh' : 'chua-xet' }));
    out.forEach((v, x) => marks.push({ target: `o:${x}`, role: x === hlOut ? 'ket-qua' : v !== null ? 'da-chot' : 'chua-xet' }));
    return {
      anchor,
      state: { mode: ctx.mode, a: [...a], out: [...out], cnt: [...cnt], exp, base, pass, cur, digit: cur !== null ? dig(a[cur]) : null, phase, width: ctx.width },
      marks,
      vars: { 'lượt': pass, exp, i: cur ?? '–', 'a[i]': cur !== null ? a[cur] : '–', 'chữ số d': cur !== null ? dig(a[cur]) : '–' },
      counters: { assign: ctx.assign },
      message,
      ...extra,
    };
  };
  for (let i = 0; i < n; i++) {
    const d = dig(a[i]);
    cnt[d + 1]++;
    ctx.assign++;
    yield mk('dem', 'dem', i, `a[${i}] = ${a[i]} có chữ số d = ${d}${ctx.mode === 'radix' ? ` (hàng ${exp === 1 ? 'đơn vị' : exp === 10 ? 'chục' : 'trăm'})` : ''}: tăng cnt[d + 1] = cnt[${d + 1}] lên ${cnt[d + 1]}.`, d + 1, null);
  }
  for (let d = 0; d < base; d++) {
    cnt[d + 1] += cnt[d];
    ctx.assign++;
  }
  yield mk('cong-don', 'cong-don', null, `Cộng dồn: giờ cnt[d] = số phần tử có chữ số nhỏ hơn d, chính là vị trí đầu tiên của nhóm chữ số d trong mảng kết quả.`, null, null);
  for (let i = 0; i < n; i++) {
    const d = dig(a[i]);
    const pos = cnt[d];
    out[pos] = a[i];
    cnt[d]++;
    ctx.assign++;
    yield mk('dat', 'dat', i, `a[${i}] = ${a[i]}, chữ số ${d}: đặt vào out[cnt[${d}]] = out[${pos}], rồi tăng cnt[${d}] thành ${cnt[d]}.`, d, pos, {
      ask: { prompt: `a[${i}] = ${a[i]} có chữ số ${d}, cnt[${d}] = ${pos}. Đặt vào ô nào của out?`, options: [`out[${pos}]`, `out[${d}]`, `out[${pos + 1}]`].filter((v, k, arr) => arr.indexOf(v) === k), answer: 0, explain: `cnt[${d}] cho vị trí trống tiếp theo của nhóm chữ số ${d}.` },
    });
  }
  return out as number[];
}

function* sortGen(a0: number[], ctx: Ctx, radixBase: number, limit: number): Generator<Step<B5State>, number[], void> {
  let a = [...a0];
  let pass = 0;
  for (let exp = 1; exp < limit; exp *= radixBase) {
    pass++;
    if (ctx.record)
      yield {
        anchor: 'luot',
        state: { mode: ctx.mode, a: [...a], out: a.map(() => null), cnt: new Array(radixBase + 1).fill(0), exp, base: radixBase, pass, cur: null, digit: null, phase: 'dem', width: ctx.width },
        marks: a.map((_, x) => ({ target: `a:${x}`, role: 'chua-xet' as const })),
        vars: { 'lượt': pass, exp, i: '–', 'a[i]': '–', 'chữ số d': '–' },
        counters: { assign: ctx.assign },
        message: `Lượt ${pass}: sắp ổn định theo chữ số hàng ${exp === 1 ? 'đơn vị' : exp === radixBase ? (radixBase === 10 ? 'chục' : 'nghìn') : radixBase === 10 ? 'trăm' : 'triệu'} (exp = ${exp}).`,
      };
    a = yield* passGen(a, exp, radixBase, pass, ctx);
    if (ctx.record)
      yield {
        anchor: 'doi-mang',
        state: { mode: ctx.mode, a: [...a], out: a.map(() => null), cnt: new Array(radixBase + 1).fill(0), exp, base: radixBase, pass, cur: null, digit: null, phase: 'xong', width: ctx.width },
        marks: a.map((_, x) => ({ target: `a:${x}`, role: 'da-chot' as const })),
        vars: { 'lượt': pass, exp, i: '–', 'a[i]': '–', 'chữ số d': '–' },
        counters: { assign: ctx.assign },
        message: `Hết lượt ${pass}: mảng kết quả thành đầu vào của lượt sau. Dãy giờ đã sắp theo ${pass} chữ số cuối.`,
      };
  }
  return a;
}

export function* traceB5(input: B5Input, opts: Record<string, string>): Generator<Step<B5State>, string, void> {
  const mode = opts.mode === 'radix' ? 'radix' : 'count';
  const mx = Math.max(...input.a);
  const ctx: Ctx = { record: true, mode, assign: 0, width: String(mx).length };
  let res: number[];
  if (mode === 'count') {
    if (mx > COUNT_MAX) {
      yield {
        anchor: 'dem',
        state: { mode, a: [...input.a], out: [], cnt: [], exp: 1, base: mx + 1, pass: 1, cur: null, digit: null, phase: 'xong', width: ctx.width },
        marks: [],
        vars: { 'lượt': '–', exp: '–', i: '–', 'a[i]': '–', 'chữ số d': '–' },
        counters: {},
        message: `Giá trị lớn nhất là ${mx}: đếm phân phối cần mảng đếm ${mx + 2} ô, quá dài để vẽ. Mô phỏng chế độ này nhận giá trị tới ${COUNT_MAX}; hãy chọn chế độ "Theo cơ số 10".`,
      };
      return '';
    }
    res = yield* passGen([...input.a], 1, mx + 1, 1, ctx);
  } else {
    res = yield* sortGen(input.a, ctx, 10, 10 ** ctx.width);
  }
  yield {
    anchor: 'in-kq',
    state: { mode, a: [...res], out: res.map(() => null), cnt: [], exp: 1, base: 10, pass: 0, cur: null, digit: null, phase: 'xong', width: ctx.width },
    marks: res.map((_, x) => ({ target: `a:${x}`, role: 'da-chot' as const })),
    vars: { 'lượt': '–', exp: '–', i: '–', 'a[i]': '–', 'chữ số d': '–' },
    counters: { assign: ctx.assign },
    message: `Đã sắp xong mà không so sánh hai phần tử nào: ${ctx.assign} phép gán.`,
  };
  return res.join(' ');
}

export const presetsB5: Preset[] = [
  { label: 'Đếm: 4 1 3 4 0 2 1', kind: 'thuong', text: '4 1 3 4 0 2 1', options: { mode: 'count' } },
  { label: 'Cơ số: 170 45 75 90 802 24 2 66', kind: 'thuong', text: '170 45 75 90 802 24 2 66', options: { mode: 'radix' } },
  { label: 'Đếm: toàn số bằng nhau', kind: 'bien', text: '7 7 7 7 7', options: { mode: 'count' } },
  { label: 'Cơ số: số có 0 ở giữa', kind: 'bien', text: '505 50 5 500 55 550', options: { mode: 'radix' } },
  { label: 'Cơ số: 12 số ba chữ số', kind: 'xau-nhat', text: '987 123 654 321 789 456 111 999 100 555 246 802', options: { mode: 'radix' } },
];

export const coreB5: SimCore<B5Input, B5State> = {
  inputHelp: `Một dòng: dãy từ 1 đến ${MAX_N} số nguyên từ 0 đến 999. Chế độ đếm phân phối cần mọi giá trị ≤ ${COUNT_MAX}.`,
  parse: parseB5,
  presets: presetsB5,
  random: () => Array.from({ length: randInt(6, 10) }, () => randInt(0, 999)).join(' '),
  options: [
    {
      id: 'mode',
      label: 'Chế độ',
      choices: [
        { value: 'count', label: 'Đếm phân phối' },
        { value: 'radix', label: 'Theo cơ số 10' },
      ],
    },
  ],
  trace: traceB5,
};

/** Giải trọn bài COSO bằng chính các generator ở trên (record = false), cơ số 1000 như code. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  const a = t.slice(1, 1 + n);
  const res = runToEnd(sortGen(a, { record: false, mode: 'radix', assign: 0, width: 9 }, 1000, 1e9));
  return `${res.join(' ')}\n`;
}
