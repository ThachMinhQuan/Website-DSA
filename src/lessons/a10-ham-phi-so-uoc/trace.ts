// A10: phân tích n bằng thử chia, rồi mỗi thừa số p^e nhân vào ba đại lượng:
// phi *= (1 - 1/p), số ước *= (e + 1), tổng ước *= (1 + p + ... + p^e).
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A10Input {
  n: number;
}

export interface A10State {
  n: number;
  x: number;
  d: number | null;
  f: [number, number][];
  phase: 'pt' | 'ct';
  /** thừa số đang áp công thức (-1 khi chưa tới) */
  k: number;
  /** số thừa số đã nhân vào phi */
  applied: number;
  phi: number;
  cnt: number;
  sum: number;
}

const MAX_N = 1_000_000;

export function parseA10(text: string): ParseResult<A10Input> {
  const r = parseInts(text.replace(/\n/g, ' '));
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== 1) return { ok: false, error: `Cần đúng một số n, đang có ${r.nums.length} số.` };
  const n = r.nums[0];
  if (n < 1) return { ok: false, error: `n = ${n}: đề cho n ≥ 1.` };
  if (n > MAX_N) return { ok: false, error: `n = ${n} lớn hơn 10^6: mô phỏng giới hạn để số bước thử chia không quá nhiều.` };
  return { ok: true, value: { n } };
}

const fmtF = (f: [number, number][]) => f.map(([p, e]) => (e > 1 ? `${p}^${e}` : String(p))).join(' · ') || '1';

