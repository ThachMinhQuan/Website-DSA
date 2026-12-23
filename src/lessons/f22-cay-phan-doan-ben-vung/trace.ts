// F22: cây phân đoạn bền vững, gán điểm tạo phiên bản mới, hỏi tổng đoạn trên phiên bản bất kỳ.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F22Op {
  t: number;
  v: number;
  a: number;
  b: number;
}

export interface F22Input {
  n: number;
  arr: number[];
  ops: F22Op[];
}

export interface F22State {
  n: number;
  L: number[];
  R: number[];
  S: number[];
  roots: number[];
  /** giá trị mảng của từng phiên bản (để vẽ bảng) */
  vers: number[][];
  oldRoot: number;
  oldVer: number;
  newRoot: number;
  /** các nút vừa tạo trong lần sửa hiện tại */
  fresh: number[];
  /** ô cần tô trong bảng phiên bản: [phiên bản, l, r] */
  cells: [number, number, number] | null;
  ops: F22Op[];
  cur: number;
  out: number[];
}

export const LIMIT_N = 8;
export const LIMIT_Q = 8;
export const LIMIT_V = 999;

const DUMMY = { anchor: '', state: null as unknown as F22State, marks: [], vars: {}, counters: {}, message: '' } as Step<F22State>;

function* run(input: F22Input, record: boolean): Generator<Step<F22State>, string, void> {
  const { n, arr, ops } = input;
  const L: number[] = [];
  const R: number[] = [];
  const S: number[] = [];
  const vers: number[][] = [arr.slice()];
  const out: number[] = [];
  let cur = -1;
  let oldRoot = -1;
  let oldVer = 0;
  let newRoot = -1;
  let fresh: number[] = [];
  let cells: [number, number, number] | null = null;
  let asked = false;
  const counters = { visit: 0, assign: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F22State>> = {}): Step<F22State> =>
    record
      ? {
          anchor,
          state: { n, L: [...L], R: [...R], S: [...S], roots: [...roots], vers: vers.map((v) => [...v]), oldRoot, oldVer, newRoot, fresh: [...fresh], cells, ops, cur, out: [...out] },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  const build = (lo: number, hi: number): number => {
    const u = S.length;
    L.push(0);
    R.push(0);
    S.push(arr[lo - 1]);
    counters.assign++;
    if (lo === hi) return u;
    const mid = (lo + hi) >> 1;
    const l = build(lo, mid);
    const r = build(mid + 1, hi);
    L[u] = l;
    R[u] = r;
    S[u] = S[l] + S[r];
    return u;
  };
  const roots: number[] = [build(1, n)];
  oldRoot = roots[0];
  if (record) yield mk('xay', `Dựng phiên bản 0 như cây phân đoạn thường: ${S.length} nút, mỗi nút ghi tổng đoạn của nó.`, [], { 'số nút': S.length });

  function* prefix(u: number, r: number, tag: string): Generator<Step<F22State>, number, void> {
    if (r <= 0) return 0;
    let s = 0;
    let lo = 1;
    let hi = n;
    const seen: number[] = [];
    for (;;) {
      counters.visit++;
      seen.push(u);
      if (r >= hi) {
        if (record) yield mk('tron', `${tag}: đoạn [${lo}, ${hi}] nằm trọn trong [1, ${r}] → cộng ${S[u]}; tổng tiền tố = ${s + S[u]}.`, [...seen.map((x) => ({ target: `v:${x}`, role: 'so-sanh' as const })), { target: `v:${u}`, role: 'ket-qua' }], { r, s: s + S[u] });
        return s + S[u];
      }
      const mid = (lo + hi) >> 1;
      if (r <= mid) {
        u = L[u];
        hi = mid;
      } else {
        s += S[L[u]];
        if (record) yield mk('cong-trai', `${tag}: ${r} > ${mid} → cả nửa trái [${lo}, ${mid}] thuộc tiền tố, cộng ${S[L[u]]} (s = ${s}), đi sang phải.`, [...seen.map((x) => ({ target: `v:${x}`, role: 'so-sanh' as const })), { target: `v:${L[u]}`, role: 'ket-qua' }], { r, s });
        u = R[u];
        lo = mid + 1;
      }
    }
  }

  for (cur = 0; cur < ops.length; cur++) {
    const { t, v, a, b } = ops[cur];
    oldRoot = roots[v];
    oldVer = v;
    newRoot = -1;
    fresh = [];
    if (t === 2) {
      cells = [v, a, b];
      const pr = yield* prefix(roots[v], b, `Tiền tố ${b} (bản ${v})`);
      const pl = yield* prefix(roots[v], a - 1, `Tiền tố ${a - 1} (bản ${v})`);
      out.push(pr - pl);
      if (record) yield mk('hoi', `Tổng [${a}, ${b}] của phiên bản ${v} = ${pr} − ${pl} = ${pr - pl}.`, [], { 'đáp án': pr - pl });
      continue;
    }
    cells = [v, a, a];
    let u = roots[v];
    let lo = 1;
    let hi = n;
    const path: number[] = [];
    const dir: boolean[] = [];
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      path.push(u);
      dir.push(a > mid);
      counters.visit++;
      if (record) yield mk('cu', `Sửa a[${a}] từ phiên bản ${v}: nút #${u} quản [${lo}, ${hi}], ${a} ${a > mid ? '>' : '≤'} ${mid} → đi ${a > mid ? 'phải' : 'trái'}.`, path.map((x) => ({ target: `v:${x}`, role: 'dang-xet' as const })), { 'nút': `#${u}`, 'đoạn': `[${lo}, ${hi}]` });
      u = a > mid ? R[u] : L[u];
      if (a > mid) lo = mid + 1;
      else hi = mid;
    }
    path.push(u);
    const delta = b - S[u];
    if (record) {
      let extra: Partial<Step<F22State>> = {};
      if (!asked) {
        asked = true;
        const total = 2 * n - 1;
        const wrong = [...new Set([String(total), String(path.length + 1), String(n)])].filter((w) => w !== String(path.length));
        extra = {
          ask: {
            prompt: `Phiên bản mới khác phiên bản ${v} đúng một ô. Cần tạo bao nhiêu nút mới?`,
            ...choices(String(path.length), wrong.slice(0, 2)),
            explain: `Chỉ các nút trên đường gốc → lá ${a} có tổng thay đổi: ${path.length} nút. ${total - path.length} nút còn lại dùng chung với phiên bản ${v}.`,
          },
        };
      }
      yield mk('lech', `Lá #${u} đang là ${S[u]}, cần thành ${b}: mọi nút trên đường đi đều đổi tổng một lượng ${delta >= 0 ? '+' : ''}${delta}.`, path.map((x) => ({ target: `v:${x}`, role: 'dang-xet' as const })), { 'chênh': delta }, extra);
    }
    const base = S.length;
    for (let k = 0; k < path.length; k++) {
      const old = path[k];
      const w = S.length;
      L.push(L[old]);
      R.push(R[old]);
      S.push(S[old] + delta);
      counters.assign++;
      fresh.push(w);
      if (k > 0) {
        if (dir[k - 1]) R[w - 1] = w;
        else L[w - 1] = w;
      }
      newRoot = base;
      if (record)
        yield mk(
          k ? 'noi' : 'sao',
          k
            ? `Sao #${old} thành #${w} (tổng ${S[w]}), rồi trỏ con ${dir[k - 1] ? 'phải' : 'trái'} của #${w - 1} sang #${w}. Con còn lại vẫn là nút cũ, dùng chung.`
            : `Sao gốc #${old} thành gốc mới #${w}: giữ nguyên hai con cũ, tổng = ${S[old]} ${delta >= 0 ? '+' : '−'} ${Math.abs(delta)} = ${S[w]}.`,
          [{ target: `v:${old}`, role: 'dang-xet' }, { target: `v:${w}`, role: 'ket-qua' }],
          { 'nút mới': `#${w}`, 'tổng': S[w] },
        );
    }
    roots.push(base);
    const nv = vers[v].slice();
    nv[a - 1] = b;
    vers.push(nv);
    cells = [vers.length - 1, a, a];
    if (record) yield mk('ban-moi', `Phiên bản ${roots.length - 1} có gốc #${base}: tạo ${path.length} nút mới, dùng lại ${2 * n - 1 - path.length} nút của phiên bản ${v}.`, [], { 'phiên bản': roots.length - 1, 'gốc': `#${base}` });
  }
  cells = null;
  return out.join('\n');
}

