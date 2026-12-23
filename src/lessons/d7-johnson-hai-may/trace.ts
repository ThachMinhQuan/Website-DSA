// D7: Johnson hai máy. Chia hai nhóm (a <= b | a > b), xếp thứ tự, rồi mô phỏng hai máy trên biểu đồ Gantt.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface D7Input {
  a: number[];
  b: number[];
}

export type D7Mode = 'johnson' | 'nhap' | 'a-tang';

export interface D7Job {
  id: number;
  a: number;
  b: number;
  early: boolean;
  /** thời điểm bắt đầu trên máy 1, máy 2 (-1: chưa xếp) */
  s1: number;
  s2: number;
}

export interface D7State {
  jobs: D7Job[]; // theo thứ tự làm (sau bước sắp); trước đó theo thứ tự nhập
  ordered: boolean;
  t1: number;
  t2: number;
  cur: number;
  best: number | null;
  mode: D7Mode;
}

const DUMMY = { anchor: '', state: null as unknown as D7State, marks: [], vars: {}, counters: {}, message: '' } as Step<D7State>;

export function parseD7(text: string): ParseResult<D7Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, sau đó n dòng a b.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + 2 * n) return { ok: false, error: `Cần đúng ${2 * n} số sau n, đang có ${tok.length - 1}.` };
  const v = tok.slice(1).map(Number);
  const a = v.filter((_, k) => k % 2 === 0);
  const b = v.filter((_, k) => k % 2 === 1);
  for (let i = 0; i < n; i++) if (a[i] < 1 || a[i] > 1e9 || b[i] < 1 || b[i] > 1e9) return { ok: false, error: `Việc ${i + 1}: đề cho 1 ≤ a, b ≤ 10^9 (đang là ${a[i]} ${b[i]}).` };
  return { ok: true, value: { a, b } };
}

const MODE_TEXT: Record<D7Mode, string> = {
  johnson: 'quy tắc Johnson',
  nhap: 'thứ tự nhập (cách sai)',
  'a-tang': 'a tăng dần (cách sai)',
};

function* run(input: D7Input, mode: D7Mode, record: boolean): Generator<Step<D7State>, number, void> {
  const n = input.a.length;
  let jobs: D7Job[] = Array.from({ length: n }, (_, i) => ({ id: i, a: input.a[i], b: input.b[i], early: input.a[i] <= input.b[i], s1: -1, s2: -1 }));
  let ordered = false;
  let t1 = 0;
  let t2 = 0;
  let cur = -1;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<D7State>> = {}): Step<D7State> =>
    record
      ? {
          anchor,
          state: { jobs: jobs.map((j) => ({ ...j })), ordered, t1, t2, cur, best: null, mode },
          marks,
          vars: { t1, t2 },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  if (record) {
    const e = jobs.filter((j) => j.early).map((j) => j.id + 1);
    const l = jobs.filter((j) => !j.early).map((j) => j.id + 1);
    yield mk(
      'chia-nhom',
      mode === 'johnson'
        ? `Chia nhóm. Nhóm đầu (a ≤ b, máy 2 lâu hơn): ${e.length ? e.join(', ') : 'trống'}. Nhóm sau (a > b): ${l.length ? l.join(', ') : 'trống'}.`
        : `Cách này không chia nhóm (hai nhóm vẫn được tô để so sánh).`,
      [],
    );
  }
  if (mode === 'johnson') {
    const early = jobs.filter((j) => j.early).sort((x, y) => x.a - y.a || x.id - y.id);
    const late = jobs.filter((j) => !j.early).sort((x, y) => y.b - x.b || x.id - y.id);
    jobs = [...early, ...late];
  } else if (mode === 'a-tang') jobs = [...jobs].sort((x, y) => x.a - y.a || x.id - y.id);
  ordered = true;
  if (record)
    yield mk(
      'sap-xep',
      mode === 'johnson' ? `Nhóm đầu theo a tăng dần, nhóm sau theo b giảm dần. Thứ tự làm: ${jobs.map((j) => j.id + 1).join(' → ')}.` : `Thứ tự làm theo ${MODE_TEXT[mode]}: ${jobs.map((j) => j.id + 1).join(' → ')}.`,
      [],
    );
  for (let k = 0; k < n; k++) {
    const j = jobs[k];
    cur = k;
    j.s1 = t1;
    t1 += j.a;
    if (record) yield mk('may-1', `Việc ${j.id + 1} chạy trên máy 1 từ ${j.s1} đến ${t1}.`, [{ target: `j:${j.id}`, role: 'dang-xet' }]);
    const start = Math.max(t2, t1);
    const idle = start - t2;
    if (record) {
      const extra: Partial<Step<D7State>> = {};
      if (!asked && k > 0) {
        asked = true;
        extra.ask = {
          prompt: `Máy 2 rảnh lúc ${t2}, việc ${j.id + 1} xong máy 1 lúc ${t1}. Máy 2 bắt đầu việc này lúc nào?`,
          options: [String(start), String(Math.min(t2, t1)), String(t2 + j.a), String(t1 + j.b)].filter((s, i, arr) => arr.indexOf(s) === i),
          answer: 0,
          explain: `Phải chờ cả hai: max(${t2}, ${t1}) = ${start}.`,
        };
      }
      j.s2 = start;
      t2 = start + j.b;
      yield mk(
        'may-2',
        idle > 0 ? `Máy 2 rảnh từ ${start - idle} nhưng phải chờ việc ${j.id + 1} xong máy 1: ngồi không ${idle}, chạy từ ${start} đến ${t2}.` : `Việc ${j.id + 1} chạy trên máy 2 từ ${start} đến ${t2} (không phải chờ).`,
        [{ target: `j:${j.id}`, role: 'dang-xet' }],
        extra,
      );
    } else {
      j.s2 = start;
      t2 = start + j.b;
    }
  }
  return t2;
}

