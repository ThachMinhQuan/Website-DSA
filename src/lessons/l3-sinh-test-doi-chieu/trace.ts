// L3: vòng đối chiếu (stress test). Bộ sinh x = (1103515245·x + 12345) mod 2^31 có tích vượt 2^53 nên dùng BigInt.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface L3Input {
  seed: number;
  R: number;
  nmax: number;
  lo: number;
  hi: number;
}

export interface Round {
  t: number;
  a: number[];
  A: number;
  B: number;
}

export interface L3State {
  params: L3Input;
  history: Round[];
  t: number;
  a: number[];
  A: number | null;
  B: number | null;
  best: [number, number] | null; // đoạn tốt nhất của trâu (chỉ số)
  found: boolean;
  phase: 'sinh' | 'trau' | 'nhanh' | 'so-sanh' | 'in' | 'none';
}

export const LIMIT_R = 200;
export const LIMIT_N = 12;

export function parseL3(text: string): ParseResult<L3Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  if (tok.length !== 5) return { ok: false, error: `Cần đúng 5 số: seed R nmax lo hi (đang có ${tok.length}).` };
  const [seed, R, nmax, lo, hi] = tok.map(Number);
  if (seed < 0 || seed >= 2 ** 31) return { ok: false, error: `seed = ${seed}: đề cho 0 ≤ seed < 2^31.` };
  if (R < 1 || R > 1000) return { ok: false, error: `R = ${R}: đề cho 1 ≤ R ≤ 1000.` };
  if (nmax < 1 || nmax > 30) return { ok: false, error: `nmax = ${nmax}: đề cho 1 ≤ nmax ≤ 30.` };
  if (lo < -1000 || hi > 1000 || lo > hi) return { ok: false, error: `Cần −1000 ≤ lo ≤ hi ≤ 1000, đang có lo = ${lo}, hi = ${hi}.` };
  return { ok: true, value: { seed, R, nmax, lo, hi } };
}

function trau(a: number[]): [number, number, number] {
  let best = -Infinity;
  let bi = 0;
  let bj = 0;
  for (let i = 0; i < a.length; i++) {
    let s = 0;
    for (let j = i; j < a.length; j++) {
      s += a[j];
      if (s > best) [best, bi, bj] = [s, i, j];
    }
  }
  return [best, bi, bj];
}

function nhanh(a: number[]) {
  let best = 0;
  let cur = 0;
  for (const v of a) {
    cur = Math.max(cur + v, 0);
    best = Math.max(best, cur);
  }
  return best;
}

function makeRounds(p: L3Input): { tests: number[][]; fail: number } {
  let x = BigInt(p.seed);
  const rnd = (lo: number, hi: number) => {
    x = (1103515245n * x + 12345n) % 2147483648n;
    return lo + Number(x % BigInt(hi - lo + 1));
  };
  const tests: number[][] = [];
  for (let t = 1; t <= p.R; t++) {
    const n = rnd(1, p.nmax);
    const a = Array.from({ length: n }, () => rnd(p.lo, p.hi));
    tests.push(a);
    if (trau(a)[0] !== nhanh(a)) return { tests, fail: t };
  }
  return { tests, fail: 0 };
}

