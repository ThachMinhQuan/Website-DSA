// B10: mỗi lần cập nhật chỉ ghi 4 dấu vào mảng hiệu D; cuối cùng cộng dồn hai chiều trên D để ra lưới thật.
// Lưới một hàng chính là mảng hiệu một chiều (hai dấu).
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Op = [number, number, number, number, number];

export interface B10Input {
  n: number;
  m: number;
  ops: Op[];
}

export interface B10State {
  n: number;
  m: number;
  /** mảng hiệu (n + 2) × (m + 2) */
  D: number[][];
  /** số ô (theo thứ tự hàng) đã được cộng dồn thành giá trị thật */
  built: number;
  /** thao tác đang ghi dấu */
  op: Op | null;
  opIndex: number;
  phase: 'mark' | 'build' | 'done';
}

const DUMMY = { anchor: '', state: null as unknown as B10State, marks: [], vars: {}, counters: {}, message: '' } as Step<B10State>;

export function parseB10(text: string): ParseResult<B10Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 1) return { ok: false, error: 'Dòng 1 cần ba số n m k.' };
  const head = lines[0].split(/\s+/);
  if (head.length !== 3 || !head.every((v) => /^\d+$/.test(v))) return { ok: false, error: 'Dòng 1 cần đúng ba số nguyên dương n m k.' };
  const [n, m, k] = head.map(Number);
  if (n < 1 || n > 6 || m < 1 || m > 6) return { ok: false, error: `n = ${n}, m = ${m}: mô phỏng nhận lưới từ 1 × 1 đến 6 × 6.` };
  if (k < 1 || k > 5) return { ok: false, error: `k = ${k}: mô phỏng nhận từ 1 đến 5 lần cập nhật.` };
  if (lines.length !== 1 + k) return { ok: false, error: `Cần 1 + k = ${1 + k} dòng, đang có ${lines.length} dòng.` };
  const ops: Op[] = [];
  for (let t = 0; t < k; t++) {
    const p = lines[1 + t].split(/\s+/);
    if (p.length !== 5 || !p.every((v) => /^-?\d+$/.test(v))) return { ok: false, error: `Dòng ${t + 2}: cần năm số nguyên r1 c1 r2 c2 v.` };
    const [r1, c1, r2, c2, v] = p.map(Number);
    if (!(1 <= r1 && r1 <= r2 && r2 <= n && 1 <= c1 && c1 <= c2 && c2 <= m))
      return { ok: false, error: `Dòng ${t + 2}: cần 1 ≤ r1 ≤ r2 ≤ ${n} và 1 ≤ c1 ≤ c2 ≤ ${m}.` };
    if (Math.abs(v) > 99) return { ok: false, error: `Dòng ${t + 2}: v = ${v}, mô phỏng nhận |v| ≤ 99.` };
    ops.push([r1, c1, r2, c2, v]);
  }
  return { ok: true, value: { n, m, ops } };
}

