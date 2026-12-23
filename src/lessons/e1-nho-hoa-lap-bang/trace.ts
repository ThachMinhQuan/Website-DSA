// E1: leo cầu thang. Ba cách tính cùng một công thức f(i) = Σ f(i − s):
// đệ quy thường (cây gọi đầy đủ), nhớ hóa (cây bị cắt), lập bảng (mảng điền từ trái sang phải).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import { tidyLayout } from '../../renderers/TreeView';

export interface E1Input {
  n: number;
  a: number[];
}

export type E1Mode = 'bang' | 'nho' | 'de-quy';
export type CallStatus = 'goi' | 'xong' | 'nho';

export interface CallNode {
  id: number;
  arg: number;
  parent: number;
  x: number;
  depth: number;
  status: CallStatus;
  val: number | null;
}

export interface E1State {
  mode: E1Mode;
  f: (number | null)[]; // bảng (lập bảng) hoặc mảng nhớ (nhớ hóa)
  cur: number;
  nodes: CallNode[]; // các nút đã hiện của cây gọi
  calls: number;
  note: string | null; // dùng cho bước tóm tắt
}

export const MOD = 1000000007;
const DUMMY = { anchor: '', state: null as unknown as E1State, marks: [], vars: {}, counters: {}, message: '' } as Step<E1State>;

export function parseE1(text: string): ParseResult<E1Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2 || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n k, dòng sau k độ dài bước.' };
  const n = Number(tok[0]);
  const k = Number(tok[1]);
  if (n < 1 || n > 100000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (k < 1 || k > 10) return { ok: false, error: `k = ${k}: đề cho 1 ≤ k ≤ 10.` };
  if (tok.length !== 2 + k) return { ok: false, error: `Cần đúng ${k} độ dài bước, đang có ${tok.length - 2}.` };
  const a = tok.slice(2).map(Number);
  const bad = a.find((s) => s < 1 || s > 100000);
  if (bad !== undefined) return { ok: false, error: `Bước ${bad}: đề cho 1 ≤ a_j ≤ 10^5.` };
  if (new Set(a).size !== a.length) return { ok: false, error: 'Các độ dài bước phải khác nhau.' };
  return { ok: true, value: { n, a } };
}

/** Lập bảng: dùng cho solve và cho chế độ "bang". */
function* table(input: E1Input, record: boolean): Generator<Step<E1State>, number, void> {
  const { n, a } = input;
  const f = new Array<number>(n + 1).fill(0);
  let adds = 0;
  let cur = -1;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E1State>> = {}): Step<E1State> =>
    record
      ? {
          anchor,
          state: { mode: 'bang', f: f.map((v, i) => (i <= cur ? v : null)), cur, nodes: [], calls: adds, note: null },
          marks,
          vars: { i: cur, 'f[i]': cur >= 0 ? f[cur] : '' },
          counters: { assign: adds },
          message,
          ...extra,
        }
      : DUMMY;
  f[0] = 1;
  cur = 0;
  if (record) yield mk('co-so', 'f[0] = 1: đứng ở chân cầu thang (bậc 0) có đúng một cách, là không bước nào.', [{ target: 'f:0', role: 'dang-xet' }]);
  for (let i = 1; i <= n; i++) {
    const terms: number[] = [];
    for (const s of a)
      if (s <= i) {
        f[i] = (f[i] + f[i - s]) % MOD;
        terms.push(i - s);
        adds++;
      }
    cur = i;
    if (record) {
      const extra: Partial<Step<E1State>> = {};
      if (!asked && terms.length >= 2) {
        asked = true;
        const wrong = [f[i] + 1, f[i - 1] ?? 0, terms.length].filter((v) => v !== f[i] && v >= 0);
        extra.ask = {
          prompt: `f[${i}] = ${terms.map((j) => `f[${j}]`).join(' + ')} = ?`,
          ...choices(f[i], wrong),
          explain: `${terms.map((j) => f[j]).join(' + ')} = ${f[i]}.`,
        };
      }
      yield mk(
        'cong',
        terms.length ? `f[${i}] = ${terms.map((j) => `f[${j}]`).join(' + ')} = ${terms.map((j) => f[j]).join(' + ')} = ${f[i]}.` : `f[${i}] = 0: mọi bước đều dài hơn ${i}.`,
        [...terms.map((j) => ({ target: `f:${j}`, role: 'so-sanh' as const })), { target: `f:${i}`, role: 'dang-xet' }],
        extra,
      );
    }
  }
  return f[n];
}

