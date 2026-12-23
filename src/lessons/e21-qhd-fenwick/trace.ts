// E21: dãy con tăng ngặt có tổng lớn nhất; QHĐ + cây Fenwick lưu max dp theo hạng giá trị.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type E21Mode = 'fenwick' | 'vong-lap';

export interface E21Input {
  a: number[];
}

export interface E21State {
  a: number[];
  rank: number[];
  vals: number[];
  dp: (number | null)[];
  fw: number[];
  i: number;
  mode: E21Mode;
  /** Các nút Fenwick vừa đi qua khi hỏi / khi cập nhật. */
  qNodes: number[];
  uNodes: number[];
  /** Vòng lặp j: các j được so sánh. */
  scan: boolean;
  best: number;
}

const DUMMY = { anchor: '', state: null as unknown as E21State, marks: [], vars: {}, counters: {}, message: '' } as Step<E21State>;

export function parseE21(text: string): ParseResult<E21Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length === 0) return { ok: false, error: 'Chưa có dữ liệu.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên dương.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== n + 1) return { ok: false, error: `Cần đúng ${n} số a_i sau n, đang có ${tok.length - 1}.` };
  const a = tok.slice(1).map(Number);
  const bad = a.findIndex((x) => x < 1 || x > 1e9);
  if (bad >= 0) return { ok: false, error: `a_${bad + 1} = ${a[bad]}: đề cho 1 ≤ a_i ≤ 10^9.` };
  return { ok: true, value: { a } };
}

function* solveGen(input: E21Input, mode: E21Mode, record: boolean): Generator<Step<E21State>, number, void> {
  const { a } = input;
  const n = a.length;
  const vals = [...new Set(a)].sort((x, y) => x - y);
  const m = vals.length;
  const rankOf = new Map<number, number>();
  vals.forEach((v, k) => rankOf.set(v, k + 1));
  const rank = a.map((x) => rankOf.get(x) as number);
  const fw = new Array<number>(m + 1).fill(0);
  const dp: (number | null)[] = record ? new Array<number | null>(n).fill(null) : [];
  let i = -1;
  let qNodes: number[] = [];
  let uNodes: number[] = [];
  let scan = false;
  let best = 0;
  let cmp = 0;
  let asked = false;
  let ans = 0;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E21State>> = {}): Step<E21State> =>
    record
      ? {
          anchor,
          state: { a, rank, vals, dp: [...dp], fw: [...fw], i, mode, qNodes, uNodes, scan, best },
          marks,
          vars: { i: i >= 0 ? i + 1 : '', 'a[i]': i >= 0 ? a[i] : '', 'hạng': i >= 0 ? rank[i] : '', best, 'dp[i]': i >= 0 && dp[i] !== null ? (dp[i] as number) : '' },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  for (i = 0; i < n; i++) {
    const r = rank[i];
    qNodes = [];
    uNodes = [];
    best = 0;
    scan = mode === 'vong-lap';
    if (mode === 'fenwick') {
      for (let q = r - 1; q > 0; q -= q & -q) {
        cmp++;
        if (record) qNodes.push(q);
        if (fw[q] > best) best = fw[q];
      }
    } else {
      // vòng lặp j thật sự để đếm phép so sánh; giá trị giống hệt
      for (let j = 0; j < i; j++) {
        cmp++;
        if (a[j] < a[i] && (dp[j] as number) > best) best = dp[j] as number;
      }
    }
    if (record) {
      const marks: Mark[] = [{ target: `a:${i}`, role: 'dang-xet' }];
      let msg: string;
      if (mode === 'fenwick') {
        for (const q of qNodes) marks.push({ target: `f:${q}`, role: 'so-sanh' });
        msg =
          r === 1
            ? `a[${i + 1}] = ${a[i]} là giá trị nhỏ nhất (hạng 1): không có hạng nào nhỏ hơn, best = 0.`
            : `Hỏi max dp trên hạng 1..${r - 1} (giá trị < ${a[i]}): đi qua ${qNodes.length} nút ${qNodes.map((q) => `fw[${q}]`).join(', ')}, mỗi lần bỏ bit thấp nhất. best = ${best}.`;
      } else {
        for (let j = 0; j < i; j++) marks.push({ target: `a:${j}`, role: a[j] < a[i] ? 'so-sanh' : 'loai' });
        msg = `Duyệt mọi j < ${i + 1}: ${i} phép so sánh. Các ô a[j] < ${a[i]} (gạch) cho best = ${best}.`;
      }
      yield mk('truy-van', msg, marks);
    }
    const val = a[i] + best;
    if (record) {
      const extra: Partial<Step<E21State>> = {};
      if (!asked && best > 0) {
        asked = true;
        extra.ask = {
          prompt: `a[${i + 1}] = ${a[i]}, max dp của các phần tử đứng trước và nhỏ hơn là ${best}. dp[${i + 1}] = ?`,
          ...choices(val, [best, a[i], val + a[i]].filter((x) => x !== val)),
          explain: `Nối a[${i + 1}] vào sau dãy tốt nhất kết thúc bằng giá trị nhỏ hơn: ${a[i]} + ${best} = ${val}.`,
        };
      }
      dp[i] = val;
      yield mk('tinh', `dp[${i + 1}] = a[${i + 1}] + best = ${a[i]} + ${best} = ${val}: tổng lớn nhất của dãy tăng kết thúc tại vị trí ${i + 1}.`, [{ target: `d:${i}`, role: 'dang-xet' }], extra);
    }
    for (let u = r; u <= m; u += u & -u) {
      if (record) uNodes.push(u);
      if (fw[u] < val) fw[u] = val;
    }
    if (val > ans) ans = val;
    if (record) {
      qNodes = [];
      const marks: Mark[] = uNodes.map((u) => ({ target: `f:${u}`, role: 'dang-xet' as const }));
      yield mk(
        'cap-nhat',
        `Ghi dp = ${val} vào hạng ${r}: đi lên ${uNodes.map((u) => `fw[${u}]`).join(', ')} (cộng bit thấp nhất), mỗi nút giữ max của đoạn hạng nó quản lý.`,
        marks,
      );
    }
  }
  i = -1;
  return ans;
}

