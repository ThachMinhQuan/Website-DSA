// E27: chặt nhị phân phí λ; mỗi λ chạy QHĐ O(n) cho (g, c) với c ít quầy nhất; đáp án g(λ) + λ·K.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E27Input {
  n: number;
  K: number;
  a: number[];
}

export interface E27State {
  a: number[];
  K: number;
  /** f(k) đúng cho k = 0..⌈n/2⌉ (chỉ để vẽ). */
  f: number[];
  lo: number;
  hi: number;
  /** λ đang thử, null nếu chưa thử. */
  lam: number | null;
  g: number;
  c: number;
  chosen: boolean[];
  ans: number | null;
}

export const LIMIT = 12;

export function parseE27(text: string): ParseResult<E27Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng 1 cần hai số n và K.' };
  if (tok.some((x) => !/^-?\d+$/.test(x))) return { ok: false, error: 'Dữ liệu chỉ gồm số nguyên.' };
  const v = tok.map(Number);
  const [n, K] = v;
  if (n < 1 || n > 100000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (K < 0 || K > n) return { ok: false, error: `K = ${K}: đề cho 0 ≤ K ≤ n.` };
  if (v.length !== 2 + n) return { ok: false, error: `Cần đúng ${n} số a[i], đang có ${v.length - 2}.` };
  const a = v.slice(2);
  const bad = a.findIndex((x) => x < 0 || x > 1000000);
  if (bad >= 0) return { ok: false, error: `a[${bad + 1}] = ${a[bad]}: đề cho 0 ≤ a[i] ≤ 10^6.` };
  return { ok: true, value: { n, K, a } };
}

/** QHĐ có phí λ: (g, c) với c ít nhất; kèm tập quầy khi cần vẽ. */
export function penalized(a: number[], lam: number, withSet: boolean): { g: number; c: number; chosen: boolean[] } {
  const n = a.length;
  let v0 = 0;
  let c0 = 0;
  let v1 = -Infinity;
  let c1 = 0;
  // from0[i]: trạng thái "không mở ở i" lấy từ trạng thái nào của i − 1 (0 hoặc 1)
  const from0: number[] = withSet ? new Array<number>(n).fill(0) : [];
  for (let i = 0; i < n; i++) {
    const ov = v0 + a[i] - lam;
    const oc = c0 + 1;
    const take1 = v1 > v0 || (v1 === v0 && c1 < c0);
    if (withSet) from0[i] = take1 ? 1 : 0;
    if (take1) {
      v0 = v1;
      c0 = c1;
    }
    v1 = ov;
    c1 = oc;
  }
  const end1 = v1 > v0 || (v1 === v0 && c1 < c0);
  const g = end1 ? v1 : v0;
  const c = end1 ? c1 : c0;
  const chosen = new Array<boolean>(n).fill(false);
  if (withSet) {
    let st = end1 ? 1 : 0;
    for (let i = n - 1; i >= 0; i--) {
      if (st === 1) {
        chosen[i] = true;
        st = 0;
      } else st = from0[i];
    }
  }
  return { g, c, chosen };
}

/** f(k) chính xác bằng QHĐ theo số quầy (chỉ để vẽ đường cong). */
function exactF(a: number[]): number[] {
  const kmax = Math.ceil(a.length / 2);
  let f0 = [0, ...new Array<number>(kmax).fill(-Infinity)];
  let f1 = new Array<number>(kmax + 1).fill(-Infinity);
  for (const x of a) {
    const n0 = f0.map((v, k) => Math.max(v, f1[k]));
    const n1 = f0.map((_, k) => (k ? f0[k - 1] + x : -Infinity));
    f0 = n0;
    f1 = n1;
  }
  return f0.map((v, k) => Math.max(v, f1[k]));
}