export function parseF22(text: string): ParseResult<F22Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n, q.' };
  const n = Number(tok[0]);
  const q = Number(tok[1]);
  if (!Number.isInteger(n) || n < 1 || n > 50000) return { ok: false, error: `n = ${tok[0]}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (!Number.isInteger(q) || q < 1 || q > 50000) return { ok: false, error: `q = ${tok[1]}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length !== 2 + n + 4 * q) return { ok: false, error: `Cần ${n} số của mảng và ${q} thao tác, mỗi thao tác 4 số.` };
  const big = (x: number) => !Number.isInteger(x) || Math.abs(x) > 1e9;
  const arr = tok.slice(2, 2 + n).map(Number);
  if (arr.some(big)) return { ok: false, error: 'Giá trị mảng phải là số nguyên với |a[i]| ≤ 10^9.' };
  const ops: F22Op[] = [];
  let versions = 1;
  for (let k = 0; k < q; k++) {
    const [t, v, a, b] = tok.slice(2 + n + 4 * k, 6 + n + 4 * k).map(Number);
    if (t !== 1 && t !== 2) return { ok: false, error: `Thao tác ${k + 1}: loại ${t} không có (chỉ 1 hoặc 2).` };
    if (!Number.isInteger(v) || v < 0 || v >= versions) return { ok: false, error: `Thao tác ${k + 1}: phiên bản ${v} chưa có (hiện có 0..${versions - 1}).` };
    if (!Number.isInteger(a) || a < 1 || a > n) return { ok: false, error: `Thao tác ${k + 1}: vị trí ${a} phải trong [1, ${n}].` };
    if (t === 1) {
      if (big(b)) return { ok: false, error: `Thao tác ${k + 1}: giá trị mới phải là số nguyên với |x| ≤ 10^9.` };
      versions++;
    } else if (!Number.isInteger(b) || b < a || b > n) return { ok: false, error: `Thao tác ${k + 1}: cần ${a} ≤ r ≤ ${n}.` };
    ops.push({ t, v, a, b });
  }
  if (!ops.some((o) => o.t === 2)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { n, arr, ops } };
}

