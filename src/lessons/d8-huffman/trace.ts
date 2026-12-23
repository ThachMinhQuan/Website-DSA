// D8: Huffman. Rừng cây, mỗi bước ghép hai gốc nhỏ nhất. Bước cuối gán mã 0/1 cho từng lá.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface D8Input {
  f: number[];
}

export interface HNode {
  id: number;
  w: number;
  left: number; // -1 nếu là lá
  right: number;
}

export interface D8State {
  nodes: HNode[];
  roots: number[]; // gốc của rừng, theo (w, id) tăng dần
  total: number;
  codes: string[] | null; // mã của từng lá (bước cuối)
}

const DUMMY = { anchor: '', state: null as unknown as D8State, marks: [], vars: {}, counters: {}, message: '' } as Step<D8State>;

export function parseD8(text: string): ParseResult<D8Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, dòng sau n tần suất.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 100000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (tok.length !== 1 + n) return { ok: false, error: `Cần đúng ${n} tần suất, đang có ${tok.length - 1}.` };
  const f = tok.slice(1).map(Number);
  const bad = f.find((x) => x < 1 || x > 1e9);
  if (bad !== undefined) return { ok: false, error: `Tần suất ${bad}: đề cho 1 ≤ f ≤ 10^9.` };
  return { ok: true, value: { f } };
}

export const leafName = (i: number, n: number) => (n <= 26 ? String.fromCharCode(65 + i) : `#${i + 1}`);

function* huffman(input: D8Input, record: boolean): Generator<Step<D8State>, number, void> {
  const n = input.f.length;
  const nodes: HNode[] = input.f.map((w, i) => ({ id: i, w, left: -1, right: -1 }));
  // hàng đợi ưu tiên đơn giản trên (w, id); n nhỏ khi ghi bước, n lớn dùng heap bên dưới
  const key = (id: number) => nodes[id].w;
  const heap: number[] = [];
  const lt = (a: number, b: number) => key(a) < key(b) || (key(a) === key(b) && a < b);
  const push = (x: number) => {
    heap.push(x);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!lt(heap[i], heap[p])) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop() as number;
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < heap.length && lt(heap[l], heap[m])) m = l;
        if (r < heap.length && lt(heap[r], heap[m])) m = r;
        if (m === i) break;
        [heap[i], heap[m]] = [heap[m], heap[i]];
        i = m;
      }
    }
    return top;
  };
  let total = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<D8State>> = {}): Step<D8State> =>
    record
      ? {
          anchor,
          state: { nodes: nodes.map((x) => ({ ...x })), roots: [...heap].sort((a, b) => (lt(a, b) ? -1 : 1)), total, codes: null },
          marks,
          vars: { 'số cây': heap.length, 'tổng': total },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (let i = 0; i < n; i++) push(i);
  if (record) yield mk('khoi-tao', `Mỗi ký tự là một cây một nút, trọng số là tần suất. Đưa cả ${n} cây vào heap nhỏ nhất.`, []);
  while (heap.length > 1) {
    const x = pop();
    const y = pop();
    if (record) {
      const extra: Partial<Step<D8State>> = {};
      if (!asked && heap.length >= 1) {
        asked = true;
        const ws = [nodes[x].w, nodes[y].w, ...heap.map((h) => nodes[h].w)].sort((a, b) => a - b);
        const wrong = [ws[ws.length - 1] + ws[ws.length - 2], ws[0] + ws[ws.length - 1], ws[1] + ws[2]];
        extra.ask = {
          prompt: `Các cây có trọng số ${ws.join(', ')}. Ghép hai cây nào, cây mới nặng bao nhiêu?`,
          ...choices(nodes[x].w + nodes[y].w, wrong.filter((v) => v !== nodes[x].w + nodes[y].w)),
          explain: `Luôn ghép hai cây nhỏ nhất: ${nodes[x].w} + ${nodes[y].w} = ${nodes[x].w + nodes[y].w}.`,
        };
      }
      // trạng thái lúc này: x, y đã ra khỏi heap; vẽ thêm chúng vào gốc để thấy được chọn
      const st = mk('lay-hai', `Lấy hai cây nhỏ nhất: ${nodes[x].w} và ${nodes[y].w}.`, [{ target: `n:${x}`, role: 'dang-xet' }, { target: `n:${y}`, role: 'dang-xet' }], extra);
      st.state.roots = [x, y, ...st.state.roots];
      yield st;
    }
    const z = nodes.length;
    nodes.push({ id: z, w: nodes[x].w + nodes[y].w, left: x, right: y });
    total += nodes[z].w;
    push(z);
    if (record)
      yield mk('ghep', `Ghép thành cây mới nặng ${nodes[x].w} + ${nodes[y].w} = ${nodes[z].w}. Mọi ký tự trong hai cây dài thêm 1 bit: tổng += ${nodes[z].w} → ${total}.`, [
        { target: `n:${z}`, role: 'ket-qua' },
      ]);
  }
  return total;
}

