// K4: hình chiếu của P lên AB (tham số t = AP·AB / |AB|²), khoảng cách² tới đường = cr²/L, tới đoạn: kẹp t vào [0, 1].
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Pt = [number, number];

export interface K4Input {
  q: number;
  v: bigint[];
}

export interface K4State {
  k: number;
  P: Pt | null;
  A: Pt | null;
  B: Pt | null;
  /** t = AP·AB / |AB|² (số thực, chỉ để vẽ). */
  t: number | null;
  phase: 'vec' | 'chieu' | 'duong' | 'doan' | 'in' | 'none';
  viTri: string | null;
  line: string | null;
  seg: string | null;
  lines: string[];
}

export const LIMIT = 6;
const MAXC = BigInt(10000);
const ZERO = BigInt(0);

export function parseK4(text: string): ParseResult<K4Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số q.' };
  const badTok = tok.findIndex((t) => !/^-?\d+$/.test(t));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const q = Number(tok[0]);
  if (q < 1 || q > 100000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^5.` };
  if (tok.length !== 1 + 6 * q) return { ok: false, error: `Cần ${q} dòng, mỗi dòng 6 số (tổng ${6 * q} số), đang có ${tok.length - 1} số.` };
  const v = tok.slice(1).map((t) => BigInt(t));
  const big = v.findIndex((t) => t > MAXC || t < -MAXC);
  if (big >= 0) return { ok: false, error: `Truy vấn ${Math.floor(big / 6) + 1} có toạ độ ${v[big]}: đề cho |toạ độ| ≤ 10^4.` };
  for (let k = 0; k < q; k++) if (v[6 * k + 2] === v[6 * k + 4] && v[6 * k + 3] === v[6 * k + 5]) return { ok: false, error: `Truy vấn ${k + 1}: A trùng B, đoạn suy biến.` };
  return { ok: true, value: { q, v } };
}

function gcd(a: bigint, b: bigint): bigint {
  while (b !== ZERO) [a, b] = [b, a % b];
  return a;
}

function frac(p: bigint, q: bigint): string {
  const g = gcd(p, q);
  const a = p / g;
  const b = q / g;
  return b === BigInt(1) ? String(a) : `${a}/${b}`;
}

function* run(input: K4Input, record: boolean): Generator<Step<K4State>, string, void> {
  const { q, v } = input;
  const lines: string[] = [];
  const counters = { compare: 0 };
  let asked = false;
  const base: K4State = { k: -1, P: null, A: null, B: null, t: null, phase: 'none', viTri: null, line: null, seg: null, lines: [] };
  const mk = (anchor: string, message: string, st: Partial<K4State>, vars: Record<string, string | number>, extra: Partial<Step<K4State>> = {}): Step<K4State> => ({
    anchor,
    state: { ...base, ...st, lines: [...lines] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let k = 0; k < q; k++) {
    const [px, py, ax, ay, bx, by] = v.slice(6 * k, 6 * k + 6);
    const ux = bx - ax;
    const uy = by - ay;
    const wx = px - ax;
    const wy = py - ay;
    const L = ux * ux + uy * uy;
    const t = wx * ux + wy * uy;
    const cr = ux * wy - uy * wx;
    const line = frac(cr * cr, L);
    let viTri: string;
    let seg: string;
    let near: string;
    counters.compare += 2;
    if (t < ZERO) {
      viTri = 'NGOAI';
      seg = String(wx * wx + wy * wy);
      near = 'A';
    } else if (t > L) {
      const vx = px - bx;
      const vy = py - by;
      viTri = 'NGOAI';
      seg = String(vx * vx + vy * vy);
      near = 'B';
    } else {
      viTri = 'TRONG';
      seg = line;
      near = 'H';
    }
    if (record) {
      const pts = { k, P: [Number(px), Number(py)] as Pt, A: [Number(ax), Number(ay)] as Pt, B: [Number(bx), Number(by)] as Pt };
      const tt = Number(t) / Number(L);
      yield mk('vec', `Truy vấn ${k + 1}: u = AB = (${ux}, ${uy}), w = AP = (${wx}, ${wy}), |AB|² = ${L}.`, { ...pts, phase: 'vec' }, { u: `(${ux}, ${uy})`, w: `(${wx}, ${wy})`, 'L = |AB|²': String(L) });
      let extra: Partial<Step<K4State>> = {};
      if (!asked) {
        asked = true;
        const right = viTri === 'TRONG' ? 'Trong đoạn AB' : near === 'A' ? 'Ngoài, về phía A' : 'Ngoài, về phía B';
        extra = {
          ask: {
            prompt: `AP·AB = ${t}, |AB|² = ${L}. Hình chiếu H của P nằm ở đâu?`,
            ...choices(right, ['Trong đoạn AB', 'Ngoài, về phía A', 'Ngoài, về phía B'].filter((x) => x !== right)),
            explain: `t = AP·AB / |AB|² = ${t}/${L}. t < 0: trước A; t > 1 (tức AP·AB > |AB|²): sau B; còn lại trong đoạn.`,
          },
        };
      }
      yield mk(
        'chieu',
        `AP·AB = ${t}. So với 0 và |AB|² = ${L}: ${t < ZERO ? 'âm, hình chiếu nằm trước A' : t > L ? 'lớn hơn |AB|², hình chiếu nằm sau B' : 'nằm trong [0, |AB|²], hình chiếu nằm trong đoạn'}.`,
        { ...pts, t: tt, phase: 'chieu' },
        { 'AP·AB': String(t), 'L = |AB|²': String(L) },
        extra,
      );
      yield mk('duong', `AB × AP = ${cr}. Khoảng cách² tới đường thẳng = cr² / |AB|² = ${cr * cr}/${L} = ${line}.`, { ...pts, t: tt, phase: 'duong', line }, { cr: String(cr), 'd² đường': line });
      yield mk(
        'doan',
        viTri === 'TRONG' ? `Hình chiếu nằm trong đoạn: điểm gần nhất là H, khoảng cách² tới đoạn = ${line}.` : `Hình chiếu ở ngoài: điểm gần nhất trên đoạn là đầu mút ${near}, khoảng cách² = |${near}P|² = ${seg}.`,
        { ...pts, t: tt, phase: 'doan', viTri, line, seg },
        { 'vị trí': viTri, 'd² đoạn': seg },
      );
    }
    lines.push(`${viTri} ${line} ${seg}`);
    if (record) yield mk('in', `In "${viTri} ${line} ${seg}".`, { k, P: [Number(px), Number(py)], A: [Number(ax), Number(ay)], B: [Number(bx), Number(by)], t: Number(t) / Number(L), phase: 'in', viTri, line, seg }, { 'vị trí': viTri, 'd² đường': line, 'd² đoạn': seg });
  }
  return lines.join('\n');
}

export function* traceK4(input: K4Input): Generator<Step<K4State>, string, void> {
  if (input.q > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { k: -1, P: null, A: null, B: null, t: null, phase: 'none', viTri: null, line: null, seg: null, lines: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi q ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK4: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '3\n2 3 0 0 4 0\n6 2 0 0 4 0\n1 4 0 0 3 1' },
  { label: 'Ngoài phía A, ra phân số', kind: 'thuong', text: '2\n-3 2 0 0 4 1\n5 3 0 0 3 1' },
  { label: 'P trên đường, ngay đầu mút', kind: 'bien', text: '3\n-1 -1 0 0 3 3\n3 3 0 0 3 3\n2 2 0 0 3 3' },
  { label: 'Toạ độ 10^4', kind: 'xau-nhat', text: '1\n10000 -10000 -10000 -10000 10000 9999' },
];

export const coreK4: SimCore<K4Input, K4State> = {
  inputHelp: 'Dòng 1: q (1 ≤ q ≤ 10^5). q dòng sau: xP yP xA yA xB yB (|toạ độ| ≤ 10^4, A ≠ B). Hình được vẽ khi q ≤ 6.',
  parse: parseK4,
  presets: presetsK4,
  random: () => {
    const q = randInt(2, 4);
    const rows: string[] = [];
    for (let k = 0; k < q; k++) {
      const a = [randInt(-5, 5), randInt(-5, 5)];
      let b = a;
      while (b[0] === a[0] && b[1] === a[1]) b = [randInt(-5, 5), randInt(-5, 5)];
      rows.push([randInt(-6, 6), randInt(-6, 6), ...a, ...b].join(' '));
    }
    return `${q}\n${rows.join('\n')}`;
  },
  trace: traceK4,
};

/** Giải trọn bài PHATSONG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK4(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
