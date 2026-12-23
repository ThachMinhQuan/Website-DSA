// H9: đồ thị hàm. Đi theo f ghi đường; gặp lại đỉnh trên đường là chu trình; lùi ngược gán ans = ans[f] + 1.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import type { GraphPreset } from '../_do-thi/kit';
import { readInts } from '../_cay/kit';

export interface H9Input {
  n: number;
  f: number[]; // f[1..n]
}

export interface H9State {
  n: number;
  edges: GEdge[];
  ans: number[];
  state: number[];
  path: number[];
}

export const LIMIT_N = 10;
const MAXN = 200000;

export function parseH9(text: string): ParseResult<H9Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  const n = d[0];
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (d.length !== 1 + n) return { ok: false, error: `Cần đúng ${n} số f(1)..f(${n}) sau n, đang có ${d.length - 1}.` };
  const f = [0, ...d.slice(1)];
  const bad = f.findIndex((x, i) => i > 0 && (x < 1 || x > n));
  if (bad > 0) return { ok: false, error: `f(${bad}) = ${f[bad]}: phải trong 1..${n}.` };
  return { ok: true, value: { n, f } };
}

export const edgesOf = (inp: H9Input): GEdge[] => Array.from({ length: inp.n }, (_, i) => ({ u: i + 1, v: inp.f[i + 1], w: 1 }));

function* run(input: H9Input, record: boolean): Generator<Step<H9State>, string, void> {
  const { n, f } = input;
  const edges = edgesOf(input);
  const ans = new Array<number>(n + 1).fill(0);
  const state = new Array<number>(n + 1).fill(0);
  const idx = new Array<number>(n + 1).fill(0);
  let path: number[] = [];
  let askedVong = false;
  let askedLui = false;
  const base = (): Mark[] => {
    const m: Mark[] = [];
    for (let v = 1; v <= n; v++) if (state[v] === 2) m.push({ target: `node:${v}`, role: 'da-chot' });
    for (const v of path) if (state[v] === 1) m.push({ target: `node:${v}`, role: 'so-sanh' }, { target: `edge:${v - 1}`, role: 'so-sanh' });
    return m;
  };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H9State>> = {}): Step<H9State> => ({
    anchor,
    state: { n, edges, ans: [...ans], state: [...state], path: [...path] },
    marks: [...base(), ...marks],
    vars,
    counters: {},
    message,
    ...extra,
  });
  for (let s = 1; s <= n; s++) {
    if (state[s]) continue;
    path = [];
    let x = s;
    while (state[x] === 0) {
      state[x] = 1;
      idx[x] = path.length;
      path.push(x);
      if (record) yield mk('di', path.length === 1 ? `Xuất phát từ đảo ${x} (chưa xử lý).` : `Đi tới ${x}, ghi vào đường: ${path.join(' → ')}.`, [{ target: `node:${x}`, role: 'dang-xet' }], { x, 'đường': path.join(' ') });
      x = f[x];
    }
    let stop = path.length;
    if (state[x] === 1) {
      const len = path.length - idx[x];
      if (record) {
        let extra: Partial<Step<H9State>> = {};
        if (!askedVong) {
          askedVong = true;
          extra = {
            ask: {
              prompt: `Cổng của ${path[path.length - 1]} dẫn về ${x}, mà ${x} đang ở vị trí ${idx[x]} trên đường ${path.join(' → ')}. Chu trình dài bao nhiêu?`,
              ...choices(String(len), [...new Set([path.length, len + 1, Math.max(1, len - 1)])].filter((y) => y !== len).slice(0, 2).map(String)),
              explain: `Chu trình là đoạn từ ${x} tới cuối đường: ${path.slice(idx[x]).join(' → ')} → ${x}, gồm ${len} đảo.`,
            },
          };
        }
        yield mk('vong', `${x} đang nằm trên đường: gặp chu trình ${path.slice(idx[x]).join(' → ')} → ${x}.`, [{ target: `node:${x}`, role: 'dang-xet' }], { x, 'độ dài': len }, extra);
      }
      for (let i = idx[x]; i < path.length; i++) {
        ans[path[i]] = len;
        state[path[i]] = 2;
      }
      if (record) yield mk('gan-vong', `Mọi đảo trên chu trình đi mãi chỉ ghé đúng ${len} đảo của chu trình: ans = ${len}.`, path.slice(idx[x]).map((v) => ({ target: `node:${v}`, role: 'ket-qua' as const })), { 'độ dài': len });
      stop = idx[x];
    } else if (record && path.length) {
      yield mk('vong', `Cổng của ${path[path.length - 1]} dẫn tới ${x} đã có đáp án ${ans[x]}: không có chu trình mới, lùi lại.`, [{ target: `node:${x}`, role: 'ket-qua' }], { x });
    }
    for (let i = stop - 1; i >= 0; i--) {
      const v = path[i];
      const val = ans[f[v]] + 1;
      if (record) {
        let extra: Partial<Step<H9State>> = {};
        if (!askedLui) {
          askedLui = true;
          extra = {
            ask: {
              prompt: `Đảo ${v} dẫn tới ${f[v]} có ans = ${ans[f[v]]}. ans[${v}] = ?`,
              ...choices(String(val), [String(ans[f[v]]), String(ans[f[v]] + 2)]),
              explain: `${v} nằm ở đuôi, không lặp lại: ghé ${v} rồi mọi đảo mà ${f[v]} ghé, tổng ${val}.`,
            },
          };
        }
        ans[v] = val;
        state[v] = 2;
        yield mk('lui', `Đuôi: ans[${v}] = ans[${f[v]}] + 1 = ${val}.`, [{ target: `node:${v}`, role: 'ket-qua' }, { target: `edge:${v - 1}`, role: 'ket-qua' }], { x: v, 'ans[x]': val }, extra);
      } else {
        ans[v] = val;
        state[v] = 2;
      }
    }
    path = [];
  }
  if (record) yield mk('in', `In đáp án: ${ans.slice(1).join(' ')}.`, [], {});
  return ans.slice(1).join(' ');
}