export const LIMIT = 10;

export function* traceD8(input: D8Input): Generator<Step<D8State>, string, void> {
  const n = input.f.length;
  if (n > LIMIT) {
    const res = runToEnd(huffman(input, false));
    yield {
      anchor: 'in-kq',
      state: { nodes: [], roots: [], total: res, codes: null },
      marks: [],
      vars: { n, 'tổng': res },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Tổng độ dài mã nhỏ nhất: ${res}.`,
    };
    return String(res);
  }
  let last: D8State | null = null;
  const gen = huffman(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as D8State;
  const codes = new Array<string>(n).fill('');
  const root = st.roots[0];
  const walk = (u: number, code: string) => {
    const nd = st.nodes[u];
    if (nd.left < 0) {
      codes[u] = code;
      return;
    }
    walk(nd.left, `${code}0`);
    walk(nd.right, `${code}1`);
  };
  if (root !== undefined) walk(root, '');
  const fixed = Math.max(1, Math.ceil(Math.log2(n)));
  const fixedTotal = n > 1 ? input.f.reduce((s, x) => s + x * fixed, 0) : 0;
  const detail = input.f.map((f, i) => `${f}·${codes[i].length}`).join(' + ');
  yield {
    anchor: 'in-kq',
    state: { ...st, codes },
    marks: [],
    vars: { 'tổng': res },
    counters: {},
    message:
      n === 1
        ? 'Chỉ có một ký tự: không cần ghép, tổng 0.'
        : `Đi từ gốc: trái thêm 0, phải thêm 1. Tổng độ dài = ${detail} = ${res}. Mã cố định ${fixed} bit mỗi ký tự cần ${fixedTotal}.`,
  };
  return String(res);
}

export const presetsD8: Preset[] = [
  { label: '6 ký tự', kind: 'thuong', text: '6\n5 9 12 13 16 45' },
  { label: 'Bằng nhau', kind: 'bien', text: '4\n1 1 1 1' },
  { label: 'n = 1', kind: 'bien', text: '1\n7' },
  { label: 'Fibonacci', kind: 'xau-nhat', text: '7\n1 1 2 3 5 8 13' },
  { label: 'Ba ký tự', kind: 'thuong', text: '3\n3 1 2' },
];

export const coreD8: SimCore<D8Input, D8State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 10^5), dòng sau n tần suất (1 ≤ f ≤ 10^9). Ký tự được đặt tên A, B, C... Hình được vẽ khi n ≤ 10.',
  parse: parseD8,
  presets: presetsD8,
  random: () => {
    const n = randInt(4, 8);
    return `${n}\n${Array.from({ length: n }, () => randInt(1, 30)).join(' ')}`;
  },
  trace: traceD8,
};

/** Giải trọn bài HUFFMAN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseD8(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(huffman(p.value, false))}\n`;
}
