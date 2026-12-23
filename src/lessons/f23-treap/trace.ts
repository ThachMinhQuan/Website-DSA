// F23: Treap (khoá + độ ưu tiên), thêm/xoá bằng tách–ghép, tìm nhỏ thứ k theo cỡ cây con.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F23Op {
  t: number;
  x: number;
}

export interface F23Input {
  ops: F23Op[];
}

export interface F23State {
  key: number[];
  pri: number[];
  L: number[];
  R: number[];
  sz: number[];
  /** các mảnh cây đang có, xếp theo khoá tăng dần */
  pieces: number[];
  ops: F23Op[];
  cur: number;
  out: number[];
}

export const LIMIT_Q = 10;
export const LIMIT_X = 99;

const DUMMY = { anchor: '', state: null as unknown as F23State, marks: [], vars: {}, counters: {}, message: '' } as Step<F23State>;

function* run(input: F23Input, record: boolean): Generator<Step<F23State>, string, void> {
  const { ops } = input;
  const key = [0];
  const pri = [0];
  const L = [0];
  const R = [0];
  const sz = [0];
  const out: number[] = [];
  let pieces: number[] = [];
  let cur = 0;
  let seed = 12345;
  let askedSplit = false;
  let askedK = false;
  const counters = { compare: 0, visit: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F23State>> = {}): Step<F23State> =>
    record
      ? { anchor, state: { key: [...key], pri: [...pri], L: [...L], R: [...R], sz: [...sz], pieces: pieces.filter((p) => p), ops, cur, out: [...out] }, marks, vars, counters: { ...counters }, message, ...extra }
      : DUMMY;
  const newNode = (x: number) => {
    seed = (seed * 48271) % 2147483647;
    key.push(x);
    pri.push(1 + (seed % 99));
    L.push(0);
    R.push(0);
    sz.push(1);
    return key.length - 1;
  };
  const upd = (t: number) => {
    sz[t] = 1 + sz[L[t]] + sz[R[t]];
  };
  const subtree = (t: number, acc: number[] = []) => {
    if (t) {
      acc.push(t);
      subtree(L[t], acc);
      subtree(R[t], acc);
    }
    return acc;
  };
  let sideA: number[] = [];
  let sideB: number[] = [];
  const sideMarks = (): Mark[] => [...sideA.map((u) => ({ target: `v:${u}`, role: 'so-sanh' as const })), ...sideB.map((u) => ({ target: `v:${u}`, role: 'dang-xet' as const }))];

  function* split(t: number, x: number): Generator<Step<F23State>, [number, number], void> {
    if (!t) return [0, 0];
    counters.compare++;
    const left = key[t] < x;
    if (left) sideA.push(...[t, ...subtree(L[t])]);
    else sideB.push(...[t, ...subtree(R[t])]);
    if (record) {
      let extra: Partial<Step<F23State>> = {};
      if (!askedSplit) {
        askedSplit = true;
        extra = {
          ask: {
            prompt: `Tách theo x = ${x}. Nút có khoá ${key[t]} thuộc phần nào?`,
            ...choices(left ? 'phần trái (khoá < x)' : 'phần phải (khoá ≥ x)', [left ? 'phần phải (khoá ≥ x)' : 'phần trái (khoá < x)']),
            explain: `${key[t]} ${left ? '<' : '≥'} ${x}. Theo tính chất cây tìm kiếm, cả cây con ${left ? 'trái' : 'phải'} của nó cũng đi cùng; chỉ cần tách tiếp cây con ${left ? 'phải' : 'trái'}.`,
          },
        };
      }
      yield mk(
        left ? 'tach-phai' : 'tach-trai',
        left
          ? `Tách theo ${x}: ${key[t]} < ${x} → nút ${key[t]} và cả cây con trái của nó thuộc phần trái (vàng). Tách tiếp cây con phải.`
          : `Tách theo ${x}: ${key[t]} ≥ ${x} → nút ${key[t]} và cả cây con phải của nó thuộc phần phải (xanh). Tách tiếp cây con trái.`,
        sideMarks(),
        { 'khoá': key[t], x },
        extra,
      );
    }
    if (left) {
      const [a, b] = yield* split(R[t], x);
      R[t] = a;
      upd(t);
      return [t, b];
    }
    const [a, b] = yield* split(L[t], x);
    L[t] = b;
    upd(t);
    return [a, t];
  }

  function* merge(a: number, b: number): Generator<Step<F23State>, number, void> {
    if (!a || !b) return a || b;
    counters.compare++;
    const takeA = pri[a] > pri[b];
    if (record)
      yield mk(
        takeA ? 'ghep-a' : 'ghep-b',
        takeA
          ? `Ghép: ưu tiên ${key[a]} (${pri[a]}) > ${key[b]} (${pri[b]}) → ${key[a]} làm gốc; ghép tiếp cây con phải của ${key[a]} với cây chứa ${key[b]}.`
          : `Ghép: ưu tiên ${key[a]} (${pri[a]}) ≤ ${key[b]} (${pri[b]}) → ${key[b]} làm gốc; ghép cây chứa ${key[a]} với cây con trái của ${key[b]}.`,
        [
          { target: `v:${a}`, role: takeA ? 'ket-qua' : 'so-sanh' },
          { target: `v:${b}`, role: takeA ? 'so-sanh' : 'ket-qua' },
        ],
        { 'ưu tiên trái': pri[a], 'ưu tiên phải': pri[b] },
      );
    if (takeA) {
      R[a] = yield* merge(R[a], b);
      upd(a);
      return a;
    }
    L[b] = yield* merge(a, L[b]);
    upd(b);
    return b;
  }

  let root = 0;
  for (cur = 0; cur < ops.length; cur++) {
    const { t, x } = ops[cur];
    pieces = [root];
    sideA = [];
    sideB = [];
    if (t === 1) {
      const [a, b] = yield* split(root, x);
      pieces = [a, b];
      sideA = [];
      sideB = [];
      if (record) yield mk('chen-tach', `Đã tách: bên trái các khoá < ${x}, bên phải các khoá ≥ ${x}. Nút mới ${x} sẽ chen vào giữa.`, [...subtree(a).map((u) => ({ target: `v:${u}`, role: 'so-sanh' as const })), ...subtree(b).map((u) => ({ target: `v:${u}`, role: 'dang-xet' as const }))], { x });
      const nn = newNode(x);
      pieces = [a, nn, b];
      const an = yield* merge(a, nn);
      pieces = [an, b];
      root = yield* merge(an, b);
      pieces = [root];
      if (record) yield mk('chen-ghep', `Đã thêm ${x} (ưu tiên ${pri[nn]}). Cây có ${sz[root]} nút.`, [{ target: `v:${nn}`, role: 'ket-qua' }], { 'cỡ': sz[root] });
    } else if (t === 2) {
      const [a, b] = yield* split(root, x);
      pieces = [a, b];
      sideA = [];
      sideB = [];
      const [m, c] = yield* split(b, x + 1);
      pieces = [a, m, c];
      sideA = [];
      sideB = [];
      if (record) yield mk('xoa-tach', m ? `Tách hai lần: ở giữa là các khoá đúng bằng ${x} (${sz[m]} nút).` : `Tách hai lần: phần giữa rỗng, không có khoá ${x} để xoá.`, subtree(m).map((u) => ({ target: `v:${u}`, role: 'loai' as const })), { x, 'số bằng x': sz[m] });
      let mm = m;
      if (m) {
        pieces = [a, L[m], R[m], c];
        if (record) yield mk('xoa-bo', `Bỏ nút gốc ${key[m]} của phần giữa; ghép hai cây con của nó lại.`, [], { 'bỏ': key[m] });
        mm = yield* merge(L[m], R[m]);
      }
      pieces = [a, mm, c];
      const mc = yield* merge(mm, c);
      pieces = [a, mc];
      root = yield* merge(a, mc);
      pieces = [root];
      if (record) yield mk('xoa-ghep', `Ghép lại thành một cây: còn ${sz[root]} nút.`, [], { 'cỡ': sz[root] });
    } else {
      let k = x;
      if (k > sz[root]) {
        out.push(-1);
        if (record) yield mk('thieu', `Hỏi nhỏ thứ ${k}: cây chỉ có ${sz[root]} nút, in -1.`, [], { k, 'đáp án': -1 });
        continue;
      }
      let u = root;
      const seen: number[] = [];
      for (;;) {
        counters.visit++;
        seen.push(u);
        const ls = sz[L[u]];
        let extra: Partial<Step<F23State>> = {};
        const where = k <= ls ? 'sang trái' : k === ls + 1 ? 'chính là nút này' : 'sang phải';
        if (record && !askedK) {
          askedK = true;
          extra = {
            ask: {
              prompt: `Đang ở nút ${key[u]}, cây con trái có ${ls} nút, cần nhỏ thứ ${k} trong cây con này. Đi đâu?`,
              ...choices(where, ['sang trái', 'chính là nút này', 'sang phải'].filter((w) => w !== where)),
              explain: `So k = ${k} với cỡ cây con trái ${ls}: nhỏ hơn hoặc bằng thì sang trái; bằng ${ls} + 1 là nút này; lớn hơn thì sang phải với k mới = k − ${ls + 1}.`,
            },
          };
        }
        const marks = seen.map((s) => ({ target: `v:${s}`, role: 'so-sanh' as const }));
        if (k === ls + 1) {
          out.push(key[u]);
          if (record) yield mk('thu-k', `k = ${k} = ${ls} + 1 → nút ${key[u]} là đáp án.`, [...marks, { target: `v:${u}`, role: 'ket-qua' }], { k, 'cỡ trái': ls, 'đáp án': key[u] }, extra);
          break;
        }
        if (k <= ls) {
          if (record) yield mk('di-trai', `Nút ${key[u]}: cây con trái có ${ls} nút ≥ k = ${k} → sang trái.`, [...marks, { target: `v:${u}`, role: 'dang-xet' }], { k, 'cỡ trái': ls }, extra);
          u = L[u];
        } else {
          if (record) yield mk('di-phai', `Nút ${key[u]}: k = ${k} > ${ls} + 1 → bỏ qua ${ls + 1} nút (cây trái và nút này), k = ${k - ls - 1}, sang phải.`, [...marks, { target: `v:${u}`, role: 'dang-xet' }], { k: k - ls - 1, 'cỡ trái': ls }, extra);
          k -= ls + 1;
          u = R[u];
        }
      }
    }
  }
  pieces = [root];
  return out.join('\n');
}

