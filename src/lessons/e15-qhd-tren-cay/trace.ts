// E15: QHĐ trên cây, tập độc lập trọng số lớn nhất. Con gửi (f0, f1) lên cha theo thứ tự BFS ngược.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E15Input {
  n: number;
  w: number[];
  edges: [number, number][];
}

export interface E15State {
  n: number;
  w: number[];
  par: number[];
  order: number[];
  f0: (number | null)[];
  f1: (number | null)[];
  /** Các đỉnh đã gửi kết quả lên cha. */
  sent: boolean[];
  pick: boolean[];
}

const DUMMY = { anchor: '', state: null as unknown as E15State, marks: [], vars: {}, counters: {}, message: '' } as Step<E15State>;

export function parseE15(text: string): ParseResult<E15Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng đầu cần số n.' };
  const nums = tok.map(Number);
  const bad = tok.findIndex((t, k) => !/^\d+$/.test(t) || !Number.isSafeInteger(nums[k]));
  if (bad >= 0) return { ok: false, error: `"${tok[bad]}" không phải số nguyên không âm.` };
  const n = nums[0];
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + n + 2 * (n - 1)) return { ok: false, error: `Cần ${n} trọng số và ${n - 1} cạnh (${n + 2 * (n - 1)} số sau n), đang có ${tok.length - 1}.` };
  const w = [0, ...nums.slice(1, n + 1)];
  for (let v = 1; v <= n; v++) if (w[v] < 1 || w[v] > 1e9) return { ok: false, error: `w${v} = ${w[v]}: đề cho 1 ≤ w ≤ 10^9.` };
  const edges: [number, number][] = [];
  const root = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x: number): number => {
    while (root[x] !== x) x = root[x] = root[root[x]];
    return x;
  };
  for (let k = 0; k < n - 1; k++) {
    const u = nums[1 + n + 2 * k];
    const v = nums[2 + n + 2 * k];
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Cạnh ${u} ${v}: đỉnh phải trong 1..${n}.` };
    const a = find(u);
    const b = find(v);
    if (a === b) return { ok: false, error: `Cạnh ${u} ${v} tạo chu trình: dữ liệu phải là một cây.` };
    root[a] = b;
    edges.push([u, v]);
  }
  return { ok: true, value: { n, w, edges } };
}

function bfs(input: E15Input): { order: number[]; par: number[] } {
  const { n, edges } = input;
  const adj: number[][] = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const order = [1];
  const par = new Array<number>(n + 1).fill(0);
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const v of adj[u])
      if (v !== par[u]) {
        par[v] = u;
        order.push(v);
      }
  }
  return { order, par };
}

function* party(input: E15Input, record: boolean): Generator<Step<E15State>, [number, number[], number[], number[], number[]], void> {
  const { n, w } = input;
  const { order, par } = bfs(input);
  const f0 = new Array<number>(n + 1).fill(0);
  const f1 = new Array<number>(n + 1).fill(0);
  const sent = new Array<boolean>(n + 1).fill(false);
  let shown = false;
  let asked = false;
  let curV = 0;
  let curP = 0;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E15State>> = {}): Step<E15State> =>
    record
      ? {
          anchor,
          state: { n, w, par, order, f0: shown ? [...f0] : f0.map(() => null), f1: shown ? [...f1] : f1.map(() => null), sent: [...sent], pick: [] },
          marks,
          vars: curV ? { v: curV, cha: curP, 'f0[cha]': f0[curP], 'f1[cha]': f1[curP] } : {},
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (let v = 1; v <= n; v++) f1[v] = w[v];
  shown = true;
  if (record) yield mk('khoi-tao', 'Mỗi đỉnh lúc đầu là một cây con chỉ có nó: chọn thì được w, không chọn thì được 0. Duyệt ngược thứ tự BFS để con luôn xong trước cha.', []);
  for (let i = n - 1; i >= 1; i--) {
    const v = order[i];
    const p = par[v];
    curV = v;
    curP = p;
    const base: Mark[] = [
      { target: `v:${v}`, role: 'dang-xet' },
      { target: `v:${p}`, role: 'so-sanh' },
    ];
    const old1 = f1[p];
    f1[p] += f0[v];
    if (record) yield mk('cha-chon', `Đỉnh ${v} gửi lên cha ${p}. Nếu chọn ${p} thì không được chọn ${v}: f1[${p}] = ${old1} + f0[${v}] = ${f1[p]}.`, base);
    const old0 = f0[p];
    const better = Math.max(f0[v], f1[v]);
    const extra: Partial<Step<E15State>> = {};
    if (record && !asked && f0[v] > 0) {
      asked = true;
      extra.ask = {
        prompt: `f0[${v}] = ${f0[v]}, f1[${v}] = ${f1[v]}, f0[${p}] đang là ${old0}. Không chọn ${p} thì f0[${p}] mới = ?`,
        ...choices(old0 + better, [old0 + Math.min(f0[v], f1[v]), old0 + f0[v] + f1[v], better].filter((x) => x !== old0 + better)),
        explain: `Không chọn ${p} thì ${v} chọn hay không tùy ý, lấy max(${f0[v]}, ${f1[v]}) = ${better}: ${old0} + ${better} = ${old0 + better}.`,
      };
    }
    f0[p] += better;
    sent[v] = true;
    if (record) yield mk('cha-bo', `Nếu không chọn ${p} thì ${v} tự do: f0[${p}] = ${old0} + max(${f0[v]}, ${f1[v]}) = ${f0[p]}.`, base, extra);
  }
  return [Math.max(f0[1], f1[1]), f0, f1, order, par];
}

export const LIMIT = 12;

export function* traceE15(input: E15Input): Generator<Step<E15State>, string, void> {
  if (input.n > LIMIT) {
    const [res] = runToEnd(party(input, false));
    yield {
      anchor: 'in-kq',
      state: { n: 0, w: [], par: [], order: [], f0: [], f1: [], sent: [], pick: [] },
      marks: [],
      vars: { 'lớn nhất': res },
      counters: {},
      message: `Cây được vẽ khi n ≤ ${LIMIT}. Tổng lớn nhất: ${res}.`,
    };
    return String(res);
  }
  let last: E15State | null = null;
  const gen = party(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const [res, f0, f1, order, par] = it.value;
  // truy vết từ gốc xuống: cha được chọn thì con không chọn; ngược lại con chọn nếu f1 > f0
  const pick = new Array<boolean>(input.n + 1).fill(false);
  for (const v of order) pick[v] = (v === 1 || !pick[par[v]]) && f1[v] > f0[v];
  const chosen = order.filter((v) => pick[v]).sort((a, b) => a - b);
  yield {
    anchor: 'in-kq',
    state: { ...(last as E15State), f0: [...f0], f1: [...f1], pick },
    marks: chosen.map((v) => ({ target: `v:${v}`, role: 'ket-qua' as const })),
    vars: { 'lớn nhất': res },
    counters: {},
    message: `In max(f0[1], f1[1]) = max(${f0[1]}, ${f1[1]}) = ${res}. Một tập đạt: {${chosen.join(', ')}}.`,
  };
  return String(res);
}

export const presetsE15: Preset[] = [
  { label: 'Bảy người', kind: 'thuong', text: '7\n3 2 1 10 1 4 5\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7' },
  { label: 'Gốc rất nặng', kind: 'thuong', text: '5\n20 3 3 3 3\n1 2\n1 3\n1 4\n1 5' },
  { label: 'Một đỉnh', kind: 'bien', text: '1\n9' },
  { label: 'Đường thẳng', kind: 'xau-nhat', text: '6\n5 1 1 5 1 5\n1 2\n2 3\n3 4\n4 5\n5 6' },
  { label: 'Hình sao', kind: 'bien', text: '6\n4 2 2 2 2 2\n1 2\n1 3\n1 4\n1 5\n1 6' },
];

export const coreE15: SimCore<E15Input, E15State> = {
  inputHelp: 'Dòng đầu n; dòng hai n trọng số; n − 1 dòng sau mỗi dòng một cạnh u v. Cây được vẽ khi n ≤ 12.',
  parse: parseE15,
  presets: presetsE15,
  random: () => {
    const n = randInt(6, 10);
    const w = Array.from({ length: n }, () => randInt(1, 9));
    const e = Array.from({ length: n - 1 }, (_, i) => `${randInt(1, i + 1)} ${i + 2}`);
    return `${n}\n${w.join(' ')}\n${e.join('\n')}`;
  },
  trace: traceE15,
};

/** Giải trọn bài TIEC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE15(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(party(p.value, false))[0]}\n`;
}