function* run(input: E27Input, record: boolean): Generator<Step<E27State>, string, void> {
  const { K, a } = input;
  const f = record ? exactF(a) : [];
  let lo = 0;
  let hi = a.reduce((m, x) => Math.max(m, x), 0) + 1;
  const counters = { visit: 0, compare: 0 };
  let asked = false;
  const mk = (anchor: string, message: string, c: Partial<E27State>, vars: Record<string, string | number>, extra: Partial<Step<E27State>> = {}): Step<E27State> => ({
    anchor,
    state: { a, K, f, lo, hi, lam: null, g: 0, c: 0, chosen: [], ans: null, ...c },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  if (record) yield mk('chat', `λ là phí mỗi quầy. λ = ${hi} (lớn hơn mọi a[i]) thì không mở quầy nào; λ = 0 thì mở bao nhiêu cũng được. Tìm λ nhỏ nhất trong [${lo}, ${hi}] mà số quầy ≤ K = ${K}.`, {}, { lo, hi });
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const r = penalized(a, mid, record);
    counters.visit += a.length;
    counters.compare++;
    if (record) yield mk('qhd', `Thử λ = ${mid}: QHĐ O(n) với mỗi quầy bị trừ ${mid}. Tốt nhất g = ${r.g}, dùng ít nhất c = ${r.c} quầy.`, { lam: mid, g: r.g, c: r.c, chosen: r.chosen }, { 'λ': mid, g: r.g, c: r.c });
    const ok = r.c <= K;
    if (record) {
      let extra: Partial<Step<E27State>> = {};
      if (!asked) {
        asked = true;
        extra = {
          ask: {
            prompt: `λ = ${mid} cho c = ${r.c} quầy, K = ${K}. Bước chặt tiếp theo làm gì?`,
            ...choices(ok ? `hi = ${mid}: λ này đủ lớn, thử nhỏ hơn` : `lo = ${mid + 1}: phí quá rẻ, phải tăng λ`, [ok ? `lo = ${mid + 1}: phí quá rẻ, phải tăng λ` : `hi = ${mid}: λ này đủ lớn, thử nhỏ hơn`]),
            explain: ok ? `c = ${r.c} ≤ K: phí ${mid} đã ép được số quầy xuống đủ ít; tìm λ nhỏ hơn nữa.` : `c = ${r.c} > K: phí ${mid} chưa đủ để bớt quầy, λ phải lớn hơn.`,
          },
        };
      }
      if (ok) hi = mid;
      else lo = mid + 1;
      yield mk('chat', ok ? `c = ${r.c} ≤ K: giữ λ = ${mid} làm ứng viên, hi = ${mid}.` : `c = ${r.c} > K: λ = ${mid} còn rẻ, lo = ${mid + 1}.`, { lam: mid, g: r.g, c: r.c, chosen: r.chosen }, { lo, hi }, extra);
    } else if (ok) hi = mid;
    else lo = mid + 1;
  }
  const r = penalized(a, lo, record);
  counters.visit += a.length;
  const ans = r.g + lo * K;
  if (record) {
    const wrong = [r.g, ans + lo, Math.max(...f), r.g + lo * r.c].filter((x, k, arr) => x !== ans && Number.isFinite(x) && arr.indexOf(x) === k).slice(0, 3);
    yield mk(
      'in',
      `λ = ${lo}: g = ${r.g}, c = ${r.c}. Đường thẳng độ dốc λ chạm đường cong f tại k = K = ${K} (hoặc trên đoạn phẳng chứa K), nên f(K) = g + λ·K = ${r.g} + ${lo}·${K} = ${ans}.`,
      { lam: lo, g: r.g, c: r.c, chosen: r.chosen, ans },
      { 'λ': lo, 'đáp án': ans },
      wrong.length
        ? {
            ask: {
              prompt: `λ cuối = ${lo}, g(λ) = ${r.g}. In ra bao nhiêu?`,
              ...choices(String(ans), wrong.map(String)),
              explain: `g đã trừ λ cho mỗi quầy; cộng trả lại λ·K: ${r.g} + ${lo}·${K} = ${ans}. Cộng λ·c thay vì λ·K chỉ đúng khi c = K.`,
            },
          }
        : {},
    );
  }
  return String(ans);
}

export function* traceE27(input: E27Input): Generator<Step<E27State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { a: [], K: 0, f: [], lo: 0, hi: 0, lam: null, g: 0, c: 0, chosen: [], ans: null }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsE27: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '7 2\n4 9 3 8 2 7 6' },
  { label: 'Giới hạn không ràng buộc', kind: 'thuong', text: '5 3\n5 1 5 1 5' },
  { label: 'K = 0', kind: 'bien', text: '3 0\n4 5 6' },
  { label: 'Toàn số bằng nhau', kind: 'bien', text: '6 2\n3 3 3 3 3 3' },
  { label: 'Tham lam sai', kind: 'xau-nhat', text: '6 2\n1 9 10 9 1 1' },
];

export const coreE27: SimCore<E27Input, E27State> = {
  inputHelp: 'Dòng 1: n K (1 ≤ n ≤ 10^5, 0 ≤ K ≤ n). Dòng 2: a[1..n] (0..10^6). Hình được vẽ khi n ≤ 12.',
  parse: parseE27,
  presets: presetsE27,
  random: () => {
    const n = randInt(6, 12);
    const a = Array.from({ length: n }, () => randInt(0, 20));
    return `${n} ${randInt(1, Math.ceil(n / 2))}\n${a.join(' ')}`;
  },
  trace: traceE27,
};

/** Giải trọn bài QUAYHANG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE27(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
