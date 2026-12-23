// H7: phân rã trọng tâm, đếm cặp đỉnh cách nhau đúng K. Mỗi thành phần: tìm trọng tâm, đếm đường qua nó, gỡ nó.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { adjacency, randomTreeEdges, readInts, readTreeEdges } from '../_cay/kit';

export interface H7Input {
  n: number;
  K: number;
  edges: [number, number][];
}

export interface H7State {
  n: number;
  K: number;
  edges: [number, number][];
  level: number[]; // tầng của đỉnh trong cây trọng tâm (0: chưa gỡ)
  depth: number[]; // độ sâu tính từ trọng tâm hiện tại (−1: không thuộc)
  cnt: number[];
  ans: number;
}

export const LIMIT_N = 12;
const MAXN = 50000;

export function parseH7(text: string): ParseResult<H7Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n K.' };
  const [n, K] = d;
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (K < 1 || K > n) return { ok: false, error: `K = ${K}: đề cho 1 ≤ K ≤ n.` };
  if (d.length !== 2 + 2 * (n - 1)) return { ok: false, error: `Cần ${n - 1} cạnh (${2 * (n - 1)} số sau dòng đầu), đang có ${d.length - 2}.` };
  const te = readTreeEdges(d, 2, n);
  if (!te.ok) return te;
  return { ok: true, value: { n, K, edges: te.edges } };
}

function* run(input: H7Input, record: boolean): Generator<Step<H7State>, string, void> {
  const { n, K, edges } = input;
  const adj = adjacency(n, edges);
  const removed = new Array<boolean>(n + 1).fill(false);
  const par = new Array<number>(n + 1).fill(0);
  const sz = new Array<number>(n + 1).fill(0);
  const dep = new Array<number>(n + 1).fill(0);
  const level = new Array<number>(n + 1).fill(0);
  let shownDepth = new Array<number>(n + 1).fill(-1);
  let cnt: number[] = [];
  let ans = 0;
  let askedTam = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H7State>> = {}): Step<H7State> => ({
    anchor,
    state: { n, K, edges, level: [...level], depth: [...shownDepth], cnt: [...cnt], ans },
    marks,
    vars,
    counters: {},
    message,
    ...extra,
  });
  const todo: [number, number][] = [[1, 1]];
  while (todo.length) {
    const [r, lv] = todo.pop() as [number, number];
    const comp = [r];
    par[r] = 0;
    for (let i = 0; i < comp.length; i++)
      for (const w of adj[comp[i]])
        if (!removed[w] && w !== par[comp[i]]) {
          par[w] = comp[i];
          comp.push(w);
        }
    const tot = comp.length;
    for (const x of comp) sz[x] = 1;
    for (let i = tot - 1; i >= 1; i--) sz[par[comp[i]]] += sz[comp[i]];
    let c = r;
    let cBig = 0;
    for (const x of comp) {
      let big = tot - sz[x];
      for (const w of adj[x]) if (!removed[w] && w !== par[x]) big = Math.max(big, sz[w]);
      if (big * 2 <= tot) {
        c = x;
        cBig = big;
        break;
      }
    }
    cnt = new Array<number>(Math.min(K, tot) + 1).fill(0);
    cnt[0] = 1;
    if (record) {
      shownDepth = new Array<number>(n + 1).fill(-1);
      shownDepth[c] = 0;
      let extra: Partial<Step<H7State>> = {};
      if (!askedTam && tot >= 4) {
        askedTam = true;
        const others = comp.filter((x) => x !== c);
        extra = {
          ask: {
            prompt: `Thành phần gồm ${tot} đỉnh {${[...comp].sort((a, b) => a - b).join(', ')}}. Gỡ đỉnh nào thì mọi mảnh còn lại ≤ ${tot}/2 đỉnh?`,
            ...choices(String(c), [others[0], others[others.length - 1]].filter((x, i, arr) => x !== undefined && arr.indexOf(x) === i).map(String)),
            explain: `Gỡ ${c} thì mảnh lớn nhất có ${cBig} đỉnh ≤ ${tot / 2}. Đó là trọng tâm (bài H4).`,
          },
        };
      }
      yield mk('tam', `Thành phần ${tot} đỉnh (tầng ${lv}): trọng tâm là ${c}, gỡ nó thì mảnh lớn nhất ${cBig} đỉnh. cnt[0] = 1 (chính ${c}).`, [...comp.map((x) => ({ target: `v:${x}`, role: 'so-sanh' as const })), { target: `v:${c}`, role: 'dang-xet' }], { 'trọng tâm': c, 'cỡ': tot, ans }, extra);
    }
    for (const w of adj[c]) {
      if (removed[w]) continue;
      const part = [w];
      par[w] = c;
      dep[w] = 1;
      for (let i = 0; i < part.length; i++)
        for (const y of adj[part[i]])
          if (!removed[y] && y !== par[part[i]]) {
            par[y] = part[i];
            dep[y] = dep[part[i]] + 1;
            part.push(y);
          }
      let gained = 0;
      for (const x of part) if (dep[x] <= K && K - dep[x] < cnt.length) gained += cnt[K - dep[x]];
      ans += gained;
      if (record) {
        for (const x of part) shownDepth[x] = dep[x];
        const pairs = part.filter((x) => dep[x] <= K && K - dep[x] < cnt.length && cnt[K - dep[x]] > 0).map((x) => `${x} (sâu ${dep[x]}) × cnt[${K - dep[x]}] = ${cnt[K - dep[x]]}`);
        yield mk('dem', `Mảnh qua ${w}: ${pairs.length ? pairs.join('; ') : 'không đỉnh nào ghép được'}. Thêm ${gained} cặp, ans = ${ans}.`, [{ target: `v:${c}`, role: 'dang-xet' }, ...part.map((x) => ({ target: `v:${x}`, role: 'so-sanh' as const }))], { 'trọng tâm': c, 'mảnh': w, ans });
      }
      for (const x of part) if (dep[x] < cnt.length) cnt[dep[x]]++;
      if (record) yield mk('them', `Mới thêm độ sâu của mảnh ${w} vào cnt (sau khi đếm, để không ghép hai đỉnh cùng mảnh).`, [{ target: `v:${c}`, role: 'dang-xet' }, ...part.map((x) => ({ target: `v:${x}`, role: 'da-chot' as const }))], { 'trọng tâm': c, ans });
    }
    removed[c] = true;
    level[c] = lv;
    for (const w of adj[c]) if (!removed[w]) todo.push([w, lv + 1]);
    if (record) yield mk('go', `Gỡ ${c} (tầng ${lv} của cây trọng tâm). Các mảnh còn lại xử lý riêng, mỗi mảnh ≤ ${Math.floor(tot / 2)} đỉnh.`, [{ target: `v:${c}`, role: 'loai' }], { ans });
  }
  if (record) {
    shownDepth = new Array<number>(n + 1).fill(-1);
    yield mk('in', `Có ${ans} cặp đỉnh cách nhau đúng ${K}. Cây trọng tâm sâu ${Math.max(...level)} tầng.`, [], { ans });
  }
  return String(ans);
}

