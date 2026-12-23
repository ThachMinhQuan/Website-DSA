// A16: giữ một phương trình gộp x ≡ R (mod M), lần lượt gộp với từng x ≡ r_i (mod m_i)
// bằng Euclid mở rộng. M tăng thành BCNN, R là nghiệm nhỏ nhất của các phương trình đã gộp.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A16Input {
  eqs: [bigint, bigint][];
}

export interface A16State {
  eqs: [string, string][];
  /** phương trình đang gộp, -1 trước khi bắt đầu, k khi xong */
  i: number;
  R: string;
  M: string;
  cand: string | null;
  fail: boolean;
  done: boolean;
}

const MAX_K = 5;
const MAX_L = 120n;

const gcd = (a: bigint, b: bigint): bigint => {
  while (b) [a, b] = [b, a % b];
  return a;
};
function extGcd(a: bigint, b: bigint): [bigint, bigint, bigint] {
  if (b === 0n) return [a, 1n, 0n];
  const [g, x1, y1] = extGcd(b, a % b);
  return [g, y1, x1 - (a / b) * y1];
}
const mod = (a: bigint, m: bigint) => ((a % m) + m) % m;

export function parseA16(text: string): ParseResult<A16Input> {
  const t = text.trim().split(/\s+/).filter(Boolean);
  for (const v of t) if (!/^-?\d+$/.test(v)) return { ok: false, error: `"${v}" không phải số nguyên.` };
  if (t.length === 0) return { ok: false, error: 'Dòng 1 cần số phương trình k.' };
  const k = Number(t[0]);
  if (k < 1 || k > MAX_K) return { ok: false, error: `k = ${k}: mô phỏng nhận 1 ≤ k ≤ ${MAX_K} phương trình.` };
  if (t.length !== 1 + 2 * k) return { ok: false, error: `Cần k = ${k} dòng, mỗi dòng hai số r m; đang có ${t.length - 1} số.` };
  const eqs: [bigint, bigint][] = [];
  let L = 1n;
  for (let i = 0; i < k; i++) {
    const r = BigInt(t[1 + 2 * i]);
    const m = BigInt(t[2 + 2 * i]);
    if (m < 1n) return { ok: false, error: `Dòng ${i + 2}: modulo m = ${m} phải ≥ 1.` };
    if (r < 0n || r >= m) return { ok: false, error: `Dòng ${i + 2}: cần 0 ≤ r < m, đang có r = ${r}, m = ${m}.` };
    L = (L / gcd(L, m)) * m;
    eqs.push([r, m]);
  }
  if (L > MAX_L) return { ok: false, error: `BCNN các modulo là ${L}: mô phỏng nhận tối đa ${MAX_L} để vẽ được trục số.` };
  return { ok: true, value: { eqs } };
}

