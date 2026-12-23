// E22: nhảy đá, dp[i] = a[i] + max(dp[i-k..i-1]) với deque đơn điệu.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type E22Mode = 'deque' | 'vong-lap';

export interface E22Input {
  k: number;
  a: number[];
}

export interface E22State {
  k: number;
  a: number[];
  dp: (number | null)[];
  i: number;
  dq: number[];
  /** Chỉ số vừa bị bỏ ra khỏi deque ở bước này. */
  out: number[];
  mode: E22Mode;
}

const DUMMY = { anchor: '', state: null as unknown as E22State, marks: [], vars: {}, counters: {}, message: '' } as Step<E22State>;

export function parseE22(text: string): ParseResult<E22Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n k.' };
  if (!tok.every((t) => /^-?\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên.' };
  const n = Number(tok[0]);
  const k = Number(tok[1]);
  if (n < 1 || n > 500000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^5.` };
  if (k < 1 || k > n) return { ok: false, error: `k = ${k}: đề cho 1 ≤ k ≤ n.` };
  if (tok.length !== n + 2) return { ok: false, error: `Cần đúng ${n} số a_i, đang có ${tok.length - 2}.` };
  const a = tok.slice(2).map(Number);
  const bad = a.findIndex((x) => Math.abs(x) > 1e9);
  if (bad >= 0) return { ok: false, error: `a_${bad + 1} = ${a[bad]}: đề cho |a_i| ≤ 10^9.` };
  return { ok: true, value: { k, a } };
}

function* jump(input: E22Input, mode: E22Mode, record: boolean): Generator<Step<E22State>, number, void> {
  const { k, a } = input;
  const n = a.length;
  const dp: number[] = new Array<number>(n).fill(0);
  const done: boolean[] = record ? new Array<boolean>(n).fill(false) : [];
  // deque cài bằng mảng + con trỏ đầu (mỗi chỉ số vào một lần nên đủ chỗ)
  const q = new Int32Array(n);
  let head = 0;
  let tail = 0;
  let i = 0;
  let out: number[] = [];
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E22State>> = {}): Step<E22State> =>
    record
      ? {
          anchor,
          state: { k, a, dp: dp.map((x, t) => (done[t] ? x : null)), i, dq: Array.from(q.subarray(head, tail)), out, mode },
          marks,
          vars: { i: i + 1, 'cửa sổ': `${Math.max(1, i - k + 1)}..${i}`, 'deque': Array.from(q.subarray(head, tail), (t) => t + 1).join(' ') || '∅', 'dp[i]': done[i] ? dp[i] : '' },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  dp[0] = a[0];
  if (record) done[0] = true;
  q[tail++] = 0;
  for (i = 1; i < n; i++) {
    let val: number;
    if (mode === 'vong-lap') {
      let best = -Infinity;
      let arg = -1;
      for (let j = Math.max(0, i - k); j < i; j++) {
        cmp++;
        if (dp[j] > best) {
          best = dp[j];
          arg = j;
        }
      }
      val = a[i] + best;
      dp[i] = val;
      if (record) {
        done[i] = true;
        const marks: Mark[] = [{ target: `d:${i}`, role: 'dang-xet' }];
        for (let j = Math.max(0, i - k); j < i; j++) marks.push({ target: `d:${j}`, role: j === arg ? 'ket-qua' : 'so-sanh' });
        yield mk('tinh', `Duyệt cả ${i - Math.max(0, i - k)} ô của cửa sổ để tìm max = dp[${arg + 1}] = ${best}. dp[${i + 1}] = ${a[i]} + ${best} = ${val}.`, marks);
      }
      continue;
    }
    out = [];
    while (q[head] < i - k) {
      cmp++;
      if (record) out.push(q[head]);
      head++;
    }
    cmp++;
    if (record) {
      const marks: Mark[] = [{ target: `d:${i}`, role: 'dang-xet' }];
      for (const t of out) marks.push({ target: `d:${t}`, role: 'loai' });
      yield mk(
        'bo-dau',
        out.length
          ? `Cửa sổ của ô ${i + 1} là ${Math.max(1, i - k + 1)}..${i}. Ô ${out.map((t) => t + 1).join(', ')} ở đầu deque đã ra ngoài cửa sổ: bỏ.`
          : `Cửa sổ của ô ${i + 1} là ${Math.max(1, i - k + 1)}..${i}. Đầu deque (ô ${q[head] + 1}) vẫn trong cửa sổ, không bỏ gì.`,
        marks,
      );
    }
    out = [];
    const front = q[head];
    val = a[i] + dp[front];
    if (record) {
      const extra: Partial<Step<E22State>> = {};
      if (!asked && tail - head >= 2) {
        asked = true;
        extra.ask = {
          prompt: `Deque (từ đầu tới cuối) là ô ${Array.from(q.subarray(head, tail), (t) => t + 1).join(', ')}, dp giảm dần. a[${i + 1}] = ${a[i]}. dp[${i + 1}] = ?`,
          ...choices(val, [a[i] + dp[q[tail - 1]], a[i], dp[front]].filter((x) => x !== val)),
          explain: `Max cửa sổ là đầu deque: dp[${front + 1}] = ${dp[front]}. ${a[i]} + ${dp[front]} = ${val}.`,
        };
      }
      dp[i] = val;
      done[i] = true;
      yield mk('tinh', `Đầu deque là ô ${front + 1}, dp lớn nhất trong cửa sổ = ${dp[front]}. dp[${i + 1}] = ${a[i]} + ${dp[front]} = ${val}.`, [
        { target: `d:${i}`, role: 'dang-xet' },
        { target: `d:${front}`, role: 'ket-qua' },
      ], extra);
    } else dp[i] = val;
    while (tail > head && dp[q[tail - 1]] <= val) {
      cmp++;
      if (record) out.push(q[tail - 1]);
      tail--;
    }
    if (tail > head) cmp++;
    if (record) {
      const marks: Mark[] = [{ target: `d:${i}`, role: 'dang-xet' }];
      for (const t of out) marks.push({ target: `d:${t}`, role: 'loai' });
      yield mk(
        'bo-cuoi',
        out.length
          ? `Ô ${out.map((t) => t + 1).join(', ')} ở cuối deque có dp ≤ ${val}: cũ hơn ô ${i + 1} mà không tốt hơn, sẽ không bao giờ là max nữa. Bỏ.`
          : `Cuối deque có dp > ${val}: giữ nguyên, ô ${i + 1} đứng sau làm ứng viên dự phòng.`,
        marks,
      );
    }
    out = [];
    q[tail++] = i;
    if (record) yield mk('them', `Thêm ô ${i + 1} vào cuối. Deque: ${Array.from(q.subarray(head, tail), (t) => `${t + 1}(${dp[t]})`).join(', ')}, dp giảm dần.`, [{ target: `d:${i}`, role: 'dang-xet' }]);
  }
  i = n - 1;
  return dp[n - 1];
}

export const LIMIT_N = 16;

export function* traceE22(input: E22Input, opts: Record<string, string> = {}): Generator<Step<E22State>, string, void> {
  const mode = (opts.mode as E22Mode) ?? 'deque';
  const n = input.a.length;
  if (n > LIMIT_N) {
    const res = runToEnd(jump(input, 'deque', false));
    yield {
      anchor: 'in-kq',
      state: { k: 0, a: [], dp: [], i: 0, dq: [], out: [], mode },
      marks: [],
      vars: { 'tổng lớn nhất': res },
      counters: {},
      message: `Bảng được vẽ khi n ≤ ${LIMIT_N}. Kết quả: ${res}. Vòng lặp trên cửa sổ cần khoảng ${(n * input.k).toLocaleString('vi-VN')} phép so sánh, deque chỉ khoảng ${(3 * n).toLocaleString('vi-VN')}.`,
    };
    return String(res);
  }
  let last: E22State | null = null;
  let counters: Step<E22State>['counters'] = {};
  const gen = jump(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last ?? { k: input.k, a: input.a, dp: [input.a[0]], i: 0, dq: [0], out: [], mode };
  yield {
    anchor: 'in-kq',
    state: { ...st, i: n - 1, out: [] },
    marks: [{ target: `d:${n - 1}`, role: 'ket-qua' }],
    vars: { 'tổng lớn nhất': res },
    counters,
    message: `Đáp án dp[${n}] = ${res}. Tổng số phép so sánh: ${counters.compare ?? 0}${mode === 'deque' ? ' (deque, mỗi ô vào ra một lần)' : ' (duyệt cả cửa sổ, O(n·k))'}.`,
  };
  return String(res);
}

const modeOpt = (mode: E22Mode) => ({ mode });

export const presetsE22: Preset[] = [
  { label: 'Đá có điểm âm', kind: 'thuong', text: '8 3\n2 -5 -1 4 -8 -3 -2 6', options: modeOpt('deque') },
  { label: 'Bỏ nhiều ở cuối', kind: 'thuong', text: '7 4\n1 -1 -2 -3 9 -1 2', options: modeOpt('deque') },
  { label: 'Toàn số âm', kind: 'bien', text: '5 2\n-1 -2 -3 -4 -5', options: modeOpt('deque') },
  { label: 'k = 1', kind: 'bien', text: '4 1\n3 -1 4 -1', options: modeOpt('deque') },
  { label: 'So với duyệt cửa sổ', kind: 'xau-nhat', text: '14 6\n5 -2 3 -7 1 -4 6 -1 -9 2 -3 8 -5 4', options: modeOpt('vong-lap') },
];

export const coreE22: SimCore<E22Input, E22State> = {
  inputHelp: 'Dòng đầu n k (1 ≤ k ≤ n ≤ 5·10^5), dòng sau n số a_i (|a_i| ≤ 10^9). Bảng được vẽ khi n ≤ 16.',
  parse: parseE22,
  presets: presetsE22,
  options: [
    {
      id: 'mode',
      label: 'Tìm max cửa sổ bằng',
      choices: [
        { value: 'deque', label: 'Deque đơn điệu' },
        { value: 'vong-lap', label: 'Duyệt cả cửa sổ' },
      ],
    },
  ],
  random: () => {
    const n = randInt(7, 13);
    return `${n} ${randInt(2, 4)}\n${Array.from({ length: n }, () => randInt(-9, 9)).join(' ')}`;
  },
  trace: traceE22,
};

/** Giải trọn bài NHAYDA bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE22(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(jump(p.value, 'deque', false))}\n`;
}