function* run(input: L3Input, record: boolean): Generator<Step<L3State>, string, void> {
  const { tests, fail } = makeRounds(input);
  const counters = { compare: 0 };
  const history: Round[] = [];
  const mk = (anchor: string, t: number, a: number[], A: number | null, B: number | null, best: [number, number] | null, message: string, vars: Record<string, string | number>, extra: Partial<Step<L3State>> = {}): Step<L3State> => ({
    anchor,
    state: { params: input, history: [...history], t, a, A, B, best, found: anchor === 'in' && fail > 0, phase: anchor as L3State['phase'] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let k = 0; k < tests.length; k++) {
    const t = k + 1;
    const a = tests[k];
    const [A, bi, bj] = trau(a);
    const B = nhanh(a);
    counters.compare++;
    const detail = t === 1 || t === fail;
    if (record && detail) {
      yield mk('sinh', t, a, null, null, null, `Lượt ${t}: bộ sinh cho n = ${a.length} và dãy [${a.join(', ')}].`, { 'lượt': t, n: a.length });
      yield mk('trau', t, a, A, null, [bi, bj], `Trâu xét mọi đoạn: lớn nhất là đoạn ${bi + 1}..${bj + 1}, tổng ${A}.`, { 'lượt': t, n: a.length, 'trâu': A });
      yield mk('nhanh', t, a, A, B, [bi, bj], `Lời giải nhanh (Kadane, best = 0 lúc đầu) trả về ${B}.`, { 'lượt': t, n: a.length, 'trâu': A, 'nhanh': B });
    }
    if (A !== B) {
      history.push({ t, a, A, B });
      if (record) {
        yield mk('so-sanh', t, a, A, B, [bi, bj], `Khác nhau: trâu = ${A}, nhanh = ${B}. Đã tìm được bộ test làm lời giải nhanh sai.`, { 'lượt': t, 'trâu': A, 'nhanh': B }, {
          ask: {
            prompt: `Dãy [${a.join(', ')}]: trâu = ${A} nhưng nhanh = ${B}. Lỗi nằm ở đâu?`,
            ...choices('best = 0 lúc đầu: khi mọi số âm, nhanh vẫn trả 0 (đoạn rỗng)', ['Trâu bỏ sót đoạn một phần tử', 'Bộ sinh tạo số ngoài khoảng [lo, hi]']),
            explain: `Đề yêu cầu đoạn khác rỗng. Mọi số đều âm thì đáp án là số lớn nhất (${A}), nhưng best = 0 và cur bị đặt lại 0 nên nhanh trả 0.`,
          },
        });
        yield mk('in', t, a, A, B, [bi, bj], `In lượt ${t}, bộ test và hai kết quả. Bộ test nhỏ như vậy giúp tìm lỗi bằng tay rất nhanh.`, { 'lượt': t, 'trâu': A, 'nhanh': B });
      }
      return `${t}\n${a.length}\n${a.join(' ')}\n${A} ${B}`;
    }
    history.push({ t, a, A, B });
    if (record) {
      const last = t === input.R;
      const extra: Partial<Step<L3State>> = last
        ? {
            ask: {
              prompt: `Đã chạy ${input.R} lượt, lượt nào trâu và nhanh cũng bằng nhau. Kết luận nào đúng?`,
              ...choices('Chưa chắc nhanh đúng: bộ sinh có thể chưa tạo ra kiểu dữ liệu gây lỗi', ['Lời giải nhanh chắc chắn đúng', 'Trâu cũng sai giống nhanh']),
              explain: `Ở đây ${input.lo >= 0 ? 'mọi số ≥ 0 nên không bao giờ có dãy toàn âm, là kiểu duy nhất làm nhanh sai' : 'dãy toàn âm hiếm gặp khi n lớn'}. Đối chiếu chỉ chứng minh được là có lỗi, không chứng minh được là không có lỗi.`,
            },
          }
        : {};
      yield mk('so-sanh', t, a, A, B, [bi, bj], `Lượt ${t}: [${a.join(', ')}], trâu = nhanh = ${A}. Khớp, sang lượt sau.`, { 'lượt': t, 'trâu': A, 'nhanh': B }, extra);
    }
  }
  if (record) yield mk('in', input.R, [], null, null, null, `Hết ${input.R} lượt mà không thấy khác nhau: in KHONG.`, {});
  return 'KHONG';
}

export function* traceL3(input: L3Input): Generator<Step<L3State>, string, void> {
  if (input.R > LIMIT_R || input.nmax > LIMIT_N) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { params: input, history: [], t: 0, a: [], A: null, B: null, best: null, found: false, phase: 'none' },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi R ≤ ${LIMIT_R} và nmax ≤ ${LIMIT_N}. Kết quả: ${res.split('\n').join(' | ')}.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsL3: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '20 30 6 -10 10' },
  { label: 'Giá trị lệch âm: lỗi lộ ngay', kind: 'thuong', text: '2026 50 6 -9 3' },
  { label: 'Giá trị không âm: không bao giờ thấy lỗi', kind: 'bien', text: '1 100 5 0 9' },
  { label: 'n lớn: dãy toàn âm rất hiếm', kind: 'xau-nhat', text: '5 200 12 -10 10' },
];

export const coreL3: SimCore<L3Input, L3State> = {
  inputHelp: 'Một dòng: seed R nmax lo hi (0 ≤ seed < 2^31, 1 ≤ R ≤ 1000, 1 ≤ nmax ≤ 30, −1000 ≤ lo ≤ hi ≤ 1000). Hình được vẽ khi R ≤ 200 và nmax ≤ 12.',
  parse: parseL3,
  presets: presetsL3,
  random: () => `${randInt(0, 99999)} ${randInt(10, 60)} ${randInt(2, 8)} ${-randInt(1, 10)} ${randInt(0, 10)}`,
  trace: traceL3,
};

/** Giải trọn bài TIMLOI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseL3(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
