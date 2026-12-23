// E23: chia chuyến, dp[i] = min_j dp[j] + (P[i] - P[j])^2 + C, tối ưu bao lồi (bao dưới các đường thẳng) bằng deque.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E23Input {
  C: number;
  a: number[];
}

export interface E23Line {
  m: number;
  b: number;
}

export interface E23State {
  C: number;
  P: number[];
  dp: (number | null)[];
  /** Mọi đường j = 0..n của cả lời giải (để cố định thang vẽ). */
  all: E23Line[];
  /** Số đường đã thêm (đường 0..added-1). */
  added: number;
  hull: number[];
  out: number[];
  i: number;
}

const DUMMY = { anchor: '', state: null as unknown as E23State, marks: [], vars: {}, counters: {}, message: '' } as Step<E23State>;

export function parseE23(text: string): ParseResult<E23Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n C.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên dương.' };
  const n = Number(tok[0]);
  const C = Number(tok[1]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (C < 1 || C > 1e9) return { ok: false, error: `C = ${C}: đề cho 1 ≤ C ≤ 10^9.` };
  if (tok.length !== n + 2) return { ok: false, error: `Cần đúng ${n} số a_i, đang có ${tok.length - 2}.` };
  const a = tok.slice(2).map(Number);
  const bad = a.findIndex((x) => x < 1 || x > 100);
  if (bad >= 0) return { ok: false, error: `a_${bad + 1} = ${a[bad]}: đề cho 1 ≤ a_i ≤ 100.` };
  return { ok: true, value: { C, a } };
}

const at = (l: E23Line, x: number) => l.m * x + l.b;

/** l2 thừa nếu giao điểm (l1, l3) nằm bên trái hoặc trùng giao điểm (l1, l2). Tích chéo lớn: dùng BigInt. */
function useless(l1: E23Line, l2: E23Line, l3: E23Line): boolean {
  return BigInt(l3.b - l1.b) * BigInt(l1.m - l2.m) <= BigInt(l2.b - l1.b) * BigInt(l1.m - l3.m);
}

function* split(input: E23Input, all: E23Line[], record: boolean): Generator<Step<E23State>, number, void> {
  const { C, a } = input;
  const n = a.length;
  const P = new Array<number>(n + 1).fill(0);
  for (let i = 1; i <= n; i++) P[i] = P[i - 1] + a[i - 1];
  const dp = new Array<number>(n + 1).fill(0);
  const lines: E23Line[] = [{ m: 0, b: 0 }];
  const q = new Int32Array(n + 1);
  let head = 0;
  let tail = 0;
  q[tail++] = 0;
  let i = 0;
  let out: number[] = [];
  let asked = false;
  const hullNow = () => Array.from(q.subarray(head, tail));
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E23State>> = {}): Step<E23State> =>
    record
      ? {
          anchor,
          state: { C, P, dp: dp.map((v, t) => (t < i || (t === i && anchor !== 'bo-dau') ? v : null)), all, added: lines.length, hull: hullNow(), out, i },
          marks,
          vars: { i, 'x = P[i]': P[i], 'bao (đầu → cuối)': hullNow().map((t) => `d${t}`).join(' '), 'dp[i]': anchor !== 'bo-dau' ? dp[i] : '' },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (i = 1; i <= n; i++) {
    const x = P[i];
    out = [];
    while (tail - head >= 2 && at(lines[q[head + 1]], x) <= at(lines[q[head]], x)) {
      if (record) out.push(q[head]);
      head++;
    }
    if (record) {
      yield mk(
        'bo-dau',
        out.length
          ? `x = P[${i}] = ${x}. Tại x này đường d${q[head]} thấp hơn ${out.map((t) => `d${t}`).join(', ')}; x chỉ tăng nên chúng không bao giờ thấp nhất nữa: bỏ ở đầu.`
          : `x = P[${i}] = ${x}. Đường đầu d${q[head]} vẫn thấp nhất tại x (so với đường kế tiếp), không bỏ gì.`,
        out.map((t) => ({ target: `l:${t}`, role: 'loai' as const })),
      );
    }
    out = [];
    const best = q[head];
    const val = at(lines[best], x) + x * x + C;
    dp[i] = val;
    if (record) {
      const extra: Partial<Step<E23State>> = {};
      if (!asked && best > 0) {
        asked = true;
        const wrong = [at(lines[best], x), val - C, dp[best] + C].filter((v) => v !== val);
        extra.ask = {
          prompt: `Đường thấp nhất tại x = ${x} là d${best}: y = ${lines[best].m}·x + ${lines[best].b}, cho giá trị ${at(lines[best], x)}. C = ${C}. dp[${i}] = ?`,
          ...choices(val, wrong),
          explain: `dp[${i}] = y + x² + C = ${at(lines[best], x)} + ${x * x} + ${C} = ${val}, tức chuyến cuối chở gói ${best + 1}..${i}.`,
        };
      }
      yield mk(
        'tinh',
        `Đường thấp nhất là d${best}: chuyến cuối chở gói ${best + 1}..${i} (tổng ${x - P[best]}). dp[${i}] = dp[${best}] + ${x - P[best]}² + ${C} = ${val}.`,
        [{ target: `l:${best}`, role: 'ket-qua' }],
        extra,
      );
    }
    const add: E23Line = { m: -2 * x, b: val + x * x };
    lines.push(add);
    while (tail - head >= 2 && useless(lines[q[tail - 2]], lines[q[tail - 1]], add)) {
      if (record) out.push(q[tail - 1]);
      tail--;
    }
    if (record) {
      yield mk(
        'bo-cuoi',
        out.length
          ? `Đường mới d${i}: y = ${add.m}·x + ${add.b}. Nó cắt d${q[tail - 1]} sớm hơn chỗ d${q[tail - 1]} gặp ${out.map((t) => `d${t}`).join(', ')}, nên ${out.map((t) => `d${t}`).join(', ')} không còn đoạn nào nằm trên bao dưới: bỏ ở cuối.`
          : `Đường mới d${i}: y = ${add.m}·x + ${add.b}. Đường cuối của bao vẫn có một đoạn thấp nhất, giữ nguyên.`,
        [{ target: `l:${i}`, role: 'dang-xet' }, ...out.map((t) => ({ target: `l:${t}`, role: 'loai' as const }))],
      );
    }
    out = [];
    q[tail++] = i;
    if (record) yield mk('them', `Thêm d${i} vào cuối bao. Hệ số góc giảm dần từ đầu tới cuối: ${hullNow().map((t) => lines[t].m).join(', ')}.`, [{ target: `l:${i}`, role: 'dang-xet' }]);
  }
  if (record) all.splice(0, all.length, ...lines);
  i = n;
  return dp[n];
}

