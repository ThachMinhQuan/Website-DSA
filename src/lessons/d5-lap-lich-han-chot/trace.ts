// D5: lập lịch có hạn chót. Việc theo hạn tăng dần; heap nhỏ nhất giữ (thưởng, việc) đang chọn; thừa thì bỏ đỉnh.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface D5Input {
  d: number[];
  p: number[];
}

export type D5Mode = 'heap' | 'khong-thay';
export type JobStatus = 'cho' | 'chon' | 'bo';

export interface D5Job {
  id: number;
  d: number;
  p: number;
  st: JobStatus;
}

export interface D5State {
  jobs: D5Job[]; // theo hạn tăng dần
  heap: [number, number][]; // (thưởng, việc) đúng thứ tự mảng heap
  cur: number;
  total: number | null;
  best: number | null;
}

const DUMMY = { anchor: '', state: null as unknown as D5State, marks: [], vars: {}, counters: {}, message: '' } as Step<D5State>;

export function parseD5(text: string): ParseResult<D5Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, sau đó n dòng d p.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + 2 * n) return { ok: false, error: `Cần đúng ${2 * n} số sau n, đang có ${tok.length - 1}.` };
  const a = tok.slice(1).map(Number);
  const d = a.filter((_, k) => k % 2 === 0);
  const p = a.filter((_, k) => k % 2 === 1);
  for (let i = 0; i < n; i++) if (d[i] < 1 || d[i] > 1e9 || p[i] < 1 || p[i] > 1e9) return { ok: false, error: `Việc ${i + 1}: đề cho 1 ≤ d, p ≤ 10^9 (đang là ${d[i]} ${p[i]}).` };
  return { ok: true, value: { d, p } };
}

const less = (a: [number, number], b: [number, number]) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
function heapPush(h: [number, number][], x: [number, number]) {
  h.push(x);
  let i = h.length - 1;
  while (i > 0) {
    const q = (i - 1) >> 1;
    if (!less(h[i], h[q])) break;
    [h[i], h[q]] = [h[q], h[i]];
    i = q;
  }
}
function heapPop(h: [number, number][]): [number, number] {
  const top = h[0];
  const last = h.pop() as [number, number];
  if (h.length) {
    h[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let m = i;
      if (l < h.length && less(h[l], h[m])) m = l;
      if (r < h.length && less(h[r], h[m])) m = r;
      if (m === i) break;
      [h[i], h[m]] = [h[m], h[i]];
      i = m;
    }
  }
  return top;
}

function* schedule(input: D5Input, mode: D5Mode, record: boolean): Generator<Step<D5State>, { total: number; jobs: D5Job[]; heap: [number, number][] }, void> {
  const n = input.d.length;
  const jobs: D5Job[] = Array.from({ length: n }, (_, i) => ({ id: i, d: input.d[i], p: input.p[i], st: 'cho' as JobStatus }));
  jobs.sort((a, b) => a.d - b.d || a.p - b.p || a.id - b.id);
  const heap: [number, number][] = [];
  let cur = -1;
  let cmp = 0;
  let asked = false;
  const sum = () => heap.reduce((s, x) => s + x[0], 0);
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<D5State>> = {}): Step<D5State> =>
    record
      ? {
          anchor,
          state: { jobs: jobs.map((j) => ({ ...j })), heap: heap.map((x) => [x[0], x[1]] as [number, number]), cur, total: null, best: null },
          marks,
          vars: { 'số việc chọn': heap.length, 'tổng thưởng': sum() },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  if (record) yield mk('sap-xep', 'Sắp các việc theo hạn chót tăng dần. Mỗi việc làm mất 1 đơn vị thời gian, bắt đầu từ thời điểm 0.', []);
  for (let k = 0; k < n; k++) {
    const job = jobs[k];
    cur = k;
    cmp++;
    if (mode === 'khong-thay' && heap.length >= job.d) {
      job.st = 'bo';
      if (record) yield mk('bo-kem', `Việc ${job.id + 1} (hạn ${job.d}, thưởng ${job.p}): đã có ${heap.length} việc trước hạn ${job.d}, hết chỗ nên bỏ việc này (cách sai: không thử thay).`, [{ target: `j:${job.id}`, role: 'loai' }]);
      continue;
    }
    heapPush(heap, [job.p, job.id]);
    job.st = 'chon';
    if (record) yield mk('chon', `Việc ${job.id + 1} (hạn ${job.d}, thưởng ${job.p}): tạm chọn. Đang chọn ${heap.length} việc.`, [{ target: `j:${job.id}`, role: 'dang-xet' }, { target: `h:${job.id}`, role: 'dang-xet' }]);
    if (heap.length > job.d) {
      const top = heap[0];
      if (record) {
        const extra: Partial<Step<D5State>> = {};
        if (!asked) {
          asked = true;
          const others = heap.filter((x) => x[1] !== top[1]).map((x) => x[0]);
          extra.ask = {
            prompt: `Có ${heap.length} việc đang chọn nhưng trước hạn ${job.d} chỉ làm được ${job.d} việc. Bỏ việc nào?`,
            options: [`Việc thưởng ít nhất (${top[0]})`, `Việc vừa thêm (${job.p})`, `Việc thưởng nhiều nhất (${Math.max(...others, top[0])})`].filter((s, i, a) => a.indexOf(s) === i),
            answer: 0,
            explain: `Mọi việc đang chọn đều có hạn ≤ ${job.d}, nên bỏ việc nào cũng làm lịch hợp lệ lại. Bỏ việc thưởng ít nhất để giữ tổng lớn nhất.`,
          };
        }
        yield mk(
          'bo-kem',
          `${heap.length} việc mà hạn chỉ là ${job.d}: thừa một việc. Bỏ việc thưởng ít nhất (đỉnh heap): việc ${top[1] + 1}, thưởng ${top[0]}.`,
          [{ target: `j:${top[1]}`, role: 'loai' }, { target: `h:${top[1]}`, role: 'loai' }],
          extra,
        );
      }
      heapPop(heap);
      jobs.find((j) => j.id === top[1])!.st = 'bo';
    }
  }
  cur = -1;
  return { total: sum(), jobs, heap };
}

