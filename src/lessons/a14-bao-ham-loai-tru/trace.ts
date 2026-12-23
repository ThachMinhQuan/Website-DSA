// A14: duyệt mọi tập con khác rỗng S của các số a_i (mặt nạ bit), cộng hoặc trừ ⌊N / BCNN(S)⌋
// tùy |S| lẻ hay chẵn.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A14Input {
  N: bigint;
  a: bigint[];
}

export interface MaskRow {
  mask: number;
  l: string;
  cnt: string;
  sign: '+' | '−' | '';
}

export interface A14State {
  N: string;
  a: string[];
  mask: number;
  l: string;
  ans: string;
  rows: MaskRow[];
}

const MAX_K = 5;

export function parseA14(text: string): ParseResult<A14Input> {
  const lines = text.trim().split('\n').map((s) => s.trim()).filter(Boolean);
  const t = lines.join(' ').split(/\s+/).filter(Boolean);
  for (const v of t) if (!/^\d+$/.test(v)) return { ok: false, error: `"${v}" không phải số nguyên dương.` };
  if (t.length < 2) return { ok: false, error: 'Dòng 1 cần hai số N và k.' };
  const N = BigInt(t[0]);
  const k = Number(t[1]);
  if (N < 1n || N > 10n ** 18n) return { ok: false, error: `N = ${N}: cần 1 ≤ N ≤ 10^18.` };
  if (k < 1 || k > MAX_K) return { ok: false, error: `k = ${k}: mô phỏng nhận 1 ≤ k ≤ ${MAX_K} (tối đa ${2 ** MAX_K - 1} tập con).` };
  if (t.length !== 2 + k) return { ok: false, error: `Cần đúng k = ${k} số a_i ở dòng 2, đang có ${t.length - 2}.` };
  const a = t.slice(2).map((v) => BigInt(v));
  const bad = a.find((x) => x < 1n || x > 10n ** 18n);
  if (bad !== undefined) return { ok: false, error: `a_i = ${bad}: cần 1 ≤ a_i ≤ 10^18.` };
  return { ok: true, value: { N, a } };
}

const gcd = (x: bigint, y: bigint): bigint => {
  while (y) [x, y] = [y, x % y];
  return x;
};
export const popcount = (m: number) => {
  let c = 0;
  for (; m; m &= m - 1) c++;
  return c;
};
export const members = (mask: number, k: number) => Array.from({ length: k }, (_, i) => i).filter((i) => (mask >> i) & 1);