export function* traceF22(input: F22Input): Generator<Step<F22State>, string, void> {
  const tooBig = input.arr.some((x) => Math.abs(x) > LIMIT_V) || input.ops.some((o) => o.t === 1 && Math.abs(o.b) > LIMIT_V);
  if (input.n > LIMIT_N || input.ops.length > LIMIT_Q || tooBig) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'hoi',
      state: { n: 0, L: [], R: [], S: [], roots: [], vers: [], oldRoot: -1, oldVer: 0, newRoot: -1, fresh: [], cells: null, ops: [], cur: 0, out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N}, q ≤ ${LIMIT_Q} và mọi giá trị trong [−${LIMIT_V}, ${LIMIT_V}]. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF22: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '5 6\n3 1 4 1 5\n2 0 2 4\n1 0 3 10\n2 1 2 4\n1 0 1 0\n2 2 1 5\n2 1 1 5' },
  { label: 'Rẽ nhánh từ bản cũ', kind: 'thuong', text: '4 6\n1 2 3 4\n1 0 2 20\n1 1 4 40\n1 0 4 -4\n2 2 1 4\n2 3 1 4\n2 0 1 4' },
  { label: 'Sửa cùng một ô nhiều lần', kind: 'bien', text: '3 5\n5 5 5\n1 0 2 7\n1 1 2 9\n1 2 2 5\n2 3 1 3\n2 2 2 2' },
  { label: 'Một phần tử', kind: 'bien', text: '1 3\n8\n1 0 1 -3\n2 1 1 1\n2 0 1 1' },
  { label: 'Tám phần tử, chuỗi phiên bản', kind: 'xau-nhat', text: '8 6\n1 1 1 1 1 1 1 1\n1 0 8 9\n1 1 1 9\n1 2 5 9\n2 3 1 8\n2 1 4 8\n2 0 1 8' },
];

export const coreF22: SimCore<F22Input, F22State> = {
  inputHelp: 'Dòng 1: n q (≤ 5·10^4). Dòng 2: n số a[i] (|a[i]| ≤ 10^9). Mỗi thao tác 4 số: "1 v i x" tạo phiên bản mới = bản v nhưng a[i] = x; "2 v l r" in tổng a[l..r] của bản v. Bản ban đầu là 0, bản mới đánh số tiếp. Hình được vẽ khi n ≤ 8, q ≤ 8, giá trị ≤ 999.',
  parse: parseF22,
  presets: presetsF22,
  random: () => {
    const n = randInt(4, 8);
    const arr = Array.from({ length: n }, () => randInt(-9, 20));
    const lines: string[] = [];
    let versions = 1;
    const q = randInt(4, 7);
    for (let k = 0; k < q; k++) {
      const v = randInt(0, versions - 1);
      if (k < q - 1 && randInt(0, 2) > 0) {
        lines.push(`1 ${v} ${randInt(1, n)} ${randInt(-9, 30)}`);
        versions++;
      } else {
        const l = randInt(1, n);
        lines.push(`2 ${v} ${l} ${randInt(l, n)}`);
      }
    }
    return `${n} ${q}\n${arr.join(' ')}\n${lines.join('\n')}`;
  },
  trace: traceF22,
};

/** Giải trọn bài SODIEM bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF22(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