/** Số lời gọi của đệ quy thường (có thể rất lớn; chặn ở 1e18). */
export function naiveCalls(n: number, a: number[]): number {
  const c = new Array<number>(n + 1).fill(1);
  for (let i = 1; i <= n; i++) {
    let v = 1;
    for (const s of a) if (s <= i) v += c[i - s];
    c[i] = Math.min(v, 1e18);
  }
  return c[n];
}

interface Built {
  nodes: CallNode[];
  order: { id: number; kind: 'vao' | 'ra' }[];
  vals: number[];
}

/** Dựng trước cây gọi (đệ quy thường hoặc nhớ hóa) cùng thứ tự vào/ra của từng nút. */
function buildTree(n: number, a: number[], memo: boolean): Built {
  const nodes: CallNode[] = [];
  const children = new Map<number, number[]>();
  const order: Built['order'] = [];
  const vals: number[] = [];
  const known = new Map<number, number>();
  const go = (arg: number, parent: number): number => {
    const id = nodes.length;
    nodes.push({ id, arg, parent, x: 0, depth: 0, status: 'goi', val: null });
    if (parent >= 0) children.set(parent, [...(children.get(parent) ?? []), id]);
    order.push({ id, kind: 'vao' });
    let v: number;
    if (arg === 0) v = 1;
    else if (memo && known.has(arg)) {
      v = known.get(arg)!;
      nodes[id].status = 'nho';
    } else {
      v = 0;
      for (const s of a) if (s <= arg) v = (v + go(arg - s, id)) % MOD;
    }
    if (memo) known.set(arg, v);
    vals[id] = v;
    order.push({ id, kind: 'ra' });
    return v;
  };
  go(n, -1);
  const lay = tidyLayout(0, children);
  for (const nd of nodes) {
    const p = lay.get(nd.id)!;
    nd.x = p.x;
    nd.depth = p.depth;
    nd.status = 'goi';
  }
  return { nodes, order, vals };
}

export const TABLE_LIMIT = 40;
export const TREE_CAP = 80;

