// C12: CDQ trên chỉ số. Ở mỗi nút [l, r): hai nửa đã sắp theo a; nửa trái đưa b vào cây Fenwick, nửa phải hỏi.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C12Input {
  a: number[];
  b: number[];
}

export interface CNode {
  id: number;
  parent: number;
  l: number;
  r: number;
  status: 'cho' | 'dang' | 'xong';
}

export interface C12State {
  a: number[];
  b: number[];
  /** thứ tự hiện tại của các chỉ số (sau khi các đoạn con đã trộn) */
  ord: number[];
  l: number;
  m: number;
  r: number;
  i: number;
  j: number;
  /** số phần tử nửa trái đã đưa vào cây, theo hạng của b (chỉ số 1..n) */
  cnt: number[];
  /** giá trị b ứng với mỗi hạng */
  bvals: number[];
  ans: number[];
  nodes: CNode[];
}

const DUMMY = { anchor: '', state: null as unknown as C12State, marks: [], vars: {}, counters: {}, message: '' } as Step<C12State>;

export function parseC12(text: string): ParseResult<C12Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, sau đó n dòng, mỗi dòng hai số nguyên a b.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 40000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 4·10^4.` };
  if (tok.length !== 1 + 2 * n) return { ok: false, error: `Cần đúng ${2 * n} số sau n (n cặp a b), đang có ${tok.length - 1}.` };
  const v = tok.slice(1).map(Number);
  const bad = v.find((x) => x < 1 || x > 1e9);
  if (bad !== undefined) return { ok: false, error: `Giá trị ${bad}: đề cho 1 ≤ a, b ≤ 10^9.` };
  return { ok: true, value: { a: v.filter((_, k) => k % 2 === 0), b: v.filter((_, k) => k % 2 === 1) } };
}

const pt = (a: number[], b: number[], k: number) => `#${k + 1}(${a[k]}, ${b[k]})`;