export function* traceH9(input: H9Input): Generator<Step<H9State>, string, void> {
  if (input.n > LIMIT_N) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], ans: [], state: [], path: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH9: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '8\n2 3 4 2 4 5 8 7',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 220, y: 200 }, 3: { x: 340, y: 80 }, 4: { x: 400, y: 260 }, 5: { x: 520, y: 330 }, 6: { x: 600, y: 200 }, 7: { x: 160, y: 340 }, 8: { x: 320, y: 360 } },
  },
  {
    label: 'Hoán vị (toàn chu trình)',
    kind: 'thuong',
    text: '6\n2 3 1 5 6 4',
    pos: { 1: { x: 100, y: 90 }, 2: { x: 240, y: 200 }, 3: { x: 100, y: 310 }, 4: { x: 400, y: 90 }, 5: { x: 540, y: 200 }, 6: { x: 400, y: 310 } },
  },
  { label: 'Một đảo tự trỏ', kind: 'bien', text: '1\n1', pos: { 1: { x: 320, y: 200 } } },
  {
    label: 'Đuôi dài',
    kind: 'xau-nhat',
    text: '8\n1 1 2 3 4 5 6 7',
    pos: { 1: { x: 60, y: 200 }, 2: { x: 140, y: 120 }, 3: { x: 230, y: 70 }, 4: { x: 320, y: 60 }, 5: { x: 410, y: 70 }, 6: { x: 500, y: 120 }, 7: { x: 570, y: 200 }, 8: { x: 560, y: 310 } },
  },
];

export const coreH9: SimCore<H9Input, H9State> = {
  inputHelp: 'Dòng 1: n. Dòng 2: f(1) .. f(n), cổng của đảo i dẫn tới f(i) (có thể dẫn về chính nó). Hình vẽ khi n ≤ 10.',
  parse: parseH9,
  presets: presetsH9 as Preset[],
  random: () => {
    const n = randInt(6, 10);
    return `${n}\n${Array.from({ length: n }, () => randInt(1, n)).join(' ')}`;
  },
  trace: traceH9,
};

/** Giải trọn bài CONGTROI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH9(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
