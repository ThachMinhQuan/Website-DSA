// B17: mỗi cây i có khoảng đáp án [lo, hi]. Mỗi vòng: gom các cây theo mid, quét các ngày 1..m một lần
// (cộng đoạn bằng Fenwick), đến ngày mid của cây nào thì kiểm cây đó. Sau ⌈log2(m + 1)⌉ vòng mọi khoảng co về một điểm.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Day = [number, number, number];

export interface B17Input {
  need: number[];
  days: Day[];
}

export interface B17State {
  need: number[];
  days: Day[];
  lo: number[];
  hi: number[];
  mid: (number | null)[];
  round: number;
  /** ngày đang quét trong vòng (0 = chưa quét) */
  day: number;
  /** lượng nước hiện tại của mỗi cây trong lần quét này */
  water: number[];
  checking: number;
}

const DUMMY = { anchor: '', state: null as unknown as B17State, marks: [], vars: {}, counters: {}, message: '' } as Step<B17State>;

export function parseB17(text: string): ParseResult<B17Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return { ok: false, error: 'Cần dòng "n m", dòng nhu cầu và m dòng ngày tưới.' };
  const h = parseInts(lines[0]);
  if (!h.ok || h.nums.length !== 2) return { ok: false, error: 'Dòng 1 cần đúng hai số n m.' };
  const [n, m] = h.nums;
  if (n < 1 || n > 6) return { ok: false, error: `n = ${n}: mô phỏng nhận 1 ≤ n ≤ 6 cây.` };
  if (m < 1 || m > 8) return { ok: false, error: `m = ${m}: mô phỏng nhận 1 ≤ m ≤ 8 ngày.` };
  if (lines.length !== 2 + m) return { ok: false, error: `Cần 2 + m = ${2 + m} dòng, đang có ${lines.length}.` };
  const k = parseInts(lines[1]);
  if (!k.ok) return { ok: false, error: `Dòng 2: "${k.bad}" không phải số nguyên.` };
  if (k.nums.length !== n) return { ok: false, error: `Dòng 2 cần ${n} số nhu cầu, đang có ${k.nums.length}.` };
  if (k.nums.some((x) => x < 1 || x > 999)) return { ok: false, error: 'Dòng 2: mô phỏng nhận nhu cầu từ 1 đến 999.' };
  const days: Day[] = [];
  for (let t = 0; t < m; t++) {
    const p = parseInts(lines[2 + t]);
    if (!p.ok) return { ok: false, error: `Dòng ${3 + t}: "${p.bad}" không phải số nguyên.` };
    if (p.nums.length !== 3) return { ok: false, error: `Dòng ${3 + t}: cần ba số l r v.` };
    const [l, r, v] = p.nums;
    if (!(1 <= l && l <= r && r <= n)) return { ok: false, error: `Dòng ${3 + t}: cần 1 ≤ l ≤ r ≤ ${n}.` };
    if (v < 1 || v > 99) return { ok: false, error: `Dòng ${3 + t}: mô phỏng nhận 1 ≤ v ≤ 99.` };
    days.push([l, r, v]);
  }
  return { ok: true, value: { need: k.nums, days } };
}

