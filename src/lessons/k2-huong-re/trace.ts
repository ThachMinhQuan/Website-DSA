// K2: hướng rẽ tại từng đỉnh của đường gấp khúc. Dấu u×v cho trái/phải; thẳng hàng thì dấu u·v tách đi thẳng/quay đầu.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Pt = [number, number];

export interface K2Input {
  n: number;
  x: bigint[];
  y: bigint[];
}

export interface K2State {
  pts: Pt[];
  /** Đỉnh đang xét (−1 khi không có). */
  i: number;
  phase: 'vec' | 'cross' | 'huong' | 'thang' | 'in' | 'none';
  cross: string | null;
  dot: string | null;
  s: string;
  trai: number;
  phai: number;
}

export const LIMIT = 14;
const MAXC = BigInt(1e9);
const ZERO = BigInt(0);

export function parseK2(text: string): ParseResult<K2Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((t) => !/^-?\d+$/.test(t));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const n = Number(tok[0]);
  if (n < 3 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 3 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + 2 * n) return { ok: false, error: `Cần ${n} điểm (${2 * n} số), đang có ${tok.length - 1} số.` };
  const v = tok.slice(1).map((t) => BigInt(t));
  const big = v.findIndex((t) => t > MAXC || t < -MAXC);
  if (big >= 0) return { ok: false, error: `Điểm P${Math.floor(big / 2) + 1} có toạ độ ${v[big]}: đề cho |toạ độ| ≤ 10^9.` };
  const x = v.filter((_, k) => k % 2 === 0);
  const y = v.filter((_, k) => k % 2 === 1);
  for (let i = 1; i < n; i++) if (x[i] === x[i - 1] && y[i] === y[i - 1]) return { ok: false, error: `P${i} trùng P${i + 1}: hai điểm liền nhau phải khác nhau.` };
  return { ok: true, value: { n, x, y } };
}

const NAME: Record<string, string> = { T: 'rẽ trái', P: 'rẽ phải', S: 'đi thẳng', Q: 'quay đầu' };

function* run(input: K2Input, record: boolean): Generator<Step<K2State>, string, void> {
  const { n, x, y } = input;
  const pts: Pt[] = record ? x.map((v, k) => [Number(v), Number(y[k])]) : [];
  let s = '';
  let trai = 0;
  let phai = 0;
  const counters = { visit: 0 };
  let asked = false;
  const mk = (anchor: string, message: string, i: number, phase: K2State['phase'], cross: string | null, dot: string | null, vars: Record<string, string | number>, extra: Partial<Step<K2State>> = {}): Step<K2State> => ({
    anchor,
    state: { pts, i, phase, cross, dot, s, trai, phai },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let i = 1; i + 1 < n; i++) {
    counters.visit++;
    const ux = x[i] - x[i - 1];
    const uy = y[i] - y[i - 1];
    const vx = x[i + 1] - x[i];
    const vy = y[i + 1] - y[i];
    const c = ux * vy - uy * vx;
    if (record) {
      yield mk('vec', `Tại P${i + 1}: u = P${i}→P${i + 1} = (${ux}, ${uy}) là hướng đang đi, v = P${i + 1}→P${i + 2} = (${vx}, ${vy}) là hướng sắp đi.`, i, 'vec', null, null, { 'đỉnh': `P${i + 1}`, u: `(${ux}, ${uy})`, v: `(${vx}, ${vy})` });
      yield mk('cross', `u×v = ${ux}·${vy} − ${uy}·${vx} = ${c}.`, i, 'cross', String(c), null, { 'đỉnh': `P${i + 1}`, 'u×v': String(c) });
    }
    let ch: string;
    let anchor = 'huong';
    let d: bigint | null = null;
    if (c > ZERO) {
      ch = 'T';
      trai++;
    } else if (c < ZERO) {
      ch = 'P';
      phai++;
    } else {
      d = ux * vx + uy * vy;
      ch = d > ZERO ? 'S' : 'Q';
      anchor = 'thang';
    }
    if (record) {
      let extra: Partial<Step<K2State>> = {};
      if (!asked && c !== ZERO) {
        asked = true;
        extra = {
          ask: {
            prompt: `u×v = ${c}. Tại P${i + 1} xe rẽ hướng nào?`,
            ...choices(NAME[ch], ['rẽ trái', 'rẽ phải', 'đi thẳng'].filter((t) => t !== NAME[ch])),
            explain: `u×v ${c > ZERO ? '> 0: v nằm bên trái hướng đang đi, xe rẽ trái (ngược chiều kim đồng hồ)' : '< 0: v nằm bên phải hướng đang đi, xe rẽ phải (cùng chiều kim đồng hồ)'}.`,
          },
        };
      }
      const why =
        c > ZERO
          ? 'u×v > 0: rẽ trái'
          : c < ZERO
            ? 'u×v < 0: rẽ phải'
            : `u×v = 0 nên ba điểm thẳng hàng; u·v = ${d} ${d! > ZERO ? '> 0: cùng chiều, đi thẳng' : '< 0: ngược chiều, quay đầu'}`;
      s += ch;
      yield mk(anchor, `${why}. Ghi '${ch}'.`, i, anchor as K2State['phase'], String(c), d === null ? null : String(d), { 'đỉnh': `P${i + 1}`, 'u×v': String(c), ...(d === null ? {} : { 'u·v': String(d) }), s }, extra);
    } else s += ch;
  }
  if (record) yield mk('in', `Xong ${n - 2} đỉnh: ${trai} lần rẽ trái, ${phai} lần rẽ phải.`, -1, 'in', null, null, { trai, phai, s });
  return `${trai} ${phai}\n${s}`;
}

export function* traceK2(input: K2Input): Generator<Step<K2State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { pts: [], i: -1, phase: 'none', cross: null, dot: null, s: '', trai: 0, phai: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK2: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '7\n0 0\n3 0\n5 2\n5 5\n5 7\n5 4\n8 1' },
  { label: 'Vòng cùng chiều kim đồng hồ', kind: 'thuong', text: '5\n0 0\n2 2\n4 0\n2 -2\n0 0' },
  { label: 'Thẳng hàng, đi rồi quay', kind: 'bien', text: '5\n0 0\n2 1\n4 2\n0 0\n-2 -1' },
  { label: 'Toạ độ 10^9', kind: 'xau-nhat', text: '4\n-1000000000 -1000000000\n1000000000 1000000000\n1000000000 -1000000000\n-1000000000 1000000000' },
];

export const coreK2: SimCore<K2Input, K2State> = {
  inputHelp: 'Dòng 1: n (3 ≤ n ≤ 2·10^5). n dòng sau: xi yi (|toạ độ| ≤ 10^9, hai điểm liền nhau khác nhau). Hình được vẽ khi n ≤ 14.',
  parse: parseK2,
  presets: presetsK2,
  random: () => {
    const n = randInt(5, 9);
    const pts: number[][] = [[randInt(-5, 5), randInt(-5, 5)]];
    while (pts.length < n) {
      const p = [randInt(-5, 5), randInt(-5, 5)];
      const last = pts[pts.length - 1];
      if (p[0] !== last[0] || p[1] !== last[1]) pts.push(p);
    }
    return `${n}\n${pts.map((p) => p.join(' ')).join('\n')}`;
  },
  trace: traceK2,
};

/** Giải trọn bài LOTRINH bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK2(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