export const LIMIT = 14;

export function* traceD5(input: D5Input, opts: Record<string, string>): Generator<Step<D5State>, string, void> {
  const mode = (opts.mode as D5Mode) || 'heap';
  const n = input.d.length;
  const best = mode === 'heap' ? null : runToEnd(schedule(input, 'heap', false)).total;
  if (n > LIMIT) {
    const res = runToEnd(schedule(input, mode, false)).total;
    yield {
      anchor: 'in-kq',
      state: { jobs: [], heap: [], cur: -1, total: res, best },
      marks: [],
      vars: { n, 'tổng thưởng': res },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Tổng thưởng: ${res}.${best !== null ? ` Cách dùng heap được ${best}.` : ''}`,
    };
    return String(res);
  }
  let last: D5State | null = null;
  let counters: Step<D5State>['counters'] = {};
  const gen = schedule(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value.total;
  const st = last as D5State;
  // lấy trạng thái thật sau lần bỏ việc cuối (bước bo-kem được ghi trước khi pop)
  const jobsEnd = it.value.jobs.map((j) => ({ ...j }));
  const heapEnd = it.value.heap.map((x) => [x[0], x[1]] as [number, number]);
  const chosen = jobsEnd.filter((j) => j.st === 'chon');
  let msg = `Các việc còn trong heap là lịch tối ưu: ${chosen.map((j) => `việc ${j.id + 1}`).join(', ') || 'không có'}. Tổng thưởng ${res}.`;
  if (best !== null) msg = best === res ? `Lần này không thay việc vẫn được ${res}, bằng cách dùng heap. Thử bộ "Việc quý đến muộn".` : `Không thay việc chỉ được ${res}, còn dùng heap được ${best}. Cách này sai!`;
  yield {
    anchor: 'in-kq',
    state: { ...st, jobs: jobsEnd, heap: heapEnd, cur: -1, total: res, best },
    marks: chosen.map((j) => ({ target: `j:${j.id}`, role: 'ket-qua' as const })),
    vars: { 'số việc chọn': chosen.length, 'tổng thưởng': res },
    counters,
    message: msg,
  };
  return String(res);
}

export const presetsD5: Preset[] = [
  { label: '6 việc', kind: 'thuong', text: '6\n2 50\n1 10\n2 15\n1 20\n3 30\n3 25', options: { mode: 'heap' } },
  { label: 'Cùng hạn 1', kind: 'bien', text: '4\n1 5\n1 9\n1 3\n1 7', options: { mode: 'heap' } },
  { label: 'Hạn rộng rãi', kind: 'bien', text: '3\n5 4\n5 6\n5 1', options: { mode: 'heap' } },
  { label: 'Thay liên tục', kind: 'xau-nhat', text: '7\n1 1\n2 2\n2 3\n3 4\n3 5\n3 6\n3 7', options: { mode: 'heap' } },
  { label: 'Việc quý đến muộn', kind: 'xau-nhat', text: '4\n1 2\n2 3\n2 100\n2 90', options: { mode: 'khong-thay' } },
];

export const coreD5: SimCore<D5Input, D5State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 2·10^5), sau đó n dòng d p (1 ≤ d, p ≤ 10^9): hạn chót và tiền thưởng. Hình được vẽ khi n ≤ 14.',
  parse: parseD5,
  presets: presetsD5,
  options: [
    {
      id: 'mode',
      label: 'Khi hết chỗ',
      choices: [
        { value: 'heap', label: 'Bỏ việc thưởng ít nhất (như code)' },
        { value: 'khong-thay', label: 'Bỏ việc mới' },
      ],
    },
  ],
  random: () => {
    const n = randInt(6, 10);
    return `${n}\n${Array.from({ length: n }, () => `${randInt(1, 4)} ${randInt(1, 30)}`).join('\n')}`;
  },
  trace: traceD5,
};

/** Giải trọn bài HANCHOT bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseD5(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(schedule(p.value, 'heap', false)).total}\n`;
}
