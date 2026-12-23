// C1: mô phỏng ngăn xếp lời gọi và cây gọi đệ quy của fact(n) và fib(n).
// Chế độ "tắt nhớ" cho thấy cây gọi của Fibonacci đệ quy thường với các nhánh lặp lại.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

const MOD = 1000000007;

export interface C1Input {
  n: number;
}

export type CallStatus = 'dang' | 'xong' | 'nho' | 'lap';

export interface CallNode {
  id: number;
  parent: number;
  arg: number;
  status: CallStatus;
  value: number | null;
}

export interface C1State {
  mode: 'fib' | 'fib-thuong' | 'gt';
  nodes: CallNode[];
  stack: number[];
  calls: number;
}

const DUMMY = { anchor: '', state: null as unknown as C1State, marks: [], vars: {}, counters: {}, message: '' } as Step<C1State>;

export function parseC1(text: string): ParseResult<C1Input> {
  const t = text.trim();
  if (!/^\d+$/.test(t)) return { ok: false, error: 'Nhập một số nguyên n (0 ≤ n ≤ 70).' };
  const n = Number(t);
  if (n > 70) return { ok: false, error: `n = ${n}: đề cho 0 ≤ n ≤ 70.` };
  return { ok: true, value: { n } };
}

function fibPlain(n: number): number {
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}

function factPlain(n: number): number {
  let f = 1;
  for (let i = 1; i <= n; i++) f = (f * i) % MOD;
  return f;
}

const LIMIT = { fib: 12, 'fib-thuong': 7, gt: 12 } as const;

function* recGen(n: number, mode: C1State['mode'], record: boolean): Generator<Step<C1State>, string, void> {
  const nodes: CallNode[] = [];
  const stack: number[] = [];
  const memo = new Map<number, number>();
  const seen = new Set<number>();
  let calls = 0;
  const askArg = Math.max(2, Math.ceil(n / 2));
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<C1State>> = {}): Step<C1State> =>
    record ? { anchor, state: { mode, nodes: nodes.map((x) => ({ ...x })), stack: [...stack], calls }, marks, vars, counters: { visit: calls }, message, ...extra } : DUMMY;
  const name = mode === 'gt' ? 'fact' : 'fib';
  const open = (arg: number, parent: number): CallNode => {
    const nd: CallNode = { id: nodes.length, parent, arg, status: 'dang', value: null };
    nodes.push(nd);
    stack.push(nd.id);
    calls++;
    return nd;
  };
  const close = (nd: CallNode, v: number, status: CallStatus = 'xong') => {
    nd.value = v;
    nd.status = status;
    stack.pop();
  };
  const v = (nd: CallNode) => ({ n: nd.arg, 'độ sâu': stack.length, 'số lời gọi': calls });

  const fact = function* (k: number, parent: number): Generator<Step<C1State>, number, void> {
    const nd = open(k, parent);
    if (k === 0) {
      if (record) yield mk('gt-co-so', `fact(0): điểm dừng, trả về 1. Ngăn xếp đang có ${stack.length} khung.`, [{ target: `call:${nd.id}`, role: 'ket-qua' }], v(nd));
      close(nd, 1);
      return 1;
    }
    if (record) yield mk('gt-goi', `fact(${k}) cần fact(${k - 1}): đẩy khung mới lên ngăn xếp.`, [{ target: `call:${nd.id}`, role: 'dang-xet' }], v(nd));
    const sub = yield* fact(k - 1, nd.id);
    const res = (k * sub) % MOD;
    if (record)
      yield mk(
        'gt-goi',
        `fact(${k - 1}) trả về ${sub}, nên fact(${k}) = ${k} · ${sub} = ${res}. Lấy khung fact(${k}) ra khỏi ngăn xếp.`,
        [{ target: `call:${nd.id}`, role: 'ket-qua' }],
        v(nd),
        !asked && k === askArg
          ? ((asked = true), { ask: { prompt: `fact(${k - 1}) = ${sub}. fact(${k}) = ?`, ...choices(res, [sub, k + sub, res * k].filter((x) => x !== res)), explain: `fact(${k}) = ${k} · fact(${k - 1}).` } })
          : {},
      );
    close(nd, res);
    return res;
  };

  const fib = function* (k: number, parent: number, useMemo: boolean): Generator<Step<C1State>, number, void> {
    const nd = open(k, parent);
    const repeated = seen.has(k);
    seen.add(k);
    if (k <= 1) {
      if (record) yield mk('fib-co-so', `fib(${k}): điểm dừng, trả về ${k}.`, [{ target: `call:${nd.id}`, role: 'ket-qua' }], v(nd));
      close(nd, k, !useMemo && repeated ? 'lap' : 'xong');
      return k;
    }
    if (useMemo && memo.has(k)) {
      const m = memo.get(k) as number;
      if (record) yield mk('fib-nho', `fib(${k}) đã tính rồi: lấy ngay ${m} từ bảng nhớ, không gọi tiếp.`, [{ target: `call:${nd.id}`, role: 'so-sanh' }], v(nd));
      close(nd, m, 'nho');
      return m;
    }
    if (record)
      yield mk(
        'fib-goi',
        repeated && !useMemo ? `fib(${k}) được gọi LẠI (đã tính ở nhánh khác): đệ quy thường phải tính lại từ đầu.` : `fib(${k}) cần fib(${k - 1}) và fib(${k - 2}): gọi fib(${k - 1}) trước.`,
        [{ target: `call:${nd.id}`, role: repeated && !useMemo ? 'loai' : 'dang-xet' }],
        v(nd),
      );
    const a = yield* fib(k - 1, nd.id, useMemo);
    const b = yield* fib(k - 2, nd.id, useMemo);
    const res = a + b;
    if (useMemo) memo.set(k, res);
    if (record)
      yield mk(
        'fib-goi',
        `fib(${k}) = fib(${k - 1}) + fib(${k - 2}) = ${a} + ${b} = ${res}.${useMemo ? ' Ghi vào bảng nhớ.' : ''}`,
        [{ target: `call:${nd.id}`, role: 'ket-qua' }],
        v(nd),
        !asked && k === askArg
          ? ((asked = true), { ask: { prompt: `fib(${k - 1}) = ${a}, fib(${k - 2}) = ${b}. fib(${k}) = ?`, ...choices(res, [a, a * b, res + 1].filter((x) => x !== res)), explain: 'Mỗi số Fibonacci bằng tổng hai số đứng trước.' } })
          : {},
      );
    close(nd, res, !useMemo && repeated ? 'lap' : 'xong');
    return res;
  };

  const out = `${factPlain(n)}\n${fibPlain(n)}\n${2 * fibPlain(n + 1) - 1}`;
  if (!record) {
    // giải bằng chính hai hàm đệ quy (có nhớ), không ghi bước
    const f = runToEnd(fib(n, -1, true));
    const g = runToEnd(fib(n + 1, -1, true));
    return `${runToEnd(fact(n, -1))}\n${f}\n${2 * g - 1}`;
  }
  if (n > LIMIT[mode]) {
    yield mk('in-kq', `Chế độ này vẽ cây gọi tới n = ${LIMIT[mode]} để còn nhìn rõ (n = ${n}). Kết quả: ${out.split('\n').join(', ')}.`, [], { n });
    return out;
  }
  if (mode === 'gt') yield* fact(n, -1);
  else yield* fib(n, -1, mode === 'fib');
  const plainCalls = 2 * fibPlain(n + 1) - 1;
  yield mk(
    'in-kq',
    mode === 'gt'
      ? `${name}(${n}) cần ${calls} lời gọi, ngăn xếp sâu tối đa ${n + 1} khung.`
      : mode === 'fib'
        ? `Có nhớ: ${calls} lời gọi. Đệ quy thường sẽ cần 2·F(${n + 1}) − 1 = ${plainCalls} lời gọi.`
        : `Đệ quy thường: ${calls} lời gọi (= 2·F(${n + 1}) − 1), các nút gạch là tính lặp lại.`,
    [],
    { 'số lời gọi': calls },
  );
  return out;
}

