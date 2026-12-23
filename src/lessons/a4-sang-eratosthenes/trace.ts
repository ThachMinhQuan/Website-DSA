// A4: sàng Eratosthenes trên lưới số, gạch bội của từng số nguyên tố bắt đầu từ i².
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A4Input {
  n: number;
}

export interface A4State {
  n: number;
  isPrime: number[];
  i: number | null;
  j: number | null;
  /** Mọi số nhỏ hơn mốc này mà chưa bị gạch đã chắc chắn là số nguyên tố. */
  sure: number;
  done: boolean;
  pi: number | null;
}

const MAX_N = 150;

export function parseA4(text: string): ParseResult<A4Input> {
  const r = parseInts(text.replace(/\n/g, ' '));
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== 1) return { ok: false, error: `Cần đúng một số n, đang có ${r.nums.length} số.` };
  const n = r.nums[0];
  if (n < 2 || n > MAX_N) return { ok: false, error: `n = ${n}: mô phỏng nhận n từ 2 đến ${MAX_N} để lưới số vừa màn hình.` };
  return { ok: true, value: { n } };
}

function* sieveTrace(n: number, record: boolean): Generator<Step<A4State>, number[], void> {
  const isPrime = new Array<number>(n + 1).fill(1);
  isPrime[0] = 0;
  if (n >= 1) isPrime[1] = 0;
  let assign = 0;
  let visit = 0;
  let sure = 2;
  const mk = (anchor: string, i: number | null, j: number | null, message: string, extra: Partial<Step<A4State>> = {}, done = false, pi: number | null = null): Step<A4State> => {
    const marks: Mark[] = [];
    if (record) {
      for (let v = 1; v <= n; v++) {
        let role: Mark['role'];
        if (!isPrime[v]) role = 'loai';
        else if (done) role = 'ket-qua';
        else if (v === i) role = 'dang-xet';
        else if (v < sure) role = 'da-chot';
        else role = 'chua-xet';
        if (v === j) role = 'so-sanh';
        marks.push({ target: `v:${v}`, role });
      }
    }
    return {
      anchor,
      state: { n, isPrime: record ? [...isPrime] : [], i, j, sure, done, pi },
      marks,
      vars: { n, i: i ?? '–', 'i·i': i !== null ? i * i : '–', j: j ?? '–' },
      counters: { assign, visit },
      message,
      ...extra,
    };
  };
  yield mk('khoi-tao', null, null, `Coi mọi số từ 2 đến ${n} là "có thể nguyên tố". 0 và 1 không phải số nguyên tố.`);
  for (let i = 2; ; i++) {
    if (i * i > n) {
      sure = n + 1;
      yield mk('vong-i', i, null, `i = ${i}: i·i = ${i * i} > ${n}. Mọi hợp số ≤ ${n} có ước nguyên tố ≤ √${n}, nên đã bị gạch hết. Dừng.`);
      break;
    }
    yield mk('vong-i', i, null, `i = ${i}: i·i = ${i * i} ≤ ${n}.`);
    visit++;
    if (!isPrime[i]) {
      yield mk('la-nt', i, null, `${i} đã bị gạch (là bội của một số nguyên tố nhỏ hơn). Các bội của ${i} cũng đã bị gạch theo số đó: bỏ qua.`);
      continue;
    }
    sure = i * i;
    yield mk('la-nt', i, null, `${i} chưa bị gạch nên là số nguyên tố. Mọi số chưa bị gạch nhỏ hơn ${i}² = ${i * i} cũng chắc chắn là số nguyên tố.`, {
      ask: {
        prompt: `Gạch các bội của ${i}. Bắt đầu từ số nào?`,
        ...choices(i * i, [2 * i, i + 1, i * i + i]),
        explain: `Các bội nhỏ hơn ${i}·${i} có dạng ${i}·k với k < ${i}, đã bị gạch khi xét ước nguyên tố của k.`,
      },
    });
    yield mk('vong-j', i, i * i, `Gạch các bội của ${i} bắt đầu từ ${i}·${i} = ${i * i}, bước nhảy ${i}.`);
    for (let j = i * i; j <= n; j += i) {
      const was = isPrime[j];
      isPrime[j] = 0;
      assign++;
      yield mk('gach', i, j, was ? `Gạch ${j} = ${i} · ${j / i}.` : `${j} = ${i} · ${j / i} đã bị gạch trước đó, gạch lại không đổi gì.`);
    }
  }
  return isPrime;
}

export function* traceA4(input: A4Input): Generator<Step<A4State>, number[], void> {
  const n = input.n;
  const gen = sieveTrace(n, true);
  let r = gen.next();
  let last: Step<A4State> | null = null;
  while (!r.done) {
    last = r.value;
    yield r.value;
    r = gen.next();
  }
  const isPrime = r.value;
  const pi = isPrime.reduce((s, v) => s + v, 0);
  const primes = isPrime.map((v, k) => (v ? k : -1)).filter((k) => k > 0);
  const base = last!;
  const finalMarks: Mark[] = Array.from({ length: n }, (_, k) => ({ target: `v:${k + 1}`, role: isPrime[k + 1] ? 'ket-qua' : 'loai' }));
  yield { ...base, anchor: 'dem', state: { ...base.state, done: true, pi, i: null, j: null }, marks: finalMarks, vars: { n, 'π(n)': pi }, message: `Đếm cộng dồn: có ${pi} số nguyên tố ≤ ${n}: ${primes.join(', ')}.` };
  yield {
    ...base,
    anchor: 'tra-loi',
    state: { ...base.state, done: true, pi, i: null, j: null },
    marks: finalMarks,
    vars: { n, 'cnt[n]': pi },
    message: `Mỗi truy vấn x chỉ cần đọc cnt[x], không phải sàng lại.`,
  };
  return isPrime;
}

export const presetsA4: Preset[] = [
  { label: 'n = 50', kind: 'thuong', text: '50' },
  { label: 'n = 100', kind: 'thuong', text: '100' },
  { label: 'n = 3: không gạch lần nào', kind: 'bien', text: '3' },
  { label: 'n = 49 = 7²: dừng đúng ở 7', kind: 'bien', text: '49' },
  { label: 'n = 150', kind: 'xau-nhat', text: '150' },
];

export const coreA4: SimCore<A4Input, A4State> = {
  inputHelp: `Một số nguyên n, từ 2 đến ${MAX_N}.`,
  parse: parseA4,
  presets: presetsA4,
  random: () => String(randInt(20, 120)),
  trace: traceA4,
};

/** Giải trọn bài SANG bằng generator ở trên (không ghi lại trạng thái từng bước để chạy nhanh). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  const q = t[1];
  const isPrime = n >= 2 ? runToEnd(sieveTrace(n, false)) : new Array<number>(n + 1).fill(0);
  const cnt = new Array<number>(n + 1).fill(0);
  for (let v = 1; v <= n; v++) cnt[v] = cnt[v - 1] + isPrime[v];
  return (
    t
      .slice(2, 2 + q)
      .map((x) => cnt[x])
      .join('\n') + '\n'
  );
}
