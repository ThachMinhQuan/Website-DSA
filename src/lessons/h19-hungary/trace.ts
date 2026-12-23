// H19: Hungary (thế vị u, v; cột ảo 0; minv/way). Mỗi thợ mới mở rộng cây qua cạnh chặt, đổi thế vị delta, đảo đường.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { readInts } from '../_cay/kit';

export interface H19Input {
  n: number;
  a: number[][]; // 1-based
}

export interface H19State {
  n: number;
  a: number[][];
  u: number[];
  v: number[];
  p: number[];
  minv: (number | null)[];
  used: boolean[];
  row: number; // thợ đang thêm
}

export const LIMIT_N = 5;
const MAXN = 150;

export function parseH19(text: string): ParseResult<H19Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  const n = d[0];
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ ${MAXN}.` };
  if (d.length !== 1 + n * n) return { ok: false, error: `Cần đúng n × n = ${n * n} chi phí sau n, đang có ${d.length - 1}.` };
  const bad = d.findIndex((x, i) => i > 0 && (x < 0 || x > 1e6));
  if (bad > 0) return { ok: false, error: `Chi phí "${d[bad]}" (hàng ${Math.floor((bad - 1) / n) + 1}) phải trong 0..10^6.` };
  const a: number[][] = [new Array<number>(n + 1).fill(0)];
  for (let i = 0; i < n; i++) a.push([0, ...d.slice(1 + i * n, 1 + (i + 1) * n)]);
  return { ok: true, value: { n, a } };
}

function* run(input: H19Input, record: boolean): Generator<Step<H19State>, string, void> {
  const { n, a } = input;
  const INF = Infinity;
  const u = new Array<number>(n + 1).fill(0);
  const v = new Array<number>(n + 1).fill(0);
  const p = new Array<number>(n + 1).fill(0);
  const way = new Array<number>(n + 1).fill(0);
  let minv = new Array<number>(n + 1).fill(INF);
  let used = new Array<boolean>(n + 1).fill(false);
  let row = 0;
  let askedDelta = false;
  let askedNext = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { i?: number; j?: number; hot?: [number, number][] }, vars: Record<string, string | number>, extra: Partial<Step<H19State>> = {}): Step<H19State> => {
    const marks: Mark[] = [];
    const hot = new Set((cur.hot ?? []).map(([x, y]) => `${x},${y}`));
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        const key = `${i},${j}`;
        const t = `cell:${i},${j}`;
        if (i === cur.i && j === cur.j) marks.push({ target: t, role: 'dang-xet' });
        else if (hot.has(key)) marks.push({ target: t, role: 'ket-qua' });
        else if (p[j] === i && row !== 0) marks.push({ target: t, role: 'ket-qua' });
        else if (a[i][j] - u[i] - v[j] === 0) marks.push({ target: t, role: 'da-chot' });
        else if (i === cur.i) marks.push({ target: t, role: 'so-sanh' });
      }
    }
    for (let j = 1; j <= n; j++) if (used[j]) marks.push({ target: `col:${j}`, role: 'so-sanh' });
    return {
      anchor,
      state: { n, a, u: [...u], v: [...v], p: [...p], minv: minv.map((x) => (x === INF ? null : x)), used: [...used], row },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  for (let i = 1; i <= n; i++) {
    row = i;
    p[0] = i;
    let j0 = 0;
    minv = new Array<number>(n + 1).fill(INF);
    used = new Array<boolean>(n + 1).fill(false);
    if (record) yield mk('hang', `Thêm thợ ${i}: đặt vào cột ảo 0, tìm đường luân phiên tới một việc còn trống.`, { i }, { 'thợ': i, 'tổng hiện tại': -v[0] });
    do {
      used[j0] = true;
      const i0 = p[j0];
      let delta = INF;
      let j1 = 0;
      for (let j = 1; j <= n; j++) {
        if (used[j]) continue;
        counters.compare++;
        const cur = a[i0][j] - u[i0] - v[j];
        if (cur < minv[j]) {
          const before = minv[j];
          minv[j] = cur;
          way[j] = j0;
          if (record) yield mk('xet', `Thợ ${i0}, việc ${j}: rút gọn ${a[i0][j]} − ${u[i0]} − ${v[j]} = ${cur} < minv[${j}] = ${before === INF ? '∞' : before}. Ghi minv[${j}] = ${cur}, way[${j}] = ${j0}.`, { i: i0, j }, { 'thợ': i0, 'việc': j, 'rút gọn': cur });
        }
        if (minv[j] < delta) {
          delta = minv[j];
          j1 = j;
        }
      }
      for (let j = 0; j <= n; j++) {
        if (used[j]) {
          u[p[j]] += delta;
          v[j] -= delta;
        } else minv[j] -= delta;
      }
      counters.visit++;
      if (record) {
        let extra: Partial<Step<H19State>> = {};
        if (!askedDelta && delta > 0) {
          askedDelta = true;
          extra = {
            ask: {
              prompt: `Các cột chưa vào cây có minv nhỏ nhất ở việc ${j1}. Thế vị đổi một lượng delta bằng?`,
              ...choices(String(delta), [String(delta + 1), '0', String(a[i0][j1])].filter((x, k, arr) => x !== String(delta) && arr.indexOf(x) === k)),
              explain: `delta = min minv của cột chưa dùng = ${delta}. Cộng delta vào u của các thợ trong cây, trừ delta ở v của các cột trong cây: ô (thợ trong cây, việc ${j1}) thành cạnh chặt, các ô khác vẫn ≥ 0.`,
            },
          };
        }
        yield mk('the', delta === 0 ? `Đã có cạnh chặt tới việc ${j1}: delta = 0, thế vị giữ nguyên.` : `delta = ${delta}: các thợ trong cây cộng ${delta} vào u, các cột trong cây trừ ${delta} ở v. Ô tới việc ${j1} thành cạnh chặt.`, {}, { delta, 'việc mới': j1 }, extra);
      }
      j0 = j1;
      if (record) {
        let extra: Partial<Step<H19State>> = {};
        if (p[j0] !== 0 && !askedNext) {
          askedNext = true;
          extra = {
            ask: {
              prompt: `Việc ${j0} vào cây nhưng đang do thợ ${p[j0]} giữ. Bước tiếp theo xét hàng của thợ nào?`,
              ...choices(`thợ ${p[j0]}`, [`thợ ${i}`, `thợ ${i0}`, 'không xét nữa, đảo đường'].filter((x, k, arr) => x !== `thợ ${p[j0]}` && arr.indexOf(x) === k)),
              explain: `Như Kuhn: việc đã có người thì cây mở rộng sang người đang giữ nó (thợ ${p[j0]}), xem người đó có thể đổi sang việc khác không.`,
            },
          };
        }
        yield mk('mo-rong', p[j0] === 0 ? `Việc ${j0} còn trống: đã có đường luân phiên toàn cạnh chặt.` : `Việc ${j0} vào cây; nó đang do thợ ${p[j0]} giữ, tiếp tục từ hàng ${p[j0]}.`, { j: j0 }, { 'việc': j0, 'người giữ': p[j0] }, extra);
      }
    } while (p[j0] !== 0);
    const flips: string[] = [];
    do {
      const j1 = way[j0];
      p[j0] = p[j1];
      flips.push(`thợ ${p[j0]} → việc ${j0}`);
      j0 = j1;
    } while (j0);
    if (record) yield mk('dao', `Đảo đường theo way: ${flips.join(', ')}. Tổng nhỏ nhất cho ${i} thợ đầu là −v[0] = ${-v[0]}.`, {}, { 'tổng hiện tại': -v[0] });
  }
  const job = new Array<number>(n + 1).fill(0);
  for (let j = 1; j <= n; j++) job[p[j]] = j;
  if (record) yield mk('in', `Tổng nhỏ nhất ${-v[0]}; giao: ${job.slice(1).map((j, i) => `${i + 1}→${j}`).join(', ')}.`, {}, { 'tổng': -v[0] });
  return `${-v[0]}\n${job.slice(1).join(' ')}`;
}

export function* traceH19(input: H19Input): Generator<Step<H19State>, string, void> {
  if (input.n > LIMIT_N) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, a: [], u: [], v: [], p: [], minv: [], used: [], row: 0 }, marks: [], vars: {}, counters: {}, message: `Bảng được vẽ khi n ≤ ${LIMIT_N}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH19: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '4\n9 2 7 8\n6 4 3 7\n5 8 1 8\n7 6 9 4' },
  { label: 'Tham lam sai', kind: 'thuong', text: '3\n1 2 9\n2 9 9\n9 9 3' },
  { label: 'Một thợ', kind: 'bien', text: '1\n7' },
  { label: 'Mọi ô bằng nhau', kind: 'bien', text: '3\n5 5 5\n5 5 5\n5 5 5' },
  { label: 'Ngược chiều', kind: 'xau-nhat', text: '5\n1 2 3 4 5\n2 4 6 8 10\n3 6 9 12 15\n4 8 12 16 20\n5 10 15 20 25' },
];

export const coreH19: SimCore<H19Input, H19State> = {
  inputHelp: 'Dòng đầu n (≤ 150). n dòng sau, dòng i có n số a[i][1..n]: thợ i làm việc j tốn a[i][j] (0..10^6). Bảng được vẽ khi n ≤ 5.',
  parse: parseH19,
  presets: presetsH19,
  random: () => {
    const n = randInt(3, 5);
    return `${n}\n${Array.from({ length: n }, () => Array.from({ length: n }, () => randInt(0, 9)).join(' ')).join('\n')}`;
  },
  trace: traceH19,
};

/** Giải trọn bài PHANCONG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH19(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