export function* traceC1(input: C1Input, opts: Record<string, string>): Generator<Step<C1State>, string, void> {
  const mode = opts.mode === 'gt' ? 'gt' : opts.mode === 'fib-thuong' ? 'fib-thuong' : 'fib';
  return yield* recGen(input.n, mode, true);
}

export const presetsC1: Preset[] = [
  { label: 'fib(5) có nhớ', kind: 'thuong', text: '5', options: { mode: 'fib' } },
  { label: 'fib(5) đệ quy thường', kind: 'thuong', text: '5', options: { mode: 'fib-thuong' } },
  { label: 'fact(5)', kind: 'thuong', text: '5', options: { mode: 'gt' } },
  { label: 'n = 0', kind: 'bien', text: '0', options: { mode: 'fib' } },
  { label: 'fib(7) thường: 41 lời gọi', kind: 'xau-nhat', text: '7', options: { mode: 'fib-thuong' } },
];

export const coreC1: SimCore<C1Input, C1State> = {
  inputHelp: 'Một số n (0 ≤ n ≤ 70). Cây gọi được vẽ khi n ≤ 12 (có nhớ, giai thừa) hoặc n ≤ 7 (đệ quy thường).',
  parse: parseC1,
  presets: presetsC1,
  options: [
    {
      id: 'mode',
      label: 'Hàm',
      choices: [
        { value: 'fib', label: 'fib có nhớ (như code)' },
        { value: 'fib-thuong', label: 'fib đệ quy thường' },
        { value: 'gt', label: 'Giai thừa fact' },
      ],
    },
  ],
  random: () => String(randInt(3, 7)),
  trace: traceC1,
};

/** Giải trọn bài DEQUY bằng chính các hàm đệ quy ở trên (record = false). */
export function solve(text: string): string {
  return runToEnd(recGen(Number(text.trim()), 'fib', false)) + '\n';
}
