// B9: dựng bảng cộng dồn hai chiều từng ô bằng công thức bốn miền, rồi trả lời từng truy vấn hình chữ
// nhật bằng bốn ô của bảng. Lưới một hàng chính là mảng cộng dồn một chiều.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B9Input {
  n: number;
  m: number;
  a: number[][];
  q: [number, number, number, number][];
}

export interface B9State {
  n: number;
  m: number;
  a: number[][];
  /** bảng P (n + 1) × (m + 1), null là ô chưa tính */
  P: (number | null)[][];
  query: [number, number, number, number] | null;
  answers: number[];
  phase: 'build' | 'query' | 'done';
}

const DUMMY = { anchor: '', state: null as unknown as B9State, marks: [], vars: {}, counters: {}, message: '' } as Step<B9State>;

export function parseB9(text: string): ParseResult<B9Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 1) return { ok: false, error: 'Dòng 1 cần ba số n m q.' };
  const head = lines[0].split(/\s+/);
  if (head.length !== 3 || !head.every((v) => /^\d+$/.test(v))) return { ok: false, error: 'Dòng 1 cần đúng ba số nguyên dương n m q.' };
  const [n, m, q] = head.map(Number);
  if (n < 1 || n > 6 || m < 1 || m > 6) return { ok: false, error: `n = ${n}, m = ${m}: mô phỏng nhận lưới từ 1 × 1 đến 6 × 6.` };
  if (q < 1 || q > 5) return { ok: false, error: `q = ${q}: mô phỏng nhận từ 1 đến 5 truy vấn.` };
  if (lines.length !== 1 + n + q) return { ok: false, error: `Cần 1 + n + q = ${1 + n + q} dòng (dòng đầu, ${n} hàng lưới, ${q} truy vấn), đang có ${lines.length} dòng.` };
  const a: number[][] = [];
  for (let i = 0; i < n; i++) {
    const t = lines[1 + i].split(/\s+/);
    if (t.length !== m) return { ok: false, error: `Hàng ${i + 1} của lưới cần ${m} số, đang có ${t.length}.` };
    const row = t.map(Number);
    const bad = t.findIndex((v, j) => !/^-?\d+$/.test(v) || Math.abs(row[j]) > 99);
    if (bad >= 0) return { ok: false, error: `Hàng ${i + 1}, cột ${bad + 1}: "${t[bad]}" cần là số nguyên trong khoảng ±99.` };
    a.push(row);
  }
  const qs: [number, number, number, number][] = [];
  for (let k = 0; k < q; k++) {
    const t = lines[1 + n + k].split(/\s+/);
    if (t.length !== 4 || !t.every((v) => /^\d+$/.test(v))) return { ok: false, error: `Truy vấn ${k + 1}: cần bốn số r1 c1 r2 c2.` };
    const [r1, c1, r2, c2] = t.map(Number);
    if (!(1 <= r1 && r1 <= r2 && r2 <= n && 1 <= c1 && c1 <= c2 && c2 <= m))
      return { ok: false, error: `Truy vấn ${k + 1}: cần 1 ≤ r1 ≤ r2 ≤ ${n} và 1 ≤ c1 ≤ c2 ≤ ${m}.` };
    qs.push([r1, c1, r2, c2]);
  }
  return { ok: true, value: { n, m, a, q: qs } };
}

