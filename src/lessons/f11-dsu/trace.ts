// F11: DSU (nén đường + nối theo cỡ) cho bài QUANDAO; chế độ "ngây thơ" để so sánh độ sâu cây.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F11Op {
  t: number;
  u: number;
  v: number;
}

export interface F11Input {
  n: number;
  ops: F11Op[];
}

export interface F11State {
  par: number[];
  sz: number[];
  ops: F11Op[];
  cur: number;
  out: string[];
  groups: number;
  biggest: number;
  /** Cạnh vừa đổi (con -> cha mới), để tô. */
  fresh: number[];
}

export const LIMIT_N = 12;
export const LIMIT_Q = 15;

const DUMMY = { anchor: '', state: null as unknown as F11State, marks: [], vars: {}, counters: {}, message: '' } as Step<F11State>;

function* run(input: F11Input, record: boolean, naive: boolean): Generator<Step<F11State>, string, void> {
  const { n, ops } = input;
  const par = Array.from({ length: n + 1 }, (_, i) => i);
  const sz = new Array<number>(n + 1).fill(1);
  let groups = n;
  let biggest = 1;
  const out: string[] = [];
  let cur = 0;
  let fresh: number[] = [];
  let asked = false;
  const counters = { visit: 0, assign: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F11State>> = {}): Step<F11State> =>
    record
      ? {
          anchor,
          state: { par: [...par], sz: [...sz], ops, cur, out: [...out], groups, biggest, fresh: [...fresh] },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  // find có ghi bước: trả về gốc
  function* find(u: number, who: string): Generator<Step<F11State>, number, void> {
    const path = [u];
    let r = u;
    while (par[r] !== r) {
      r = par[r];
      path.push(r);
      counters.visit++;
    }
    if (record) {
      fresh = [];
      yield mk(
        'len-goc',
        path.length === 1 ? `find(${u}): ${u} tự trỏ vào mình, là gốc.` : `find(${u}): đi lên ${path.join(' → ')}, gốc là ${r} (${path.length - 1} bước).`,
        [...path.slice(0, -1).map((p): Mark => ({ target: `v:${p}`, role: 'so-sanh' })), { target: `v:${r}`, role: 'dang-xet' }],
        { [who]: u, 'gốc': r, 'số bước': path.length - 1 },
      );
    }
    if (naive) return r;
    const moved = path.slice(0, -1).filter((p) => par[p] !== r);
    for (const p of path.slice(0, -1)) par[p] = r;
    counters.assign += moved.length;
    if (record && moved.length) {
      fresh = moved;
      yield mk('nen', `Nén đường: ${moved.join(', ')} giờ trỏ thẳng vào gốc ${r}. Lần sau tìm chỉ tốn 1 bước.`, [...moved.map((p): Mark => ({ target: `v:${p}`, role: 'ket-qua' })), { target: `v:${r}`, role: 'dang-xet' }], { [who]: u, 'gốc': r });
    }
    return r;
  }
  for (cur = 0; cur < ops.length; cur++) {
    const { t, u, v } = ops[cur];
    let a = yield* find(u, 'u');
    let b = yield* find(v, 'v');
    fresh = [];
    if (t === 1) {
      if (a === b) {
        if (record) yield mk('cung', `${u} và ${v} cùng gốc ${a}: đã cùng nhóm, không nối.`, [{ target: `v:${a}`, role: 'loai' }], { a, b });
        continue;
      }
      let extra: Partial<Step<F11State>> = {};
      if (naive) {
        // ngây thơ: luôn treo gốc của u dưới gốc của v
        [a, b] = [b, a];
      } else {
        if (record && !asked && sz[a] !== sz[b]) {
          asked = true;
          const big = sz[a] > sz[b] ? a : b;
          const small = big === a ? b : a;
          extra = {
            ask: {
              prompt: `Nối cây gốc ${a} (cỡ ${sz[a]}) với cây gốc ${b} (cỡ ${sz[b]}). Gốc nào làm cha?`,
              ...choices(String(big), [String(small), 'Gốc có số nhỏ hơn']),
              explain: `Treo cây nhỏ dưới cây lớn: chỉ ${sz[small]} nút của cây nhỏ sâu thêm 1, và mỗi lần một nút sâu thêm thì nhóm của nó ít nhất gấp đôi, nên độ sâu ≤ log2 n.`,
            },
          };
        }
        if (sz[a] < sz[b]) [a, b] = [b, a];
      }
      par[b] = a;
      sz[a] += sz[b];
      counters.assign++;
      groups--;
      biggest = Math.max(biggest, sz[a]);
      fresh = [b];
      if (record)
        yield mk(
          'noi',
          naive ? `Ngây thơ: treo gốc ${b} dưới gốc ${a}, không xét cỡ. Nhóm mới cỡ ${sz[a]}.` : `Treo gốc ${b} (cây nhỏ hơn hoặc bằng) dưới gốc ${a}. Nhóm mới cỡ ${sz[a]}, còn ${groups} nhóm.`,
          [{ target: `v:${b}`, role: 'ket-qua' }, { target: `v:${a}`, role: 'dang-xet' }],
          { a, b, 'cỡ': sz[a] },
          extra,
        );
    } else {
      out.push(a === b ? 'YES' : 'NO');
      if (record) yield mk('hoi', `Gốc ${a} ${a === b ? '=' : '≠'} gốc ${b}: in ${out[out.length - 1]}.`, [{ target: `v:${a}`, role: 'ket-qua' }, { target: `v:${b}`, role: 'ket-qua' }], { a, b });
    }
  }
  fresh = [];
  out.push(`${groups} ${biggest}`);
  if (record) yield mk('in-kq', `Còn ${groups} nhóm, nhóm lớn nhất có ${biggest} đảo.`, [], { 'số nhóm': groups, 'lớn nhất': biggest });
  return out.join('\n');
}

export function parseF11(text: string): ParseResult<F11Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n và q.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên dương.' };
  const n = Number(tok[0]);
  const q = Number(tok[1]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (q < 1 || q > 200000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 2·10^5.` };
  if (tok.length !== 3 * q + 2) return { ok: false, error: `Cần đúng ${q} thao tác, mỗi thao tác ba số "t u v".` };
  const ops: F11Op[] = [];
  for (let k = 0; k < q; k++) {
    const t = Number(tok[2 + 3 * k]);
    const u = Number(tok[3 + 3 * k]);
    const v = Number(tok[4 + 3 * k]);
    if (t < 1 || t > 2) return { ok: false, error: `Thao tác ${k + 1}: loại ${t} không có (chỉ 1 hoặc 2).` };
    if (u < 1 || u > n || v < 1 || v > n) return { ok: false, error: `Thao tác ${k + 1}: đảo phải trong [1, ${n}].` };
    ops.push({ t, u, v });
  }
  return { ok: true, value: { n, ops } };
}

export function* traceF11(input: F11Input, opts: Record<string, string> = {}): Generator<Step<F11State>, string, void> {
  if (input.n > LIMIT_N || input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false, false));
    yield {
      anchor: 'in-kq',
      state: { par: [], sz: [], ops: [], cur: 0, out: [], groups: 0, biggest: 0, fresh: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true, opts.mode === 'ngay-tho');
}

const toText = (n: number, ops: [number, number, number][]) => `${n} ${ops.length}\n${ops.map((o) => o.join(' ')).join('\n')}`;

const chain = toText(8, [
  [1, 1, 2],
  [1, 1, 3],
  [1, 1, 4],
  [1, 1, 5],
  [1, 1, 6],
  [1, 1, 7],
  [1, 1, 8],
  [2, 1, 8],
  [2, 1, 8],
]);

export const presetsF11: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '5 7\n2 1 2\n1 1 2\n1 3 4\n2 2 1\n1 2 4\n2 1 3\n2 5 1' },
  {
    label: 'Gộp nhiều nhóm',
    kind: 'thuong',
    text: toText(10, [
      [1, 1, 2],
      [1, 3, 4],
      [1, 5, 6],
      [1, 7, 8],
      [1, 2, 4],
      [1, 6, 8],
      [1, 4, 8],
      [2, 1, 7],
      [2, 9, 10],
      [1, 9, 1],
      [2, 3, 9],
    ]),
  },
  { label: 'Một đảo', kind: 'bien', text: '1 2\n2 1 1\n1 1 1' },
  { label: 'Nối dây, ngây thơ', kind: 'xau-nhat', text: chain, options: { mode: 'ngay-tho' } },
  { label: 'Nối dây, có cải tiến', kind: 'xau-nhat', text: chain, options: { mode: 'tot' } },
];

export const coreF11: SimCore<F11Input, F11State> = {
  inputHelp: 'Dòng đầu n q (≤ 2·10^5); mỗi dòng sau "t u v": 1 nối nhóm của u và v, 2 hỏi u và v có cùng nhóm. Hình được vẽ khi n ≤ 12 và q ≤ 15.',
  parse: parseF11,
  presets: presetsF11,
  options: [
    {
      id: 'mode',
      label: 'Cách cài',
      choices: [
        { value: 'tot', label: 'Nén đường + nối theo cỡ' },
        { value: 'ngay-tho', label: 'Ngây thơ (không nén, nối tuỳ ý)' },
      ],
    },
  ],
  random: () => {
    const n = randInt(6, 10);
    const q = randInt(8, 12);
    const ops: [number, number, number][] = [];
    for (let k = 0; k < q; k++) ops.push([k < q - 3 ? 1 : 2, randInt(1, n), randInt(1, n)]);
    return toText(n, ops);
  },
  trace: traceF11,
};

/** Giải trọn bài QUANDAO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF11(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false, false))}\n`;
}