export function* traceE1(input: E1Input, opts: Record<string, string>): Generator<Step<E1State>, string, void> {
  const mode = (opts.mode as E1Mode) || 'bang';
  const { n, a } = input;
  const res = runToEnd(table(input, false));
  const naive = naiveCalls(n, a);
  const naiveText = naive >= 1e15 ? 'hơn 10^15' : naive.toLocaleString('vi-VN');
  const summary = (msg: string): Step<E1State> => ({
    anchor: 'in-kq',
    state: { mode, f: [], cur: -1, nodes: [], calls: 0, note: msg },
    marks: [],
    vars: { n, 'f[n]': res },
    counters: {},
    message: msg,
  });

  if (mode === 'bang') {
    if (n > TABLE_LIMIT) {
      yield summary(`Bảng được vẽ khi n ≤ ${TABLE_LIMIT}. f[${n}] = ${res} (mod 10^9+7). Lập bảng chỉ cần khoảng ${n * a.length} phép cộng; đệ quy thường cần ${naiveText} lời gọi.`);
      return String(res);
    }
    let last: E1State | null = null;
    let counters: Step<E1State>['counters'] = {};
    const gen = table(input, true);
    let it = gen.next();
    while (!it.done) {
      last = it.value.state;
      counters = it.value.counters;
      yield it.value;
      it = gen.next();
    }
    yield {
      anchor: 'in-kq',
      state: { ...(last as E1State), cur: -1 },
      marks: [{ target: `f:${n}`, role: 'ket-qua' }],
      vars: { 'f[n]': res },
      counters,
      message: `In f[${n}] = ${res}. Mỗi ô tính đúng một lần: ${counters.assign} phép cộng. Đệ quy thường cần ${naiveText} lời gọi.`,
    };
    return String(res);
  }

  const memo = mode === 'nho';
  const total = memo ? null : naive;
  if (total !== null && total > TREE_CAP) {
    yield summary(`Cây gọi của đệ quy thường có ${naiveText} nút, quá lớn để vẽ (giới hạn ${TREE_CAP}). Thử n nhỏ hơn, hoặc chọn "Nhớ hóa" để thấy cây bị cắt gọn. f(${n}) = ${res}.`);
    return String(res);
  }
  const built = buildTree(n, a, memo);
  if (built.nodes.length > TREE_CAP) {
    yield summary(`Cây gọi nhớ hóa có ${built.nodes.length} nút, quá lớn để vẽ (giới hạn ${TREE_CAP}). f(${n}) = ${res}.`);
    return String(res);
  }
  const shown: CallNode[] = [];
  const f: (number | null)[] = new Array(n + 1).fill(null);
  let calls = 0;
  let askedHit = false;
  const firstSeen = new Map<number, number>();
  const dup = new Set<number>(); // nút gọi lại đối số đã gặp (đệ quy thường)
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E1State>> = {}): Step<E1State> => ({
    anchor,
    state: { mode, f: [...f], cur: -1, nodes: shown.map((x) => ({ ...x })), calls, note: null },
    marks: [...marks, ...[...dup].filter((id) => !marks.some((m) => m.target === `n:${id}`)).map((id) => ({ target: `n:${id}`, role: 'loai' as const }))],
    vars: { 'lời gọi': calls },
    counters: { visit: calls },
    message,
    ...extra,
  });
  for (const ev of built.order) {
    const base = built.nodes[ev.id];
    const v = built.vals[ev.id];
    if (ev.kind === 'vao') {
      calls++;
      const nd: CallNode = { ...base, status: 'goi', val: null };
      shown.push(nd);
      const hit = memo && f[base.arg] !== null && base.arg !== 0;
      if (!memo) {
        if (firstSeen.has(base.arg)) dup.add(base.id);
        else firstSeen.set(base.arg, base.id);
      }
      if (hit) {
        nd.status = 'nho';
        nd.val = v;
        const extra: Partial<Step<E1State>> = {};
        if (!askedHit) {
          askedHit = true;
          extra.ask = {
            prompt: `Lại gọi f(${base.arg}), mà f(${base.arg}) đã tính xong trước đó. Nhớ hóa làm gì?`,
            options: [`Trả ngay giá trị đã lưu ${v}, không gọi tiếp`, `Tính lại f(${base.arg}) từ đầu`, 'Trả về 0', `Gọi f(${base.arg - 1})`],
            answer: 0,
            explain: 'Đó là toàn bộ ý tưởng của nhớ hóa: mỗi bài toán con chỉ tính một lần.',
          };
        }
        yield mk('cong', `Gọi f(${base.arg}): đã có trong mảng nhớ, trả ngay ${v}. Cả nhánh bên dưới bị cắt.`, [{ target: `n:${base.id}`, role: 'da-chot' }], extra);
        continue;
      }
      if (base.arg === 0) {
        nd.status = 'xong';
        nd.val = 1;
        if (memo) f[0] = 1;
        yield mk('co-so', 'Gọi f(0): điểm dừng, trả về 1.', [{ target: `n:${base.id}`, role: 'dang-xet' }]);
        continue;
      }
      yield mk(
        'cong',
        !memo && dup.has(base.id) ? `Gọi f(${base.arg}) lần nữa: đệ quy thường không nhớ, phải tính lại cả nhánh (tô gạch chéo).` : `Gọi f(${base.arg}): cần ${a.filter((s) => s <= base.arg).map((s) => `f(${base.arg - s})`).join(' + ') || '0 (không bước nào vừa)'}.`,
        [{ target: `n:${base.id}`, role: 'dang-xet' }],
      );
    } else {
      const nd = shown.find((x) => x.id === ev.id)!;
      if (nd.status !== 'goi') continue; // lá: đã xong ngay lúc vào
      nd.status = 'xong';
      nd.val = v;
      if (memo) f[base.arg] = v;
      const kids = shown.filter((x) => x.parent === base.id);
      yield mk(
        'cong',
        `f(${base.arg}) = ${kids.map((x) => x.val).join(' + ') || '0'} = ${v}.${memo ? ` Lưu vào mảng nhớ: nho[${base.arg}] = ${v}.` : ''}`,
        [{ target: `n:${base.id}`, role: 'ket-qua' }, ...kids.map((x) => ({ target: `n:${x.id}`, role: 'so-sanh' as const }))],
      );
    }
  }
  const msg = memo
    ? `f(${n}) = ${res} sau ${calls} lời gọi (đệ quy thường cần ${naiveText}). Mỗi đối số chỉ được tính một lần, các lần gọi sau trả ngay.`
    : `f(${n}) = ${res} sau ${calls} lời gọi. ${dup.size} lời gọi là lặp lại một đối số đã gặp: đó là phần nhớ hóa sẽ cắt bỏ.`;
  yield { ...mk('in-kq', msg, [{ target: 'n:0', role: 'ket-qua' }]), counters: { visit: calls } };
  return String(res);
}