function* solveOne(n: number, record: boolean): Generator<Step<A10State>, string, void> {
  const f: [number, number][] = [];
  let x = n;
  let phi = n;
  let cnt = 1;
  let sum = 1;
  let compare = 0;
  let assign = 0;
  let phase: 'pt' | 'ct' = 'pt';
  let k = -1;
  let applied = 0;
  const DUMMY = { anchor: '', state: null as unknown as A10State, marks: [], vars: {}, counters: {}, message: '' } as Step<A10State>;
  const mk = (anchor: string, d: number | null, message: string, extra: Partial<Step<A10State>> = {}): Step<A10State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    if (k >= 0) marks.push({ target: `row:${k}`, role: 'dang-xet' });
    return {
      anchor,
      state: { n, x, d, f: f.map(([p, e]) => [p, e] as [number, number]), phase, k, applied, phi, cnt, sum },
      marks,
      vars: {
        x: phase === 'pt' ? x : '–',
        d: d ?? '–',
        p: k >= 0 ? f[k][0] : '–',
        e: k >= 0 ? f[k][1] : '–',
        phi: phase === 'ct' ? phi : '–',
        cnt: phase === 'ct' ? cnt : '–',
        sum: phase === 'ct' ? sum : '–',
      },
      counters: { compare, assign },
      message,
      ...extra,
    };
  };

  for (let d = 2; ; d += d === 2 ? 1 : 2) {
    compare++;
    if (d * d > x) {
      yield mk('tim-uoc', d, `d = ${d}: d·d = ${d * d} > x = ${x}. Phần còn lại không còn ước nào ≤ √x, dừng thử chia.`);
      break;
    }
    if (x % d !== 0) {
      if (record) yield mk('tim-uoc', d, `d = ${d}: ${x} mod ${d} = ${x % d} ≠ 0, thử số tiếp theo.`);
      continue;
    }
    yield mk('tim-uoc', d, `d = ${d}: ${d}·${d} ≤ ${x} và ${x} chia hết cho ${d}.`);
    const before = x;
    let e = 0;
    while (x % d === 0) {
      x /= d;
      e++;
    }
    f.push([d, e]);
    yield mk('chia', d, `Chia ${before} cho ${d} được ${e} lần, còn x = ${x}. Ghi thừa số ${d}${e > 1 ? `^${e}` : ''}.`, {
      ask: { prompt: `x = ${before} chia hết cho ${d}. Chia được bao nhiêu lần liên tiếp?`, ...choices(e, [e + 1, e - 1, e + 2].filter((v) => v > 0)), explain: `${before} = ${d}^${e} · ${x}.` },
    });
  }
  if (x > 1) {
    f.push([x, 1]);
    yield mk('con-lai', null, `x = ${x} > 1 còn lại không có ước ≤ √x nên là số nguyên tố: thêm thừa số ${x}. n = ${fmtF(f)}.`);
  } else {
    yield mk('con-lai', null, n === 1 ? 'n = 1 không có thừa số nguyên tố nào.' : `x = 1: đã lấy hết thừa số. n = ${fmtF(f)}.`);
  }

  phase = 'ct';
  assign += 3;
  yield mk('cong-thuc', null, `Khởi tạo phi = n = ${n}, cnt = 1, sum = 1. Mỗi thừa số p^e sẽ nhân thêm một nhân tử vào từng đại lượng.`);
  for (k = 0; k < f.length; k++) {
    const [p, e] = f[k];
    const oldPhi = phi;
    phi = (phi / p) * (p - 1);
    applied = k + 1;
    assign++;
    yield mk('f-phi', null, `p = ${p}: các số chia hết cho ${p} chiếm 1/${p} số còn lại, bỏ chúng đi: phi = ${oldPhi} / ${p} · ${p - 1} = ${phi}.`, {
      ask: { prompt: `phi đang là ${oldPhi}, thừa số p = ${p}. phi mới bằng bao nhiêu?`, ...choices(phi, [oldPhi / p, oldPhi - p, oldPhi - 1]), explain: `phi = phi / p · (p − 1) = ${oldPhi} / ${p} · ${p - 1}.` },
    });
    const oldCnt = cnt;
    cnt *= e + 1;
    assign++;
    yield mk('f-dem', null, `Số mũ của ${p} trong một ước có ${e + 1} cách chọn (0 đến ${e}): cnt = ${oldCnt} · ${e + 1} = ${cnt}.`, {
      ask: { prompt: `cnt đang là ${oldCnt}, thừa số ${p}^${e}. cnt mới?`, ...choices(cnt, [oldCnt * e, oldCnt + e + 1, oldCnt * (e + 2)]), explain: `Nhân với e + 1 = ${e + 1}.` },
    });
    const oldSum = sum;
    let s = 1;
    let term = 1;
    for (let t = 0; t < e; t++) {
      term *= p;
      s += term;
    }
    sum *= s;
    assign++;
    yield mk('f-tong', null, `1 + ${p}${e >= 2 ? ` + … + ${p}^${e}` : ''} = ${s}: sum = ${oldSum} · ${s} = ${sum}.`);
  }
  k = -1;
  yield mk('in-kq', null, `φ(${n}) = ${phi}, số ước = ${cnt}, tổng ước = ${sum}.`);
  return `${phi} ${cnt} ${sum}`;
}

export function* traceA10(input: A10Input): Generator<Step<A10State>, string, void> {
  return yield* solveOne(input.n, true);
}

export const presetsA10: Preset[] = [
  { label: 'n = 12', kind: 'thuong', text: '12' },
  { label: 'n = 360', kind: 'thuong', text: '360' },
  { label: 'n = 1', kind: 'bien', text: '1' },
  { label: 'n = 97 nguyên tố', kind: 'bien', text: '97' },
  { label: 'n = 64 = 2^6', kind: 'bien', text: '64' },
  { label: 'n = 999983 nguyên tố lớn', kind: 'xau-nhat', text: '999983' },
];

export const coreA10: SimCore<A10Input, A10State> = {
  inputHelp: `Một số nguyên n, từ 1 đến 10^6.\nVới n ≤ 60, mô phỏng vẽ thêm các số 1..n để thấy những số bị loại khi tính φ(n).`,
  parse: parseA10,
  presets: presetsA10,
  random: () => String(randInt(2, 60) * randInt(1, 30)),
  trace: traceA10,
};

/** Giải trọn bài SOUOC bằng generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  return t.slice(1, 1 + t[0]).map((n) => runToEnd(solveOne(n, false))).join('\n') + '\n';
}