export const LIMIT = 10;

export function* traceD7(input: D7Input, opts: Record<string, string>): Generator<Step<D7State>, string, void> {
  const mode = (opts.mode as D7Mode) || 'johnson';
  const n = input.a.length;
  const best = mode === 'johnson' ? null : runToEnd(run(input, 'johnson', false));
  if (n > LIMIT) {
    const res = runToEnd(run(input, mode, false));
    yield {
      anchor: 'in-kq',
      state: { jobs: [], ordered: true, t1: 0, t2: res, cur: -1, best, mode },
      marks: [],
      vars: { n, t2: res },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Xong mọi việc lúc ${res}.${best !== null ? ` Quy tắc Johnson xong lúc ${best}.` : ''}`,
    };
    return String(res);
  }
  let last: D7State | null = null;
  const gen = run(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as D7State;
  const idle = st.jobs.reduce((acc, j, k) => acc + (j.s2 - (k ? st.jobs[k - 1].s2 + st.jobs[k - 1].b : 0)), 0);
  let msg = `Xong mọi việc lúc ${res}. Máy 2 ngồi không tổng cộng ${idle} (kể cả lúc đầu chờ việc đầu tiên).`;
  if (best !== null) msg = best === res ? `Lần này ${MODE_TEXT[mode]} vẫn xong lúc ${res}, bằng Johnson. Thử bộ "Thứ tự nhập tệ".` : `Theo ${MODE_TEXT[mode]} xong lúc ${res}, còn Johnson xong lúc ${best}. Cách này chậm hơn!`;
  yield { anchor: 'in-kq', state: { ...st, cur: -1, best }, marks: [], vars: { t2: res }, counters: {}, message: msg };
  return String(res);
}

export const presetsD7: Preset[] = [
  { label: '5 việc', kind: 'thuong', text: '5\n3 6\n5 2\n1 2\n6 6\n7 5', options: { mode: 'johnson' } },
  { label: 'Hai việc', kind: 'bien', text: '2\n4 1\n1 4', options: { mode: 'johnson' } },
  { label: 'n = 1', kind: 'bien', text: '1\n3 5', options: { mode: 'johnson' } },
  { label: 'Thứ tự nhập tệ', kind: 'xau-nhat', text: '4\n8 1\n6 2\n1 7\n2 9', options: { mode: 'nhap' } },
  { label: 'a tăng dần sai', kind: 'xau-nhat', text: '3\n2 1\n3 9\n4 6', options: { mode: 'a-tang' } },
];

export const coreD7: SimCore<D7Input, D7State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 2·10^5), sau đó n dòng a b (1 ≤ a, b ≤ 10^9): thời gian trên máy 1 và máy 2. Hình được vẽ khi n ≤ 10.',
  parse: parseD7,
  presets: presetsD7,
  options: [
    {
      id: 'mode',
      label: 'Thứ tự làm',
      choices: [
        { value: 'johnson', label: 'Johnson (như code)' },
        { value: 'nhap', label: 'Thứ tự nhập' },
        { value: 'a-tang', label: 'a tăng dần' },
      ],
    },
  ],
  random: () => {
    const n = randInt(4, 7);
    return `${n}\n${Array.from({ length: n }, () => `${randInt(1, 9)} ${randInt(1, 9)}`).join('\n')}`;
  },
  trace: traceD7,
};

/** Giải trọn bài HAIMAY bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseD7(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, 'johnson', false))}\n`;
}