export const LIMIT_N = 16;

export function* traceE21(input: E21Input, opts: Record<string, string> = {}): Generator<Step<E21State>, string, void> {
  const mode = (opts.mode as E21Mode) ?? 'fenwick';
  if (input.a.length > LIMIT_N) {
    const res = runToEnd(solveGen(input, 'fenwick', false));
    const n = input.a.length;
    yield {
      anchor: 'in-kq',
      state: { a: [], rank: [], vals: [], dp: [], fw: [], i: -1, mode, qNodes: [], uNodes: [], scan: false, best: 0 },
      marks: [],
      vars: { 'tổng lớn nhất': res },
      counters: {},
      message: `Bảng được vẽ khi n ≤ ${LIMIT_N}. Kết quả: ${res}. Vòng lặp j cần khoảng ${((n * (n - 1)) / 2).toLocaleString('vi-VN')} phép so sánh, Fenwick chỉ khoảng ${(n * Math.ceil(Math.log2(n + 1))).toLocaleString('vi-VN')}.`,
    };
    return String(res);
  }
  let last: E21State | null = null;
  let counters: Step<E21State>['counters'] = {};
  const gen = solveGen(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E21State;
  const marks: Mark[] = [];
  st.dp.forEach((d, k) => {
    if (d === res) marks.push({ target: `d:${k}`, role: 'ket-qua' });
  });
  yield {
    anchor: 'in-kq',
    state: { ...st, i: -1, qNodes: [], uNodes: [], best: 0 },
    marks,
    vars: { 'tổng lớn nhất': res },
    counters,
    message: `Đáp án là max dp = ${res}. Tổng số phép so sánh: ${counters.compare ?? 0}${mode === 'vong-lap' ? ' (vòng lặp j, O(n²))' : ' (Fenwick, O(n log n))'}.`,
  };
  return String(res);
}

const modeOpt = (mode: E21Mode) => ({ mode });

export const presetsE21: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '6\n3 1 4 1 5 9', options: modeOpt('fenwick') },
  { label: 'Giá trị lặp lại', kind: 'thuong', text: '7\n2 5 2 5 3 6 1', options: modeOpt('fenwick') },
  { label: 'Giảm dần', kind: 'bien', text: '5\n9 7 5 3 1', options: modeOpt('fenwick') },
  { label: 'Một số', kind: 'bien', text: '1\n42', options: modeOpt('fenwick') },
  { label: 'So với vòng lặp j', kind: 'xau-nhat', text: '16\n5 1 8 3 9 2 7 4 10 6 12 11 15 13 14 16', options: modeOpt('vong-lap') },
];

export const coreE21: SimCore<E21Input, E21State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 2·10^5), dòng sau n số a_i (1 ≤ a_i ≤ 10^9). Bảng được vẽ khi n ≤ 16.',
  parse: parseE21,
  presets: presetsE21,
  options: [
    {
      id: 'mode',
      label: 'Tìm best bằng',
      choices: [
        { value: 'fenwick', label: 'Cây Fenwick' },
        { value: 'vong-lap', label: 'Vòng lặp j' },
      ],
    },
  ],
  random: () => {
    const n = randInt(6, 12);
    return `${n}\n${Array.from({ length: n }, () => randInt(1, 15)).join(' ')}`;
  },
  trace: traceE21,
};

/** Giải trọn bài TANGMAX bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE21(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(solveGen(p.value, 'fenwick', false))}\n`;
}