export const presetsE1: Preset[] = [
  { label: 'Bước 1, 2; n = 5', kind: 'thuong', text: '5 2\n1 2', options: { mode: 'bang' } },
  { label: 'Cây gọi n = 5', kind: 'thuong', text: '5 2\n1 2', options: { mode: 'de-quy' } },
  { label: 'Nhớ hóa n = 7', kind: 'thuong', text: '7 2\n1 2', options: { mode: 'nho' } },
  { label: 'Bước 1, 3, 5', kind: 'thuong', text: '7 3\n1 3 5', options: { mode: 'bang' } },
  { label: 'Không lên được', kind: 'bien', text: '3 1\n2', options: { mode: 'bang' } },
  { label: 'Cây bùng nổ', kind: 'xau-nhat', text: '12 2\n1 2', options: { mode: 'de-quy' } },
];

export const coreE1: SimCore<E1Input, E1State> = {
  inputHelp: 'Dòng đầu n k (1 ≤ n ≤ 10^5, 1 ≤ k ≤ 10), dòng sau k độ dài bước khác nhau. Bảng vẽ khi n ≤ 40; cây gọi vẽ khi có ≤ 80 nút.',
  parse: parseE1,
  presets: presetsE1,
  options: [
    {
      id: 'mode',
      label: 'Cách tính',
      choices: [
        { value: 'bang', label: 'Lập bảng (như code)' },
        { value: 'nho', label: 'Nhớ hóa' },
        { value: 'de-quy', label: 'Đệ quy thường' },
      ],
    },
  ],
  random: () => {
    const k = randInt(1, 3);
    const set = new Set<number>();
    while (set.size < k) set.add(randInt(1, 4));
    return `${randInt(4, 8)} ${k}\n${[...set].join(' ')}`;
  },
  trace: traceE1,
};

/** Giải trọn bài CAUTHANG bằng chính generator lập bảng (record = false). */
export function solve(text: string): string {
  const p = parseE1(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(table(p.value, false))}\n`;
}