function* cdqGen(input: C12Input, record: boolean): Generator<Step<C12State>, number[], void> {
  const { a } = input;
  const n = a.length;
  const vals = [...input.b].sort((x, y) => x - y);
  const lowerBound = (x: number) => {
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (vals[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const b = input.b.map((x) => lowerBound(x) + 1);
  const bit = new Array<number>(n + 1).fill(0);
  const cnt = new Array<number>(n + 1).fill(0);
  const ans = new Array<number>(n).fill(0);
  const ord = Array.from({ length: n }, (_, k) => k);
  const add = (p: number, v: number) => {
    if (record) cnt[p] += v;
    for (; p <= n; p += p & -p) bit[p] += v;
  };
  const query = (p: number) => {
    let s = 0;
    for (; p > 0; p -= p & -p) s += bit[p];
    return s;
  };
  const nodes: CNode[] = [];
  if (record) {
    const build = (l: number, r: number, parent: number) => {
      const id = nodes.length;
      nodes.push({ id, parent, l, r, status: 'cho' });
      if (r - l > 1) {
        const m = (l + r) >> 1;
        build(l, m, id);
        build(m, r, id);
      }
    };
    build(0, n, -1);
  }
  let nodeIdx = 0;
  let calls = 0;
  let asked = false;
  const bvals = [0, ...vals];
  const mk = (anchor: string, message: string, pos: { l: number; m: number; r: number; i: number; j: number }, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<C12State>> = {}): Step<C12State> =>
    record
      ? {
          anchor,
          state: { a, b: input.b, ord: [...ord], ...pos, cnt: [...cnt], bvals, ans: [...ans], nodes: nodes.map((x) => ({ ...x })) },
          marks,
          vars,
          counters: { visit: calls },
          message,
          ...extra,
        }
      : DUMMY;

  const cdq = function* (l: number, r: number): Generator<Step<C12State>, void, void> {
    calls++;
    const id = nodeIdx++;
    if (record) nodes[id].status = 'dang';
    if (r - l <= 1) {
      if (record) {
        nodes[id].status = 'xong';
        yield mk('co-so', `Đoạn chỉ có điểm ${pt(a, input.b, ord[l])}: không có cặp nào bên trong.`, { l, m: -1, r, i: -1, j: -1 }, [{ target: `p:${l}`, role: 'dang-xet' }], { đoạn: `[${l + 1}, ${r}]` });
      }
      return;
    }
    const m = (l + r) >> 1;
    yield* cdq(l, m);
    yield* cdq(m, r);
    if (record)
      yield mk(
        'chia',
        `Đoạn [${l + 1}, ${r}]: hai nửa [${l + 1}, ${m}] và [${m + 1}, ${r}] đã xử lý xong các cặp bên trong và đã sắp theo a. Giờ đếm các cặp có i ở nửa trái, j ở nửa phải: mọi i bên trái đều đứng trước mọi j bên phải nên chỉ còn hai điều kiện a, b.`,
        { l, m, r, i: l, j: m },
        [{ target: `node:${id}`, role: 'dang-xet' }],
        { đoạn: `[${l + 1}, ${r}]` },
      );
    let i = l;
    for (let j = m; j < r; j++) {
      const oj = ord[j];
      while (i < m && a[ord[i]] <= a[oj]) {
        add(b[ord[i]], 1);
        if (record)
          yield mk(
            'cap-nhat',
            `a = ${a[ord[i]]} ≤ ${a[oj]} (của ${pt(a, input.b, oj)}): đưa ${pt(a, input.b, ord[i])} vào cây Fenwick tại b = ${input.b[ord[i]]}.`,
            { l, m, r, i, j },
            [
              { target: `p:${i}`, role: 'da-chot' },
              { target: `p:${j}`, role: 'dang-xet' },
              { target: `c:${b[ord[i]]}`, role: 'da-chot' },
            ],
            { đoạn: `[${l + 1}, ${r}]`, 'đã đưa vào': i - l + 1 },
          );
        i++;
      }
      const q = query(b[oj]);
      ans[oj] += q;
      if (record) {
        const extra: Partial<Step<C12State>> = {};
        if (!asked && i - l >= 2) {
          asked = true;
          const ch = choices(q, [q + 1, q - 1, i - l].filter((x) => x >= 0 && x !== q));
          extra.ask = { prompt: `Cây đang chứa ${i - l} điểm của nửa trái. Có bao nhiêu điểm trong đó có b ≤ ${input.b[oj]}?`, ...ch, explain: `Mọi điểm đã đưa vào đều có a ≤ ${a[oj]}; đếm thêm b ≤ ${input.b[oj]} bằng tổng tiền tố trên cây: ${q}.` };
        }
        const cells: Mark[] = [];
        for (let p = 1; p <= b[oj]; p++) cells.push({ target: `c:${p}`, role: 'so-sanh' });
        yield mk(
          'hoi',
          `${pt(a, input.b, oj)} hỏi: trong ${i - l} điểm nửa trái đã đưa vào (đều có a ≤ ${a[oj]}), có ${q} điểm b ≤ ${input.b[oj]}. Đáp án của #${oj + 1} cộng thêm ${q}, thành ${ans[oj]}.`,
          { l, m, r, i, j },
          [{ target: `p:${j}`, role: 'dang-xet' }, ...cells],
          { đoạn: `[${l + 1}, ${r}]`, 'đã đưa vào': i - l, 'kết quả hỏi': q },
          extra,
        );
      }
    }
    for (let k = l; k < i; k++) add(b[ord[k]], -1);
    if (record && i > l) yield mk('xoa', `Rút ${i - l} điểm nửa trái khỏi cây để cây rỗng cho các đoạn khác.`, { l, m, r, i, j: -1 }, [], { đoạn: `[${l + 1}, ${r}]` });
    const merged = ord.slice(l, r).sort((x, y) => a[x] - a[y]); // sort ổn định: nửa trái trước khi bằng nhau
    for (let k = l; k < r; k++) ord[k] = merged[k - l];
    if (record) {
      nodes[id].status = 'xong';
      yield mk('tron', `Trộn hai nửa theo a để đoạn [${l + 1}, ${r}] được sắp, dùng cho bước gộp ở tầng trên.`, { l, m: -1, r, i: -1, j: -1 }, [{ target: `node:${id}`, role: 'ket-qua' }], { đoạn: `[${l + 1}, ${r}]` });
    }
  };

  yield* cdq(0, n);
  return ans;
}

const LIMIT = 12;

export function* traceC12(input: C12Input): Generator<Step<C12State>, string, void> {
  const n = input.a.length;
  if (n > LIMIT) {
    const ans = runToEnd(cdqGen(input, false));
    yield {
      anchor: 'in-kq',
      state: { a: [], b: [], ord: [], l: 0, m: -1, r: 0, i: -1, j: -1, cnt: [], bvals: [], ans: ans.slice(0, 30), nodes: [] },
      marks: [],
      vars: { n, 'tổng đáp án': ans.reduce((s, x) => s + x, 0) },
      counters: {},
      message: `Mô phỏng từng bước tới n = ${LIMIT}. Với n = ${n}: ${ans.slice(0, 20).join(' ')}${n > 20 ? ' …' : ''}`,
    };
    return ans.join(' ');
  }
  const ans = yield* cdqGen(input, true);
  yield {
    anchor: 'in-kq',
    state: { a: input.a, b: input.b, ord: Array.from({ length: n }, (_, k) => k), l: 0, m: -1, r: n, i: -1, j: -1, cnt: [], bvals: [], ans, nodes: [] },
    marks: [],
    vars: { 'đáp án': ans.join(' ') },
    counters: {},
    message: `In đáp án theo thứ tự ban đầu: ${ans.join(' ')}.`,
  };
  return ans.join(' ');
}

const EX1 = '5\n3 4\n1 2\n3 3\n2 5\n4 4';

export const presetsC12: Preset[] = [
  { label: '5 điểm', kind: 'thuong', text: EX1 },
  { label: '8 điểm', kind: 'thuong', text: '8\n5 2\n2 6\n4 4\n1 1\n6 5\n3 3\n2 2\n7 7' },
  { label: 'Điểm trùng nhau', kind: 'bien', text: '4\n2 2\n2 2\n2 2\n1 3' },
  { label: 'n = 1', kind: 'bien', text: '1\n5 5' },
  { label: 'Tăng dần: mọi cặp đều đếm', kind: 'xau-nhat', text: '8\n1 1\n2 2\n3 3\n4 4\n5 5\n6 6\n7 7\n8 8' },
];

export const coreC12: SimCore<C12Input, C12State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 4·10^4), sau đó n dòng a b (1 ≤ a, b ≤ 10^9). Mô phỏng từng bước khi n ≤ 12.',
  parse: parseC12,
  presets: presetsC12,
  random: () => {
    const n = randInt(5, 8);
    return `${n}\n${Array.from({ length: n }, () => `${randInt(1, 6)} ${randInt(1, 6)}`).join('\n')}`;
  },
  trace: traceC12,
};

/** Giải trọn bài CDQ bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseC12(text);
  if (!p.ok) throw new Error(p.error);
  return runToEnd(cdqGen(p.value, false)).join(' ') + '\n';
}
