// C4: thuật toán sinh hoán vị kế tiếp. Tìm i (đầu đuôi giảm dần), tìm j (phần tử nhỏ nhất lớn hơn a[i] trong đuôi),
// đổi a[i] với a[j], đảo ngược đuôi.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C4Input {
  k: number;
  a: number[];
}

export interface C4State {
  a: number[];
  i: number;
  j: number;
  /** đuôi giảm dần bắt đầu từ đâu (−1 nếu chưa biết) */
  tail: number;
  out: string[];
  done: boolean;
}

const DUMMY = { anchor: '', state: null as unknown as C4State, marks: [], vars: {}, counters: {}, message: '' } as Step<C4State>;

export function parseC4(text: string): ParseResult<C4Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length !== 2) return { ok: false, error: 'Cần đúng 2 dòng: dòng 1 là n k, dòng 2 là hoán vị p.' };
  const h = parseInts(lines[0]);
  if (!h.ok || h.nums.length !== 2) return { ok: false, error: 'Dòng 1 cần đúng hai số n k.' };
  const [n, k] = h.nums;
  if (n < 1 || n > 7) return { ok: false, error: `n = ${n}: mô phỏng nhận 1 ≤ n ≤ 7.` };
  if (k < 1 || k > 8) return { ok: false, error: `k = ${k}: mô phỏng nhận 1 ≤ k ≤ 8.` };
  const r = parseInts(lines[1]);
  if (!r.ok) return { ok: false, error: `Dòng 2: "${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== n) return { ok: false, error: `Dòng 2 cần ${n} số, đang có ${r.nums.length}.` };
  const sorted = [...r.nums].sort((x, y) => x - y);
  if (sorted.some((v, i) => v !== i + 1)) return { ok: false, error: `Dòng 2 phải là một hoán vị của 1..${n} (mỗi số đúng một lần).` };
  return { ok: true, value: { k, a: r.nums } };
}

function* permGen(input: C4Input, record: boolean): Generator<Step<C4State>, string[], void> {
  const a = [...input.a];
  const n = a.length;
  const out: string[] = [];
  let i = -1;
  let j = -1;
  let tail = -1;
  let done = false;
  let compare = 0;
  let swap = 0;
  let askedJ = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<C4State>> = {}): Step<C4State> =>
    record
      ? { anchor, state: { a: [...a], i, j, tail, out: [...out], done }, marks, vars: { i, j, 'hoán vị': a.join(' '), 'đã in': out.length }, counters: { compare, swap }, message, ...extra }
      : DUMMY;

  for (let t = 0; t < input.k; t++) {
    i = n - 2;
    j = -1;
    tail = n - 1;
    while (i >= 0 && (compare++, a[i] > a[i + 1])) {
      tail = i;
      if (record) yield mk('tim-i', `a[${i}] = ${a[i]} > a[${i + 1}] = ${a[i + 1]}: đuôi từ ${i} vẫn giảm dần, lùi i.`, [{ target: `a:${i}`, role: 'so-sanh' }, { target: `a:${i + 1}`, role: 'so-sanh' }]);
      i--;
    }
    if (i < 0) {
      done = true;
      if (record) yield mk('het', `Cả dãy giảm dần: ${a.join(' ')} là hoán vị cuối cùng, dừng.`, a.map((_, x) => ({ target: `a:${x}`, role: 'loai' }) as Mark));
      break;
    }
    tail = i + 1;
    if (record)
      yield mk('tim-i', `a[${i}] = ${a[i]} < a[${i + 1}] = ${a[i + 1]}: i = ${i}. Đuôi a[${i + 1}..${n - 1}] giảm dần, không thể tăng nếu chỉ sắp lại đuôi.`, [{ target: `a:${i}`, role: 'dang-xet' }]);
    j = n - 1;
    while ((compare++, a[j] < a[i])) {
      if (record) yield mk('tim-j', `a[${j}] = ${a[j]} < a[i] = ${a[i]}: chưa được, lùi j.`, [{ target: `a:${i}`, role: 'dang-xet' }, { target: `a:${j}`, role: 'loai' }]);
      j--;
    }
    const ai = a[i];
    const aj = a[j];
    if (record)
      yield mk(
        'tim-j',
        `a[${j}] = ${a[j]} > a[i] = ${a[i]}: phần tử nhỏ nhất trong đuôi mà lớn hơn a[i] (đuôi giảm nên gặp đầu tiên từ phải).`,
        [{ target: `a:${i}`, role: 'dang-xet' }, { target: `a:${j}`, role: 'ket-qua' }],
        !askedJ
          ? ((askedJ = true),
            {
              ask: {
                prompt: `Dãy ${a.join(' ')}, i = ${i} (a[i] = ${ai}). Đổi a[i] với số nào trong đuôi?`,
                options: [String(aj), String(Math.max(...a.slice(i + 1))), String(a[i + 1])].filter((v, q, arr) => arr.indexOf(v) === q),
                answer: 0,
                explain: 'Cần số nhỏ nhất trong đuôi mà vẫn lớn hơn a[i], để hoán vị mới lớn hơn nhưng lớn hơn ít nhất có thể.',
              },
            })
          : {},
      );
    [a[i], a[j]] = [a[j], a[i]];
    swap++;
    if (record) yield mk('doi', `Đổi a[${i}] và a[${j}]: ${a.join(' ')}. Đuôi sau i vẫn giảm dần.`, [{ target: `a:${i}`, role: 'ket-qua' }, { target: `a:${j}`, role: 'ket-qua' }]);
    for (let l = i + 1, r = n - 1; l < r; l++, r--) {
      [a[l], a[r]] = [a[r], a[l]];
      swap++;
    }
    if (record) {
      const marks: Mark[] = [];
      for (let x = i + 1; x < n; x++) marks.push({ target: `a:${x}`, role: 'da-chot' });
      yield mk('dao', `Đảo ngược đuôi a[${i + 1}..${n - 1}] để nó tăng dần (nhỏ nhất có thể): ${a.join(' ')}.`, marks);
    }
    out.push(a.join(' '));
    tail = -1;
    if (record) yield mk('in', `In hoán vị thứ ${out.length}: ${a.join(' ')}.`, a.map((_, x) => ({ target: `a:${x}`, role: 'da-chot' }) as Mark));
  }
  return out;
}

export function* traceC4(input: C4Input): Generator<Step<C4State>, string, void> {
  return (yield* permGen(input, true)).join('\n');
}

export const presetsC4: Preset[] = [
  { label: 'Từ 1 2 3', kind: 'thuong', text: '3 6\n1 2 3' },
  { label: '2 4 3 1', kind: 'thuong', text: '4 2\n2 4 3 1' },
  { label: 'Đã là hoán vị cuối', kind: 'bien', text: '3 2\n3 2 1' },
  { label: 'Gần cuối', kind: 'bien', text: '4 3\n4 3 1 2' },
  { label: 'Đuôi dài phải đảo', kind: 'xau-nhat', text: '7 2\n1 7 6 5 4 3 2' },
];

export const coreC4: SimCore<C4Input, C4State> = {
  inputHelp: 'Dòng 1: n k (1 ≤ n ≤ 7, 1 ≤ k ≤ 8). Dòng 2: hoán vị p của 1..n.',
  parse: parseC4,
  presets: presetsC4,
  random: () => {
    const n = randInt(4, 6);
    const p = Array.from({ length: n }, (_, i) => i + 1);
    for (let i = n - 1; i > 0; i--) {
      const r = randInt(0, i);
      [p[i], p[r]] = [p[r], p[i]];
    }
    return `${n} 3\n${p.join(' ')}`;
  },
  trace: traceC4,
};

/** Giải trọn bài HOANVI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const [n, k] = t;
  const out = runToEnd(permGen({ k, a: t.slice(2, 2 + n) }, false));
  return out.map((s) => s + '\n').join('');
}
