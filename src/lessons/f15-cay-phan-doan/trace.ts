// F15: cây phân đoạn đệ quy; phát bước cho xây cây, gán một phần tử và hỏi tổng đoạn.
import { parseInts, randInt } from '../../engine/text';
import type { Frame, Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type F15Op = { type: 1; i: number; v: number } | { type: 2; l: number; r: number };

export interface F15Input {
  n: number;
  a: number[]; // a[1..n], a[0] = 0
  ops: F15Op[];
}

export interface F15State {
  n: number;
  a: number[];
  t: (number | null)[];
  op: string;
  range: [number, number] | null;
  outputs: number[];
}

const SIM_N = 16;
const SIM_Q = 8;

export function parseF15(text: string, lim = { n: SIM_N, q: SIM_Q, v: 99 }): ParseResult<F15Input> {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return { ok: false, error: 'Cần ít nhất 2 dòng: "n q" và dãy a.' };
  const h = parseInts(lines[0]);
  if (!h.ok) return { ok: false, error: `Dòng 1: "${h.bad}" không phải số nguyên.` };
  if (h.nums.length !== 2) return { ok: false, error: 'Dòng 1 cần đúng hai số n và q.' };
  const [n, q] = h.nums;
  if (n < 1 || n > lim.n) return { ok: false, error: `n phải từ 1 đến ${lim.n}, đang là ${n}.` };
  if (q < 0 || q > lim.q) return { ok: false, error: `q phải từ 0 đến ${lim.q}, đang là ${q}.` };
  const ar = parseInts(lines[1]);
  if (!ar.ok) return { ok: false, error: `Dòng 2: "${ar.bad}" không phải số nguyên.` };
  if (ar.nums.length !== n) return { ok: false, error: `Dòng 2 cần đúng ${n} số, đang có ${ar.nums.length}.` };
  if (ar.nums.some((x) => Math.abs(x) > lim.v)) return { ok: false, error: `Dòng 2: các giá trị phải trong khoảng ±${lim.v}.` };
  if (lines.length !== 2 + q) return { ok: false, error: `Cần ${q} dòng truy vấn sau dãy, đang có ${lines.length - 2}.` };
  const ops: F15Op[] = [];
  for (let k = 0; k < q; k++) {
    const ln = k + 3;
    const r = parseInts(lines[2 + k]);
    if (!r.ok) return { ok: false, error: `Dòng ${ln}: "${r.bad}" không phải số nguyên.` };
    if (r.nums.length !== 3) return { ok: false, error: `Dòng ${ln}: mỗi truy vấn có 3 số: "1 i v" hoặc "2 l r".` };
    const [tp, x, y] = r.nums;
    if (tp === 1) {
      if (x < 1 || x > n) return { ok: false, error: `Dòng ${ln}: vị trí i = ${x} phải từ 1 đến ${n}.` };
      if (Math.abs(y) > lim.v) return { ok: false, error: `Dòng ${ln}: giá trị mới phải trong khoảng ±${lim.v}.` };
      ops.push({ type: 1, i: x, v: y });
    } else if (tp === 2) {
      if (x < 1 || y > n || x > y) return { ok: false, error: `Dòng ${ln}: cần 1 ≤ l ≤ r ≤ ${n}, đang là l = ${x}, r = ${y}.` };
      ops.push({ type: 2, l: x, r: y });
    } else return { ok: false, error: `Dòng ${ln}: loại truy vấn phải là 1 hoặc 2, đang là ${tp}.` };
  }
  return { ok: true, value: { n, a: [0, ...ar.nums], ops } };
}

export function* traceF15(input: F15Input): Generator<Step<F15State>, number[], void> {
  const { n } = input;
  const a = [...input.a];
  const t: (number | null)[] = new Array(4 * n).fill(null);
  const outputs: number[] = [];
  const stack: Frame[] = [];
  let nodeRoles = new Map<number, Mark['role']>();
  let arrRoles = new Map<number, Mark['role']>();
  let op = 'Xây cây';
  let range: [number, number] | null = null;
  let visit = 0;
  let assign = 0;

  const mk = (anchor: string, message: string, vars: Record<string, string | number>, ask?: Step<F15State>['ask']): Step<F15State> => {
    const marks: Mark[] = [];
    nodeRoles.forEach((role, k) => marks.push({ target: `node:${k}`, role }));
    arrRoles.forEach((role, i) => marks.push({ target: `a:${i}`, role }));
    return {
      anchor,
      state: { n, a: [...a], t: [...t], op, range, outputs: [...outputs] },
      marks,
      vars,
      callStack: [...stack],
      counters: { visit, assign },
      message,
      ask,
    };
  };

  function* build(node: number, l: number, r: number): Generator<Step<F15State>, void, void> {
    stack.push({ name: `build(${node}, ${l}, ${r})`, detail: '' });
    visit++;
    nodeRoles.set(node, 'dang-xet');
    yield mk('build-vao', `Nút ${node} quản lý đoạn [${l}, ${r}].`, { node, l, r });
    if (l === r) {
      t[node] = a[l];
      assign++;
      nodeRoles.set(node, 'da-chot');
      yield mk('build-la', `Đoạn chỉ có một phần tử: t[${node}] = a[${l}] = ${a[l]}.`, { node, l, r, [`t[${node}]`]: t[node]! });
      stack.pop();
      return;
    }
    const mid = Math.floor((l + r) / 2);
    yield mk('build-chia', `Chia đôi tại mid = ${mid}: con trái ${2 * node} giữ [${l}, ${mid}], con phải ${2 * node + 1} giữ [${mid + 1}, ${r}].`, { node, l, r, mid });
    nodeRoles.set(node, 'so-sanh');
    yield* build(2 * node, l, mid);
    yield* build(2 * node + 1, mid + 1, r);
    t[node] = (t[2 * node] as number) + (t[2 * node + 1] as number);
    assign++;
    nodeRoles.set(node, 'da-chot');
    yield mk('build-gop', `Hai con đã xong: t[${node}] = ${t[2 * node]} + ${t[2 * node + 1]} = ${t[node]}.`, { node, l, r, mid, [`t[${node}]`]: t[node]! });
    stack.pop();
  }

  function* update(node: number, l: number, r: number, pos: number, val: number): Generator<Step<F15State>, void, void> {
    stack.push({ name: `update(${node}, ${l}, ${r})`, detail: `pos=${pos}` });
    visit++;
    nodeRoles.set(node, 'dang-xet');
    yield mk('up-vao', `Nút ${node} quản lý [${l}, ${r}], có chứa vị trí ${pos}.`, { node, l, r, pos, val });
    if (l === r) {
      t[node] = val;
      a[pos] = val;
      assign++;
      nodeRoles.set(node, 'da-chot');
      arrRoles.set(pos, 'da-chot');
      yield mk('up-la', `Tới lá: t[${node}] = ${val}.`, { node, l, r, pos, val });
      stack.pop();
      return;
    }
    const mid = Math.floor((l + r) / 2);
    const goLeft = pos <= mid;
    nodeRoles.set(node, 'so-sanh');
    yield mk(
      'up-chia',
      goLeft ? `${pos} ≤ mid = ${mid}: chỉ đi xuống con trái ${2 * node}. Con phải không đổi.` : `${pos} > mid = ${mid}: chỉ đi xuống con phải ${2 * node + 1}. Con trái không đổi.`,
      { node, l, r, pos, val, mid },
    );
    if (goLeft) yield* update(2 * node, l, mid, pos, val);
    else yield* update(2 * node + 1, mid + 1, r, pos, val);
    t[node] = (t[2 * node] as number) + (t[2 * node + 1] as number);
    assign++;
    nodeRoles.set(node, 'da-chot');
    yield mk('up-gop', `Tính lại t[${node}] = ${t[2 * node]} + ${t[2 * node + 1]} = ${t[node]}.`, { node, l, r, pos, val });
    stack.pop();
  }

  function* query(node: number, l: number, r: number, u: number, v: number): Generator<Step<F15State>, number, void> {
    stack.push({ name: `query(${node}, ${l}, ${r})`, detail: `[${u}, ${v}]` });
    visit++;
    nodeRoles.set(node, 'dang-xet');
    yield mk('q-vao', `Thăm nút ${node} quản lý [${l}, ${r}].`, { node, l, r, u, v });
    const outside = v < l || r < u;
    const inside = u <= l && r <= v;
    const ask = {
      prompt: `Nút ${node} quản lý [${l}, ${r}], đoạn hỏi là [${u}, ${v}]. Nút này thuộc trường hợp nào?`,
      options: ['Nằm ngoài đoạn hỏi: trả về 0', 'Nằm trọn trong đoạn hỏi: lấy luôn t[node]', 'Giao một phần: chia đôi xuống hai con'],
      answer: outside ? 0 : inside ? 1 : 2,
      explain: outside ? `[${l}, ${r}] và [${u}, ${v}] không giao nhau.` : inside ? `${u} ≤ ${l} và ${r} ≤ ${v}.` : `Đoạn [${l}, ${r}] có phần nằm trong, có phần nằm ngoài [${u}, ${v}].`,
    };
    if (outside) {
      nodeRoles.set(node, 'loai');
      yield mk('q-ngoai', `[${l}, ${r}] nằm ngoài [${u}, ${v}]: trả về 0, không đi xuống nữa.`, { node, l, r, u, v, 'trả về': 0 }, ask);
      stack.pop();
      return 0;
    }
    if (inside) {
      nodeRoles.set(node, 'ket-qua');
      for (let i = l; i <= r; i++) arrRoles.set(i, 'ket-qua');
      yield mk('q-phu-du', `[${l}, ${r}] nằm trọn trong [${u}, ${v}]: lấy luôn t[${node}] = ${t[node]}, không cần xuống các con.`, { node, l, r, u, v, 'trả về': t[node]! }, ask);
      stack.pop();
      return t[node] as number;
    }
    const mid = Math.floor((l + r) / 2);
    nodeRoles.set(node, 'so-sanh');
    yield mk('q-chia', `[${l}, ${r}] giao một phần với [${u}, ${v}]: hỏi cả hai con rồi cộng lại.`, { node, l, r, u, v, mid }, ask);
    const left = yield* query(2 * node, l, mid, u, v);
    const right = yield* query(2 * node + 1, mid + 1, r, u, v);
    nodeRoles.set(node, 'dang-xet');
    yield mk('q-gop', `Nút ${node}: trả về ${left} + ${right} = ${left + right}.`, { node, l, r, u, v, left, right, 'trả về': left + right });
    nodeRoles.set(node, 'so-sanh');
    stack.pop();
    return left + right;
  }

  yield* build(1, 1, n);
  nodeRoles = new Map();
  yield mk('main-build', `Xây xong: mỗi nút giữ tổng đoạn của nó, gốc t[1] = ${t[1]} là tổng cả dãy.`, {});
  for (const o of input.ops) {
    nodeRoles = new Map();
    arrRoles = new Map();
    if (o.type === 1) {
      op = `Gán a[${o.i}] = ${o.v}`;
      range = [o.i, o.i];
      arrRoles.set(o.i, 'dang-xet');
      yield mk('main-update', `Truy vấn: gán a[${o.i}] = ${o.v}. Chỉ các nút có đoạn chứa ${o.i} phải tính lại.`, { pos: o.i, val: o.v });
      yield* update(1, 1, n, o.i, o.v);
    } else {
      op = `Hỏi tổng [${o.l}, ${o.r}]`;
      range = [o.l, o.r];
      for (let i = o.l; i <= o.r; i++) arrRoles.set(i, 'so-sanh');
      yield mk('main-query', `Truy vấn: tổng a[${o.l}..${o.r}].`, { u: o.l, v: o.r });
      const res = yield* query(1, 1, n, o.l, o.r);
      outputs.push(res);
      yield mk('main-query', `Kết quả: ${res}. Các nút đỏ có sao là các nút được lấy nguyên; chúng phủ khít đoạn hỏi.`, { u: o.l, v: o.r, 'kết quả': res });
    }
  }
  return outputs;
}

export const presetsF15: Preset[] = [
  { label: '6 phần tử, 3 truy vấn', kind: 'thuong', text: '6 3\n2 -1 5 3 0 4\n2 2 5\n1 3 -2\n2 2 5' },
  { label: 'Một phần tử', kind: 'bien', text: '1 2\n7\n2 1 1\n1 1 -3' },
  { label: 'Hỏi cả dãy', kind: 'bien', text: '8 1\n1 2 3 4 5 6 7 8\n2 1 8' },
  { label: '16 phần tử, đoạn lẻ nhiều nút', kind: 'xau-nhat', text: '16 2\n3 1 4 1 5 9 2 6 5 3 5 8 9 7 9 3\n2 2 15\n1 8 0' },
];

export function randomF15(): string {
  const n = randInt(5, 10);
  const a = Array.from({ length: n }, () => randInt(-9, 9));
  const q = randInt(2, 4);
  const ops: string[] = [];
  for (let k = 0; k < q; k++) {
    if (k % 2 === 1) ops.push(`1 ${randInt(1, n)} ${randInt(-9, 9)}`);
    else {
      const l = randInt(1, n);
      ops.push(`2 ${l} ${randInt(l, n)}`);
    }
  }
  return `${n} ${q}\n${a.join(' ')}\n${ops.join('\n')}`;
}

export const coreF15: SimCore<F15Input, F15State> = {
  inputHelp: `Dòng 1: n (1 đến ${SIM_N}) và q (0 đến ${SIM_Q}). Dòng 2: n số trong khoảng ±99.\nMỗi dòng truy vấn: "1 i v" để gán a[i] = v, hoặc "2 l r" để hỏi tổng a[l..r]. Vị trí đánh số từ 1.`,
  parse: (t) => parseF15(t),
  presets: presetsF15,
  random: randomF15,
  trace: traceF15,
};

/** Giải bài DOANSUM bằng chính generator trên, để đối chiếu với C++. */
export function solve(text: string): string {
  const r = parseF15(text, { n: 1000, q: 1000, v: 1e9 });
  if (!r.ok) throw new Error(r.error);
  const gen = traceF15(r.value);
  let res = gen.next();
  while (!res.done) res = gen.next();
  return res.value.map((x) => `${x}\n`).join('');
}
