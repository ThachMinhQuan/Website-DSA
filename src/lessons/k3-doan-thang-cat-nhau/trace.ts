// K3: phân loại giao của hai đoạn bằng bốn phép xét hướng, ca thẳng hàng và ca chạm đầu mút. BigInt vì tích tới 8·10^18.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

type P = [bigint, bigint];
export type Pt = [number, number];

export interface K3Input {
  q: number;
  qs: [P, P, P, P][];
}

export interface K3State {
  k: number;
  seg: [Pt, Pt, Pt, Pt] | null;
  d: number[] | null;
  phase: 'ccw' | 'cat' | 'thang-hang' | 'cham' | 'in' | 'none';
  res: string | null;
  /** Điểm chung để tô: 1 điểm (CAT, CHAM) hoặc 2 đầu đoạn chồng (CHONG). */
  meet: Pt[];
  lines: string[];
}

export const LIMIT = 8;
const MAXC = BigInt(1e9);
const ZERO = BigInt(0);
const KINDS = ['KHONG', 'CAT', 'CHAM', 'CHONG'];

export function parseK3(text: string): ParseResult<K3Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số q.' };
  const badTok = tok.findIndex((t) => !/^-?\d+$/.test(t));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const q = Number(tok[0]);
  if (q < 1 || q > 100000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^5.` };
  if (tok.length !== 1 + 8 * q) return { ok: false, error: `Cần ${q} dòng, mỗi dòng 8 số (tổng ${8 * q} số), đang có ${tok.length - 1} số.` };
  const v = tok.slice(1).map((t) => BigInt(t));
  const big = v.findIndex((t) => t > MAXC || t < -MAXC);
  if (big >= 0) return { ok: false, error: `Cặp thứ ${Math.floor(big / 8) + 1} có toạ độ ${v[big]}: đề cho |toạ độ| ≤ 10^9.` };
  const qs: [P, P, P, P][] = [];
  for (let k = 0; k < q; k++) {
    const w = v.slice(8 * k, 8 * k + 8);
    if (w[0] === w[2] && w[1] === w[3]) return { ok: false, error: `Cặp thứ ${k + 1}: A trùng B, đoạn AB suy biến thành điểm.` };
    if (w[4] === w[6] && w[5] === w[7]) return { ok: false, error: `Cặp thứ ${k + 1}: C trùng D, đoạn CD suy biến thành điểm.` };
    qs.push([
      [w[0], w[1]],
      [w[2], w[3]],
      [w[4], w[5]],
      [w[6], w[7]],
    ]);
  }
  return { ok: true, value: { q, qs } };
}

const sgn = (v: bigint) => (v > ZERO ? 1 : v < ZERO ? -1 : 0);
const ccw = (a: P, b: P, c: P) => sgn((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
const lessPt = (a: P, b: P) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
const minB = (a: bigint, b: bigint) => (a < b ? a : b);
const maxB = (a: bigint, b: bigint) => (a > b ? a : b);
const onSeg = (p: P, a: P, b: P) => minB(a[0], b[0]) <= p[0] && p[0] <= maxB(a[0], b[0]) && minB(a[1], b[1]) <= p[1] && p[1] <= maxB(a[1], b[1]);
const num = (p: P): Pt => [Number(p[0]), Number(p[1])];
const SIGN = (d: number) => (d > 0 ? '+' : d < 0 ? '−' : '0');

interface Verdict {
  res: string;
  anchor: 'cat' | 'thang-hang' | 'cham';
  why: string;
  meet: P[];
}

function classify(A0: P, B0: P, C0: P, D0: P, d: number[]): Verdict {
  const [d1, d2, d3, d4] = d;
  if (d1 * d2 < 0 && d3 * d4 < 0) return { res: 'CAT', anchor: 'cat', why: 'A, B ở hai phía CD và C, D ở hai phía AB: hai đoạn cắt nhau tại một điểm trong.', meet: [] };
  if (d1 === 0 && d2 === 0) {
    let [A, B, C, D] = [A0, B0, C0, D0];
    if (lessPt(B, A)) [A, B] = [B, A];
    if (lessPt(D, C)) [C, D] = [D, C];
    const lo = lessPt(A, C) ? C : A;
    const hi = lessPt(B, D) ? B : D;
    if (lessPt(lo, hi)) return { res: 'CHONG', anchor: 'thang-hang', why: `Bốn điểm thẳng hàng. Sắp đầu mút theo (x, y): phần chung từ (${lo[0]}, ${lo[1]}) tới (${hi[0]}, ${hi[1]}) có độ dài dương.`, meet: [lo, hi] };
    if (!lessPt(hi, lo)) return { res: 'CHAM', anchor: 'thang-hang', why: `Bốn điểm thẳng hàng, hai đoạn nối đuôi nhau tại đúng điểm (${lo[0]}, ${lo[1]}).`, meet: [lo] };
    return { res: 'KHONG', anchor: 'thang-hang', why: 'Bốn điểm thẳng hàng nhưng hai đoạn tách rời trên đường thẳng chung.', meet: [] };
  }
  const tests: [boolean, P, string][] = [
    [d1 === 0 && onSeg(A0, C0, D0), A0, 'A nằm trên đoạn CD'],
    [d2 === 0 && onSeg(B0, C0, D0), B0, 'B nằm trên đoạn CD'],
    [d3 === 0 && onSeg(C0, A0, B0), C0, 'C nằm trên đoạn AB'],
    [d4 === 0 && onSeg(D0, A0, B0), D0, 'D nằm trên đoạn AB'],
  ];
  const hit = tests.find((t) => t[0]);
  if (hit) return { res: 'CHAM', anchor: 'cham', why: `Không cắt hẳn, nhưng ${hit[2]}: chung đúng một điểm.`, meet: [hit[1]] };
  return { res: 'KHONG', anchor: 'cham', why: 'Không cắt hẳn, và không đầu mút nào nằm trên đoạn kia.', meet: [] };
}

function* run(input: K3Input, record: boolean): Generator<Step<K3State>, string, void> {
  const lines: string[] = [];
  const counters = { compare: 0 };
  let asked = false;
  const base: K3State = { k: -1, seg: null, d: null, phase: 'none', res: null, meet: [], lines: [] };
  const mk = (anchor: string, message: string, st: Partial<K3State>, vars: Record<string, string | number>, extra: Partial<Step<K3State>> = {}): Step<K3State> => ({
    anchor,
    state: { ...base, ...st, lines: [...lines] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let k = 0; k < input.q; k++) {
    const [A, B, C, D] = input.qs[k];
    const d = [ccw(C, D, A), ccw(C, D, B), ccw(A, B, C), ccw(A, B, D)];
    counters.compare += 4;
    const v = classify(A, B, C, D, d);
    if (record) {
      const seg: [Pt, Pt, Pt, Pt] = [num(A), num(B), num(C), num(D)];
      const ds = d.map(SIGN);
      let extra: Partial<Step<K3State>> = {};
      if (!asked) {
        asked = true;
        extra = {
          ask: {
            prompt: `Dấu ccw: A ${ds[0]}, B ${ds[1]} so với CD; C ${ds[2]}, D ${ds[3]} so với AB. Hai đoạn thuộc loại nào?`,
            ...choices(
              v.res,
              KINDS.filter((x) => x !== v.res),
            ),
            explain: v.why,
          },
        };
      }
      yield mk(
        'ccw',
        `Cặp ${k + 1}: xét hướng A, B so với đường CD (${ds[0]}, ${ds[1]}) và C, D so với đường AB (${ds[2]}, ${ds[3]}).`,
        { k, seg, d, phase: 'ccw' },
        { 'cặp': k + 1, 'A,B / CD': `${ds[0]} ${ds[1]}`, 'C,D / AB': `${ds[2]} ${ds[3]}` },
        extra,
      );
      // điểm cắt (chỉ để vẽ): giải A + t(B − A) trên đường CD
      let meet: Pt[] = v.meet.map(num);
      if (v.res === 'CAT') {
        const [a, b, c, e] = seg;
        const r = [b[0] - a[0], b[1] - a[1]];
        const s = [e[0] - c[0], e[1] - c[1]];
        const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]);
        meet = [[a[0] + r[0] * t, a[1] + r[1] * t]];
      }
      yield mk(v.anchor, `${v.why} Kết quả: ${v.res}.`, { k, seg, d, phase: v.anchor, res: v.res, meet }, { 'cặp': k + 1, 'kết quả': v.res });
      lines.push(v.res);
      yield mk('in', `In "${v.res}".`, { k, seg, d, phase: 'in', res: v.res, meet }, { 'cặp': k + 1, 'kết quả': v.res });
    } else lines.push(v.res);
  }
  return lines.join('\n');
}

export function* traceK3(input: K3Input): Generator<Step<K3State>, string, void> {
  if (input.q > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { k: -1, seg: null, d: null, phase: 'none', res: null, meet: [], lines: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi q ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK3: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '4\n0 0 4 4 0 4 4 0\n0 0 2 2 2 2 5 0\n0 0 4 0 2 1 2 3\n0 0 4 0 2 0 2 3' },
  { label: 'Thẳng hàng: chồng, rời, nối', kind: 'bien', text: '3\n0 0 4 0 2 0 6 0\n0 0 2 0 3 0 5 0\n0 0 2 0 2 0 5 0' },
  { label: 'Song song, thẳng hàng xiên', kind: 'bien', text: '3\n0 0 3 1 0 2 3 3\n0 0 2 2 3 3 5 5\n-1 -1 1 1 0 0 4 4' },
  { label: 'Toạ độ 10^9', kind: 'xau-nhat', text: '2\n-1000000000 -1000000000 1000000000 1000000000 -1000000000 1000000000 1000000000 -1000000000\n-1000000000 0 1000000000 1 0 -1000000000 1 1000000000' },
];

export const coreK3: SimCore<K3Input, K3State> = {
  inputHelp: 'Dòng 1: q (1 ≤ q ≤ 10^5). q dòng sau, mỗi dòng xA yA xB yB xC yC xD yD (|toạ độ| ≤ 10^9, A ≠ B, C ≠ D). Hình được vẽ khi q ≤ 8.',
  parse: parseK3,
  presets: presetsK3,
  random: () => {
    const q = randInt(2, 4);
    const rows: string[] = [];
    for (let k = 0; k < q; k++) {
      const seg = () => {
        for (;;) {
          const s = [randInt(-4, 4), randInt(-4, 4), randInt(-4, 4), randInt(-4, 4)];
          if (s[0] !== s[2] || s[1] !== s[3]) return s;
        }
      };
      rows.push([...seg(), ...seg()].join(' '));
    }
    return `${q}\n${rows.join('\n')}`;
  },
  trace: traceK3,
};

/** Giải trọn bài GIAOLO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK3(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
