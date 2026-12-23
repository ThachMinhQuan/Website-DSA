// F18: cây trộn dựng từ dưới lên; câu hỏi đếm số phần tử <= k trên [l, r] bằng tìm nhị phân ở O(log n) nút.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F18Input {
  a: number[];
  qs: [number, number, number][];
}

export interface F18State {
  n: number;
  size: number;
  t: number[][];
  qs: [number, number, number][];
  cur: number;
  /** k của câu hỏi đang xét (để tô các số <= k), null khi đang dựng. */
  k: number | null;
  cnt: number;
  out: number[];
}

export const LIMIT_N = 8;
export const LIMIT_Q = 5;

const DUMMY = { anchor: '', state: null as unknown as F18State, marks: [], vars: {}, counters: {}, message: '' } as Step<F18State>;

/** Số phần tử <= k trong dãy đã sắp. */
export function countLE(v: number[], k: number): number {
  let lo = 0;
  let hi = v.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (v[m] <= k) lo = m + 1;
    else hi = m;
  }
  return lo;
}

function mergeSorted(x: number[], y: number[]): number[] {
  const out: number[] = [];
  let i = 0;
  let j = 0;
  while (i < x.length || j < y.length) out.push(j >= y.length || (i < x.length && x[i] <= y[j]) ? x[i++] : y[j++]);
  return out;
}

