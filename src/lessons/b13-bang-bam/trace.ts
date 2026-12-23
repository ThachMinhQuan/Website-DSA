// B13: bảng băm M ô, ô h = x mod M giữ một chuỗi các khóa. Thêm, xóa, hỏi đều: băm → dò chuỗi → xử lý.
// Mô phỏng cho chọn M nhỏ để thấy va chạm; M = 1 biến bảng băm thành một danh sách dò tuần tự.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B13Input {
  ops: [number, number][];
}

export interface B13State {
  M: number;
  buckets: number[][];
  ops: [number, number][];
  cur: number;
  h: number;
  answers: number[];
}

const DUMMY = { anchor: '', state: null as unknown as B13State, marks: [], vars: {}, counters: {}, message: '' } as Step<B13State>;
const OP_NAME = ['', 'thêm', 'xóa', 'hỏi'];

export function parseB13(text: string): ParseResult<B13Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 1) return { ok: false, error: 'Dòng 1 cần số thao tác q.' };
  const h = parseInts(lines[0]);
  if (!h.ok || h.nums.length !== 1) return { ok: false, error: 'Dòng 1 cần đúng một số q.' };
  const q = h.nums[0];
  if (q < 1 || q > 12) return { ok: false, error: `q = ${q}: mô phỏng nhận 1 ≤ q ≤ 12 thao tác.` };
  if (lines.length !== q + 1) return { ok: false, error: `Cần ${q} dòng thao tác sau dòng 1, đang có ${lines.length - 1}.` };
  const ops: [number, number][] = [];
  for (let i = 0; i < q; i++) {
    const p = parseInts(lines[1 + i]);
    if (!p.ok) return { ok: false, error: `Dòng ${i + 2}: "${p.bad}" không phải số nguyên.` };
    if (p.nums.length !== 2) return { ok: false, error: `Dòng ${i + 2}: cần hai số "loại x".` };
    const [t, x] = p.nums;
    if (t < 1 || t > 3) return { ok: false, error: `Dòng ${i + 2}: loại thao tác phải là 1 (thêm), 2 (xóa) hoặc 3 (hỏi).` };
    if (x < 0 || x > 999) return { ok: false, error: `Dòng ${i + 2}: mô phỏng nhận 0 ≤ x ≤ 999.` };
    ops.push([t, x]);
  }
  return { ok: true, value: { ops } };
}

function* hashGen(input: B13Input, M: number, record: boolean): Generator<Step<B13State>, number[], void> {
  const { ops } = input;
  const buckets: number[][] = Array.from({ length: M }, () => []);
  const answers: number[] = [];
  let compare = 0;
  let cur = -1;
  let h = -1;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<B13State>> = {}): Step<B13State> =>
    record ? { anchor, state: { M, buckets: buckets.map((b) => [...b]), ops, cur, h, answers: [...answers] }, marks, vars, counters: { compare }, message, ...extra } : DUMMY;

  for (cur = 0; cur < ops.length; cur++) {
    const [t, x] = ops[cur];
    h = x % M;
    const b = buckets[h];
    const base = { 'thao tác': `${OP_NAME[t]} ${x}`, h };
    if (record)
      yield mk(
        'bam',
        `Thao tác ${cur + 1}: ${OP_NAME[t]} ${x}. Băm: h = ${x} mod ${M} = ${h}. Chuỗi ở ô ${h} có ${b.length} khóa.`,
        [{ target: `b:${h}`, role: 'dang-xet' }],
        base,
        !asked && M > 1
          ? ((asked = true),
            {
              ask: {
                prompt: `M = ${M}. Khóa ${x} vào ô nào?`,
                options: [String(h), String((h + 1) % M), String(Math.floor(x / M) % M)].filter((v, i, arr) => arr.indexOf(v) === i),
                answer: 0,
                explain: `Ô = phần dư khi chia cho số ô: ${x} = ${Math.floor(x / M)}·${M} + ${h}.`,
              },
            })
          : {},
      );
    let pos = -1;
    for (let i = 0; i < b.length; i++) {
      compare++;
      if (b[i] === x) {
        pos = i;
        if (record) yield mk('tim', `So ${b[i]} với ${x}: bằng. Tìm thấy ở vị trí ${i} của chuỗi.`, [{ target: `b:${h}`, role: 'dang-xet' }, { target: `n:${h},${i}`, role: 'ket-qua' }], { ...base, 'vị trí': i });
        break;
      }
      if (record) yield mk('tim', `So ${b[i]} với ${x}: khác (va chạm cùng ô ${h}), dò tiếp.`, [{ target: `b:${h}`, role: 'dang-xet' }, { target: `n:${h},${i}`, role: 'so-sanh' }], { ...base, 'vị trí': i });
    }
    if (t === 1) {
      if (pos < 0) {
        b.push(x);
        if (record) yield mk('them', `Chưa có ${x}: nối vào cuối chuỗi ô ${h}.`, [{ target: `n:${h},${b.length - 1}`, role: 'ket-qua' }], base);
      } else if (record) yield mk('them', `${x} đã có, không thêm lần nữa.`, [{ target: `n:${h},${pos}`, role: 'da-chot' }], base);
    } else if (t === 2) {
      if (pos >= 0) {
        const last = b[b.length - 1];
        b[pos] = last;
        b.pop();
        if (record)
          yield mk(
            'xoa',
            pos < b.length ? `Xóa ${x}: chép khóa cuối chuỗi (${last}) đè lên vị trí ${pos}, bỏ phần tử cuối. O(1), không cần dời.` : `Xóa ${x}: nó đang ở cuối chuỗi, bỏ luôn.`,
            pos < b.length ? [{ target: `n:${h},${pos}`, role: 'ket-qua' }] : [{ target: `b:${h}`, role: 'loai' }],
            base,
          );
      } else if (record) yield mk('xoa', `Không có ${x}: không làm gì.`, [{ target: `b:${h}`, role: 'loai' }], base);
    } else {
      answers.push(pos >= 0 ? 1 : 0);
      if (record) yield mk('hoi', `Hỏi ${x}: ${pos >= 0 ? 'có, in 1' : 'không có, in 0'}.`, pos >= 0 ? [{ target: `n:${h},${pos}`, role: 'ket-qua' }] : [{ target: `b:${h}`, role: 'loai' }], { ...base, 'in': pos >= 0 ? 1 : 0 });
    }
  }
  cur = -1;
  h = -1;
  if (record) {
    const longest = Math.max(...buckets.map((b) => b.length));
    yield mk('hoi', `Xong ${ops.length} thao tác, ${compare} lần so sánh khóa. Chuỗi dài nhất: ${longest} khóa.`, [], { 'đã in': answers.join(' ') || '(trống)' });
  }
  return answers;
}