function* compute(eqs: [bigint, bigint][], record: boolean): Generator<Step<A16State>, string, void> {
  let R = 0n;
  let M = 1n;
  let i = -1;
  let cand: bigint | null = null;
  let fail = false;
  let compare = 0;
  let assign = 0;
  const DUMMY = { anchor: '', state: null as unknown as A16State, marks: [], vars: {}, counters: {}, message: '' } as Step<A16State>;
  const mk = (anchor: string, vars: Record<string, string>, message: string, extra: Partial<Step<A16State>> = {}, done = false): Step<A16State> =>
    record
      ? {
          anchor,
          state: { eqs: eqs.map(([r, m]) => [String(r), String(m)]), i, R: String(R), M: String(M), cand: cand === null ? null : String(cand), fail, done },
          marks: [],
          vars: { R: String(R), M: String(M), g: '–', t: '–', ...vars },
          counters: { compare, assign },
          message,
          ...extra,
        }
      : DUMMY;

  for (i = 0; i < eqs.length; i++) {
    const [ri, mi] = eqs[i];
    cand = null;
    if (record) yield mk('vong', {}, `Gộp x ≡ ${R} (mod ${M}) với x ≡ ${ri} (mod ${mi}).`);
    const [g, p] = extGcd(M, mi);
    if (record) yield mk('gop-gcd', { g: String(g) }, `Euclid mở rộng: g = gcd(${M}, ${mi}) = ${g}, và ${M}·(${p}) + ${mi}·(…) = ${g}.`);
    const d = mod(ri - R, mi);
    compare++;
    if (d % g !== 0n) {
      fail = true;
      if (record) yield mk('gop-kiem', { g: String(g) }, `Cần ${M}·t ≡ ${ri} − ${R} ≡ ${d} (mod ${mi}). Vế trái chia hết cho g = ${g} nhưng ${d} thì không: hệ vô nghiệm.`);
      break;
    }
    if (record) yield mk('gop-kiem', { g: String(g) }, `Cần ${M}·t ≡ ${d} (mod ${mi}). ${d} chia hết cho g = ${g}: có nghiệm.`);
    const m2 = mi / g;
    const t = mod((d / g) * mod(p, m2), m2);
    cand = M * t + R;
    assign++;
    if (record)
      yield mk('gop-t', { g: String(g), t: String(t) }, `Chia hai vế cho g: ${M / g}·t ≡ ${d / g} (mod ${m2}). Nhân với nghịch đảo ${mod(p, m2)} của ${M / g}: t = ${t}. Thử x = ${R} + ${M}·${t} = ${cand}.`, {
        ask: { prompt: `x = R + M·t = ${R} + ${M}·${t} = ?`, ...choices(cand, [R + t, M * t, cand + M]), explain: `x thỏa cả hai phương trình.` },
      });
    const oldM = M;
    M = (M / g) * mi;
    R = cand % M;
    assign += 2;
    if (record) yield mk('gop-x', { g: String(g), t: String(t) }, `Lấy dư: ${cand} mod ${M} = ${R}, nên x ≡ ${R} (mod ${M}). Modulo mới là BCNN(${oldM}, ${mi}) = ${M}.`);
  }
  cand = null;
  const ans = fail ? -1n : R;
  if (record) yield mk('in-kq', {}, fail ? 'Hệ vô nghiệm: in −1.' : `Nghiệm nhỏ nhất không âm là ${R}; mọi nghiệm có dạng ${R} + ${M}·j.`, {}, true);
  return String(ans);
}

export function* traceA16(input: A16Input): Generator<Step<A16State>, string, void> {
  return yield* compute(input.eqs, true);
}

export const presetsA16: Preset[] = [
  { label: 'Hàn Tín điểm binh: 2 (3), 3 (5), 2 (7)', kind: 'thuong', text: '3\n2 3\n3 5\n2 7' },
  { label: 'Modulo không nguyên tố cùng nhau: 1 (4), 3 (6)', kind: 'thuong', text: '2\n1 4\n3 6' },
  { label: 'Vô nghiệm: 1 (4), 2 (6)', kind: 'bien', text: '2\n1 4\n2 6' },
  { label: 'Phương trình thừa: 3 (6), 1 (2)', kind: 'bien', text: '2\n3 6\n1 2' },
  { label: 'k = 4: 1 (2), 2 (3), 3 (4), 4 (5)', kind: 'xau-nhat', text: '4\n1 2\n2 3\n3 4\n4 5' },
];

export const coreA16: SimCore<A16Input, A16State> = {
  inputHelp: `Dòng 1: số phương trình k (1 ≤ k ≤ ${MAX_K}). k dòng sau: r m nghĩa là x ≡ r (mod m), 0 ≤ r < m.\nMô phỏng cần BCNN các m không quá ${MAX_L} để vẽ trục số 0..BCNN − 1.`,
  parse: parseA16,
  presets: presetsA16,
  random: () => {
    const ms = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
    for (;;) {
      const k = randInt(2, 3);
      const mods = Array.from({ length: k }, () => ms[randInt(0, ms.length - 1)]);
      let L = 1;
      for (const m of mods) L = (L / Number(gcd(BigInt(L), BigInt(m)))) * m;
      if (L > 120) continue;
      const x = randInt(0, L - 1);
      return `${k}\n${mods.map((m) => `${Math.random() < 0.2 ? randInt(0, m - 1) : x % m} ${m}`).join('\n')}`;
    }
  },
  trace: traceA16,
};

/** Giải trọn bài CRT bằng generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const T = Number(t[0]);
  let pos = 1;
  const out: string[] = [];
  for (let s = 0; s < T; s++) {
    const k = Number(t[pos++]);
    const eqs: [bigint, bigint][] = [];
    for (let i = 0; i < k; i++, pos += 2) eqs.push([BigInt(t[pos]), BigInt(t[pos + 1])]);
    out.push(runToEnd(compute(eqs, false)));
  }
  return out.join('\n') + '\n';
}
