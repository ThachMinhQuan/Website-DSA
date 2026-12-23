// B16: sắp truy vấn theo (khối của l, r) rồi trượt cửa sổ [curL, curR] từ truy vấn này sang truy vấn kế.
// Mỗi bước thêm/bớt một phần tử cập nhật mảng đếm và số giá trị khác nhau.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B16Input {
  a: number[];
  qs: [number, number][];
}

export interface B16State {
  a: number[];
  qs: [number, number][];
  B: number;
  order: number[];
  /** vị trí đang xử lý trong order */
  k: number;
  curL: number;
  curR: number;
  cnt: number[];
  distinct: number;
  ans: (number | null)[];
  moves: number;
}

const DUMMY = { anchor: '', state: null as unknown as B16State, marks: [], vars: {}, counters: {}, message: '' } as Step<B16State>;

export function parseB16(text: string): ParseResult<B16Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return { ok: false, error: 'Cần dòng "n q", dòng dãy a và q dòng truy vấn.' };
  const h = parseInts(lines[0]);
  if (!h.ok || h.nums.length !== 2) return { ok: false, error: 'Dòng 1 cần đúng hai số n q.' };
  const [n, q] = h.nums;
  if (n < 1 || n > 12) return { ok: false, error: `n = ${n}: mô phỏng nhận 1 ≤ n ≤ 12.` };
  if (q < 1 || q > 6) return { ok: false, error: `q = ${q}: mô phỏng nhận 1 ≤ q ≤ 6 truy vấn.` };
  if (lines.length !== 2 + q) return { ok: false, error: `Cần 2 + q = ${2 + q} dòng, đang có ${lines.length}.` };
  const r = parseInts(lines[1]);
  if (!r.ok) return { ok: false, error: `Dòng 2: "${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== n) return { ok: false, error: `Dòng 2 cần ${n} số, đang có ${r.nums.length}.` };
  const bad = r.nums.findIndex((x) => x < 0 || x > 9);
  if (bad >= 0) return { ok: false, error: `a[${bad + 1}] = ${r.nums[bad]}: mô phỏng nhận 0 ≤ a_i ≤ 9 (để vẽ mảng đếm).` };
  const qs: [number, number][] = [];
  for (let k = 0; k < q; k++) {
    const p = parseInts(lines[2 + k]);
    if (!p.ok) return { ok: false, error: `Dòng ${3 + k}: "${p.bad}" không phải số nguyên.` };
    if (p.nums.length !== 2) return { ok: false, error: `Dòng ${3 + k}: cần hai số l r.` };
    const [l, rr] = p.nums;
    if (!(1 <= l && l <= rr && rr <= n)) return { ok: false, error: `Dòng ${3 + k}: cần 1 ≤ l ≤ r ≤ ${n}.` };
    qs.push([l, rr]);
  }
  return { ok: true, value: { a: r.nums, qs } };
}

function* moGen(input: B16Input, useMo: boolean, record: boolean): Generator<Step<B16State>, number[], void> {
  const { a, qs } = input;
  const n = a.length;
  const q = qs.length;
  const B = Math.max(1, Math.floor(n / Math.sqrt(q)));
  const L = qs.map(([l]) => l - 1);
  const R = qs.map(([, r]) => r - 1);
  const idx = qs.map((_, i) => i);
  const order = useMo
    ? idx.sort((x, y) => {
        const bx = Math.floor(L[x] / B);
        const by = Math.floor(L[y] / B);
        if (bx !== by) return bx - by;
        return bx & 1 ? R[y] - R[x] : R[x] - R[y];
      })
    : idx;
  const maxV = Math.max(...a);
  const cnt = new Array<number>(maxV + 1).fill(0);
  let distinct = 0;
  const ans: (number | null)[] = new Array(q).fill(null);
  let curL = 0;
  let curR = -1;
  let moves = 0;
  let k = -1;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<B16State>> = {}): Step<B16State> =>
    record
      ? {
          anchor,
          state: { a, qs, B, order, k, curL, curR, cnt: [...cnt], distinct, ans: [...ans], moves },
          marks,
          vars: { curL: curL + 1, curR: curR + 1, 'khác nhau': distinct, 'số bước': moves },
          counters: { visit: moves },
          message,
          ...extra,
        }
      : DUMMY;

  if (record)
    yield mk(
      'sap-xep',
      useMo
        ? `Cỡ khối B = ${B}. Thứ tự xử lý: ${order.map((i) => `#${i + 1}[${qs[i][0]},${qs[i][1]}]`).join(' → ')}.`
        : `Giữ nguyên thứ tự đề (để so sánh số bước): ${order.map((i) => `#${i + 1}`).join(' → ')}.`,
      [],
    );
  for (k = 0; k < order.length; k++) {
    const id = order[k];
    const l = L[id];
    const r = R[id];
    let asked = false;
    while (curR < r) {
      curR++;
      const x = a[curR];
      if (cnt[x]++ === 0) distinct++;
      moves++;
      if (record) yield mk('mo-phai', `Truy vấn #${id + 1} [${l + 1}, ${r + 1}]: curR tiến tới ${curR + 1}, thêm ${x} (đếm ${cnt[x]})${cnt[x] === 1 ? ', giá trị mới' : ''}. Khác nhau: ${distinct}.`, [{ target: `a:${curR}`, role: 'ket-qua' }, { target: `c:${x}`, role: 'ket-qua' }]);
    }
    while (curL > l) {
      curL--;
      const x = a[curL];
      if (cnt[x]++ === 0) distinct++;
      moves++;
      if (record) yield mk('mo-trai', `curL lùi về ${curL + 1}, thêm ${x} (đếm ${cnt[x]})${cnt[x] === 1 ? ', giá trị mới' : ''}. Khác nhau: ${distinct}.`, [{ target: `a:${curL}`, role: 'ket-qua' }, { target: `c:${x}`, role: 'ket-qua' }]);
    }
    while (curR > r) {
      const x = a[curR];
      const before = distinct;
      if (--cnt[x] === 0) distinct--;
      moves++;
      const out = curR;
      curR--;
      if (record)
        yield mk(
          'co-phai',
          `Bỏ a[${out + 1}] = ${x} (đếm còn ${cnt[x]})${cnt[x] === 0 ? ', hết giá trị này' : ''}; curR lùi về ${curR + 1}. Khác nhau: ${distinct}.`,
          [{ target: `a:${out}`, role: 'loai' }, { target: `c:${x}`, role: 'so-sanh' }],
          !asked
            ? ((asked = true),
              {
                ask: {
                  prompt: `Bỏ ${x} khỏi cửa sổ, đếm của ${x} trước đó là ${cnt[x] + 1}. Số giá trị khác nhau còn bao nhiêu (trước là ${before})?`,
                  options: [String(distinct), String(distinct === before ? before - 1 : before)],
                  answer: 0,
                  explain: 'Chỉ giảm khi đếm của giá trị đó về 0, tức là nó không còn trong cửa sổ.',
                },
              })
            : {},
        );
    }
    while (curL < l) {
      const x = a[curL];
      if (--cnt[x] === 0) distinct--;
      moves++;
      const out = curL;
      curL++;
      if (record) yield mk('co-trai', `Bỏ a[${out + 1}] = ${x} (đếm còn ${cnt[x]})${cnt[x] === 0 ? ', hết giá trị này' : ''}; curL tiến tới ${curL + 1}. Khác nhau: ${distinct}.`, [{ target: `a:${out}`, role: 'loai' }, { target: `c:${x}`, role: 'so-sanh' }]);
    }
    ans[id] = distinct;
    if (record) {
      const marks: Mark[] = [];
      for (let i = l; i <= r; i++) marks.push({ target: `a:${i}`, role: 'so-sanh' });
      yield mk('ghi', `Cửa sổ khớp truy vấn #${id + 1} [${l + 1}, ${r + 1}]: có ${distinct} giá trị khác nhau.`, marks);
    }
  }
  k = -1;
  const res = ans.map((v) => v as number);
  if (record) yield mk('in-kq', `In theo thứ tự đề: ${res.join(', ')}. Tổng ${moves} bước di chuyển hai đầu (${useMo ? 'thứ tự Mo' : 'thứ tự gốc'}).`, []);
  return res;
}

