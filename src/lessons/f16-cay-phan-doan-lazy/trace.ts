// F16: cây phân đoạn lan truyền lười: cộng đoạn, tổng đoạn (BACTHANG).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F16Op {
  t: number;
  l: number;
  r: number;
  x: number;
}

export interface F16Input {
  a: number[];
  ops: F16Op[];
}

export interface F16State {
  n: number;
  sum: number[];
  lz: number[];
  ops: F16Op[];
  cur: number;
  out: string[];
}

export const LIMIT_N = 10;
export const LIMIT_Q = 5;

const DUMMY = { anchor: '', state: null as unknown as F16State, marks: [], vars: {}, counters: {}, message: '' } as Step<F16State>;

function* run(input: F16Input, record: boolean): Generator<Step<F16State>, string, void> {
  const n = input.a.length;
  const { ops } = input;
  const a = [0, ...input.a];
  // |tổng| ≤ 5·10^4 · (10^9 + 5·10^4 · 10^4) < 2^53: double vẫn chính xác
  const sum = new Array<number>(4 * n).fill(0);
  const lz = new Array<number>(4 * n).fill(0);
  const out: string[] = [];
  let cur = -1;
  let askedPhu = false;
  let askedDay = false;
  const counters = { visit: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F16State>> = {}): Step<F16State> =>
    record
      ? {
          anchor,
          state: { n, sum: [...sum], lz: [...lz], ops, cur, out: [...out] },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  const build = (node: number, l: number, r: number) => {
    if (l === r) {
      sum[node] = a[l];
      return;
    }
    const mid = (l + r) >> 1;
    build(2 * node, l, mid);
    build(2 * node + 1, mid + 1, r);
    sum[node] = sum[2 * node] + sum[2 * node + 1];
  };
  const apply = (node: number, l: number, r: number, x: number) => {
    sum[node] += x * (r - l + 1);
    lz[node] += x;
  };
  function* push(node: number, l: number, r: number): Generator<Step<F16State>, void, void> {
    if (lz[node] === 0) return;
    const x = lz[node];
    const mid = (l + r) >> 1;
    apply(2 * node, l, mid, x);
    apply(2 * node + 1, mid + 1, r, x);
    lz[node] = 0;
    if (record) {
      let extra: Partial<Step<F16State>> = {};
      if (!askedDay) {
        askedDay = true;
        extra = {
          ask: {
            prompt: `Nút [${l},${r}] đang nợ +${x} và ta sắp đi xuống nó. Con trái [${l},${mid}] tăng tổng bao nhiêu?`,
            ...choices(String(x * (mid - l + 1)), [String(x), String(x * (r - l + 1))]),
            explain: `Mỗi phần tử của con trái được cộng ${x}, con trái có ${mid - l + 1} phần tử: tổng tăng ${x}·${mid - l + 1} = ${x * (mid - l + 1)}. Nợ chuyển xuống cho con giữ tiếp.`,
          },
        };
      }
      yield mk(
        'day',
        `Sắp đi xuống [${l},${r}] mà nút còn nợ ${x}: trả nợ cho hai con ([${l},${mid}] thêm ${x}·${mid - l + 1}, [${mid + 1},${r}] thêm ${x}·${r - mid}), nút hết nợ.`,
        [
          { target: `node:${node}`, role: 'dang-xet' },
          { target: `node:${2 * node}`, role: 'ket-qua' },
          { target: `node:${2 * node + 1}`, role: 'ket-qua' },
        ],
        { 'nút': `[${l},${r}]`, 'nợ': x },
        extra,
      );
    }
  }
  function* update(node: number, l: number, r: number, u: number, v: number, x: number): Generator<Step<F16State>, void, void> {
    counters.visit++;
    if (v < l || r < u) {
      if (record) yield mk('up-ngoai', `[${l},${r}] nằm ngoài [${u},${v}]: bỏ qua.`, [{ target: `node:${node}`, role: 'loai' }], { 'nút': `[${l},${r}]` });
      return;
    }
    if (u <= l && r <= v) {
      apply(node, l, r, x);
      if (record) {
        let extra: Partial<Step<F16State>> = {};
        if (!askedPhu && l < r) {
          askedPhu = true;
          extra = {
            ask: {
              prompt: `[${l},${r}] nằm trọn trong đoạn cập nhật [${u},${v}]. Tiếp theo làm gì?`,
              ...choices('Sửa tổng nút, ghi nợ, dừng', ['Đi xuống sửa từng lá', 'Chỉ sửa con trái']),
              explain: 'Đi xuống từng lá tốn O(độ dài). Lười: tổng nút tăng x·độ dài, ghi nợ x; các con chỉ được sửa khi thật sự cần đi xuống.',
            },
          };
        }
        yield mk('up-phu', `[${l},${r}] nằm trọn trong [${u},${v}]: tổng += ${x}·${r - l + 1} = ${sum[node]}, ghi nợ ${lz[node]}, không đi xuống.`, [{ target: `node:${node}`, role: 'ket-qua' }], { 'nút': `[${l},${r}]`, 'nợ': lz[node] }, extra);
      }
      return;
    }
    yield* push(node, l, r);
    const mid = (l + r) >> 1;
    yield* update(2 * node, l, mid, u, v, x);
    yield* update(2 * node + 1, mid + 1, r, u, v, x);
    sum[node] = sum[2 * node] + sum[2 * node + 1];
    if (record) yield mk('up-gop', `Hai con xong: tổng [${l},${r}] = ${sum[2 * node]} + ${sum[2 * node + 1]} = ${sum[node]}.`, [{ target: `node:${node}`, role: 'da-chot' }], { 'nút': `[${l},${r}]`, 'tổng': sum[node] });
  }
  function* query(node: number, l: number, r: number, u: number, v: number): Generator<Step<F16State>, number, void> {
    counters.visit++;
    if (v < l || r < u) {
      if (record) yield mk('q-ngoai', `[${l},${r}] nằm ngoài [${u},${v}]: góp 0.`, [{ target: `node:${node}`, role: 'loai' }], { 'nút': `[${l},${r}]` });
      return 0;
    }
    if (u <= l && r <= v) {
      if (record) yield mk('q-phu', `[${l},${r}] nằm trọn trong [${u},${v}]: lấy ngay tổng ${sum[node]} (đã gồm cả nợ của nút).`, [{ target: `node:${node}`, role: 'ket-qua' }], { 'nút': `[${l},${r}]`, 'tổng': sum[node] });
      return sum[node];
    }
    yield* push(node, l, r);
    const mid = (l + r) >> 1;
    const s1 = yield* query(2 * node, l, mid, u, v);
    const s2 = yield* query(2 * node + 1, mid + 1, r, u, v);
    if (record) yield mk('q-gop', `[${l},${r}] trả về ${s1} + ${s2} = ${s1 + s2}.`, [{ target: `node:${node}`, role: 'da-chot' }], { 'nút': `[${l},${r}]`, 'tổng': s1 + s2 });
    return s1 + s2;
  }
  build(1, 1, n);
  if (record) yield mk('dung', 'Dựng cây: mỗi nút giữ tổng đoạn của nó, chưa nút nào nợ.', [], {});
  for (cur = 0; cur < ops.length; cur++) {
    const { t, l, r, x } = ops[cur];
    if (t === 1) yield* update(1, 1, n, l, r, x);
    else {
      const s = yield* query(1, 1, n, l, r);
      out.push(String(s));
      if (record) yield mk('hoi', `In tổng [${l},${r}] = ${s}.`, [], { 'tổng': s });
    }
  }
  return out.join('\n');
}

export function parseF16(text: string): ParseResult<F16Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n và q.' };
  if (!tok.every((t) => /^-?\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên.' };
  const n = Number(tok[0]);
  const q = Number(tok[1]);
  if (n < 1 || n > 50000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (q < 1 || q > 50000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length < 2 + n) return { ok: false, error: `Cần ${n} số ở dòng hai.` };
  const a = tok.slice(2, 2 + n).map(Number);
  if (a.some((v) => Math.abs(v) > 1e9)) return { ok: false, error: 'Giá trị ban đầu phải trong [−10^9, 10^9].' };
  const ops: F16Op[] = [];
  let p = 2 + n;
  for (let k = 0; k < q; k++) {
    const t = Number(tok[p]);
    if (t !== 1 && t !== 2) return { ok: false, error: `Thao tác ${k + 1}: loại ${tok[p] ?? '(thiếu)'} không có (chỉ 1 hoặc 2).` };
    const len = t === 1 ? 3 : 2;
    if (p + len >= tok.length) return { ok: false, error: `Thao tác ${k + 1} thiếu số.` };
    const l = Number(tok[p + 1]);
    const r = Number(tok[p + 2]);
    const x = t === 1 ? Number(tok[p + 3]) : 0;
    if (!(1 <= l && l <= r && r <= n)) return { ok: false, error: `Thao tác ${k + 1}: cần 1 ≤ l ≤ r ≤ ${n}.` };
    if (Math.abs(x) > 1e4) return { ok: false, error: `Thao tác ${k + 1}: x phải trong [−10^4, 10^4].` };
    ops.push({ t, l, r, x });
    p += 1 + len;
  }
  if (p !== tok.length) return { ok: false, error: `Dư ${tok.length - p} số sau ${q} thao tác.` };
  if (!ops.some((o) => o.t === 2)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { a, ops } };
}

export function* traceF16(input: F16Input): Generator<Step<F16State>, string, void> {
  if (input.a.length > LIMIT_N || input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'hoi',
      state: { n: 0, sum: [], lz: [], ops: [], cur: 0, out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF16: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '6 5\n1 2 3 4 5 6\n1 2 5 10\n2 1 6\n1 1 3 -1\n2 3 4\n2 6 6' },
  { label: 'Nợ chồng nợ', kind: 'thuong', text: '8 4\n0 0 0 0 0 0 0 0\n1 1 8 1\n1 1 4 2\n1 3 6 5\n2 2 7' },
  { label: 'Một phần tử', kind: 'bien', text: '1 3\n5\n1 1 1 3\n1 1 1 -10\n2 1 1' },
  { label: 'Cộng cả dãy, hỏi một ô', kind: 'bien', text: '7 3\n3 1 4 1 5 9 2\n1 1 7 4\n2 5 5\n2 1 7' },
  { label: 'Đoạn lệch, n = 10', kind: 'xau-nhat', text: '10 3\n1 2 3 4 5 6 7 8 9 10\n1 2 9 3\n2 3 8\n2 1 10' },
];

export const coreF16: SimCore<F16Input, F16State> = {
  inputHelp: 'Dòng đầu n q (≤ 5·10^4); dòng hai n số; mỗi dòng sau "1 l r x" (cộng x vào đoạn) hoặc "2 l r" (hỏi tổng). Có ít nhất một câu hỏi. Hình được vẽ khi n ≤ 10 và q ≤ 5.',
  parse: parseF16,
  presets: presetsF16,
  random: () => {
    const n = randInt(5, 10);
    const q = randInt(3, 5);
    const a = Array.from({ length: n }, () => randInt(0, 9));
    const ops = Array.from({ length: q }, (_, k) => {
      const [l, r] = [randInt(1, n), randInt(1, n)].sort((x, y) => x - y);
      return k < q - 1 && randInt(0, 2) ? `1 ${l} ${r} ${randInt(-3, 5)}` : `2 ${l} ${r}`;
    });
    return `${n} ${q}\n${a.join(' ')}\n${ops.join('\n')}`;
  },
  trace: traceF16,
};

/** Giải trọn bài BACTHANG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF16(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