function* diffGen(input: B10Input, record: boolean): Generator<Step<B10State>, number[][], void> {
  const { n, m, ops } = input;
  const D = Array.from({ length: n + 2 }, () => new Array<number>(m + 2).fill(0));
  let assign = 0;
  let built = 0;
  let op: Op | null = null;
  let opIndex = 0;
  let phase: B10State['phase'] = 'mark';
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<B10State>> = {}): Step<B10State> =>
    record ? { anchor, state: { n, m, D: D.map((r) => [...r]), built, op, opIndex, phase }, marks, vars, counters: { assign }, message, ...extra } : DUMMY;

  for (let t = 0; t < ops.length; t++) {
    const [r1, c1, r2, c2, v] = ops[t];
    op = ops[t];
    opIndex = t;
    D[r1][c1] += v;
    D[r1][c2 + 1] -= v;
    D[r2 + 1][c1] -= v;
    D[r2 + 1][c2 + 1] += v;
    assign += 4;
    if (record) {
      const sv = v >= 0 ? `+${v}` : String(v);
      const nv = v >= 0 ? `−${v}` : `+${-v}`;
      yield mk(
        'danh-dau',
        `Cập nhật ${t + 1}: cộng ${v} vào (${r1},${c1})–(${r2},${c2}). Chỉ ghi 4 dấu: D[${r1}][${c1}] ${sv}, D[${r1}][${c2 + 1}] ${nv}, D[${r2 + 1}][${c1}] ${nv}, D[${r2 + 1}][${c2 + 1}] ${sv}.`,
        [
          { target: `D:${r1},${c1}`, role: 'ket-qua' },
          { target: `D:${r1},${c2 + 1}`, role: 'loai' },
          { target: `D:${r2 + 1},${c1}`, role: 'loai' },
          { target: `D:${r2 + 1},${c2 + 1}`, role: 'ket-qua' },
        ],
        { 'cập nhật': `${t + 1}/${ops.length}`, 'hình': `(${r1},${c1})–(${r2},${c2})`, v },
        t === 0 && v !== 0
          ? {
              ask: {
                prompt: `Cộng ${v} vào (${r1},${c1})–(${r2},${c2}). Ô D[${r2 + 1}][${c2 + 1}] đổi thế nào?`,
                options: [sv, nv, 'Không đổi'],
                answer: 0,
                explain: 'Hai dấu trừ ở hàng r2 + 1 và cột c2 + 1 cùng phủ vùng góc dưới phải, trừ v hai lần; ghi thêm +v ở góc đó để bù lại một lần.',
              },
            }
          : {},
      );
    }
  }
  op = null;
  phase = 'build';
  const askAt = Math.min(n * m, Math.max(1, Math.ceil((n * m) / 2) + 1));
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++) {
      const before = D[i][j];
      const val = before + D[i - 1][j] + D[i][j - 1] - D[i - 1][j - 1];
      if (record) {
        const tmp = [D[i - 1][j], D[i][j - 1], D[i - 1][j - 1]];
        D[i][j] = val;
        built++;
        assign++;
        yield mk(
          'cong-don',
          `Ô (${i},${j}) = D[${i}][${j}] + trên + trái − chéo = ${before} + ${tmp[0]} + ${tmp[1]} − ${tmp[2]} = ${val}.`,
          [
            { target: `D:${i},${j}`, role: 'dang-xet' },
            { target: `D:${i - 1},${j}`, role: 'so-sanh' },
            { target: `D:${i},${j - 1}`, role: 'so-sanh' },
            { target: `D:${i - 1},${j - 1}`, role: 'loai' },
            { target: `A:${i},${j}`, role: 'ket-qua' },
          ],
          { i, j, 'dấu ở ô': before, 'giá trị thật': val },
          built === askAt
            ? {
                ask: {
                  prompt: `Dấu ở D[${i}][${j}] là ${before}; ô trên ${tmp[0]}, ô trái ${tmp[1]}, ô chéo ${tmp[2]}. Giá trị thật của ô (${i},${j})?`,
                  options: [String(val), String(before + tmp[0] + tmp[1] + tmp[2]), String(tmp[0] + tmp[1] - tmp[2])].filter((x, q, arr) => arr.indexOf(x) === q),
                  answer: 0,
                  explain: 'Giá trị thật là tổng mọi dấu nằm phía trên bên trái (kể cả ô đó): đúng công thức cộng dồn hai chiều của bài B9.',
                },
              }
            : {},
        );
      } else {
        D[i][j] = val;
      }
    }
  phase = 'done';
  const res = Array.from({ length: n }, (_, i) => D[i + 1].slice(1, m + 1));
  if (record) yield mk('in-kq', `Xong: ${ops.length} lần cập nhật chỉ tốn ${4 * ops.length} phép ghi, cộng dồn ${n * m} ô một lần.`, [], { 'phép gán': assign });
  return res;
}

export function* traceB10(input: B10Input): Generator<Step<B10State>, string, void> {
  return (yield* diffGen(input, true)).map((r) => r.join(' ')).join('\n');
}

export const presetsB10: Preset[] = [
  { label: 'Lưới 3 × 4', kind: 'thuong', text: '3 4 2\n1 1 2 3 5\n2 2 3 4 -2' },
  { label: 'Một hàng: mảng hiệu 1 chiều', kind: 'thuong', text: '1 6 3\n1 2 1 4 3\n1 3 1 6 1\n1 1 1 1 7' },
  { label: 'Hình chạm mép', kind: 'bien', text: '3 3 2\n1 1 3 3 4\n3 3 3 3 -4' },
  { label: 'Hai hình triệt tiêu', kind: 'bien', text: '2 3 2\n1 1 2 2 6\n1 1 2 2 -6' },
  { label: 'Lưới 6 × 6, 5 lần', kind: 'xau-nhat', text: '6 6 5\n1 1 6 6 1\n2 2 5 5 2\n3 3 4 4 3\n1 4 3 6 -1\n4 1 6 3 5' },
];

export const coreB10: SimCore<B10Input, B10State> = {
  inputHelp: 'Dòng 1: n m k (lưới tối đa 6 × 6, tối đa 5 lần cập nhật). k dòng tiếp: r1 c1 r2 c2 v, cộng v (|v| ≤ 99) vào hình chữ nhật (đánh số từ 1).',
  parse: parseB10,
  presets: presetsB10,
  random: () => {
    const n = randInt(2, 5);
    const m = randInt(2, 5);
    const k = randInt(2, 4);
    const ops = Array.from({ length: k }, () => {
      const [r1, r2] = [randInt(1, n), randInt(1, n)].sort((x, y) => x - y);
      const [c1, c2] = [randInt(1, m), randInt(1, m)].sort((x, y) => x - y);
      return `${r1} ${c1} ${r2} ${c2} ${randInt(-5, 9) || 1}`;
    });
    return `${n} ${m} ${k}\n${ops.join('\n')}`;
  },
  trace: traceB10,
};

/** Giải trọn bài MANGHIEU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const [n, m, k] = t;
  const ops: Op[] = [];
  for (let q = 0; q < k; q++) {
    const b = 3 + 5 * q;
    ops.push([t[b], t[b + 1], t[b + 2], t[b + 3], t[b + 4]]);
  }
  return runToEnd(diffGen({ n, m, ops }, false)).map((r) => r.join(' ')).join('\n') + '\n';
}