function* prefixGen(input: B9Input, record: boolean): Generator<Step<B9State>, number[], void> {
  const { n, m, a, q } = input;
  const P: (number | null)[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 || j === 0 ? 0 : null)));
  const answers: number[] = [];
  let assign = 0;
  let query: B9State['query'] = null;
  let phase: B9State['phase'] = 'build';
  const g = (i: number, j: number) => P[i][j] as number;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<B9State>> = {}): Step<B9State> =>
    record
      ? {
          anchor,
          state: { n, m, a, P: P.map((r) => [...r]), query, answers: [...answers], phase },
          marks,
          vars,
          counters: { assign },
          message,
          ...extra,
        }
      : DUMMY;
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++) {
      const v = a[i - 1][j - 1] + g(i - 1, j) + g(i, j - 1) - g(i - 1, j - 1);
      P[i][j] = v;
      assign++;
      if (record)
        yield mk(
          'dung',
          `P[${i}][${j}] = a[${i}][${j}] + P[${i - 1}][${j}] + P[${i}][${j - 1}] − P[${i - 1}][${j - 1}] = ${a[i - 1][j - 1]} + ${g(i - 1, j)} + ${g(i, j - 1)} − ${g(i - 1, j - 1)} = ${v}.`,
          [
            { target: `a:${i - 1},${j - 1}`, role: 'dang-xet' },
            { target: `P:${i},${j}`, role: 'ket-qua' },
            { target: `P:${i - 1},${j}`, role: 'so-sanh' },
            { target: `P:${i},${j - 1}`, role: 'so-sanh' },
            { target: `P:${i - 1},${j - 1}`, role: 'loai' },
          ],
          { i, j, 'a[i][j]': a[i - 1][j - 1], 'P[i][j]': v },
          j === m && i === Math.ceil(n / 2)
            ? { ask: { prompt: `P[${i - 1}][${j}] = ${g(i - 1, j)}, P[${i}][${j - 1}] = ${g(i, j - 1)}, P[${i - 1}][${j - 1}] = ${g(i - 1, j - 1)}, a = ${a[i - 1][j - 1]}. P[${i}][${j}] = ?`, options: [String(v), String(v + 2 * g(i - 1, j - 1)), String(v - a[i - 1][j - 1])].filter((x, k, arr) => arr.indexOf(x) === k), answer: 0, explain: 'Hai hình chữ nhật trên và trái chồng nhau ở góc P[i−1][j−1], bị cộng hai lần nên trừ đi một lần.' } }
            : {},
        );
    }
  phase = 'query';
  for (const [r1, c1, r2, c2] of q) {
    query = [r1, c1, r2, c2];
    const s = g(r2, c2) - g(r1 - 1, c2) - g(r2, c1 - 1) + g(r1 - 1, c1 - 1);
    answers.push(s);
    if (record) {
      const marks: Mark[] = [];
      for (let i = r1; i <= r2; i++) for (let j = c1; j <= c2; j++) marks.push({ target: `a:${i - 1},${j - 1}`, role: 'dang-xet' });
      marks.push({ target: `P:${r2},${c2}`, role: 'ket-qua' }, { target: `P:${r1 - 1},${c2}`, role: 'loai' }, { target: `P:${r2},${c1 - 1}`, role: 'loai' }, { target: `P:${r1 - 1},${c1 - 1}`, role: 'so-sanh' });
      yield mk(
        'truy-van',
        `Tổng hình chữ nhật (${r1},${c1})–(${r2},${c2}) = P[${r2}][${c2}] − P[${r1 - 1}][${c2}] − P[${r2}][${c1 - 1}] + P[${r1 - 1}][${c1 - 1}] = ${g(r2, c2)} − ${g(r1 - 1, c2)} − ${g(r2, c1 - 1)} + ${g(r1 - 1, c1 - 1)} = ${s}.`,
        marks,
        { 'truy vấn': `(${r1},${c1})–(${r2},${c2})`, 'kết quả': s },
        { ask: { prompt: `Tổng hình chữ nhật (${r1},${c1})–(${r2},${c2}) bằng bao nhiêu?`, options: [String(s), String(s - g(r1 - 1, c1 - 1) * 2), String(g(r2, c2) - g(r1 - 1, c2) - g(r2, c1 - 1))].filter((x, k, arr) => arr.indexOf(x) === k), answer: 0, explain: 'Lấy hình lớn, bỏ dải phía trên và dải bên trái; góc trên trái bị bỏ hai lần nên cộng lại một lần.' } },
      );
    }
  }
  phase = 'done';
  query = null;
  if (record) yield mk('in-kq', `Đã trả lời ${q.length} truy vấn: ${answers.join(', ')}. Mỗi truy vấn chỉ đọc 4 ô.`, [], { 'kết quả': answers.join(', ') });
  return answers;
}

export function* traceB9(input: B9Input): Generator<Step<B9State>, string, void> {
  return (yield* prefixGen(input, true)).join('\n');
}

export const presetsB9: Preset[] = [
  { label: 'Lưới 3 × 4', kind: 'thuong', text: '3 4 3\n1 2 3 4\n5 6 7 8\n9 10 11 12\n2 2 3 3\n1 1 3 4\n2 4 2 4' },
  { label: 'Một hàng: cộng dồn 1 chiều', kind: 'thuong', text: '1 6 2\n3 -1 4 1 -5 9\n1 2 1 5\n1 1 1 6' },
  { label: 'Có số âm', kind: 'bien', text: '3 3 2\n-5 2 0\n7 -3 -1\n4 4 -9\n1 1 1 1\n2 2 3 3' },
  { label: 'Lưới 1 × 1', kind: 'bien', text: '1 1 1\n42\n1 1 1 1' },
  { label: 'Lưới 6 × 6', kind: 'xau-nhat', text: '6 6 3\n1 2 3 4 5 6\n2 3 4 5 6 7\n3 4 5 6 7 8\n4 5 6 7 8 9\n5 6 7 8 9 10\n6 7 8 9 10 11\n1 1 6 6\n3 2 5 4\n6 6 6 6' },
];

export const coreB9: SimCore<B9Input, B9State> = {
  inputHelp: 'Dòng 1: n m q (lưới tối đa 6 × 6, tối đa 5 truy vấn). n dòng tiếp: các số của lưới (±99). q dòng cuối: r1 c1 r2 c2 (đánh số từ 1).',
  parse: parseB9,
  presets: presetsB9,
  random: () => {
    const n = randInt(2, 5);
    const m = randInt(2, 5);
    const rows = Array.from({ length: n }, () => Array.from({ length: m }, () => randInt(-9, 20)).join(' '));
    const qs = Array.from({ length: 3 }, () => {
      const [r1, r2] = [randInt(1, n), randInt(1, n)].sort((x, y) => x - y);
      const [c1, c2] = [randInt(1, m), randInt(1, m)].sort((x, y) => x - y);
      return `${r1} ${c1} ${r2} ${c2}`;
    });
    return `${n} ${m} 3\n${rows.join('\n')}\n${qs.join('\n')}`;
  },
  trace: traceB9,
};

/** Giải trọn bài CONGDON bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const [n, m, q] = t;
  const a = Array.from({ length: n }, (_, i) => t.slice(3 + i * m, 3 + (i + 1) * m));
  const qs: [number, number, number, number][] = [];
  for (let k = 0; k < q; k++) {
    const b = 3 + n * m + 4 * k;
    qs.push([t[b], t[b + 1], t[b + 2], t[b + 3]]);
  }
  return runToEnd(prefixGen({ n, m, a, q: qs }, false)).join('\n') + '\n';
}
