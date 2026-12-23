// H2: LCA bằng nhảy nhị phân. Lập bảng up[k][v], nâng đỉnh sâu hơn, rồi nhảy hai đỉnh với bước giảm dần.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { readInts } from '../_cay/kit';

export interface H2Input {
  n: number;
  par: number[]; // par[2..n]; par[0], par[1] = 0
  qs: [number, number][];
}

export interface H2State {
  n: number;
  par: number[];
  depth: number[];
  up: number[][]; // các hàng đã lập
  LOG: number;
  u: number;
  v: number;
  answers: number[];
}

export const LIMIT_N = 15;
export const LIMIT_Q = 6;
const MAXN = 100000;

export function parseH2(text: string): ParseResult<H2Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n q.' };
  const [n, q] = d;
  if (n < 1 || n > MAXN) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (q < 1 || q > MAXN) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^5.` };
  if (d.length !== 2 + (n - 1) + 2 * q) return { ok: false, error: `Cần ${n - 1} số cha p2..pn và ${q} cặp câu hỏi (tổng ${n - 1 + 2 * q} số sau dòng đầu), đang có ${d.length - 2}.` };
  const par = [0, 0, ...d.slice(2, n + 1)];
  const root = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x: number): number => {
    while (root[x] !== x) x = root[x] = root[root[x]];
    return x;
  };
  for (let v = 2; v <= n; v++) {
    const p = par[v];
    if (p < 1 || p > n) return { ok: false, error: `Cha của ${v} là ${p}: phải trong 1..${n}.` };
    if (p === v) return { ok: false, error: `Người ${v} không thể là cha của chính mình.` };
    const a = find(v);
    const b = find(p);
    if (a === b) return { ok: false, error: `Cha của ${v} là ${p} tạo vòng: dữ liệu phải là cây gốc 1.` };
    root[a] = b;
  }
  const qs: [number, number][] = [];
  for (let k = 0; k < q; k++) {
    const u = d[n + 1 + 2 * k];
    const v = d[n + 2 + 2 * k];
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Câu hỏi ${k + 1} (${u} ${v}): người phải trong 1..${n}.` };
    qs.push([u, v]);
  }
  return { ok: true, value: { n, par, qs } };
}

