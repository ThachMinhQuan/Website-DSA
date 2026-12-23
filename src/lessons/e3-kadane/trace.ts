// E3: Kadane. cur = tổng lớn nhất của đoạn kết thúc tại i; âm thì bỏ, bắt đầu lại.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E3Input {
  a: number[];
}

export interface E3State {
  a: number[];
  i: number;
  start: number;
  cur: number;
  best: number;
  bl: number;
  br: number;
  curHist: (number | null)[];
  bestHist: (number | null)[];
}

const DUMMY = { anchor: '', state: null as unknown as E3State, marks: [], vars: {}, counters: {}, message: '' } as Step<E3State>;

export function parseE3(text: string): ParseResult<E3Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, dòng sau n số nguyên.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + n) return { ok: false, error: `Cần đúng ${n} số, đang có ${tok.length - 1}.` };
  const a = tok.slice(1).map(Number);
  const bad = a.find((x) => Math.abs(x) > 1e9);
  if (bad !== undefined) return { ok: false, error: `${bad}: đề cho |a_i| ≤ 10^9.` };
  return { ok: true, value: { a } };
}

function* kadane(input: E3Input, record: boolean): Generator<Step<E3State>, string, void> {
  const a = input.a;
  const n = a.length;
  let cur = 0;
  let best = a[0];
  let start = 0;
  let bl = 0;
  let br = 0;
  let i = -1;
  let cmp = 0;
  let asked = false;
  const curHist: (number | null)[] = new Array(n).fill(null);
  const bestHist: (number | null)[] = new Array(n).fill(null);
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E3State>> = {}): Step<E3State> =>
    record
      ? {
          anchor,
          state: { a, i, start, cur, best, bl, br, curHist: [...curHist], bestHist: [...bestHist] },
          marks,
          vars: { i: i + 1, cur, best, 'đoạn tốt nhất': `[${bl + 1}, ${br + 1}]` },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  for (i = 0; i < n; i++) {
    cmp++;
    if (cur < 0) {
      const old = cur;
      const extra: Partial<Step<E3State>> = {};
      if (record && !asked) {
        asked = true;
        extra.ask = {
          prompt: `Đoạn đang giữ có tổng ${old} < 0. Phần tử tiếp theo là ${a[i]}. Nên làm gì?`,
          options: ['Bỏ đoạn cũ, bắt đầu đoạn mới từ phần tử này', 'Nối tiếp vào đoạn cũ', 'Bỏ qua phần tử này', 'Dừng thuật toán'],
          answer: 0,
          explain: `Nối vào đoạn có tổng âm chỉ làm tổng nhỏ đi: ${old} + ${a[i]} < ${a[i]}.`,
        };
      }
      cur = 0;
      start = i;
      if (record) yield mk('bat-dau-lai', `cur = ${old} < 0: đoạn cũ chỉ kéo tổng xuống. Bỏ nó, bắt đầu đoạn mới từ vị trí ${i + 1}.`, [{ target: `a:${i}`, role: 'dang-xet' }], extra);
    }
    const before = cur;
    cur += a[i];
    curHist[i] = cur;
    if (record) yield mk('noi-tiep', `cur = ${before} + ${a[i]} = ${cur}: đoạn [${start + 1}, ${i + 1}].`, [{ target: `a:${i}`, role: 'dang-xet' }]);
    cmp++;
    if (cur > best) {
      const old = best;
      best = cur;
      bl = start;
      br = i;
      bestHist[i] = best;
      if (record) yield mk('cap-nhat', `cur = ${cur} > best = ${old}: cập nhật best = ${best}, đoạn [${bl + 1}, ${br + 1}].`, [{ target: `a:${i}`, role: 'ket-qua' }]);
    } else bestHist[i] = best;
  }
  i = -1;
  return `${best}\n${bl + 1} ${br + 1}`;
}

export const LIMIT = 20;

export function* traceE3(input: E3Input): Generator<Step<E3State>, string, void> {
  const n = input.a.length;
  if (n > LIMIT) {
    const res = runToEnd(kadane(input, false));
    const [best, lr] = res.split('\n');
    yield {
      anchor: 'in-kq',
      state: { a: [], i: -1, start: 0, cur: 0, best: Number(best), bl: 0, br: 0, curHist: [], bestHist: [] },
      marks: [],
      vars: { n, best, 'đoạn': lr },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Tổng lớn nhất ${best}, đoạn ${lr}.`,
    };
    return res;
  }
  let last: E3State | null = null;
  let counters: Step<E3State>['counters'] = {};
  const gen = kadane(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const st = last as E3State;
  const marks: Mark[] = [];
  for (let k = st.bl; k <= st.br; k++) marks.push({ target: `a:${k}`, role: 'ket-qua' });
  yield {
    anchor: 'in-kq',
    state: { ...st, i: -1 },
    marks,
    vars: { best: st.best, 'đoạn': `${st.bl + 1} ${st.br + 1}` },
    counters,
    message: `In ${st.best} và đoạn ${st.bl + 1} ${st.br + 1}. Chỉ một lần duyệt, mỗi phần tử O(1).`,
  };
  return it.value;
}

export const presetsE3: Preset[] = [
  { label: '9 số', kind: 'thuong', text: '9\n-2 1 -3 4 -1 2 1 -5 4' },
  { label: 'Toàn số âm', kind: 'bien', text: '3\n-5 -2 -8' },
  { label: 'n = 1', kind: 'bien', text: '1\n-4' },
  { label: 'Toàn số dương', kind: 'thuong', text: '5\n3 1 4 1 5' },
  { label: 'Bắt đầu lại nhiều lần', kind: 'xau-nhat', text: '10\n2 -3 4 -6 1 2 -9 5 -1 3' },
];

export const coreE3: SimCore<E3Input, E3State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 2·10^5), dòng sau n số nguyên (|a_i| ≤ 10^9). Hình được vẽ khi n ≤ 20.',
  parse: parseE3,
  presets: presetsE3,
  random: () => {
    const n = randInt(8, 12);
    return `${n}\n${Array.from({ length: n }, () => randInt(-8, 7)).join(' ')}`;
  },
  trace: traceE3,
};

/** Giải trọn bài KADANE bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE3(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(kadane(p.value, false))}\n`;
}
