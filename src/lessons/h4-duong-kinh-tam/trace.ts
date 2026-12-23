// H4: đường kính bằng hai lượt BFS, tâm ở giữa đường kính, trọng tâm từ cỡ cây con.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { adjacency, randomTreeEdges, readInts, readTreeEdges } from '../_cay/kit';

export interface H4Input {
  n: number;
  edges: [number, number][];
}

export interface H4State {
  n: number;
  edges: [number, number][];
  sub: string[]; // nhãn phụ dưới mỗi đỉnh
  centers: number[];
  cents: number[];
}

export const LIMIT_N = 12;
const MAXN = 100000;

export function parseH4(text: string): ParseResult<H4Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  const n = d[0];
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (d.length !== 1 + 2 * (n - 1)) return { ok: false, error: `Cần ${n - 1} cạnh (${2 * (n - 1)} số sau n), đang có ${d.length - 1}.` };
  const te = readTreeEdges(d, 1, n);
  if (!te.ok) return te;
  return { ok: true, value: { n, edges: te.edges } };
}

function* run(input: H4Input, record: boolean): Generator<Step<H4State>, string, void> {
  const { n, edges } = input;
  const adj = adjacency(n, edges);
  const bfs = (s: number) => {
    const dist = new Array<number>(n + 1).fill(-1);
    const par = new Array<number>(n + 1).fill(0);
    const order = [s];
    dist[s] = 0;
    for (let i = 0; i < order.length; i++) {
      const u = order[i];
      for (const v of adj[u])
        if (dist[v] < 0) {
          dist[v] = dist[u] + 1;
          par[v] = u;
          order.push(v);
        }
    }
    return { order, dist, par };
  };
  let sub: string[] = new Array<string>(n + 1).fill('');
  let centers: number[] = [];
  let cents: number[] = [];
  let askedCent = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H4State>> = {}): Step<H4State> => ({
    anchor,
    state: { n, edges, sub: [...sub], centers: [...centers], cents: [...cents] },
    marks,
    vars,
    counters: {},
    message,
    ...extra,
  });

  let r = bfs(1);
  const a = r.order[n - 1];
  if (record) {
    sub = r.dist.map((x) => `d=${x}`);
    yield mk('xa1', `BFS từ 1: đỉnh thăm cuối cùng là đỉnh xa nhất, a = ${a} (cách 1 là ${r.dist[a]}).`, [{ target: 'v:1', role: 'so-sanh' }, { target: `v:${a}`, role: 'dang-xet' }], { a });
  }
  r = bfs(a);
  const b = r.order[n - 1];
  const D = r.dist[b];
  if (record) {
    sub = r.dist.map((x) => `d=${x}`);
    yield mk('xa2', `BFS từ a = ${a}: đỉnh xa nhất b = ${b}, cách a là ${D}. Đó là đường kính.`, [{ target: `v:${a}`, role: 'so-sanh' }, { target: `v:${b}`, role: 'dang-xet' }], { a, b, D });
  }
  const path: number[] = [];
  for (let v = b; v !== a; v = r.par[v]) path.push(v);
  path.push(a);
  if (record) {
    const marks: Mark[] = path.map((v) => ({ target: `v:${v}`, role: 'da-chot' as const }));
    for (let i = 0; i + 1 < path.length; i++) marks.push({ target: `e:${Math.min(path[i], path[i + 1])}-${Math.max(path[i], path[i + 1])}`, role: 'da-chot' });
    yield mk('duong', `Lần ngược par từ b về a: đường kính ${path.join(' → ')} có ${D} cạnh.`, marks, { D, 'đường': path.join(' ') });
  }
  centers = [path[D >> 1]];
  if (D % 2 === 1) centers.push(path[(D >> 1) + 1]);
  centers.sort((x, y) => x - y);
  if (record) {
    const marks: Mark[] = path.map((v) => ({ target: `v:${v}`, role: centers.includes(v) ? ('ket-qua' as const) : ('da-chot' as const) }));
    yield mk('tam', D % 2 ? `D = ${D} lẻ: hai tâm ${centers.join(', ')} ở giữa đường kính, khoảng cách xa nhất từ tâm là ${(D + 1) / 2}.` : `D = ${D} chẵn: tâm là ${centers[0]} ở chính giữa đường kính, khoảng cách xa nhất từ tâm là ${D / 2}.`, marks, { 'tâm': centers.join(' ') });
  }
  r = bfs(1);
  const sz = new Array<number>(n + 1).fill(1);
  const big = new Array<number>(n + 1).fill(0);
  if (record) sub = new Array<string>(n + 1).fill('sz=1');
  for (let i = n - 1; i >= 1; i--) {
    const v = r.order[i];
    const p = r.par[v];
    sz[p] += sz[v];
    big[p] = Math.max(big[p], sz[v]);
    if (record) {
      sub[p] = `sz=${sz[p]}`;
      yield mk('sz', `Con ${v} (sz = ${sz[v]}) góp vào cha ${p}: sz[${p}] = ${sz[p]}.`, [{ target: `v:${v}`, role: 'da-chot' }, { target: `v:${p}`, role: 'dang-xet' }], { v, p, 'sz[p]': sz[p] });
    }
  }
  for (let v = 1; v <= n; v++) {
    const worst = Math.max(big[v], n - sz[v]);
    const ok = worst * 2 <= n;
    if (ok) cents.push(v);
    if (record) {
      sub[v] = `mảnh ${worst}`;
      let extra: Partial<Step<H4State>> = {};
      if (!askedCent && n > 2) {
        askedCent = true;
        extra = {
          ask: {
            prompt: `Gỡ ${v}: các cây con lớn nhất ${big[v]} đỉnh, phần phía trên ${n - sz[v]} đỉnh, n = ${n}. ${v} có là trọng tâm?`,
            ...choices(ok ? 'có' : 'không', [ok ? 'không' : 'có']),
            explain: `Trọng tâm khi mọi mảnh có ≤ n/2 = ${n / 2} đỉnh. Mảnh lớn nhất là ${worst}.`,
          },
        };
      }
      yield mk('trong', `Gỡ ${v}: mảnh lớn nhất max(${big[v]}, ${n} − ${sz[v]}) = ${worst} ${ok ? '≤' : '>'} n/2 = ${n / 2}${ok ? ': trọng tâm.' : '.'}`, [{ target: `v:${v}`, role: ok ? 'ket-qua' : 'dang-xet' }, ...cents.filter((c) => c !== v).map((c) => ({ target: `v:${c}`, role: 'ket-qua' as const }))], { v, 'mảnh lớn nhất': worst }, extra);
    }
  }
  if (record) yield mk('in', `Đường kính ${D}; tâm ${centers.join(' ')}; trọng tâm ${cents.join(' ')}.`, [...centers.map((c) => ({ target: `v:${c}`, role: 'so-sanh' as const })), ...cents.map((c) => ({ target: `v:${c}`, role: 'ket-qua' as const }))], {});
  return `${D}\n${centers.join(' ')}\n${cents.join(' ')}`;
}

