// H5: gộp nhỏ vào lớn. Mỗi đỉnh giữ tập màu cây con; con đổ tập vào cha, tập nhỏ luôn đổ vào tập lớn.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { adjacency, randomTreeEdges, readInts, readTreeEdges } from '../_cay/kit';

export interface H5Input {
  n: number;
  col: number[]; // col[1..n]
  edges: [number, number][];
}

export interface H5State {
  n: number;
  edges: [number, number][];
  col: number[];
  sets: (number[] | null)[]; // tập màu đang giữ ở mỗi đỉnh (null: đã đổ đi)
  ans: number[]; // 0 = chưa tính
  moves: number;
}

export const LIMIT_N = 12;
const MAXN = 100000;

export function parseH5(text: string): ParseResult<H5Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  const n = d[0];
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (d.length !== 1 + n + 2 * (n - 1)) return { ok: false, error: `Cần n = ${n} màu rồi ${n - 1} cạnh (tổng ${n + 2 * (n - 1)} số sau n), đang có ${d.length - 1}.` };
  const col = [0, ...d.slice(1, n + 1)];
  const bad = col.findIndex((c, i) => i > 0 && (c < 1 || c > 1e9));
  if (bad > 0) return { ok: false, error: `Màu của đỉnh ${bad} là ${col[bad]}: phải trong 1..10^9.` };
  const te = readTreeEdges(d, 1 + n, n);
  if (!te.ok) return te;
  return { ok: true, value: { n, col, edges: te.edges } };
}

function* run(input: H5Input, record: boolean): Generator<Step<H5State>, string, void> {
  const { n, col, edges } = input;
  const S: (Set<number> | null)[] = [null, ...col.slice(1).map((c) => new Set([c]))];
  const adj = adjacency(n, edges);
  const order = [1];
  const par = new Array<number>(n + 1).fill(0);
  for (let i = 0; i < order.length; i++)
    for (const v of adj[order[i]])
      if (v !== par[order[i]]) {
        par[v] = order[i];
        order.push(v);
      }
  const ans = new Array<number>(n + 1).fill(0);
  let moves = 0;
  let askedDoi = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H5State>> = {}): Step<H5State> => ({
    anchor,
    state: { n, edges, col, sets: S.map((s) => (s ? [...s].sort((a, b) => a - b) : null)), ans: [...ans], moves },
    marks,
    vars,
    counters: {},
    message,
    ...extra,
  });
  if (record) yield mk('tao', 'Mỗi đỉnh bắt đầu với tập chỉ chứa màu của chính nó.', [], {});
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    const sv = S[v] as Set<number>;
    ans[v] = sv.size;
    if (record) yield mk('dem', `Mọi con của ${v} đã đổ tập lên ${v}: cây con ${v} có ${sv.size} màu khác nhau.`, [{ target: `v:${v}`, role: 'dang-xet' }], { v, 'ans[v]': sv.size, 'số lần chuyển': moves });
    if (v === 1) break;
    const p = par[v];
    const sp = S[p] as Set<number>;
    if (record && !askedDoi && sv.size !== sp.size) {
      askedDoi = true;
      const big = sv.size > sp.size;
      yield mk('doi', `Sắp đổ tập của ${v} (${sv.size} màu) vào cha ${p} (${sp.size} màu).`, [{ target: `v:${v}`, role: 'dang-xet' }, { target: `v:${p}`, role: 'so-sanh' }], { v, p }, {
        ask: {
          prompt: `Tập của ${v} có ${sv.size} màu, tập của cha ${p} có ${sp.size} màu. Nên chuyển từng màu theo chiều nào?`,
          ...choices(big ? `đổi chỗ hai tập rồi chuyển ${sp.size} màu sang` : `chuyển ${sv.size} màu của ${v} sang ${p}`, [big ? `chuyển ${sv.size} màu của ${v} sang ${p}` : `đổi chỗ hai tập rồi chuyển ${sv.size > sp.size ? sv.size : sp.size} màu`, 'chuyển cả hai sang một tập mới']),
          explain: 'Luôn chuyển tập nhỏ hơn: số phần tử phải chép là min của hai cỡ. Đổi chỗ hai tập chỉ tốn O(1).',
        },
      });
    }
    if (sv.size > sp.size) {
      S[v] = sp;
      S[p] = sv;
      if (record) yield mk('doi', `Tập của ${v} lớn hơn: đổi chỗ, giờ ${p} giữ tập ${sv.size} màu và ${v} giữ tập ${sp.size} màu.`, [{ target: `v:${v}`, role: 'dang-xet' }, { target: `v:${p}`, role: 'so-sanh' }], { v, p });
    }
    const small = S[v] as Set<number>;
    const large = S[p] as Set<number>;
    const before = large.size;
    for (const c of small) large.add(c);
    moves += small.size;
    const moved = small.size;
    S[v] = null;
    if (record) yield mk('do', `Chuyển ${moved} màu từ ${v} sang ${p}: tập của ${p} từ ${before} thành ${large.size} màu. Tổng số lần chuyển: ${moves}.`, [{ target: `v:${v}`, role: 'da-chot' }, { target: `v:${p}`, role: 'dang-xet' }], { v, p, 'số lần chuyển': moves });
  }
  if (record) yield mk('in', `In số màu của từng cây con. Tổng cộng chỉ chuyển ${moves} màu (n = ${n}).`, [], { 'số lần chuyển': moves });
  return ans.slice(1).join(' ');
}

export function* traceH5(input: H5Input): Generator<Step<H5State>, string, void> {
  if (input.n > LIMIT_N) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], col: [], sets: [], ans: [], moves: 0 }, marks: [], vars: {}, counters: {}, message: `Cây được vẽ khi n ≤ ${LIMIT_N}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH5: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '8\n1 2 1 3 2 2 4 1\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7\n7 8' },
  { label: 'Cây nhị phân đầy đủ', kind: 'xau-nhat', text: '7\n1 2 3 4 5 6 7\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7' },
  { label: 'Một đỉnh', kind: 'bien', text: '1\n5' },
  { label: 'Cùng một màu', kind: 'bien', text: '5\n7 7 7 7 7\n1 2\n2 3\n3 4\n4 5' },
  { label: 'Đường thẳng, màu khác nhau', kind: 'thuong', text: '6\n6 5 4 3 2 1\n1 2\n2 3\n3 4\n4 5\n5 6' },
];

export const coreH5: SimCore<H5Input, H5State> = {
  inputHelp: 'Dòng 1: n. Dòng 2: màu c1..cn. n − 1 dòng: cạnh u v (gốc là 1). Cây được vẽ khi n ≤ 12.',
  parse: parseH5,
  presets: presetsH5,
  random: () => {
    const n = randInt(6, 12);
    return `${n}\n${Array.from({ length: n }, () => randInt(1, 4)).join(' ')}\n${randomTreeEdges(n, randInt)}`;
  },
  trace: traceH5,
};

/** Giải trọn bài SACMAU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH5(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