export function* traceH7(input: H7Input): Generator<Step<H7State>, string, void> {
  if (input.n > LIMIT_N) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, K: 0, edges: [], level: [], depth: [], cnt: [], ans: 0 }, marks: [], vars: {}, counters: {}, message: `Cây được vẽ khi n ≤ ${LIMIT_N}. Kết quả: ${res}.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH7: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '9 3\n1 2\n2 3\n3 4\n2 5\n5 6\n1 7\n7 8\n7 9' },
  { label: 'Đường thẳng (đủ log n tầng)', kind: 'xau-nhat', text: '12 4\n1 2\n2 3\n3 4\n4 5\n5 6\n6 7\n7 8\n8 9\n9 10\n10 11\n11 12' },
  { label: 'Một đỉnh', kind: 'bien', text: '1 1' },
  { label: 'Hình sao, K = 2', kind: 'bien', text: '6 2\n1 2\n1 3\n1 4\n1 5\n1 6' },
];

export const coreH7: SimCore<H7Input, H7State> = {
  inputHelp: 'Dòng 1: n K. n − 1 dòng: cạnh u v. Cây được vẽ khi n ≤ 12 (vẽ với gốc 1).',
  parse: parseH7,
  presets: presetsH7,
  random: () => {
    const n = randInt(7, 12);
    return `${n} ${randInt(2, 4)}\n${randomTreeEdges(n, randInt)}`;
  },
  trace: traceH7,
};

/** Giải trọn bài CAPDEN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH7(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
