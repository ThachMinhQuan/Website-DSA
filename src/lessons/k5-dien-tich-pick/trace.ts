// K5: shoelace cộng dồn diện tích có dấu của các tam giác O·Pi·P(i+1), đếm điểm nguyên trên biên bằng gcd, rồi Pick.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Pt = [number, number];

export interface K5Input {
  n: number;
  x: number[];
  y: number[];
}

export interface K5State {
  pts: Pt[];
  /** Cạnh đang xét i → i+1 (−1 khi không có). */
  i: number;
  term: number | null;
  s2: string;
  B: number;
  g: number | null;
  phase: 'canh' | 'bien' | 'dien-tich' | 'pick' | 'in' | 'none';
  /** Điểm nguyên trên biên và bên trong (chỉ khi vẽ bước Pick). */
  onB: Pt[];
  inside: Pt[];
  area: string | null;
  I: string | null;
}

export const LIMIT = 12;
const VIS = 30;

export function parseK5(text: string): ParseResult<K5Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((t) => !/^-?\d+$/.test(t));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const n = v[0];
  if (n < 3 || n > 100000) return { ok: false, error: `n = ${n}: đề cho 3 ≤ n ≤ 10^5.` };
  if (v.length !== 1 + 2 * n) return { ok: false, error: `Cần ${n} đỉnh (${2 * n} số), đang có ${v.length - 1} số.` };
  const big = v.slice(1).findIndex((t) => Math.abs(t) > 1e6);
  if (big >= 0) return { ok: false, error: `Đỉnh ${Math.floor(big / 2) + 1} có toạ độ ${v[big + 1]}: đề cho |toạ độ| ≤ 10^6.` };
  const x = v.filter((_, k) => k >= 1 && k % 2 === 1);
  const y = v.filter((_, k) => k >= 1 && k % 2 === 0);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    if (x[i] === x[j] && y[i] === y[j]) return { ok: false, error: `Đỉnh ${i + 1} trùng đỉnh ${j + 1}: hai đỉnh liền nhau phải khác nhau.` };
  }
  return { ok: true, value: { n, x, y } };
}

function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

/** Đếm điểm nguyên (chỉ để vẽ, toạ độ nhỏ): trên biên và bên trong. */
function lattice(pts: Pt[]): { onB: Pt[]; inside: Pt[] } {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const onB: Pt[] = [];
  const inside: Pt[] = [];
  for (let qx = Math.min(...xs); qx <= Math.max(...xs); qx++)
    for (let qy = Math.min(...ys); qy <= Math.max(...ys); qy++) {
      let edge = false;
      let c = false;
      for (let i = 0; i < n; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[(i + 1) % n];
        if ((x2 - x1) * (qy - y1) - (y2 - y1) * (qx - x1) === 0 && Math.min(x1, x2) <= qx && qx <= Math.max(x1, x2) && Math.min(y1, y2) <= qy && qy <= Math.max(y1, y2)) edge = true;
        if (y1 > qy !== y2 > qy && qx < x1 + ((x2 - x1) * (qy - y1)) / (y2 - y1)) c = !c;
      }
      if (edge) onB.push([qx, qy]);
      else if (c) inside.push([qx, qy]);
    }
  return { onB, inside };
}

