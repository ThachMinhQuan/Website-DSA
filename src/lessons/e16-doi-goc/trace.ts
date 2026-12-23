// E16: đổi gốc. Lượt lên tính sz, sub với gốc 1; lượt xuống dời gốc từ cha sang con.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E16Input {
  n: number;
  edges: [number, number][];
}

export interface E16State {
  n: number;
  par: number[];
  order: number[];
  sz: (number | null)[];
  sub: (number | null)[];
  ans: (number | null)[];
  phase: 'len' | 'xuong' | 'xong';
}

const DUMMY = { anchor: '', state: null as unknown as E16State, marks: [], vars: {}, counters: {}, message: '' } as Step<E16State>;

export function parseE16(text: string): ParseResult<E16Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng đầu cần số n.' };
  const nums = tok.map(Number);
  const bad = tok.findIndex((t, k) => !/^\d+$/.test(t) || !Number.isSafeInteger(nums[k]));
  if (bad >= 0) return { ok: false, error: `"${tok[bad]}" không phải số nguyên không âm.` };
  const n = nums[0];
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + 2 * (n - 1)) return { ok: false, error: `Cần ${n - 1} cạnh (${2 * (n - 1)} số sau n), đang có ${tok.length - 1}.` };
  const root = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x: number): number => {
    while (root[x] !== x) x = root[x] = root[root[x]];
    return x;
  };
  const edges: [number, number][] = [];
  for (let k = 0; k < n - 1; k++) {
    const u = nums[1 + 2 * k];
    const v = nums[2 + 2 * k];
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Cạnh ${u} ${v}: đỉnh phải trong 1..${n}.` };
    const a = find(u);
    const b = find(v);
    if (a === b) return { ok: false, error: `Cạnh ${u} ${v} tạo chu trình: dữ liệu phải là một cây.` };
    root[a] = b;
    edges.push([u, v]);
  }
  return { ok: true, value: { n, edges } };
}

function* reroot(input: E16Input, record: boolean): Generator<Step<E16State>, number[], void> {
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
  const sz = new Array<number>(n + 1).fill(1);
  const sub = new Array<number>(n + 1).fill(0);
  const ans = new Array<number | null>(n + 1).fill(null);
  let phase: E16State['phase'] = 'len';
  let curV = 0;
  let curP = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E16State>> = {}): Step<E16State> =>
    record
      ? {
          anchor,
          state: { n, par, order, sz: [...sz], sub: [...sub], ans: [...ans], phase },
          marks,
          vars: curV ? { v: curV, cha: curP, 'sz[v]': sz[curV], ...(phase === 'len' ? { 'sub[cha]': sub[curP] } : { 'ans[v]': ans[curV] ?? '' }) } : {},
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (let i = n - 1; i >= 1; i--) {
    const v = order[i];
    const p = par[v];
    curV = v;
    curP = p;
    sz[p] += sz[v];
    const old = sub[p];
    sub[p] += sub[v] + sz[v];
    if (record)
      yield mk('len', `Lượt lên: cây con ${v} có ${sz[v]} đỉnh, tổng khoảng cách tới ${v} là ${sub[v]}. Tính từ ${p} thì mỗi đỉnh xa thêm 1: sub[${p}] = ${old} + ${sub[v]} + ${sz[v]} = ${sub[p]}.`, [
        { target: `v:${v}`, role: 'dang-xet' },
        { target: `v:${p}`, role: 'so-sanh' },
      ]);
  }
  phase = 'xuong';
  curV = 0;
  ans[1] = sub[1];
  if (record) yield mk('goc', `Với gốc 1, cây con của nó là cả cây: ans[1] = sub[1] = ${sub[1]}.`, [{ target: 'v:1', role: 'dang-xet' }]);
  for (let i = 1; i < n; i++) {
    const v = order[i];
    const p = par[v];
    curV = v;
    curP = p;
    const val = (ans[p] as number) - sz[v] + (n - sz[v]);
    const extra: Partial<Step<E16State>> = {};
    if (record && !asked) {
      asked = true;
      extra.ask = {
        prompt: `ans[${p}] = ${ans[p]}, cây con ${v} có ${sz[v]} đỉnh, cả cây ${n} đỉnh. ans[${v}] = ?`,
        ...choices(val, [(ans[p] as number) - sz[v], (ans[p] as number) + n - sz[v], (ans[p] as number) + sz[v] - (n - sz[v])].filter((x) => x !== val)),
        explain: `${sz[v]} đỉnh trong cây con ${v} gần thêm 1, ${n - sz[v]} đỉnh còn lại xa thêm 1: ${ans[p]} − ${sz[v]} + ${n - sz[v]} = ${val}.`,
      };
    }
    ans[v] = val;
    if (record)
      yield mk(
        'xuong',
        `Lượt xuống: dời gốc từ ${p} sang ${v}. ${sz[v]} đỉnh trong cây con ${v} gần thêm 1, ${n - sz[v]} đỉnh còn lại xa thêm 1: ans[${v}] = ${ans[p]} − ${sz[v]} + ${n - sz[v]} = ${val}.`,
        [{ target: `v:${v}`, role: 'dang-xet' }, { target: `v:${p}`, role: 'so-sanh' }],
        extra,
      );
  }
  phase = 'xong';
  return ans.slice(1) as number[];
}

export const LIMIT = 12;

export function* traceE16(input: E16Input): Generator<Step<E16State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(reroot(input, false));
    yield {
      anchor: 'in-kq',
      state: { n: 0, par: [], order: [], sz: [], sub: [], ans: [], phase: 'xong' },
      marks: [],
      vars: {},
      counters: {},
      message: `Cây được vẽ khi n ≤ ${LIMIT}. Kết quả: ${res.length > 12 ? `${res.slice(0, 12).join(' ')} ...` : res.join(' ')}`,
    };
    return res.join(' ');
  }
  let last: E16State | null = null;
  const gen = reroot(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const best = Math.min(...res);
  const centers = res.map((x, k) => (x === best ? k + 1 : 0)).filter(Boolean);
  yield {
    anchor: 'in-kq',
    state: { ...(last as E16State), phase: 'xong' },
    marks: centers.map((v) => ({ target: `v:${v}`, role: 'ket-qua' as const })),
    vars: {},
    counters: {},
    message: `In ${res.join(' ')}. Tổng nhỏ nhất ${best} tại đỉnh ${centers.join(', ')} (★).`,
  };
  return res.join(' ');
}

export const presetsE16: Preset[] = [
  { label: 'Năm đỉnh', kind: 'thuong', text: '5\n1 2\n1 3\n3 4\n3 5' },
  { label: 'Cây bảy đỉnh', kind: 'thuong', text: '7\n1 2\n1 3\n2 4\n2 5\n3 6\n6 7' },
  { label: 'Một đỉnh', kind: 'bien', text: '1' },
  { label: 'Đường thẳng', kind: 'xau-nhat', text: '6\n1 2\n2 3\n3 4\n4 5\n5 6' },
  { label: 'Hình sao', kind: 'bien', text: '6\n1 2\n1 3\n1 4\n1 5\n1 6' },
];

export const coreE16: SimCore<E16Input, E16State> = {
  inputHelp: 'Dòng đầu n; n − 1 dòng sau mỗi dòng một cạnh u v. Cây được vẽ khi n ≤ 12.',
  parse: parseE16,
  presets: presetsE16,
  random: () => {
    const n = randInt(6, 10);
    return `${n}\n${Array.from({ length: n - 1 }, (_, i) => `${randInt(1, i + 1)} ${i + 2}`).join('\n')}`;
  },
  trace: traceE16,
};

/** Giải trọn bài DOIGOC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE16(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(reroot(p.value, false)).join(' ')}\n`;
}
