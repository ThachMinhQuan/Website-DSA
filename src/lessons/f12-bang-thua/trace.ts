// F12: bảng thưa cho min trên đoạn (DUONGMON). Dựng từng tầng, mỗi câu hỏi dùng hai khối 2^k phủ chồng.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F12Input {
  a: number[];
  qs: [number, number][];
}

export interface F12State {
  a: number[];
  /** Các tầng đã dựng tới giờ. */
  st: number[][];
  qs: [number, number][];
  cur: number;
  /** Câu hỏi đang xét (chỉ số từ 0) và k, nếu có. */
  l: number;
  r: number;
  k: number;
  /** Tầng đang dựng (khi dựng), -1 nếu không. */
  building: number;
  out: number[];
}

export const LIMIT_N = 16;
export const LIMIT_Q = 8;

const DUMMY = { anchor: '', state: null as unknown as F12State, marks: [], vars: {}, counters: {}, message: '' } as Step<F12State>;

const lg = (x: number) => 31 - Math.clz32(x);

function* run(input: F12Input, record: boolean): Generator<Step<F12State>, string, void> {
  const { a, qs } = input;
  const n = a.length;
  const st: number[][] = [a.slice()];
  const out: number[] = [];
  let cur = -1;
  let l = -1;
  let r = -1;
  let k = -1;
  let building = -1;
  let asked = false;
  const counters = { compare: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F12State>> = {}): Step<F12State> =>
    record
      ? {
          anchor,
          state: { a, st: st.map((row) => row.slice()), qs, cur, l, r, k, building, out: [...out] },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  for (let j = 1; 1 << j <= n; j++) {
    const prev = st[j - 1];
    const half = 1 << (j - 1);
    const row: number[] = [];
    for (let i = 0; i + (1 << j) <= n; i++) {
      row.push(Math.min(prev[i], prev[i + half]));
      counters.compare++;
    }
    st.push(row);
    building = j;
    if (record) {
      // tô một ô mẫu: ô đầu tiên của tầng và hai ô nguồn của nó
      yield mk(
        'xay',
        `Tầng ${j} (khối dài ${1 << j}): st[${j}][i] = min(st[${j - 1}][i], st[${j - 1}][i + ${half}]). Ví dụ ô đầu: min(${prev[0]}, ${prev[half]}) = ${row[0]}.`,
        [
          { target: `g:${j},0`, role: 'ket-qua' },
          { target: `g:${j - 1},0`, role: 'so-sanh' },
          { target: `g:${j - 1},${half}`, role: 'so-sanh' },
        ],
        { j, 'dài': 1 << j, 'số ô': row.length },
      );
    }
  }
  building = -1;
  for (cur = 0; cur < qs.length; cur++) {
    [l, r] = [qs[cur][0] - 1, qs[cur][1] - 1];
    const len = r - l + 1;
    k = lg(len);
    if (record) {
      let extra: Partial<Step<F12State>> = {};
      if (!asked) {
        asked = true;
        const wrong = [String(k + 1), k > 0 ? String(k - 1) : String(k + 2)];
        extra = {
          ask: {
            prompt: `Đoạn [${l + 1}, ${r + 1}] dài ${len}. Dùng khối 2^k với k bằng mấy?`,
            ...choices(String(k), wrong),
            explain: `k lớn nhất có 2^k ≤ ${len}: 2^${k} = ${1 << k}. Hai khối dài ${1 << k} đặt ở hai đầu sẽ phủ kín đoạn (vì 2·2^k > ${len}).`,
          },
        };
      }
      yield mk('lay-k', `Câu hỏi [${l + 1}, ${r + 1}], dài ${len}: k = ⌊log2 ${len}⌋ = ${k}, khối dài ${1 << k}.`, [], { l: l + 1, r: r + 1, k }, extra);
    }
    const p1 = st[k][l];
    const p2 = st[k][r - (1 << k) + 1];
    const res = Math.min(p1, p2);
    counters.compare++;
    out.push(res);
    if (record)
      yield mk(
        'hoi',
        `Khối trái [${l + 1}, ${l + (1 << k)}] có min ${p1}, khối phải [${r - (1 << k) + 2}, ${r + 1}] có min ${p2}. Chồng lên nhau không sao: đáp án ${res}.`,
        [
          { target: `g:${k},${l}`, role: 'dang-xet' },
          { target: `g:${k},${r - (1 << k) + 1}`, role: 'so-sanh' },
        ],
        { l: l + 1, r: r + 1, k, min: res },
      );
  }
  return out.join('\n');
}

export function parseF12(text: string): ParseResult<F12Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n và q.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên không âm.' };
  const n = Number(tok[0]);
  const q = Number(tok[1]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (q < 1 || q > 200000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 2·10^5.` };
  if (tok.length !== 2 + n + 2 * q) return { ok: false, error: `Cần ${n} độ cao rồi ${q} cặp "l r".` };
  const a = tok.slice(2, 2 + n).map(Number);
  if (a.some((v) => v > 1e9)) return { ok: false, error: 'Độ cao phải trong [0, 10^9].' };
  const qs: [number, number][] = [];
  for (let i = 0; i < q; i++) {
    const l = Number(tok[2 + n + 2 * i]);
    const r = Number(tok[3 + n + 2 * i]);
    if (l < 1 || r > n || l > r) return { ok: false, error: `Câu hỏi ${i + 1}: cần 1 ≤ l ≤ r ≤ ${n}.` };
    qs.push([l, r]);
  }
  return { ok: true, value: { a, qs } };
}

export function* traceF12(input: F12Input): Generator<Step<F12State>, string, void> {
  if (input.a.length > LIMIT_N || input.qs.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'hoi',
      state: { a: [], st: [], qs: [], cur: 0, l: -1, r: -1, k: -1, building: -1, out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF12: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '8 3\n5 2 7 3 9 1 6 4\n2 5\n1 8\n3 3' },
  { label: 'Đường dài 13', kind: 'thuong', text: '13 4\n8 6 9 4 7 5 10 3 8 6 2 9 7\n1 13\n2 7\n6 11\n4 5' },
  { label: 'Một điểm', kind: 'bien', text: '1 1\n42\n1 1' },
  { label: 'Đoạn dài 2^k + 1', kind: 'bien', text: '9 2\n4 8 6 7 5 9 3 6 2\n1 9\n1 8' },
  { label: 'Đủ 16 điểm', kind: 'xau-nhat', text: '16 3\n9 4 8 7 6 5 9 8 3 7 6 9 5 8 4 7\n1 16\n2 16\n5 12' },
];

export const coreF12: SimCore<F12Input, F12State> = {
  inputHelp: 'Dòng đầu n q (≤ 2·10^5); dòng hai n độ cao (0..10^9); mỗi dòng sau một câu hỏi "l r". Hình được vẽ khi n ≤ 16 và q ≤ 8.',
  parse: parseF12,
  presets: presetsF12,
  random: () => {
    const n = randInt(6, 14);
    const q = randInt(2, 4);
    const a = Array.from({ length: n }, () => randInt(1, 20));
    const qs = Array.from({ length: q }, () => {
      const l = randInt(1, n);
      return `${l} ${randInt(l, n)}`;
    });
    return `${n} ${q}\n${a.join(' ')}\n${qs.join('\n')}`;
  },
  trace: traceF12,
};

/** Giải trọn bài DUONGMON bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF12(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
