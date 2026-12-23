// C9: TSP bằng nhánh cận. Mỗi nút của cây là một đường đi dở; nút bị cắt khi cận dưới ≥ kết quả tốt nhất đã biết.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C9Input {
  n: number;
  c: number[][];
}

export type NodeStatus = 'dang' | 'xong' | 'cut' | 'la' | 'best';

export interface SNode {
  id: number;
  parent: number;
  city: number;
  status: NodeStatus;
  sub: string;
}

export interface C9State {
  n: number;
  c: number[][];
  minOut: number[];
  path: number[];
  cost: number;
  bound: number | null;
  best: number | null;
  bestPath: number[];
  /** thành phố có cạnh ra rẻ nhất được cộng vào cận ở bước này */
  boundCities: number[];
  nodes: SNode[];
  showTree: boolean;
  calls: number;
  cuts: number;
}

const DUMMY = { anchor: '', state: null as unknown as C9State, marks: [], vars: {}, counters: {}, message: '' } as Step<C9State>;

export function parseC9(text: string): ParseResult<C9Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu là n, sau đó n dòng, mỗi dòng n số nguyên không âm.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 12) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 12.` };
  if (tok.length !== 1 + n * n) return { ok: false, error: `Cần đúng ${n * n} số sau n, đang có ${tok.length - 1}.` };
  const vals = tok.slice(1).map(Number);
  const bad = vals.findIndex((v) => v < 0 || v > 1e6);
  if (bad >= 0) return { ok: false, error: `c[${Math.floor(bad / n) + 1}][${(bad % n) + 1}] = ${vals[bad]}: chi phí phải từ 0 tới 10^6.` };
  return { ok: true, value: { n, c: Array.from({ length: n }, (_, i) => vals.slice(i * n, i * n + n)) } };
}

const name = (p: number[]) => p.map((x) => x + 1).join(' → ');

interface RunResult {
  best: number;
  bestPath: number[];
  calls: number;
  cuts: number;
  recorded: number;
  nodes: SNode[];
}

function* tsp(input: C9Input, useBound: boolean, record: boolean, maxRec = Infinity, showTree = false): Generator<Step<C9State>, RunResult, void> {
  const { n, c } = input;
  const minOut = c.map((row, i) => (n === 1 ? 0 : Math.min(...row.filter((_, j) => j !== i))));
  const used = new Array<boolean>(n).fill(false);
  used[0] = true;
  const path = [0];
  let best = Infinity;
  let bestPath: number[] = [];
  let bestNode = -1;
  let calls = 0;
  let cuts = 0;
  let recorded = 0;
  let asked = false;
  let curCost = 0;
  let curBound: number | null = null;
  let boundCities: number[] = [];
  const nodes: SNode[] = [{ id: 0, parent: -1, city: 0, status: 'dang', sub: '' }];
  const rec = () => record && recorded < maxRec;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<C9State>> = {}): Step<C9State> => {
    if (!rec()) return DUMMY;
    recorded++;
    return {
      anchor,
      state: {
        n,
        c,
        minOut,
        path: [...path],
        cost: curCost,
        bound: curBound,
        best: best === Infinity ? null : best,
        bestPath: [...bestPath],
        boundCities: [...boundCities],
        nodes: showTree ? nodes.map((x) => ({ ...x })) : [],
        showTree,
        calls,
        cuts,
      },
      marks,
      vars: {
        'đường đi': name(path),
        'chi phí': curCost,
        'cận dưới': curBound ?? '–',
        'tốt nhất': best === Infinity ? '∞' : best,
      },
      counters: { visit: calls },
      message,
      ...extra,
    };
  };
  const addNode = (parent: number, city: number) => {
    const id = nodes.length;
    if (showTree && record) nodes.push({ id, parent, city, status: 'dang', sub: '' });
    else nodes.length++;
    return id;
  };
  const setNode = (id: number, status: NodeStatus, sub?: string) => {
    if (!showTree || !record || !nodes[id]) return;
    nodes[id].status = status;
    if (sub !== undefined) nodes[id].sub = sub;
  };

  const go = function* (k: number, u: number, cost: number, restMin: number, node: number): Generator<Step<C9State>, void, void> {
    calls++;
    curCost = cost;
    if (k === n) {
      const total = cost + c[u][0];
      curBound = null;
      boundCities = [];
      path.push(0);
      if (rec()) yield mk('ve-dau', `Đã đi qua cả ${n} thành phố. Quay về 1: tổng ${cost} + ${c[u][0]} = ${total}.`, [{ target: `c:${u},0`, role: 'dang-xet' }]);
      if (total < best) {
        const old = best;
        best = total;
        bestPath = [...path];
        if (bestNode >= 0) setNode(bestNode, 'la');
        bestNode = node;
        setNode(node, 'best', String(total));
        if (rec()) yield mk('cap-nhat', `${total} < ${old === Infinity ? '∞' : old}: cập nhật kết quả tốt nhất = ${total} (${name(path)}).`, [{ target: `node:${node}`, role: 'ket-qua' }]);
      } else {
        setNode(node, 'la', String(total));
      }
      path.pop();
      return;
    }
    if (useBound) {
      const bound = cost + minOut[u] + restMin;
      curBound = bound;
      boundCities = [u, ...Array.from({ length: n }, (_, i) => i).filter((i) => !used[i])];
      if (bound >= best) {
        cuts++;
        setNode(node, 'cut', `≥${bound}`);
        if (rec()) {
          const extra: Partial<Step<C9State>> = {};
          if (!asked) {
            asked = true;
            extra.ask = {
              prompt: `Đường ${name(path)} đã tốn ${cost}, cận dưới ${bound}, tốt nhất hiện có ${best}. Có cần đi tiếp nhánh này không?`,
              options: [`Không, mọi hành trình từ đây tốn ít nhất ${bound} ≥ ${best}`, 'Có, vì chưa đi hết các thành phố', 'Có, vì chi phí hiện tại còn nhỏ hơn kết quả tốt nhất'],
              answer: 0,
              explain: 'Cận dưới là chi phí nhỏ nhất có thể của mọi hành trình hoàn chỉnh đi qua đường này. Nó không nhỏ hơn kết quả đã có thì nhánh không thể cải thiện.',
            };
          }
          yield mk(
            'cat',
            `Cận dưới = ${cost} (đã đi) + ${minOut[u]} (rời ${u + 1}) + ${restMin} (rời các thành phố chưa thăm) = ${bound} ≥ ${best}: cắt nhánh.`,
            [{ target: `node:${node}`, role: 'loai' }, ...boundCities.map((i) => ({ target: `min:${i}`, role: 'so-sanh' as const }))],
            extra,
          );
        }
        return;
      }
      setNode(node, 'dang', String(bound));
    }
    for (let v = 1; v < n; v++)
      if (!used[v]) {
        used[v] = true;
        path.push(v);
        const child = addNode(node, v);
        curCost = cost + c[u][v];
        curBound = null;
        boundCities = [];
        if (rec())
          yield mk('di', `Đi ${u + 1} → ${v + 1} (giá ${c[u][v]}): đường ${name(path)}, chi phí ${cost + c[u][v]}.`, [
            { target: `c:${u},${v}`, role: 'dang-xet' },
            { target: `node:${child}`, role: 'dang-xet' },
          ]);
        yield* go(k + 1, v, cost + c[u][v], restMin - minOut[v], child);
        path.pop();
        used[v] = false;
        const st = showTree && record ? nodes[child]?.status : undefined;
        if (st === 'dang') setNode(child, 'xong');
      }
  };

  yield* go(1, 0, 0, minOut.slice(1).reduce((a, b) => a + b, 0), 0);
  setNode(0, 'xong');
  curBound = null;
  boundCities = [];
  return { best, bestPath, calls, cuts, recorded, nodes: showTree && record ? nodes.map((x) => ({ ...x })) : [] };
}

const REC_LIMIT = 7;
const TREE_LIMIT = 5;
const MAX_REC = 3000;
const BRUTE_LIMIT = 9;

export function* traceC9(input: C9Input, opts: Record<string, string>): Generator<Step<C9State>, string, void> {
  const wantBound = opts.mode !== 'vet-can';
  // vét cạn với n = 12 là 11! ≈ 4·10^7 nút: không chạy trong trình duyệt
  const useBound = wantBound || input.n > BRUTE_LIMIT;
  const other = input.n <= BRUTE_LIMIT ? runToEnd(tsp(input, !useBound, false)) : null;
  if (!wantBound && useBound) {
    const res = runToEnd(tsp(input, true, false));
    yield {
      anchor: 'in-kq',
      state: { n: input.n, c: input.c, minOut: [], path: [], cost: 0, bound: null, best: res.best, bestPath: [], boundCities: [], nodes: [], showTree: false, calls: res.calls, cuts: res.cuts },
      marks: [],
      vars: { 'tốt nhất': res.best, 'số nút': res.calls },
      counters: { visit: res.calls },
      message: `Vét cạn với n = ${input.n} phải thăm hơn ${input.n - 1}! nút nên chỉ chạy tới n = ${BRUTE_LIMIT}. Nhánh cận thăm ${res.calls} nút, kết quả ${res.best}.`,
    };
    return String(res.best);
  }
  const otherText = other ? `; ${useBound ? 'vét cạn' : 'nhánh cận'} thăm ${other.calls} nút` : '';
  if (input.n > REC_LIMIT) {
    const res = runToEnd(tsp(input, useBound, false));
    yield {
      anchor: 'in-kq',
      state: { n: input.n, c: input.c, minOut: [], path: [], cost: 0, bound: null, best: res.best, bestPath: [], boundCities: [], nodes: [], showTree: false, calls: res.calls, cuts: res.cuts },
      marks: [],
      vars: { 'tốt nhất': res.best, 'số nút': res.calls },
      counters: { visit: res.calls },
      message: `Mô phỏng từng bước tới n = ${REC_LIMIT}. Với n = ${input.n}: ${useBound ? 'nhánh cận' : 'vét cạn'} thăm ${res.calls} nút${useBound ? `, cắt ${res.cuts} nhánh` : ''}${otherText}. Kết quả ${res.best}.`,
    };
    return String(res.best);
  }
  const res = yield* tsp(input, useBound, true, MAX_REC, input.n <= TREE_LIMIT);
  yield {
    anchor: 'in-kq',
    state: {
      n: input.n,
      c: input.c,
      minOut: input.c.map((row, i) => (input.n === 1 ? 0 : Math.min(...row.filter((_, j) => j !== i)))),
      path: res.bestPath,
      cost: res.best,
      bound: null,
      best: res.best,
      bestPath: res.bestPath,
      boundCities: [],
      nodes: res.nodes,
      showTree: res.nodes.length > 0,
      calls: res.calls,
      cuts: res.cuts,
    },
    marks: [],
    vars: { 'tốt nhất': res.best, 'số nút': res.calls },
    counters: { visit: res.calls },
    message: `In ${res.best}. ${useBound ? 'Nhánh cận' : 'Vét cạn'} thăm ${res.calls} nút${useBound ? `, cắt ${res.cuts} nhánh` : ''}${res.recorded >= MAX_REC ? ` (chỉ ghi ${MAX_REC} bước đầu)` : ''}${otherText}.`,
  };
  return String(res.best);
}

const EX1 = '5\n0 3 9 7 4\n6 0 2 8 5\n4 7 0 3 9\n8 5 6 0 2\n3 9 7 4 0';

export const presetsC9: Preset[] = [
  { label: '5 thành phố', kind: 'thuong', text: EX1, options: { mode: 'can' } },
  { label: 'Cùng đề, vét cạn', kind: 'thuong', text: EX1, options: { mode: 'vet-can' } },
  { label: '4 thành phố đối xứng', kind: 'thuong', text: '4\n0 2 9 4\n2 0 6 3\n9 6 0 5\n4 3 5 0', options: { mode: 'can' } },
  { label: 'n = 1', kind: 'bien', text: '1\n0', options: { mode: 'can' } },
  { label: 'Cận yếu (cặp cạnh rẻ)', kind: 'xau-nhat', text: '6\n0 1 50 52 51 53\n1 0 54 50 52 51\n50 53 0 1 51 52\n52 50 1 0 53 50\n51 52 50 53 0 1\n53 51 52 50 1 0', options: { mode: 'can' } },
];

export const coreC9: SimCore<C9Input, C9State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 12), sau đó ma trận chi phí n × n (c[i][j] là giá đi từ i tới j). Cây được vẽ khi n ≤ 5, từng bước khi n ≤ 7.',
  parse: parseC9,
  presets: presetsC9,
  options: [
    {
      id: 'mode',
      label: 'Cách duyệt',
      choices: [
        { value: 'can', label: 'Nhánh cận (như code)' },
        { value: 'vet-can', label: 'Vét cạn, không cắt' },
      ],
    },
  ],
  random: () => {
    const n = randInt(4, 5);
    const rows = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : randInt(1, 20))).join(' '));
    return `${n}\n${rows.join('\n')}`;
  },
  trace: traceC9,
};

/** Giải trọn bài TSP bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseC9(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(tsp(p.value, true, false)).best}\n`;
}