export function* traceB13(input: B13Input, opts: Record<string, string>): Generator<Step<B13State>, string, void> {
  const M = Number(opts.M ?? '7') || 7;
  const ans = yield* hashGen(input, M, true);
  return ans.join('\n');
}

export const presetsB13: Preset[] = [
  { label: 'Có va chạm', kind: 'thuong', text: '8\n1 12\n1 5\n1 19\n1 30\n3 19\n2 5\n3 5\n3 12' },
  { label: 'Thêm trùng, xóa không có', kind: 'bien', text: '6\n3 42\n2 42\n1 42\n1 42\n3 42\n2 42' },
  { label: 'Mọi khóa cùng ô', kind: 'bien', text: '7\n1 3\n1 10\n1 17\n1 24\n1 31\n3 31\n3 38' },
  { label: 'M = 1: thành danh sách', kind: 'xau-nhat', text: '8\n1 4\n1 8\n1 15\n1 16\n1 23\n1 42\n3 42\n3 7', options: { M: '1' } },
  { label: 'M = 10: chữ số cuối', kind: 'thuong', text: '7\n1 120\n1 300\n1 50\n1 77\n3 90\n2 300\n3 120', options: { M: '10' } },
];

export const coreB13: SimCore<B13Input, B13State> = {
  inputHelp: 'Dòng 1: q (1 ≤ q ≤ 12). q dòng tiếp: "1 x" thêm, "2 x" xóa, "3 x" hỏi (0 ≤ x ≤ 999). Bài thật dùng M = 200003 ô.',
  parse: parseB13,
  presets: presetsB13,
  options: [
    {
      id: 'M',
      label: 'Số ô M',
      choices: [
        { value: '7', label: 'M = 7' },
        { value: '10', label: 'M = 10' },
        { value: '1', label: 'M = 1 (ca xấu)' },
      ],
    },
  ],
  random: () => {
    const q = randInt(6, 12);
    const pool = Array.from({ length: 5 }, () => randInt(0, 60));
    const ops = Array.from({ length: q }, (_, i) => `${i < 3 ? 1 : randInt(1, 3)} ${pool[randInt(0, pool.length - 1)]}`);
    return `${q}\n${ops.join('\n')}`;
  },
  trace: traceB13,
};

/** Giải trọn bài BANGBAM bằng chính generator ở trên (record = false, M như code). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const q = t[0];
  const ops: [number, number][] = [];
  for (let k = 0; k < q; k++) ops.push([t[1 + 2 * k], t[2 + 2 * k]]);
  const ans = runToEnd(hashGen({ ops }, 200003, false));
  return ans.length ? ans.join('\n') + '\n' : '';
}
