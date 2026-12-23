// B15: chia mảng thành các khối dài B ≈ √n, giữ tổng mỗi khối. Gán: sửa một phần tử và tổng khối của nó.
// Hỏi tổng đoạn: phần lẻ hai đầu cộng từng phần tử, các khối nằm trọn bên trong cộng bằng tổng khối.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Query = [number, number, number];

export interface B15Input {
  a: number[];
  qs: Query[];
}

export interface B15State {
  a: number[];
  B: number;
  blk: (number | null)[];
  qs: Query[];
  cur: number;
  s: number | null;
  answers: number[];
}

const DUMMY = { anchor: '', state: null as unknown as B15State, marks: [], vars: {}, counters: {}, message: '' } as Step<B15State>;

export function parseB15(text: string): ParseResult<B15Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return { ok: false, error: 'Cần dòng "n q", dòng dãy a và q dòng thao tác.' };
  const h = parseInts(lines[0]);
  if (!h.ok || h.nums.length !== 2) return { ok: false, error: 'Dòng 1 cần đúng hai số n q.' };
  const [n, q] = h.nums;
  if (n < 1 || n > 16) return { ok: false, error: `n = ${n}: mô phỏng nhận 1 ≤ n ≤ 16.` };
  if (q < 1 || q > 6) return { ok: false, error: `q = ${q}: mô phỏng nhận 1 ≤ q ≤ 6 thao tác.` };
  if (lines.length !== 2 + q) return { ok: false, error: `Cần 2 + q = ${2 + q} dòng, đang có ${lines.length}.` };
  const r = parseInts(lines[1]);
  if (!r.ok) return { ok: false, error: `Dòng 2: "${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== n) return { ok: false, error: `Dòng 2 cần ${n} số, đang có ${r.nums.length}.` };
  const bad = r.nums.findIndex((x) => Math.abs(x) > 99);
  if (bad >= 0) return { ok: false, error: `a[${bad + 1}] = ${r.nums[bad]}: mô phỏng nhận |a_i| ≤ 99.` };
  const qs: Query[] = [];
  for (let k = 0; k < q; k++) {
    const p = parseInts(lines[2 + k]);
    if (!p.ok) return { ok: false, error: `Dòng ${3 + k}: "${p.bad}" không phải số nguyên.` };
    if (p.nums.length !== 3) return { ok: false, error: `Dòng ${3 + k}: cần ba số "1 i v" hoặc "2 l r".` };
    const [t, x, y] = p.nums;
    if (t === 1) {
      if (x < 1 || x > n) return { ok: false, error: `Dòng ${3 + k}: chỉ số i = ${x} phải trong 1..${n}.` };
      if (Math.abs(y) > 99) return { ok: false, error: `Dòng ${3 + k}: mô phỏng nhận |v| ≤ 99.` };
    } else if (t === 2) {
      if (!(1 <= x && x <= y && y <= n)) return { ok: false, error: `Dòng ${3 + k}: cần 1 ≤ l ≤ r ≤ ${n}.` };
    } else return { ok: false, error: `Dòng ${3 + k}: loại thao tác phải là 1 (gán) hoặc 2 (hỏi tổng).` };
    qs.push([t, x, y]);
  }
  return { ok: true, value: { a: r.nums, qs } };
}

function* sqrtGen(input: B15Input, B: number, record: boolean): Generator<Step<B15State>, number[], void> {
  const a = [...input.a];
  const { qs } = input;
  const n = a.length;
  const nb = Math.ceil(n / B);
  const blk: (number | null)[] = new Array(nb).fill(null);
  const answers: number[] = [];
  let cur = -1;
  let s: number | null = null;
  let visit = 0;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<B15State>> = {}): Step<B15State> =>
    record ? { anchor, state: { a: [...a], B, blk: [...blk], qs, cur, s, answers: [...answers] }, marks, vars, counters: { visit }, message, ...extra } : DUMMY;

  for (let b = 0; b < nb; b++) {
    let t = 0;
    const marks: Mark[] = [{ target: `blk:${b}`, role: 'ket-qua' }];
    for (let i = b * B; i < Math.min(n, (b + 1) * B); i++) {
      t += a[i];
      marks.push({ target: `a:${i}`, role: 'dang-xet' });
    }
    blk[b] = t;
    if (record) yield mk('dung', `Khối ${b} gồm a[${b * B + 1}..${Math.min(n, (b + 1) * B)}], tổng ${t}.`, marks, { B, 'khối': b, 'tổng khối': t });
  }
  for (cur = 0; cur < qs.length; cur++) {
    const [type, x, y] = qs[cur];
    if (type === 1) {
      const i = x - 1;
      const b = Math.floor(i / B);
      const old = a[i];
      blk[b] = (blk[b] as number) + y - old;
      a[i] = y;
      visit++;
      if (record)
        yield mk('gan', `Gán a[${x}] = ${y}: tổng khối ${b} thay đổi ${y - old >= 0 ? '+' : ''}${y - old}, thành ${blk[b]}. O(1).`, [{ target: `a:${i}`, role: 'ket-qua' }, { target: `blk:${b}`, role: 'ket-qua' }], {
          'thao tác': `gán a[${x}] = ${y}`,
          'khối': b,
        });
      continue;
    }
    const l = x - 1;
    const r = y - 1;
    const bl = Math.floor(l / B);
    const br = Math.floor(r / B);
    const range: Mark[] = [];
    for (let i = l; i <= r; i++) range.push({ target: `a:${i}`, role: 'so-sanh' });
    s = 0;
    const qv = { 'thao tác': `tổng [${x}, ${y}]` };
    if (bl === br) {
      for (let i = l; i <= r; i++) {
        s += a[i];
        visit++;
        if (record) yield mk('cung-khoi', `l và r cùng khối ${bl}: cộng thẳng a[${i + 1}] = ${a[i]}, tổng tạm ${s}.`, [...range, { target: `a:${i}`, role: 'dang-xet' }], { ...qv, 's': s });
      }
    } else {
      for (let i = l; i < (bl + 1) * B; i++) {
        s += a[i];
        visit++;
        if (record) yield mk('le-trai', `Phần lẻ bên trái (khối ${bl} không trọn): cộng a[${i + 1}] = ${a[i]}, tổng tạm ${s}.`, [...range, { target: `a:${i}`, role: 'dang-xet' }], { ...qv, 's': s });
      }
      for (let b = bl + 1; b < br; b++) {
        s += blk[b] as number;
        visit++;
        if (record) {
          const marks: Mark[] = [...range, { target: `blk:${b}`, role: 'dang-xet' }];
          for (let i = b * B; i < (b + 1) * B; i++) marks.push({ target: `a:${i}`, role: 'da-chot' });
          yield mk(
            'khoi',
            `Khối ${b} nằm trọn trong đoạn: cộng luôn tổng khối ${blk[b]} (thay vì ${B} phần tử), tổng tạm ${s}.`,
            marks,
            { ...qv, 's': s },
            b === bl + 1
              ? {
                  ask: {
                    prompt: `Tổng khối ${b} là ${blk[b]}, tổng tạm trước đó ${s - (blk[b] as number)}. Tổng tạm sau bước này?`,
                    options: [String(s), String(s - (blk[b] as number)), String(s + (blk[b] as number)), String(s + 1)].filter((v, k, arr) => arr.indexOf(v) === k).slice(0, 3),
                    answer: 0,
                    explain: 'Cộng tổng khối một lần thay cho cộng từng phần tử của khối.',
                  },
                }
              : {},
          );
        }
      }
      for (let i = br * B; i <= r; i++) {
        s += a[i];
        visit++;
        if (record) yield mk('le-phai', `Phần lẻ bên phải (khối ${br} không trọn): cộng a[${i + 1}] = ${a[i]}, tổng tạm ${s}.`, [...range, { target: `a:${i}`, role: 'dang-xet' }], { ...qv, 's': s });
      }
    }
    answers.push(s);
    if (record) yield mk('in-kq', `Tổng đoạn [${x}, ${y}] = ${s}.`, range.map((m) => ({ ...m, role: 'ket-qua' as const })), { ...qv, 's': s });
    s = null;
  }
  cur = -1;
  if (record) yield mk('in-kq', `Xong. Tổng cộng chạm ${visit} ô (phần tử hoặc khối). Với B ≈ √n, mỗi lần hỏi chạm tối đa khoảng 3√n ô.`, [], { 'đã in': answers.join(' ') || '(trống)' });
  return answers;
}

function pickB(n: number, opt: string | undefined): number {
  if (opt === '1') return 1;
  if (opt === 'n') return n;
  return Math.max(1, Math.floor(Math.sqrt(n)));
}

export function* traceB15(input: B15Input, opts: Record<string, string>): Generator<Step<B15State>, string, void> {
  return (yield* sqrtGen(input, pickB(input.a.length, opts.B), true)).join('\n');
}

export const presetsB15: Preset[] = [
  { label: 'Ví dụ 1', kind: 'thuong', text: '8 4\n3 1 4 1 5 9 2 6\n2 1 8\n2 2 6\n1 4 10\n2 3 7' },
  { label: 'n = 16, khối dài 4', kind: 'thuong', text: '16 3\n5 2 8 1 9 3 7 4 6 2 8 3 1 5 9 2\n2 3 14\n1 8 -4\n2 3 14' },
  { label: 'Đoạn trong một khối', kind: 'bien', text: '9 2\n1 2 3 4 5 6 7 8 9\n2 4 6\n2 5 5' },
  { label: 'Một khối duy nhất: như cộng thẳng', kind: 'xau-nhat', text: '12 1\n1 1 1 1 1 1 1 1 1 1 1 1\n2 1 12', options: { B: 'n' } },
  { label: 'Mỗi phần tử một khối', kind: 'xau-nhat', text: '12 1\n1 1 1 1 1 1 1 1 1 1 1 1\n2 1 12', options: { B: '1' } },
];

export const coreB15: SimCore<B15Input, B15State> = {
  inputHelp: 'Dòng 1: n q (1 ≤ n ≤ 16, 1 ≤ q ≤ 6). Dòng 2: n số (|a_i| ≤ 99). q dòng: "1 i v" gán a_i = v, "2 l r" hỏi tổng a_l..a_r (đánh số từ 1).',
  parse: parseB15,
  presets: presetsB15,
  options: [
    {
      id: 'B',
      label: 'Cỡ khối B',
      choices: [
        { value: 'auto', label: 'B = ⌊√n⌋ (như code)' },
        { value: '1', label: 'B = 1' },
        { value: 'n', label: 'B = n' },
      ],
    },
  ],
  random: () => {
    const n = randInt(9, 16);
    const a = Array.from({ length: n }, () => randInt(-9, 20));
    const qs = Array.from({ length: 4 }, (_, k) => {
      if (k === 1) return `1 ${randInt(1, n)} ${randInt(-9, 20)}`;
      const l = randInt(1, Math.floor(n / 3));
      return `2 ${l} ${randInt(Math.ceil((2 * n) / 3), n)}`;
    });
    return `${n} 4\n${a.join(' ')}\n${qs.join('\n')}`;
  },
  trace: traceB15,
};

/** Giải trọn bài CHIACAN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const [n, q] = t;
  const a = t.slice(2, 2 + n);
  const qs: Query[] = [];
  for (let k = 0; k < q; k++) {
    const b = 2 + n + 3 * k;
    qs.push([t[b], t[b + 1], t[b + 2]]);
  }
  const ans = runToEnd(sqrtGen({ a, qs }, pickB(n, 'auto'), false));
  return ans.length ? ans.join('\n') + '\n' : '';
}
