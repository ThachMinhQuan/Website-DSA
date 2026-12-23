// K12: giao nửa mặt phẳng bằng sắp theo góc + hàng đợi hai đầu. Đỉnh giao (X/D, Y/D) có |X| tới 2,4·10^13
// và phép thử "nằm bên trái" tới 1,3·10^18, vượt 2^53, nên hai hàm inter/inside dùng BigInt.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Pt = [number, number];

export interface HP {
  ax: number;
  ay: number;
  dx: number;
  dy: number;
  id: number;
}

export interface K12Input {
  n: number;
  L: number;
  hp: HP[];
}

export interface K12State {
  L: number;
  n: number;
  hp: HP[];
  order: number[];
  dq: number[];
  cur: number;
  vtx: Pt | null;
  vtxOk: boolean;
  region: Pt[];
  done: boolean;
  phase: 'sap-xep' | 'bo-cuoi' | 'bo-dau' | 'them' | 'don' | 'in' | 'none';
}

export const LIMIT = 10;

export function parseK12(text: string): ParseResult<K12Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng 1 cần hai số n và L.' };
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const [n, L] = v;
  if (n < 1 || n > 10000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^4.` };
  if (L < 1 || L > 10000) return { ok: false, error: `L = ${L}: đề cho 1 ≤ L ≤ 10^4.` };
  if (v.length !== 2 + 4 * n) return { ok: false, error: `Cần ${n} đường (${4 * n} số), đang có ${v.length - 2} số.` };
  const hp: HP[] = [];
  for (let i = 0; i < n; i++) {
    const [x1, y1, x2, y2] = v.slice(2 + 4 * i, 6 + 4 * i);
    if ([x1, y1, x2, y2].some((t) => Math.abs(t) > L)) return { ok: false, error: `Đường ${i + 1} có toạ độ vượt bản đồ: đề cho |toạ độ| ≤ L = ${L}.` };
    if (x1 === x2 && y1 === y2) return { ok: false, error: `Đường ${i + 1}: hai điểm (${x1}, ${y1}) trùng nhau, không xác định được đường thẳng.` };
    hp.push({ ax: x1, ay: y1, dx: x2 - x1, dy: y2 - y1, id: i + 1 });
  }
  return { ok: true, value: { n, L, hp } };
}

const cr = (ax: number, ay: number, bx: number, by: number) => ax * by - ay * bx;
const half = (h: HP) => (h.dy < 0 || (h.dy === 0 && h.dx < 0) ? 1 : 0);

function before(a: HP, b: HP) {
  if (half(a) !== half(b)) return half(a) - half(b);
  const c = cr(a.dx, a.dy, b.dx, b.dy);
  if (c !== 0) return c > 0 ? -1 : 1;
  const r = cr(b.dx, b.dy, a.ax - b.ax, a.ay - b.ay);
  if (r !== 0) return r > 0 ? -1 : 1;
  return a.id - b.id;
}

interface Q {
  X: bigint;
  Y: bigint;
  D: bigint;
}

function inter(a: HP, b: HP): Q {
  const den = BigInt(cr(a.dx, a.dy, b.dx, b.dy));
  const num = BigInt(cr(b.ax - a.ax, b.ay - a.ay, b.dx, b.dy));
  let X = BigInt(a.ax) * den + BigInt(a.dx) * num;
  let Y = BigInt(a.ay) * den + BigInt(a.dy) * num;
  let D = den;
  if (D < 0n) [X, Y, D] = [-X, -Y, -D];
  return { X, Y, D };
}

const inside = (h: HP, q: Q) => BigInt(h.dx) * (q.Y - BigInt(h.ay) * q.D) - BigInt(h.dy) * (q.X - BigInt(h.ax) * q.D) > 0n;
const toPt = (q: Q): Pt => [Number(q.X) / Number(q.D), Number(q.Y) / Number(q.D)];
const fmt = (v: number) => String(+v.toFixed(2));
const nmQ = (q: Q) => {
  const [x, y] = toPt(q);
  return `(${fmt(x)}, ${fmt(y)})`;
};

/** Cắt đa giác (số thực) bằng nửa mặt phẳng bên trái h, chỉ để vẽ. */
export function clip(poly: Pt[], h: HP): Pt[] {
  const side = (p: Pt) => h.dx * (p[1] - h.ay) - h.dy * (p[0] - h.ax);
  const out: Pt[] = [];
  for (let k = 0; k < poly.length; k++) {
    const p = poly[k];
    const q = poly[(k + 1) % poly.length];
    const sp = side(p);
    const sq = side(q);
    if (sp >= 0) out.push(p);
    if ((sp > 0 && sq < 0) || (sp < 0 && sq > 0)) {
      const t = sp / (sp - sq);
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  }
  return out;
}

function* run(input: K12Input, record: boolean): Generator<Step<K12State>, string, void> {
  const { n, L } = input;
  const all: HP[] = [
    ...input.hp,
    { ax: L, ay: -L, dx: 0, dy: 2 * L, id: n + 1 },
    { ax: L, ay: L, dx: -2 * L, dy: 0, id: n + 2 },
    { ax: -L, ay: L, dx: 0, dy: -2 * L, id: n + 3 },
    { ax: -L, ay: -L, dx: 2 * L, dy: 0, id: n + 4 },
  ];
  const h = [...all].sort(before);
  const u: HP[] = [];
  const skipped: number[] = [];
  for (const x of h) {
    const last = u[u.length - 1];
    if (!last || half(last) !== half(x) || cr(last.dx, last.dy, x.dx, x.dy) !== 0) u.push(x);
    else skipped.push(x.id);
  }
  const dq: HP[] = new Array(u.length);
  let f = 0;
  let b = 0;
  const counters = { compare: 0 };
  let asked = false;
  let region: Pt[] = [
    [L, -L],
    [L, L],
    [-L, L],
    [-L, -L],
  ];
  const ids = (lo: number, hi: number) => dq.slice(lo, hi).map((x) => x.id);
  const mk = (anchor: string, message: string, cur: number, vtx: Q | null, vtxOk: boolean, vars: Record<string, string | number>, extra: Partial<Step<K12State>> = {}): Step<K12State> => ({
    anchor,
    state: { L, n, hp: all, order: h.map((x) => x.id), dq: ids(f, b), cur, vtx: vtx ? toPt(vtx) : null, vtxOk, region, done: anchor === 'in', phase: anchor as K12State['phase'] },
    marks: [],
    vars: { deque: `[${ids(f, b).join(' ')}]`, ...vars },
    counters: { ...counters },
    message,
    ...extra,
  });
  const name = (x: HP) => (x.id > n ? `biên ${['phải', 'trên', 'trái', 'dưới'][x.id - n - 1]} (${x.id})` : `đường ${x.id}`);
  if (record)
    yield mk(
      'sap-xep',
      `Thêm 4 cạnh bản đồ (${n + 1}..${n + 4}) rồi sắp ${all.length} đường theo góc hướng: ${h.map((x) => x.id).join(' ')}.${
        skipped.length ? ` Bỏ ${skipped.join(', ')}: cùng hướng với một đường chặt hơn đứng trước.` : ' Không có hai đường cùng hướng.'
      }`,
      -1,
      null,
      true,
      { 'thứ tự': h.map((x) => x.id).join(' ') },
    );
  let empty = false;
  const askPop = (q: Q, x: HP): Partial<Step<K12State>> => {
    if (asked) return {};
    asked = true;
    return {
      ask: {
        prompt: `Đỉnh cuối của miền đang có là ${nmQ(q)}, nằm không hẳn bên trái ${name(x)} (miền được phép). Làm gì?`,
        ...choices('Bỏ đường cuối deque, vì đỉnh đó đã bị cắt mất', ['Bỏ đường mới', 'Giữ nguyên rồi thêm đường mới']),
        explain: 'Đỉnh giao của hai đường cuối bị đường mới cắt đi, nên đường cuối không còn đóng góp cạnh nào cho miền (đoạn của nó nằm ngoài). Bỏ nó và thử tiếp với đỉnh mới ở cuối.',
      },
    };
  };
  for (const x of u) {
    for (;;) {
      if (b - f < 2) break;
      const q = inter(dq[b - 2], dq[b - 1]);
      counters.compare++;
      const ok = inside(x, q);
      if (ok) break;
      if (record) yield mk('bo-cuoi', `Đỉnh cuối ${nmQ(q)} (giao ${dq[b - 2].id} và ${dq[b - 1].id}) không nằm hẳn bên trái ${name(x)}: bỏ ${name(dq[b - 1])} ở cuối deque.`, x.id, q, false, { 'đường mới': x.id }, askPop(q, x));
      b--;
    }
    for (;;) {
      if (b - f < 2) break;
      const q = inter(dq[f], dq[f + 1]);
      counters.compare++;
      if (inside(x, q)) break;
      if (record) yield mk('bo-dau', `Đỉnh đầu ${nmQ(q)} (giao ${dq[f].id} và ${dq[f + 1].id}) cũng bị ${name(x)} cắt mất: bỏ ${name(dq[f])} ở đầu deque.`, x.id, q, false, { 'đường mới': x.id });
      f++;
    }
    if (b - f >= 1 && cr(dq[b - 1].dx, dq[b - 1].dy, x.dx, x.dy) === 0) {
      empty = true;
      if (record) yield mk('in', `${name(x)} song song ngược chiều và nằm ngay sau ${name(dq[b - 1])}: hai nửa mặt phẳng chỉ chung nhau nhiều nhất một đường thẳng. Miền có diện tích 0.`, x.id, null, false, { 'đường mới': x.id });
      break;
    }
    dq[b++] = x;
    region = clip(region, x);
    if (record) {
      let extra: Partial<Step<K12State>> = {};
      let vtx: Q | null = null;
      if (b - f >= 2) {
        vtx = inter(dq[b - 2], dq[b - 1]);
        if (!asked && x === u[u.length - 1]) {
          asked = true;
          extra = {
            ask: {
              prompt: `Thêm ${name(x)} vào cuối deque. Đỉnh mới là giao của nó với ${name(dq[b - 2])}. Đỉnh này sẽ bị bỏ khi nào?`,
              ...choices('Khi một đường đến sau cắt mất nó (không còn nằm hẳn bên trái)', ['Không bao giờ, đỉnh đã thêm thì giữ mãi', 'Khi deque có hơn 3 đường']),
              explain: 'Mỗi đường mới có thể cắt các đỉnh ở cuối (và ở đầu) deque. Đỉnh nào còn sống sót tới cuối mới là đỉnh của miền.',
            },
          };
        }
      }
      yield mk('them', `Thêm ${name(x)} vào cuối deque${vtx ? `, đỉnh mới ${nmQ(vtx)}` : ''}. Miền tô xanh là phần bản đồ thoả mọi đường đã duyệt.`, x.id, vtx, true, { 'đường mới': x.id }, extra);
    }
  }
  if (!empty) {
    for (;;) {
      if (b - f < 3) break;
      const q = inter(dq[b - 2], dq[b - 1]);
      counters.compare++;
      if (inside(dq[f], q)) break;
      if (record) yield mk('don', `Dọn cuối: đỉnh ${nmQ(q)} không nằm hẳn bên trái ${name(dq[f])} ở đầu deque. Bỏ ${name(dq[b - 1])}.`, dq[f].id, q, false, {});
      b--;
    }
    for (;;) {
      if (b - f < 3) break;
      const q = inter(dq[f], dq[f + 1]);
      counters.compare++;
      if (inside(dq[b - 1], q)) break;
      if (record) yield mk('don', `Dọn đầu: đỉnh ${nmQ(q)} không nằm hẳn bên trái ${name(dq[b - 1])} ở cuối deque. Bỏ ${name(dq[f])}.`, dq[b - 1].id, q, false, {});
      f++;
    }
  }
  if (empty || b - f < 3) {
    if (record && !empty) yield mk('in', `Deque còn ${b - f} đường, không khép được đa giác: miền có diện tích 0. In 0.`, -1, null, true, {});
    return '0';
  }
  const res = ids(f, b);
  const k = res.indexOf(Math.min(...res));
  const rot = [...res.slice(k), ...res.slice(0, k)];
  if (record) yield mk('in', `Deque còn ${rot.length} đường, mỗi đường cho đúng một cạnh của miền. Xoay để bắt đầu từ chỉ số nhỏ nhất: ${rot.join(' ')}.`, -1, null, true, { 'số cạnh': rot.length });
  return `${rot.length}\n${rot.join(' ')}`;
}

export function* traceK12(input: K12Input): Generator<Step<K12State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { L: 0, n: 0, hp: [], order: [], dq: [], cur: -1, vtx: null, vtxOk: true, region: [], done: true, phase: 'none' }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK12: Preset[] = [
  { label: 'Ví dụ trong đề (có đường trùng)', kind: 'thuong', text: '4 6\n-6 -2 6 0\n0 -1 6 0\n2 -6 4 6\n4 6 -6 2' },
  { label: 'Ngũ giác, một đường thừa', kind: 'thuong', text: '6 6\n-6 -3 6 -1\n4 -6 5 6\n5 4 -6 3\n-4 6 -5 -6\n0 -5 6 1\n6 6 -6 6' },
  { label: 'Dải hẹp diện tích 0', kind: 'bien', text: '3 4\n0 1 3 1\n2 1 -1 1\n-4 -4 4 4' },
  { label: 'Miền rỗng (hai đường quay lưng)', kind: 'bien', text: '2 5\n0 1 2 1\n1 -1 -2 -1' },
  { label: 'Đa giác 8 cạnh, nhiều lần bỏ đỉnh', kind: 'xau-nhat', text: '8 6\n3 -5 4 1\n5 1 3 4\n3 3 -1 5\n1 5 -3 3\n-3 4 -5 1\n-4 1 -3 -3\n-3 -4 1 -5\n0 -5 4 -3' },
];

export const coreK12: SimCore<K12Input, K12State> = {
  inputHelp: 'Dòng 1: n L (1 ≤ n, L ≤ 10^4). n dòng sau: x1 y1 x2 y2, đường đi từ (x1, y1) tới (x2, y2), phần được phép ở bên trái; |toạ độ| ≤ L. Hình được vẽ khi n ≤ 10.',
  parse: parseK12,
  presets: presetsK12,
  random: () => {
    const n = randInt(3, 7);
    const L = randInt(4, 7);
    const rows: string[] = [];
    for (let i = 0; i < n; i++) {
      let a: Pt;
      let b: Pt;
      do {
        a = [randInt(-L, L), randInt(-L, L)];
        b = [randInt(-L, L), randInt(-L, L)];
      } while (a[0] === b[0] && a[1] === b[1]);
      if (Math.random() < 0.8 && (b[0] - a[0]) * -a[1] - (b[1] - a[1]) * -a[0] < 0) [a, b] = [b, a];
      rows.push(`${a[0]} ${a[1]} ${b[0]} ${b[1]}`);
    }
    return `${n} ${L}\n${rows.join('\n')}`;
  },
  trace: traceK12,
};

/** Giải trọn bài ANTOAN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK12(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
