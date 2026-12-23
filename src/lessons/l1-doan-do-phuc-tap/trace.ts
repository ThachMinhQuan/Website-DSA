// L1: với mỗi truy vấn (n, T) thử lần lượt 10 lớp độ phức tạp, dừng ở lớp đầu tiên có số phép tính ≤ T·10^8.
// n tới 10^18 nên phép kiểm tra dùng BigInt; log10 (số thực) chỉ để vẽ thanh.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export const NAMES = ['n!', '2^n', 'n^4', 'n^3', 'n^2', 'n*sqrt(n)', 'n*log(n)', 'n', 'sqrt(n)', 'log(n)'];

export interface L1Input {
  q: number;
  rows: [bigint, number][];
}

export interface ClassRow {
  name: string;
  lg: number; // log10 số phép tính (ước lượng để vẽ)
  text: string;
  status: 'chua' | 'dang' | 'vuot' | 'kip';
}

export interface L1State {
  rows: [string, number][];
  cur: number;
  lgB: number;
  B: string;
  classes: ClassRow[];
  answers: string[];
  phase: 'ngan-sach' | 'thu' | 'chon' | 'in' | 'none';
}

export const LIMIT = 8;
const MAXN = 10n ** 18n;

export function parseL1(text: string): ParseResult<L1Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số truy vấn q.' };
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const q = Number(tok[0]);
  if (q < 1 || q > 100000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^5.` };
  if (tok.length !== 1 + 2 * q) return { ok: false, error: `Cần ${q} truy vấn (${2 * q} số), đang có ${tok.length - 1} số.` };
  const rows: [bigint, number][] = [];
  for (let i = 0; i < q; i++) {
    const n = BigInt(tok[1 + 2 * i]);
    const T = Number(tok[2 + 2 * i]);
    if (n < 1n || n > MAXN) return { ok: false, error: `Truy vấn ${i + 1}: n = ${n}, đề cho 1 ≤ n ≤ 10^18.` };
    if (T < 1 || T > 10) return { ok: false, error: `Truy vấn ${i + 1}: T = ${T}, đề cho 1 ≤ T ≤ 10 (giây).` };
    rows.push([n, T]);
  }
  return { ok: true, value: { q, rows } };
}

function isqrt(n: bigint): bigint {
  if (n < 2n) return n;
  let x = BigInt(Math.floor(Math.sqrt(Number(n))));
  while (x * x > n) x--;
  while ((x + 1n) * (x + 1n) <= n) x++;
  return x;
}
const bitLen = (n: bigint) => n.toString(2).length;

/** Số phép tính chính xác của lớp c, hoặc null nếu chắc chắn vượt mọi ngân sách (> 10^30). */
function exactOps(c: number, n: bigint): bigint | null {
  const cap = 10n ** 30n;
  switch (c) {
    case 0: {
      let x = 1n;
      for (let k = 2n; k <= n; k++) {
        x *= k;
        if (x > cap) return null;
      }
      return x;
    }
    case 1:
      return n <= 100n ? 1n << n : null;
    case 2:
    case 3:
    case 4:
      return n ** BigInt(6 - c);
    case 5:
      return n * isqrt(n);
    case 6:
      return n * BigInt(bitLen(n));
    case 7:
      return n;
    case 8:
      return isqrt(n);
    default:
      return BigInt(bitLen(n));
  }
}

function log10Ops(c: number, n: bigint): number {
  const nn = Number(n);
  const lg = Math.log10(nn);
  switch (c) {
    case 0: {
      if (nn <= 1000) {
        let s = 0;
        for (let k = 2; k <= nn; k++) s += Math.log10(k);
        return s;
      }
      return nn * lg - nn * Math.LOG10E + 0.5 * Math.log10(2 * Math.PI * nn); // Stirling
    }
    case 1:
      return nn * Math.log10(2);
    case 2:
    case 3:
    case 4:
      return (6 - c) * lg;
    case 5:
      return lg + Math.log10(Number(isqrt(n)));
    case 6:
      return lg + Math.log10(bitLen(n));
    case 7:
      return lg;
    case 8:
      return Math.log10(Number(isqrt(n)));
    default:
      return Math.log10(bitLen(n));
  }
}

/** Viết số phép tính: chính xác nếu nhỏ, ngược lại dạng a·10^k. */
export function fmtOps(lg: number, exact: bigint | null): string {
  if (exact !== null && exact < 1000000n) return exact.toString();
  if (lg >= 1e6) return `≈ 10^(${lg.toExponential(2).replace('e+', '·10^')})`;
  const k = Math.floor(lg);
  const m = 10 ** (lg - k);
  return `≈ ${m.toFixed(2).replace('.', ',')}·10^${k}`;
}

function* run(input: L1Input, record: boolean): Generator<Step<L1State>, string, void> {
  const answers: string[] = [];
  const counters = { compare: 0 };
  let asked = false;
  const rowsText = input.rows.map(([n, T]) => [n.toString(), T] as [string, number]);
  let classes: ClassRow[] = [];
  let lgB = 8;
  let Bs = '';
  const mk = (anchor: string, cur: number, message: string, vars: Record<string, string | number>, extra: Partial<Step<L1State>> = {}): Step<L1State> => ({
    anchor,
    state: { rows: rowsText, cur, lgB, B: Bs, classes: classes.map((c) => ({ ...c })), answers: [...answers], phase: anchor as L1State['phase'] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let i = 0; i < input.rows.length; i++) {
    const [n, T] = input.rows[i];
    const B = BigInt(T) * 100000000n;
    lgB = Math.log10(T * 1e8);
    Bs = `${T}·10^8`;
    if (record) {
      classes = NAMES.map((name, c) => {
        const lg = log10Ops(c, n);
        return { name, lg, text: fmtOps(lg, exactOps(c, n)), status: 'chua' };
      });
      yield mk('ngan-sach', i, `Truy vấn ${i + 1}: n = ${n}, T = ${T} giây, ngân sách B = ${Bs} phép tính.`, { n: n.toString(), T, B: Bs });
    }
    let c = 0;
    for (;;) {
      counters.compare++;
      const ops = exactOps(c, n);
      const ok = ops !== null && ops <= B;
      if (ok) break;
      if (record) {
        classes[c].status = 'vuot';
        yield mk('thu', i, `${NAMES[c]}: ${classes[c].text} phép tính > B. Quá giờ, thử lớp nhẹ hơn.`, { n: n.toString(), T, B: Bs, 'lớp': NAMES[c], 'phép tính': classes[c].text });
      }
      c++;
    }
    answers.push(NAMES[c]);
    if (record) {
      classes[c].status = 'kip';
      let extra: Partial<Step<L1State>> = {};
      if (!asked) {
        asked = true;
        const wrongs = [c > 0 ? NAMES[c - 1] : NAMES[c + 2], c < 9 ? NAMES[c + 1] : NAMES[c - 2]];
        extra = {
          ask: {
            prompt: `n = ${n}, ngân sách ${Bs} phép tính. Lớp nặng nhất còn kịp giờ là lớp nào?`,
            ...choices(NAMES[c], wrongs),
            explain: `${NAMES[c]} cần ${classes[c].text} phép tính, không vượt ${Bs}; mọi lớp nặng hơn đều vượt.`,
          },
        };
      }
      yield mk('chon', i, `${NAMES[c]}: ${classes[c].text} ≤ B. Kịp giờ, in "${NAMES[c]}".`, { n: n.toString(), T, B: Bs, 'lớp': NAMES[c], 'phép tính': classes[c].text }, extra);
    }
  }
  if (record) yield mk('in', -1, `Đã trả lời ${answers.length} truy vấn.`, {});
  return answers.join('\n');
}

export function* traceL1(input: L1Input): Generator<Step<L1State>, string, void> {
  if (input.q > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { rows: [], cur: -1, lgB: 8, B: '', classes: [], answers: [], phase: 'none' }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi q ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsL1: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '4\n12 1\n100000 1\n1000000000 2\n450 1' },
  { label: 'Giới hạn thường gặp trong đề thi', kind: 'thuong', text: '6\n20 1\n500 1\n5000 1\n200000 1\n1000000 1\n1000000000000000000 1' },
  { label: 'Sát ngưỡng n²: 10000 và 10001', kind: 'bien', text: '3\n10000 1\n10001 1\n14142 2' },
  { label: 'n = 1 và n = 10^18', kind: 'bien', text: '2\n1 1\n1000000000000000000 10' },
  { label: 'Cả 10 lớp đều phải thử', kind: 'xau-nhat', text: '1\n1000000000000000000 1' },
];

export const coreL1: SimCore<L1Input, L1State> = {
  inputHelp: 'Dòng 1: q (1 ≤ q ≤ 10^5). q dòng sau: n T (1 ≤ n ≤ 10^18, 1 ≤ T ≤ 10). Hình được vẽ khi q ≤ 8.',
  parse: parseL1,
  presets: presetsL1,
  random: () => {
    const q = randInt(2, 5);
    const rows = Array.from({ length: q }, () => {
      const e = randInt(1, 12);
      const n = randInt(1, 9) * 10 ** (e - 1) + randInt(0, 9);
      return `${n} ${randInt(1, 3)}`;
    });
    return `${q}\n${rows.join('\n')}`;
  },
  trace: traceL1,
};

/** Giải trọn bài KIPGIO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseL1(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
