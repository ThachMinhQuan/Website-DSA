// K1: với mỗi bộ ba điểm, lập u = AB, v = AC, tính u·v, u×v và loại góc. Dùng BigInt vì tích tới 8·10^18.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

type P = [bigint, bigint];
export type Pt = [number, number];

export interface K1Input {
  q: number;
  qs: [P, P, P][];
}

export interface K1State {
  k: number;
  A: Pt | null;
  B: Pt | null;
  C: Pt | null;
  phase: 'vec' | 'dot' | 'cross' | 'goc' | 'in' | 'none';
  u: Pt | null;
  v: Pt | null;
  dot: number | null;
  cross: number | null;
  loai: string | null;
  lines: string[];
}

export const LIMIT = 6;
const MAXC = BigInt(1e9);
const ZERO = BigInt(0);

export function parseK1(text: string): ParseResult<K1Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số q.' };
  const badTok = tok.findIndex((x) => !/^-?\d+$/.test(x));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const q = Number(tok[0]);
  if (q < 1 || q > 100000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^5.` };
  if (tok.length !== 1 + 6 * q) return { ok: false, error: `Cần ${q} dòng, mỗi dòng 6 số (tổng ${6 * q} số), đang có ${tok.length - 1} số.` };
  const v = tok.slice(1).map((x) => BigInt(x));
  const big = v.findIndex((x) => x > MAXC || x < -MAXC);
  if (big >= 0) return { ok: false, error: `Bộ thứ ${Math.floor(big / 6) + 1} có toạ độ ${v[big]}: đề cho |toạ độ| ≤ 10^9.` };
  const qs: [P, P, P][] = [];
  for (let k = 0; k < q; k++) {
    const [xa, ya, xb, yb, xc, yc] = v.slice(6 * k, 6 * k + 6);
    if (xa === xb && ya === yb) return { ok: false, error: `Bộ thứ ${k + 1}: B trùng A, vectơ AB bằng 0.` };
    if (xa === xc && ya === yc) return { ok: false, error: `Bộ thứ ${k + 1}: C trùng A, vectơ AC bằng 0.` };
    qs.push([
      [xa, ya],
      [xb, yb],
      [xc, yc],
    ]);
  }
  return { ok: true, value: { q, qs } };
}

const num = (p: P): Pt => [Number(p[0]), Number(p[1])];

function* run(input: K1Input, record: boolean): Generator<Step<K1State>, string, void> {
  const lines: string[] = [];
  const counters = { visit: 0 };
  let asked = false;
  const base: K1State = { k: -1, A: null, B: null, C: null, phase: 'none', u: null, v: null, dot: null, cross: null, loai: null, lines: [] };
  const mk = (anchor: string, message: string, st: Partial<K1State>, vars: Record<string, string | number>, extra: Partial<Step<K1State>> = {}): Step<K1State> => ({
    anchor,
    state: { ...base, ...st, lines: [...lines] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let k = 0; k < input.q; k++) {
    counters.visit++;
    const [A, B, C] = input.qs[k];
    const ux = B[0] - A[0];
    const uy = B[1] - A[1];
    const vx = C[0] - A[0];
    const vy = C[1] - A[1];
    const dot = ux * vx + uy * vy;
    const cross = ux * vy - uy * vx;
    const loai = dot > ZERO ? 'NHON' : dot === ZERO ? 'VUONG' : 'TU';
    const pts = { k, A: num(A), B: num(B), C: num(C), u: [Number(ux), Number(uy)] as Pt, v: [Number(vx), Number(vy)] as Pt };
    if (record) {
      yield mk('vec', `Bộ ${k + 1}: u = AB = B − A = (${ux}, ${uy}), v = AC = C − A = (${vx}, ${vy}). Vectơ là hiệu toạ độ điểm cuối trừ điểm đầu.`, { ...pts, phase: 'vec' }, { u: `(${ux}, ${uy})`, v: `(${vx}, ${vy})` });
      yield mk(
        'dot',
        `u·v = ${ux}·${vx} + ${uy}·${vy} = ${dot}. Bằng |u| nhân độ dài có dấu của hình chiếu v lên u (đoạn đỏ).`,
        { ...pts, phase: 'dot', dot: Number(dot) },
        { u: `(${ux}, ${uy})`, v: `(${vx}, ${vy})`, 'u·v': String(dot) },
      );
      yield mk(
        'cross',
        `u×v = ${ux}·${vy} − ${uy}·${vx} = ${cross}. Trị tuyệt đối là diện tích hình bình hành dựng trên u, v; dấu ${cross > ZERO ? 'dương: v nằm bên trái u (quay ngược chiều kim đồng hồ)' : cross < ZERO ? 'âm: v nằm bên phải u' : 'bằng 0: u, v cùng phương'}.`,
        { ...pts, phase: 'cross', dot: Number(dot), cross: Number(cross) },
        { 'u·v': String(dot), 'u×v': String(cross) },
      );
      let extra: Partial<Step<K1State>> = {};
      if (!asked) {
        asked = true;
        extra = {
          ask: {
            prompt: `u·v = ${dot}. Góc BAC thuộc loại nào?`,
            ...choices(
              loai,
              ['NHON', 'VUONG', 'TU'].filter((x) => x !== loai),
            ),
            explain: `u·v = |u|·|v|·cos(góc). Dương thì cos > 0, góc nhọn; bằng 0 thì vuông; âm thì tù. Chỉ cần dấu, không cần tính góc.`,
          },
        };
      }
      yield mk('goc', `u·v ${dot > ZERO ? '> 0: góc nhọn' : dot === ZERO ? '= 0: góc vuông' : '< 0: góc tù'}. Không cần căn hay arccos, chỉ xét dấu.`, { ...pts, phase: 'goc', dot: Number(dot), cross: Number(cross), loai }, { 'u·v': String(dot), loai }, extra);
    }
    lines.push(`${dot} ${cross} ${loai}`);
    if (record) yield mk('in', `In dòng "${dot} ${cross} ${loai}".`, { ...pts, phase: 'in', dot: Number(dot), cross: Number(cross), loai }, { 'u·v': String(dot), 'u×v': String(cross), loai });
  }
  return lines.join('\n');
}

export function* traceK1(input: K1Input): Generator<Step<K1State>, string, void> {
  if (input.q > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { k: -1, A: null, B: null, C: null, phase: 'none', u: null, v: null, dot: null, cross: null, loai: null, lines: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi q ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK1: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '3\n1 1 5 2 2 4\n0 0 3 0 -2 2\n0 0 2 1 -1 2' },
  { label: 'Góc tù, v bên phải', kind: 'thuong', text: '2\n2 3 6 3 0 1\n-1 -1 3 2 2 -4' },
  { label: 'Thẳng hàng', kind: 'bien', text: '2\n0 0 2 2 4 4\n0 0 2 2 -3 -3' },
  { label: 'Toạ độ 10^9 (tràn int)', kind: 'xau-nhat', text: '1\n-1000000000 -1000000000 1000000000 1000000000 1000000000 -1000000000' },
];

export const coreK1: SimCore<K1Input, K1State> = {
  inputHelp: 'Dòng 1: q (1 ≤ q ≤ 10^5). q dòng sau, mỗi dòng xA yA xB yB xC yC (|toạ độ| ≤ 10^9, B ≠ A, C ≠ A). Hình được vẽ khi q ≤ 6.',
  parse: parseK1,
  presets: presetsK1,
  random: () => {
    const q = randInt(2, 4);
    const rows: string[] = [];
    for (let k = 0; k < q; k++) {
      const a = [randInt(-4, 4), randInt(-4, 4)];
      let b = a;
      let c = a;
      while (b[0] === a[0] && b[1] === a[1]) b = [randInt(-6, 6), randInt(-6, 6)];
      while (c[0] === a[0] && c[1] === a[1]) c = [randInt(-6, 6), randInt(-6, 6)];
      rows.push([...a, ...b, ...c].join(' '));
    }
    return `${q}\n${rows.join('\n')}`;
  },
  trace: traceK1,
};

/** Giải trọn bài QUANSAT bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK1(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
