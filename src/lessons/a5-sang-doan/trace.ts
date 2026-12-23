// A5: sàng trên đoạn [L, R]. Với mỗi số nguyên tố p ≤ √R, tìm bội đầu tiên trong đoạn rồi gạch theo bước p, dùng chỉ số x − L.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A5Input {
  L: number;
  R: number;
}

export interface A5State {
  L: number;
  R: number;
  primes: number[];
  p: number | null;
  start: number | null;
  x: number | null;
  seg: number[];
  done: boolean;
}

const MAX_LEN = 30;
const MAX_R = 1_000_000;

export function parseA5(text: string): ParseResult<A5Input> {
  const r = parseInts(text.replace(/\n/g, ' '));
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== 2) return { ok: false, error: `Cần đúng hai số L và R, đang có ${r.nums.length} số.` };
  const [L, R] = r.nums;
  if (L < 1) return { ok: false, error: `L = ${L} phải ≥ 1.` };
  if (R < L) return { ok: false, error: `R = ${R} nhỏ hơn L = ${L}.` };
  if (R > MAX_R) return { ok: false, error: `R = ${R} lớn hơn 10^6: mô phỏng giới hạn để danh sách số nguyên tố nhỏ không quá dài.` };
  if (R - L + 1 > MAX_LEN) return { ok: false, error: `Đoạn có ${R - L + 1} số; mô phỏng vẽ tối đa ${MAX_LEN} ô. Hãy thu hẹp đoạn.` };
  return { ok: true, value: { L, R } };
}

function isqrt(n: number): number {
  let r = Math.floor(Math.sqrt(n));
  while (r * r > n) r--;
  while ((r + 1) * (r + 1) <= n) r++;
  return r;
}

function smallPrimes(lim: number): number[] {
  const s = new Array<number>(lim + 1).fill(1);
  const ps: number[] = [];
  for (let i = 2; i <= lim; i++)
    if (s[i]) {
      ps.push(i);
      for (let j = i * i; j <= lim; j += i) s[j] = 0;
    }
  return ps;
}

function* segTrace(L: number, R: number): Generator<Step<A5State>, number, void> {
  const lim = isqrt(R);
  const primes = smallPrimes(lim);
  const seg = new Array<number>(R - L + 1).fill(1);
  let assign = 0;
  let visit = 0;
  const mk = (anchor: string, p: number | null, start: number | null, x: number | null, message: string, extra: Partial<Step<A5State>> = {}, done = false): Step<A5State> => {
    const marks: Mark[] = seg.map((v, k) => ({
      target: `s:${k}`,
      role: !v ? 'loai' : done ? 'ket-qua' : L + k === x ? 'so-sanh' : L + k === start ? 'dang-xet' : 'chua-xet',
    }));
    if (x !== null && !seg[x - L]) marks[x - L] = { target: `s:${x - L}`, role: 'so-sanh' };
    if (p !== null) marks.push({ target: `p:${p}`, role: 'dang-xet' });
    return {
      anchor,
      state: { L, R, primes, p, start, x, seg: [...seg], done },
      marks,
      vars: { L, R, '√R': lim, p: p ?? '–', start: start ?? '–', x: x ?? '–', 'x − L': x !== null ? x - L : '–' },
      counters: { assign, visit },
      message,
      ...extra,
    };
  };
  yield mk('nt-nho', null, null, null, `Sàng thường đến ⌊√R⌋ = ${lim}: được ${primes.length} số nguyên tố nhỏ${primes.length ? ` (${primes.slice(0, 12).join(', ')}${primes.length > 12 ? ', …' : ''})` : ''}. Mọi hợp số trong đoạn có ước nguyên tố trong danh sách này.`);
  yield mk('khoi-tao', null, null, null, `Tạo mảng seg gồm R − L + 1 = ${R - L + 1} ô; ô k ứng với số L + k. Ban đầu coi mọi số là có thể nguyên tố.`);
  for (const p of primes) {
    visit++;
    yield mk('vong-p', p, null, null, `Xét số nguyên tố p = ${p}.`);
    const ceil = Math.ceil(L / p) * p;
    const start = Math.max(p * p, ceil);
    yield mk(
      'boi-dau',
      p,
      start <= R ? start : null,
      null,
      `Bội đầu tiên ≥ L là ⌈${L}/${p}⌉·${p} = ${ceil}; không gạch dưới p² = ${p * p} để giữ lại chính p. start = ${start}${start > R ? `, lớn hơn R: p không có bội nào cần gạch trong đoạn.` : '.'}`,
      {
        ask: {
          prompt: `p = ${p}, L = ${L}. Bội nhỏ nhất của p cần gạch trong đoạn (start) là bao nhiêu?`,
          ...choices(start, [ceil === start ? ceil + p : ceil, Math.floor(L / p) * p, p * p === start ? start + p : p * p].filter((v) => v > 0)),
          explain: `start = max(p², ⌈L/p⌉·p) = max(${p * p}, ${ceil}) = ${start}.`,
        },
      },
    );
    if (start > R) continue;
    yield mk('vong-x', p, start, null, `Gạch ${start}, ${start + p}, … đến R = ${R}. Trong mảng, số x nằm ở ô x − L.`);
    for (let x = start; x <= R; x += p) {
      seg[x - L] = 0;
      assign++;
      yield mk('gach', p, start, x, `Gạch ${x} = ${p} · ${x / p}, ở ô ${x} − ${L} = ${x - L}.`);
    }
  }
  if (L === 1) {
    seg[0] = 0;
    yield mk('so-1', null, null, null, 'L = 1: số 1 không phải số nguyên tố, cũng không bị số nào gạch. Gạch riêng.');
  }
  const cnt = seg.reduce((s, v) => s + v, 0);
  const list = seg.map((v, k) => (v ? L + k : -1)).filter((v) => v > 0);
  yield mk('dem', null, null, null, `Còn ${cnt} số chưa bị gạch: ${list.join(', ') || 'không có'}.`, {}, true);
  return cnt;
}

export function* traceA5(input: A5Input): Generator<Step<A5State>, number, void> {
  return yield* segTrace(input.L, input.R);
}

export const presetsA5: Preset[] = [
  { label: '[100, 129]', kind: 'thuong', text: '100 129' },
  { label: '[1000, 1029]', kind: 'thuong', text: '1000 1029' },
  { label: '[1, 20]: có số 1 và chính các p', kind: 'bien', text: '1 20' },
  { label: 'Đoạn chứa 31² = 961', kind: 'bien', text: '950 975' },
  { label: '[999 971, 1 000 000]', kind: 'xau-nhat', text: '999971 1000000' },
];

export const coreA5: SimCore<A5Input, A5State> = {
  inputHelp: `Hai số L và R: 1 ≤ L ≤ R ≤ 10^6, đoạn dài tối đa ${MAX_LEN} số.\nMỗi ô ghi số x, bên dưới là chỉ số x − L trong mảng.`,
  parse: parseA5,
  presets: presetsA5,
  random: () => {
    const L = randInt(2, 5000);
    return `${L} ${L + randInt(10, 29)}`;
  },
  trace: traceA5,
};

/** Giải trọn bài SANGDOAN bằng generator ở trên. */
export function solve(text: string): string {
  const [L, R] = text.split(/\s+/).filter(Boolean).map(Number);
  return `${runToEnd(segTrace(L, R))}\n`;
}