function* run(input: F18Input, record: boolean): Generator<Step<F18State>, string, void> {
  const n = input.a.length;
  const { qs } = input;
  let size = 1;
  while (size < n) size *= 2;
  const t: number[][] = Array.from({ length: 2 * size }, () => []);
  for (let i = 0; i < n; i++) t[size + i] = [input.a[i]];
  const out: number[] = [];
  let cur = -1;
  let k: number | null = null;
  let cnt = 0;
  let asked = false;
  const counters = { compare: 0, visit: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F18State>> = {}): Step<F18State> =>
    record
      ? {
          anchor,
          state: { n, size, t: t.map((v) => [...v]), qs, cur, k, cnt, out: [...out] },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  const range = (node: number) => {
    let lo = node;
    let hi = node;
    while (lo < size) {
      lo *= 2;
      hi = hi * 2 + 1;
    }
    return `[${lo - size + 1},${Math.min(hi - size + 1, n)}]`;
  };
  for (let node = size - 1; node >= 1; node--) {
    t[node] = mergeSorted(t[2 * node], t[2 * node + 1]);
    counters.compare += t[node].length;
    if (record && t[node].length)
      yield mk('dung', `Trộn ${range(2 * node)} (${t[2 * node].join(' ') || 'rỗng'}) với ${range(2 * node + 1)} (${t[2 * node + 1].join(' ') || 'rỗng'}): được ${t[node].join(' ')}.`, [{ target: `n:${node}`, role: 'ket-qua' }, { target: `n:${2 * node}`, role: 'so-sanh' }, { target: `n:${2 * node + 1}`, role: 'so-sanh' }], { 'nút': range(node) });
  }
  for (cur = 0; cur < qs.length; cur++) {
    const [l, r, kk] = qs[cur];
    k = kk;
    cnt = 0;
    for (let a = size + l - 1, b = size + r; a < b; a >>= 1, b >>= 1) {
      for (const side of ['trai', 'phai'] as const) {
        let node = -1;
        if (side === 'trai' && a & 1) node = a++;
        if (side === 'phai' && b & 1) node = --b;
        if (node < 0) continue;
        const c = countLE(t[node], kk);
        cnt += c;
        counters.visit++;
        counters.compare += Math.ceil(Math.log2(t[node].length + 1));
        if (record) {
          let extra: Partial<Step<F18State>> = {};
          if (!asked && t[node].length > 1) {
            asked = true;
            const wrong = [...new Set([String(c + 1), String(Math.max(0, c - 1)), String(t[node].length)])].filter((w) => w !== String(c));
            extra = {
              ask: {
                prompt: `Nút ${range(node)} giữ dãy đã sắp ${t[node].join(' ')}. Có bao nhiêu số ≤ ${kk}?`,
                ...choices(String(c), wrong.slice(0, 2)),
                explain: `Tìm nhị phân vị trí đầu tiên > ${kk} (upper_bound): đứng trước nó có ${c} số.`,
              },
            };
          }
          yield mk(
            side === 'trai' ? 'lay-trai' : 'lay-phai',
            `Nút ${range(node)} nằm trọn trong [${l},${r}]: tìm nhị phân trong ${t[node].join(' ')} được ${c} số ≤ ${kk}. Cộng dồn: ${cnt}.`,
            [{ target: `n:${node}`, role: 'dang-xet' }],
            { 'nút': range(node), 'đếm': c, 'tổng': cnt },
            extra,
          );
        }
      }
    }
    out.push(cnt);
    if (record) yield mk('hoi', `Có ${cnt} thí sinh trong [${l},${r}] được ≤ ${kk} điểm.`, [], { l, r, k: kk, 'đáp án': cnt });
  }
  k = null;
  return out.join('\n');
}

export function parseF18(text: string): ParseResult<F18Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n và q.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên không âm.' };
  const n = Number(tok[0]);
  const q = Number(tok[1]);
  if (n < 1 || n > 50000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (q < 1 || q > 50000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length !== 2 + n + 3 * q) return { ok: false, error: `Cần ${n} điểm rồi ${q} câu hỏi "l r k".` };
  const a = tok.slice(2, 2 + n).map(Number);
  if (a.some((x) => x > 1e9)) return { ok: false, error: 'Điểm phải trong [0, 10^9].' };
  const qs: [number, number, number][] = [];
  for (let i = 0; i < q; i++) {
    const [l, r, k] = tok.slice(2 + n + 3 * i, 5 + n + 3 * i).map(Number);
    if (!(1 <= l && l <= r && r <= n)) return { ok: false, error: `Câu hỏi ${i + 1}: cần 1 ≤ l ≤ r ≤ ${n}.` };
    if (k > 1e9) return { ok: false, error: `Câu hỏi ${i + 1}: k phải trong [0, 10^9].` };
    qs.push([l, r, k]);
  }
  return { ok: true, value: { a, qs } };
}

export function* traceF18(input: F18Input): Generator<Step<F18State>, string, void> {
  if (input.a.length > LIMIT_N || input.qs.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'hoi',
      state: { n: 0, size: 0, t: [], qs: [], cur: 0, k: null, cnt: 0, out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF18: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '7 3\n5 8 3 9 6 2 7\n2 6 6\n1 7 1\n3 5 9' },
  { label: 'Đủ 8 thí sinh', kind: 'thuong', text: '8 3\n4 9 1 7 3 8 2 6\n2 7 5\n1 8 6\n4 4 7' },
  { label: 'Một thí sinh', kind: 'bien', text: '1 2\n5\n1 1 4\n1 1 5' },
  { label: 'Điểm bằng nhau', kind: 'bien', text: '6 2\n7 7 7 7 7 7\n2 5 7\n1 6 6' },
  { label: 'Đoạn lệch biên', kind: 'xau-nhat', text: '8 2\n3 1 4 1 5 9 2 6\n2 7 4\n2 2 9' },
];

export const coreF18: SimCore<F18Input, F18State> = {
  inputHelp: 'Dòng đầu n q (≤ 5·10^4); dòng hai n điểm (0..10^9); mỗi dòng sau một câu hỏi "l r k". Hình được vẽ khi n ≤ 8 và q ≤ 5.',
  parse: parseF18,
  presets: presetsF18,
  random: () => {
    const n = randInt(5, 8);
    const q = randInt(2, 4);
    const a = Array.from({ length: n }, () => randInt(0, 20));
    const qs = Array.from({ length: q }, () => {
      const [l, r] = [randInt(1, n), randInt(1, n)].sort((x, y) => x - y);
      return `${l} ${r} ${randInt(0, 20)}`;
    });
    return `${n} ${q}\n${a.join(' ')}\n${qs.join('\n')}`;
  },
  trace: traceF18,
};

/** Giải trọn bài DIEMTHI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF18(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