export function* traceH4(input: H4Input): Generator<Step<H4State>, string, void> {
  if (input.n > LIMIT_N) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], sub: [], centers: [], cents: [] }, marks: [], vars: {}, counters: {}, message: `Cây được vẽ khi n ≤ ${LIMIT_N}. Kết quả: ${res.replace(/\n/g, ' | ')}` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH4: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '9\n1 2\n2 3\n3 4\n2 5\n5 6\n6 7\n1 8\n8 9' },
  { label: 'Tâm khác trọng tâm', kind: 'thuong', text: '12\n1 2\n2 3\n3 4\n4 5\n5 6\n1 7\n1 8\n1 9\n1 10\n1 11\n1 12' },
  { label: 'Một đỉnh', kind: 'bien', text: '1' },
  { label: 'Đường thẳng chẵn (hai tâm)', kind: 'bien', text: '6\n1 2\n2 3\n3 4\n4 5\n5 6' },
  { label: 'Hình sao', kind: 'xau-nhat', text: '7\n4 1\n4 2\n4 3\n4 5\n4 6\n4 7' },
];

export const coreH4: SimCore<H4Input, H4State> = {
  inputHelp: 'Dòng 1: n. n − 1 dòng: u v (một con đường). Cây được vẽ khi n ≤ 12 (gốc vẽ là 1).',
  parse: parseH4,
  presets: presetsH4,
  random: () => {
    const n = randInt(6, 12);
    return `${n}\n${randomTreeEdges(n, randInt)}`;
  },
  trace: traceH4,
};

/** Giải trọn bài XAYTRAM bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH4(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