function* run(input: K5Input, record: boolean): Generator<Step<K5State>, string, void> {
  const { n, x, y } = input;
  const pts: Pt[] = record ? x.map((v, k) => [v, y[k]]) : [];
  let s2 = BigInt(0);
  let B = 0;
  const counters = { visit: 0 };
  let asked = false;
  const base = (): K5State => ({ pts, i: -1, term: null, s2: String(s2), B, g: null, phase: 'none', onB: [], inside: [], area: null, I: null });
  const mk = (anchor: string, message: string, st: Partial<K5State>, vars: Record<string, string | number>, extra: Partial<Step<K5State>> = {}): Step<K5State> => ({
    anchor,
    state: { ...base(), phase: anchor as K5State['phase'], ...st },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let i = 0; i < n; i++) {
    counters.visit++;
    const j = (i + 1) % n;
    const term = x[i] * y[j] - x[j] * y[i];
    s2 += BigInt(term);
    const g = gcd(Math.abs(x[j] - x[i]), Math.abs(y[j] - y[i]));
    if (record)
      yield mk(
        'canh',
        `Cạnh P${i + 1}→P${j + 1}: x${i + 1}·y${j + 1} − x${j + 1}·y${i + 1} = ${x[i]}·${y[j]} − ${x[j]}·${y[i]} = ${term}. Đó là 2 lần diện tích có dấu của tam giác O·P${i + 1}·P${j + 1}${term > 0 ? ' (ngược chiều kim đồng hồ: cộng)' : term < 0 ? ' (cùng chiều kim đồng hồ: trừ)' : ''}. Tổng = ${s2}.`,
        { i, term, s2: String(s2) },
        { 'cạnh': `P${i + 1}→P${j + 1}`, 'số hạng': term, '2S (dồn)': String(s2) },
      );
    B += g;
    if (record) yield mk('bien', `Cạnh có |dx| = ${Math.abs(x[j] - x[i])}, |dy| = ${Math.abs(y[j] - y[i])}: gcd = ${g} điểm nguyên (tính đầu P${j + 1}, không tính P${i + 1}). B = ${B}.`, { i, term, g, B }, { 'cạnh': `P${i + 1}→P${j + 1}`, gcd: g, B });
  }
  const neg = s2 < BigInt(0);
  if (neg) s2 = -s2;
  const S2 = s2;
  const two = BigInt(2);
  const area = `${S2 / two}${S2 % two ? '.5' : ''}`;
  const I = (S2 - BigInt(B) + two) / two;
  if (record) {
    yield mk('dien-tich', `Tổng ${neg ? 'âm (đỉnh đi cùng chiều kim đồng hồ), lấy trị tuyệt đối: ' : ''}2S = ${S2}, diện tích S = ${area}. Phần tam giác nằm ngoài đa giác bị cộng rồi trừ, tự triệt tiêu.`, { s2: String(S2), area }, { '2S': String(S2), S: area });
    const lat = lattice(pts);
    let extra: Partial<Step<K5State>> = {};
    if (!asked) {
      asked = true;
      const right = String(I);
      extra = {
        ask: {
          prompt: `2S = ${S2}, B = ${B}. Theo Pick, số điểm nguyên bên trong I bằng bao nhiêu?`,
          ...choices(
            right,
            [String((S2 - BigInt(B)) / two), String(I + BigInt(1)), String((S2 + BigInt(B) + two) / two)].filter((v, k, a) => v !== right && a.indexOf(v) === k),
          ),
          explain: `S = I + B/2 − 1 nên I = S − B/2 + 1 = (2S − B + 2)/2 = (${S2} − ${B} + 2)/2 = ${I}.`,
        },
      };
    }
    yield mk('pick', `Định lý Pick: S = I + B/2 − 1, nên I = (2S − B + 2)/2 = (${S2} − ${B} + 2)/2 = ${I}. Hình đếm thử: ${lat.onB.length} điểm trên biên, ${lat.inside.length} điểm bên trong.`, { s2: String(S2), area, I: String(I), ...lat }, { '2S': String(S2), B, I: String(I) }, extra);
    yield mk('in', `In diện tích ${area}, rồi B = ${B}, I = ${I}.`, { s2: String(S2), area, I: String(I), ...lat }, { S: area, B, I: String(I) });
  }
  return `${area}\n${B} ${I}`;
}

export function* traceK5(input: K5Input): Generator<Step<K5State>, string, void> {
  if (input.n > LIMIT || [...input.x, ...input.y].some((v) => Math.abs(v) > VIS)) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { pts: [], i: -1, term: null, s2: '0', B: 0, g: null, phase: 'none', onB: [], inside: [], area: null, I: null }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT} và |toạ độ| ≤ ${VIS}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK5: Preset[] = [
  { label: 'Ví dụ trong đề (ngôi nhà)', kind: 'thuong', text: '5\n0 0\n6 0\n6 3\n3 5\n0 3' },
  { label: 'Đa giác lõm, cùng chiều kim đồng hồ', kind: 'thuong', text: '6\n0 0\n0 4\n2 2\n4 4\n4 0\n2 1' },
  { label: 'Tam giác diện tích lẻ', kind: 'bien', text: '3\n0 0\n3 1\n1 2' },
  { label: 'Đỉnh thẳng hàng trên cạnh', kind: 'bien', text: '5\n-3 -2\n0 -2\n3 -2\n3 2\n-3 2' },
];

export const coreK5: SimCore<K5Input, K5State> = {
  inputHelp: 'Dòng 1: n (3 ≤ n ≤ 10^5). n dòng sau: x y của các đỉnh theo thứ tự (|toạ độ| ≤ 10^6, đa giác đơn). Hình được vẽ khi n ≤ 12 và |toạ độ| ≤ 30.',
  parse: parseK5,
  presets: presetsK5,
  random: () => {
    // đa giác hình sao: góc tăng dần quanh gốc, bán kính ngẫu nhiên
    const n = randInt(4, 8);
    const pts: number[][] = [];
    const seen = new Set<string>();
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + Math.random() * 0.6)) / n;
      const r = randInt(3, 7);
      const p = [Math.round(r * Math.cos(a)), Math.round(r * Math.sin(a))];
      const g = gcd(Math.abs(p[0]), Math.abs(p[1])) || 1;
      const key = `${p[0] / g},${p[1] / g}`;
      if (!seen.has(key) && (p[0] || p[1])) {
        seen.add(key);
        pts.push(p);
      }
    }
    // làm tròn có thể đảo thứ tự góc: sắp lại để chắc chắn là đa giác hình sao (đơn)
    pts.sort((p, q) => Math.atan2(p[1], p[0]) - Math.atan2(q[1], q[0]));
    return pts.length >= 3 ? `${pts.length}\n${pts.map((p) => p.join(' ')).join('\n')}` : '3\n0 0\n4 0\n0 3';
  },
  trace: traceK5,
};

/** Giải trọn bài VUONCAY bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK5(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