function* pbsGen(input: B17Input, record: boolean): Generator<Step<B17State>, number[], void> {
  const { need, days } = input;
  const n = need.length;
  const m = days.length;
  const lo = new Array<number>(n).fill(1);
  const hi = new Array<number>(n).fill(m + 1);
  const mid: (number | null)[] = new Array(n).fill(null);
  let round = 0;
  let day = 0;
  let water = new Array<number>(n).fill(0);
  let checking = -1;
  let compare = 0;
  let visit = 0;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<B17State>> = {}): Step<B17State> =>
    record ? { anchor, state: { need, days, lo: [...lo], hi: [...hi], mid: [...mid], round, day, water: [...water], checking }, marks, vars, counters: { compare, visit }, message, ...extra } : DUMMY;

  // Fenwick trên mảng hiệu, như code
  const fen = new Array<number>(n + 2).fill(0);
  const addPoint = (i: number, v: number) => {
    for (; i <= n + 1; i += i & -i) fen[i] += v;
  };
  const pointValue = (i: number) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += fen[i];
    return s;
  };
  let askedDat = false;
  let askedKhong = false;
  while (true) {
    const atDay: number[][] = Array.from({ length: m + 2 }, () => []);
    let changed = false;
    for (let i = 0; i < n; i++) {
      if (lo[i] < hi[i]) {
        mid[i] = Math.floor((lo[i] + hi[i]) / 2);
        atDay[mid[i] as number].push(i);
        changed = true;
      } else mid[i] = null;
    }
    if (!changed) break;
    round++;
    day = 0;
    if (record) {
      const open = mid.map((v, i) => (v === null ? null : `cây ${i + 1}: [${lo[i]}, ${hi[i]}] → mid ${v}`)).filter(Boolean);
      yield mk('chia-giua', `Vòng ${round}: ${open.join('; ')}.`, mid.flatMap((v, i) => (v === null ? [] : [{ target: `g:${i},${v}`, role: 'dang-xet' } as Mark])), { 'vòng': round, 'còn mở': open.length });
    }
    fen.fill(0);
    water = new Array<number>(n).fill(0);
    if (record) yield mk('dat-lai', `Đặt lại cây Fenwick về 0 và quét lại từ ngày 1. Mỗi vòng chỉ quét các ngày một lần cho mọi cây.`, [], { 'vòng': round });
    for (day = 1; day <= m; day++) {
      const [l, r, v] = days[day - 1];
      addPoint(l, v);
      addPoint(r + 1, -v);
      visit++;
      if (record) {
        // bảng "nước hiện tại" chỉ để vẽ; thuật toán dùng Fenwick
        for (let i = l - 1; i <= r - 1; i++) water[i] += v;
        const marks: Mark[] = [];
        for (let i = l - 1; i <= r - 1; i++) marks.push({ target: `w:${i}`, role: 'ket-qua' });
        yield mk('tuoi', `Ngày ${day}: tưới ${v} cho cây ${l}..${r}.${atDay[day].length ? ` Cần kiểm cây ${atDay[day].map((i) => i + 1).join(', ')}.` : ''}`, marks, { 'vòng': round, 'ngày': day });
      }
      for (const i of atDay[day]) {
        checking = i;
        const got = pointValue(i + 1);
        compare++;
        if (got >= need[i]) {
          const oldHi = hi[i];
          hi[i] = day;
          if (record)
            yield mk(
              'dat',
              `Cây ${i + 1} sau ngày ${day} có ${got} ≥ ${need[i]}: đủ nước. Đáp án ≤ ${day}, khoảng còn [${lo[i]}, ${day}].`,
              [{ target: `w:${i}`, role: 'da-chot' }, { target: `g:${i},${day}`, role: 'da-chot' }],
              { 'vòng': round, 'ngày': day, 'cây': i + 1 },
              !askedDat
                ? ((askedDat = true),
                  {
                    ask: {
                      prompt: `Cây ${i + 1} cần ${need[i]}, sau ngày ${day} có ${got}. Khoảng [${lo[i]}, ${oldHi}] thu về đâu?`,
                      options: [`[${lo[i]}, ${day}]`, `[${day + 1}, ${oldHi}]`],
                      answer: 0,
                      explain: 'Đã đủ ở ngày mid nên ngày sớm nhất không muộn hơn mid: giữ nửa trái, kể cả mid.',
                    },
                  })
                : {},
            );
        } else {
          const oldLo = lo[i];
          lo[i] = day + 1;
          if (record)
            yield mk(
              'khong-dat',
              `Cây ${i + 1} sau ngày ${day} mới có ${got} < ${need[i]}: chưa đủ. Đáp án > ${day}, khoảng còn [${day + 1}, ${hi[i]}].`,
              [{ target: `w:${i}`, role: 'loai' }, { target: `g:${i},${day}`, role: 'loai' }],
              { 'vòng': round, 'ngày': day, 'cây': i + 1 },
              !askedKhong
                ? ((askedKhong = true),
                  {
                    ask: {
                      prompt: `Cây ${i + 1} cần ${need[i]}, sau ngày ${day} có ${got}. Khoảng [${oldLo}, ${hi[i]}] thu về đâu?`,
                      options: [`[${day + 1}, ${hi[i]}]`, `[${oldLo}, ${day}]`],
                      answer: 0,
                      explain: 'Nước chỉ tăng theo ngày: chưa đủ ở mid thì mọi ngày trước mid cũng chưa đủ.',
                    },
                  })
                : {},
            );
        }
        checking = -1;
      }
    }
    day = 0;
  }
  const res = lo.map((v) => (v <= m ? v : -1));
  if (record) yield mk('in-kq', `Sau ${round} vòng mọi khoảng đã co về một điểm: ${res.join(' ')}. Mỗi vòng quét ${m} ngày một lần, thay vì quét riêng cho từng cây.`, [], { 'vòng': round });
  return res;
}

export function* traceB17(input: B17Input): Generator<Step<B17State>, string, void> {
  return (yield* pbsGen(input, true)).join(' ');
}

export const presetsB17: Preset[] = [
  { label: 'Ví dụ 1', kind: 'thuong', text: '5 4\n3 5 4 10 2\n1 3 2\n2 5 3\n1 1 4\n4 5 1' },
  { label: 'Một cây, nhiều ngày', kind: 'thuong', text: '1 8\n20\n1 1 3\n1 1 3\n1 1 3\n1 1 3\n1 1 3\n1 1 3\n1 1 3\n1 1 3' },
  { label: 'Đủ ngay ngày 1', kind: 'bien', text: '3 3\n1 1 1\n1 3 5\n1 3 5\n1 3 5' },
  { label: 'Không cây nào đủ', kind: 'bien', text: '3 2\n50 50 50\n1 3 1\n2 2 1' },
  { label: '6 cây, 8 ngày', kind: 'xau-nhat', text: '6 8\n9 14 6 20 3 30\n1 2 3\n3 6 2\n2 4 4\n1 6 1\n5 6 5\n1 3 2\n4 4 6\n2 6 3' },
];

export const coreB17: SimCore<B17Input, B17State> = {
  inputHelp: 'Dòng 1: n m (1 ≤ n ≤ 6 cây, 1 ≤ m ≤ 8 ngày). Dòng 2: n nhu cầu (1..999). m dòng: l r v, ngày đó tưới v (1..99) cho cây l..r.',
  parse: parseB17,
  presets: presetsB17,
  random: () => {
    const n = randInt(3, 6);
    const m = randInt(5, 8);
    const days = Array.from({ length: m }, () => {
      const [l, r] = [randInt(1, n), randInt(1, n)].sort((x, y) => x - y);
      return `${l} ${r} ${randInt(1, 9)}`;
    });
    const need = Array.from({ length: n }, () => randInt(1, 25));
    return `${n} ${m}\n${need.join(' ')}\n${days.join('\n')}`;
  },
  trace: traceB17,
};

/** Giải trọn bài TUOICAY bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const [n, m] = t;
  const need = t.slice(2, 2 + n);
  const days: Day[] = [];
  for (let d = 0; d < m; d++) {
    const b = 2 + n + 3 * d;
    days.push([t[b], t[b + 1], t[b + 2]]);
  }
  return runToEnd(pbsGen({ need, days }, false)).join(' ') + '\n';
}