export function parseF23(text: string): ParseResult<F23Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  const q = Number(tok[0]);
  if (!Number.isInteger(q) || q < 1 || q > 50000) return { ok: false, error: `q = ${tok[0]}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length !== 1 + 2 * q) return { ok: false, error: `Cần đúng ${q} thao tác, mỗi thao tác hai số "t x".` };
  const ops: F23Op[] = [];
  for (let k = 0; k < q; k++) {
    const t = Number(tok[1 + 2 * k]);
    const x = Number(tok[2 + 2 * k]);
    if (t !== 1 && t !== 2 && t !== 3) return { ok: false, error: `Thao tác ${k + 1}: loại ${tok[1 + 2 * k]} không có (chỉ 1, 2, 3).` };
    if (!Number.isInteger(x) || x < (t === 3 ? 1 : 0) || x > 1e9) return { ok: false, error: `Thao tác ${k + 1}: ${t === 3 ? 'k phải trong [1, 10^9]' : 'điểm phải trong [0, 10^9]'}.` };
    ops.push({ t, x });
  }
  if (!ops.some((o) => o.t === 3)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi loại 3.' };
  return { ok: true, value: { ops } };
}

export function* traceF23(input: F23Input): Generator<Step<F23State>, string, void> {
  if (input.ops.length > LIMIT_Q || input.ops.some((o) => o.x > LIMIT_X)) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'thu-k',
      state: { key: [], pri: [], L: [], R: [], sz: [], pieces: [], ops: [], cur: 0, out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi q ≤ ${LIMIT_Q} và mọi số ≤ ${LIMIT_X}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF23: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '9\n1 50\n1 20\n1 80\n1 35\n3 2\n2 20\n3 2\n1 35\n3 3' },
  { label: 'Thêm rồi hỏi từng hạng', kind: 'thuong', text: '9\n1 40\n1 10\n1 70\n1 25\n1 55\n1 90\n3 1\n3 4\n3 6' },
  { label: 'Xoá khoá không có', kind: 'bien', text: '5\n1 7\n2 9\n3 1\n2 7\n3 1' },
  { label: 'Khoá trùng nhau', kind: 'bien', text: '6\n1 5\n1 5\n1 5\n2 5\n3 2\n3 3' },
  { label: 'Thêm theo thứ tăng dần', kind: 'xau-nhat', text: '9\n1 10\n1 20\n1 30\n1 40\n1 50\n1 60\n1 70\n1 80\n3 5' },
];

export const coreF23: SimCore<F23Input, F23State> = {
  inputHelp: 'Dòng đầu q (≤ 5·10^4). Mỗi thao tác "t x": 1 thêm điểm x; 2 xoá một lần xuất hiện của x (nếu có); 3 in điểm nhỏ thứ x (hoặc -1 nếu chưa đủ x điểm). 0 ≤ điểm ≤ 10^9. Hình được vẽ khi q ≤ 10 và mọi số ≤ 99.',
  parse: parseF23,
  presets: presetsF23,
  random: () => {
    const lines: string[] = [];
    let cnt = 0;
    const q = randInt(6, 10);
    for (let k = 0; k < q; k++) {
      const r = Math.random();
      if (k === q - 1 || r < 0.2) lines.push(`3 ${randInt(1, cnt + 1)}`);
      else if (r < 0.8 || !cnt) {
        lines.push(`1 ${randInt(1, 99)}`);
        cnt++;
      } else lines.push(`2 ${randInt(1, 99)}`);
    }
    return `${q}\n${lines.join('\n')}`;
  },
  trace: traceF23,
};

/** Giải trọn bài XEPHANG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF23(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