export const LIMIT_N = 10;

export function* traceE23(input: E23Input): Generator<Step<E23State>, string, void> {
  const n = input.a.length;
  if (n > LIMIT_N) {
    const res = runToEnd(split(input, [], false));
    yield {
      anchor: 'in-kq',
      state: { C: 0, P: [], dp: [], all: [], added: 0, hull: [], out: [], i: 0 },
      marks: [],
      vars: { 'chi phí nhỏ nhất': res },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N}. Kết quả: ${res}.`,
    };
    return String(res);
  }
  // chạy trước một lần để biết mọi đường, giữ thang vẽ cố định suốt mô phỏng
  const all: E23Line[] = [];
  runToEnd(split(input, all, true));
  let last: E23State | null = null;
  const gen = split(input, all, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E23State;
  // truy vết các chuyến để in trong lời nhắn
  const P = st.P;
  const dp = st.dp as number[];
  const cuts: string[] = [];
  let i = n;
  while (i > 0) {
    let j = 0;
    for (let t = 0; t < i; t++)
      if (dp[t] + (P[i] - P[t]) ** 2 + input.C === dp[i]) {
        j = t;
        break;
      }
    cuts.push(`${j + 1}..${i}`);
    i = j;
  }
  yield {
    anchor: 'in-kq',
    state: { ...st, out: [], i: n },
    marks: [],
    vars: { 'chi phí nhỏ nhất': res },
    counters: {},
    message: `Chi phí nhỏ nhất dp[${n}] = ${res}. Một cách chia: ${cuts.reverse().join(' | ')}.`,
  };
  return String(res);
}

export const presetsE23: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '5 20\n3 1 4 1 5' },
  { label: 'C nhỏ: chia vụn', kind: 'thuong', text: '6 2\n4 3 5 2 6 1' },
  { label: 'C lớn: một chuyến', kind: 'bien', text: '4 100\n1 1 1 1' },
  { label: 'Một gói', kind: 'bien', text: '1 7\n5' },
  { label: 'Nhiều đường bị bỏ', kind: 'xau-nhat', text: '10 30\n1 1 1 1 8 1 1 1 1 9' },
];

export const coreE23: SimCore<E23Input, E23State> = {
  inputHelp: 'Dòng đầu n C (1 ≤ n ≤ 2·10^5, 1 ≤ C ≤ 10^9), dòng sau n số a_i (1 ≤ a_i ≤ 100). Hình được vẽ khi n ≤ 10.',
  parse: parseE23,
  presets: presetsE23,
  random: () => {
    const n = randInt(5, 10);
    return `${n} ${randInt(5, 60)}\n${Array.from({ length: n }, () => randInt(1, 8)).join(' ')}`;
  },
  trace: traceE23,
};

/** Giải trọn bài CHUYENHANG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE23(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(split(p.value, [], false))}\n`;
}