function* run(input: H2Input, record: boolean): Generator<Step<H2State>, string, void> {
  const { n, qs } = input;
  let LOG = 1;
  while (1 << LOG < n) LOG++;
  const par = [...input.par];
  par[1] = 1;
  const child: number[][] = Array.from({ length: n + 1 }, () => []);
  for (let v = 2; v <= n; v++) child[par[v]].push(v);
  const depth = new Array<number>(n + 1).fill(0);
  const order = [1];
  for (let i = 0; i < order.length; i++)
    for (const c of child[order[i]]) {
      depth[c] = depth[order[i]] + 1;
      order.push(c);
    }
  const up: number[][] = [par];
  const answers: number[] = [];
  let cu = 0;
  let cv = 0;
  let askedLap = false;
  let askedSo = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<H2State>> = {}): Step<H2State> => ({
    anchor,
    state: { n, par, depth, up: up.map((r) => [...r]), LOG, u: cu, v: cv, answers: [...answers] },
    marks,
    vars,
    counters: {},
    message,
    ...extra,
  });
  if (record) yield mk('goc', `up[0][v] là cha của v; gốc 1 coi như cha của chính nó. Cần LOG = ${LOG} hàng vì 2^${LOG} ≥ n = ${n}.`, [{ target: 'v:1', role: 'dang-xet' }], { LOG });
  for (let k = 1; k < LOG; k++) {
    const prev = up[k - 1];
    up.push(Array.from({ length: n + 1 }, (_, v) => prev[prev[v]]));
    if (record) {
      let extra: Partial<Step<H2State>> = {};
      const v = order[order.length - 1];
      if (!askedLap) {
        askedLap = true;
        const mid = prev[v];
        extra = {
          ask: {
            prompt: `up[${k - 1}][${v}] = ${mid}, up[${k - 1}][${mid}] = ${prev[mid]}. up[${k}][${v}] = ?`,
            ...choices(String(prev[mid]), [String(mid), String(par[v])].filter((x) => x !== String(prev[mid]))),
            explain: `Nhảy 2^${k} bậc = nhảy 2^${k - 1} bậc hai lần: từ ${v} tới ${mid}, rồi từ ${mid} tới ${prev[mid]}.`,
          },
        };
      }
      yield mk('lap', `Lập hàng k = ${k}: up[${k}][v] = up[${k - 1}][up[${k - 1}][v]] (nhảy 2^${k} = hai lần nhảy 2^${k - 1}).`, [{ target: `row:${k}`, role: 'dang-xet' }], { k }, extra);
    }
  }
  for (const [qu, qv] of qs) {
    let u = qu;
    let v = qv;
    if (depth[u] < depth[v]) [u, v] = [v, u];
    cu = u;
    cv = v;
    const diff0 = depth[u] - depth[v];
    if (record)
      yield mk('hoi', `Hỏi (${qu}, ${qv}). Độ sâu ${u} là ${depth[u]}, của ${v} là ${depth[v]}: nâng ${u} lên ${diff0} bậc${diff0 ? ` (${diff0} = ${[...Array(LOG).keys()].filter((k) => (diff0 >> k) & 1).map((k) => 2 ** k).join(' + ')})` : ''}.`, [{ target: `v:${u}`, role: 'dang-xet' }, { target: `v:${v}`, role: 'so-sanh' }], { u, v, diff: diff0 });
    for (let k = 0; k < LOG; k++)
      if ((diff0 >> k) & 1) {
        const from = u;
        u = up[k][u];
        cu = u;
        if (record) yield mk('nang', `Bit ${k} của diff bật: u nhảy 2^${k} = ${2 ** k} bậc, từ ${from} lên ${u}.`, [{ target: `v:${u}`, role: 'dang-xet' }, { target: `v:${v}`, role: 'so-sanh' }, { target: `cell:${k},${from}`, role: 'dang-xet' }], { u, v, k });
      }
    if (u !== v) {
      for (let k = LOG - 1; k >= 0; k--) {
        const a = up[k][u];
        const b = up[k][v];
        if (record) {
          let extra: Partial<Step<H2State>> = {};
          if (!askedSo && a === b) {
            askedSo = true;
            extra = {
              ask: {
                prompt: `up[${k}][${u}] = up[${k}][${v}] = ${a}. Có nhảy không?`,
                ...choices('không: đích chung có thể đã vượt quá LCA', ['có: tới tổ tiên chung rồi, đó là đáp án', 'có, chỉ nhảy u']),
                explain: 'Đích trùng nhau chỉ cho biết đó là một tổ tiên chung, chưa chắc là gần nhất. Ta chỉ nhảy khi hai đích còn khác nhau, để luôn ở ngay dưới LCA.',
              },
            };
          }
          yield mk('so', a === b ? `k = ${k}: hai đích cùng là ${a} (tổ tiên chung, có thể quá cao): không nhảy.` : `k = ${k}: hai đích ${a} ≠ ${b}: vẫn dưới LCA, nhảy.`, [{ target: `v:${u}`, role: 'dang-xet' }, { target: `v:${v}`, role: 'dang-xet' }, { target: `v:${a}`, role: a === b ? 'loai' : 'so-sanh' }, ...(a === b ? [] : [{ target: `v:${b}`, role: 'so-sanh' as const }]), { target: `cell:${k},${u}`, role: 'so-sanh' }, { target: `cell:${k},${v}`, role: 'so-sanh' }], { u, v, k }, extra);
        }
        if (a !== b) {
          u = a;
          v = b;
          cu = u;
          cv = v;
          if (record) yield mk('nhay', `Nhảy cả hai 2^${k} bậc: u = ${u}, v = ${v}.`, [{ target: `v:${u}`, role: 'dang-xet' }, { target: `v:${v}`, role: 'dang-xet' }], { u, v, k });
        }
      }
      u = up[0][u];
      if (record) yield mk('cha', `u, v là hai con khác nhau của LCA: LCA = cha của u = ${u}.`, [{ target: `v:${u}`, role: 'ket-qua' }], { lca: u });
    }
    answers.push(u);
    cu = u;
    cv = u;
    if (record) yield mk('in', `LCA(${qu}, ${qv}) = ${u}.`, [{ target: `v:${u}`, role: 'ket-qua' }, { target: `v:${qu}`, role: 'da-chot' }, { target: `v:${qv}`, role: 'da-chot' }], { lca: u });
  }
  return answers.join('\n');
}

export function* traceH2(input: H2Input): Generator<Step<H2State>, string, void> {
  if (input.n > LIMIT_N || input.qs.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, par: [], depth: [], up: [], LOG: 0, u: 0, v: 0, answers: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH2: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '10 3\n1 1 2 2 3 4 4 7 3\n8 5\n9 10\n6 10' },
  { label: 'Một tổ tiên của người kia', kind: 'thuong', text: '7 2\n1 2 3 1 5 6\n4 2\n7 1' },
  { label: 'Cùng một người', kind: 'bien', text: '3 1\n1 1\n2 2' },
  { label: 'Đường thẳng (nhảy xa nhất)', kind: 'xau-nhat', text: '15 2\n1 2 3 4 5 6 7 8 9 10 11 12 13 14\n15 1\n15 8' },
  { label: 'Cây cân đối', kind: 'thuong', text: '15 2\n1 1 2 2 3 3 4 4 5 5 6 6 7 7\n8 11\n12 15' },
];

export const coreH2: SimCore<H2Input, H2State> = {
  inputHelp: 'Dòng 1: n q. Dòng 2: n − 1 số p2..pn, cha của người 2..n (gốc là 1). q dòng: u v. Hình vẽ khi n ≤ 15, q ≤ 6.',
  parse: parseH2,
  presets: presetsH2,
  random: () => {
    const n = randInt(8, 15);
    const par = Array.from({ length: n - 1 }, (_, i) => randInt(Math.max(1, i - 1), i + 1));
    const q = randInt(2, 4);
    return `${n} ${q}\n${par.join(' ')}\n${Array.from({ length: q }, () => `${randInt(1, n)} ${randInt(1, n)}`).join('\n')}`;
  },
  trace: traceH2,
};

/** Giải trọn bài HOHANG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH2(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