function* compute(input: A14Input, record: boolean): Generator<Step<A14State>, string, void> {
  const { N, a } = input;
  const k = a.length;
  let ans = 0n;
  let mask = 0;
  let l = 1n;
  let compare = 0;
  let assign = 0;
  const rows: MaskRow[] = [];
  const DUMMY = { anchor: '', state: null as unknown as A14State, marks: [], vars: {}, counters: {}, message: '' } as Step<A14State>;
  const mk = (anchor: string, vars: Record<string, string | number>, message: string, extra: Partial<Step<A14State>> = {}): Step<A14State> =>
    record
      ? {
          anchor,
          state: { N: String(N), a: a.map(String), mask, l: String(l), ans: String(ans), rows: rows.map((r) => ({ ...r })) },
          marks: members(mask, k).map((i) => ({ target: `a:${i}`, role: 'dang-xet' as const })),
          vars: { mask: mask.toString(2).padStart(k, '0'), l: String(l), cnt: '–', ...vars, ans: String(ans) },
          counters: { compare, assign },
          message,
          ...extra,
        }
      : DUMMY;
  const setName = (m: number) => `{${members(m, k).map((i) => a[i]).join(', ')}}`;

  for (mask = 1; mask < 1 << k; mask++) {
    l = 1n;
    const row: MaskRow = { mask, l: '', cnt: '', sign: '' };
    rows.push(row);
    compare++;
    if (record) yield mk('vong-mask', {}, `mask = ${mask.toString(2).padStart(k, '0')}: tập S = ${setName(mask)}, |S| = ${popcount(mask)}.`);
    let over = false;
    for (let i = 0; i < k && !over; i++) {
      if (!((mask >> i) & 1)) continue;
      const g = gcd(l, a[i]);
      compare++;
      if (l / g > N / a[i]) {
        over = true;
        row.l = '> N';
        if (record) yield mk('tran', {}, `BCNN(${l}, ${a[i]}) = ${(l / g) * a[i]} > N = ${N}: không số nào trong [1, N] chia hết cho mọi số của S. Bỏ qua tập này (đóng góp 0).`);
      } else {
        const old = l;
        l = (l / g) * a[i];
        assign++;
        row.l = String(l);
        if (record) yield mk('bcnn', {}, `l = BCNN(${old}, ${a[i]}) = ${old} / ${g} · ${a[i]} = ${l}. Số chia hết cho mọi số của S chính là bội của l.`);
      }
    }
    if (over) continue;
    const cnt = N / l;
    row.cnt = String(cnt);
    assign++;
    const odd = popcount(mask) % 2 === 1;
    if (record)
      yield mk('dem', { cnt: String(cnt) }, `Có ⌊${N} / ${l}⌋ = ${cnt} bội của ${l} trong [1, N].`, {
        ask: {
          prompt: `|S| = ${popcount(mask)}. Cộng hay trừ ${cnt} vào đáp án?`,
          options: ['Cộng', 'Trừ'],
          answer: odd ? 0 : 1,
          explain: odd ? 'Tập con có lẻ phần tử mang dấu cộng.' : 'Tập con có chẵn phần tử mang dấu trừ.',
        },
      });
    row.sign = odd ? '+' : '−';
    const old = ans;
    ans += odd ? cnt : -cnt;
    assign++;
    if (record) yield mk(odd ? 'cong' : 'tru', { cnt: String(cnt) }, `|S| = ${popcount(mask)} ${odd ? 'lẻ: cộng' : 'chẵn: trừ'}. ans = ${old} ${odd ? '+' : '−'} ${cnt} = ${ans}.`);
  }
  mask = 0;
  if (record) yield mk('in-kq', {}, `Đã xét ${(1 << k) - 1} tập con. Số các số trong [1, ${N}] chia hết cho ít nhất một số là ${ans}.`);
  return String(ans);
}

export function* traceA14(input: A14Input): Generator<Step<A14State>, string, void> {
  return yield* compute(input, true);
}

export const presetsA14: Preset[] = [
  { label: 'N = 100: 2, 3, 5', kind: 'thuong', text: '100 3\n2 3 5' },
  { label: 'N = 30: 6, 10, 15', kind: 'thuong', text: '30 3\n6 10 15' },
  { label: 'N = 20: 2, 3', kind: 'thuong', text: '20 2\n2 3' },
  { label: 'Có số chia hết số khác: 2, 4', kind: 'bien', text: '50 2\n2 4' },
  { label: 'BCNN vượt N', kind: 'bien', text: '1000000000000000000 2\n1000000000000000000 999999999999999999' },
  { label: 'k = 5: 31 tập con', kind: 'xau-nhat', text: '1000 5\n2 3 5 7 11' },
];

export const coreA14: SimCore<A14Input, A14State> = {
  inputHelp: `Dòng 1: N và k (1 ≤ N ≤ 10^18, 1 ≤ k ≤ ${MAX_K}). Dòng 2: k số a_i.\nVới k ≤ 3 mô phỏng vẽ thêm biểu đồ Venn.`,
  parse: parseA14,
  presets: presetsA14,
  random: () => {
    const k = randInt(2, 4);
    return `${randInt(30, 500)} ${k}\n${Array.from({ length: k }, () => randInt(2, 15)).join(' ')}`;
  },
  trace: traceA14,
};

/** Giải trọn bài BAOHAM bằng generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const k = Number(t[1]);
  return runToEnd(compute({ N: BigInt(t[0]), a: t.slice(2, 2 + k).map((v) => BigInt(v)) }, false)) + '\n';
}