export function* traceB16(input: B16Input, opts: Record<string, string>): Generator<Step<B16State>, string, void> {
  return (yield* moGen(input, opts.order !== 'goc', true)).join('\n');
}

export const presetsB16: Preset[] = [
  { label: 'Ví dụ 1', kind: 'thuong', text: '8 4\n1 2 1 3 2 2 4 1\n1 4\n3 6\n2 8\n5 5' },
  { label: 'Toàn số giống nhau', kind: 'bien', text: '5 3\n7 7 7 7 7\n1 5\n2 3\n4 4' },
  { label: 'Một phần tử', kind: 'bien', text: '1 1\n4\n1 1' },
  { label: 'Đề xếp xấu: Mo', kind: 'xau-nhat', text: '12 6\n1 2 3 1 2 3 4 5 4 5 6 6\n1 12\n2 3\n1 11\n3 4\n2 12\n4 5', options: { order: 'mo' } },
  { label: 'Đề xếp xấu: giữ thứ tự', kind: 'xau-nhat', text: '12 6\n1 2 3 1 2 3 4 5 4 5 6 6\n1 12\n2 3\n1 11\n3 4\n2 12\n4 5', options: { order: 'goc' } },
];

export const coreB16: SimCore<B16Input, B16State> = {
  inputHelp: 'Dòng 1: n q (1 ≤ n ≤ 12, 1 ≤ q ≤ 6). Dòng 2: n số 0 ≤ a_i ≤ 9. q dòng: l r (đánh số từ 1).',
  parse: parseB16,
  presets: presetsB16,
  options: [
    {
      id: 'order',
      label: 'Thứ tự xử lý',
      choices: [
        { value: 'mo', label: 'Sắp theo Mo (như code)' },
        { value: 'goc', label: 'Giữ thứ tự đề' },
      ],
    },
  ],
  random: () => {
    const n = randInt(8, 12);
    const a = Array.from({ length: n }, () => randInt(0, 5));
    const q = randInt(3, 6);
    const qs = Array.from({ length: q }, () => {
      const [l, r] = [randInt(1, n), randInt(1, n)].sort((x, y) => x - y);
      return `${l} ${r}`;
    });
    return `${n} ${q}\n${a.join(' ')}\n${qs.join('\n')}`;
  },
  trace: traceB16,
};

/** Giải trọn bài MO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const [n, q] = t;
  const a = t.slice(2, 2 + n);
  const qs: [number, number][] = [];
  for (let k = 0; k < q; k++) qs.push([t[2 + n + 2 * k], t[3 + n + 2 * k]]);
  return runToEnd(moGen({ a, qs }, true, false)).join('\n') + '\n';
}
