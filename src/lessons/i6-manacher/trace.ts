// I6: Manacher trên t = #s0#s1#…#: chép bán kính từ ảnh gương j = l + r − i (cắt ở r), so thêm qua r, dời hộp.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface I6Input {
  s: string;
}

export interface I6State {
  t: string;
  p: (number | null)[];
  i: number;
  l: number;
  r: number;
  /** Ảnh gương l + r − i khi chép, −1 nếu không. */
  mirror: number;
  k0: number;
  k: number;
  bad: boolean;
  cnt: number;
  best: number;
  bestStart: number;
}

export const LIMIT = 12;

export function parseI6(text: string): ParseResult<I6Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length !== 1) return { ok: false, error: `Cần đúng một xâu (đang có ${tok.length} phần).` };
  const s = tok[0];
  if (s.length > 100000) return { ok: false, error: `Xâu dài ${s.length}: đề cho 1..10^5 ký tự.` };
  const k = s.search(/[^a-z]/);
  if (k >= 0) return { ok: false, error: `Ký tự "${s[k]}" ở vị trí ${k + 1}: chỉ dùng chữ thường a–z.` };
  return { ok: true, value: { s } };
}

function* run(input: I6Input, record: boolean): Generator<Step<I6State>, string, void> {
  const { s } = input;
  const t = `#${[...s].join('#')}#`;
  const m = t.length;
  const p = new Array<number>(m).fill(0);
  const known: (number | null)[] = record ? new Array<number | null>(m).fill(null) : [];
  let l = 0;
  let r = -1;
  let cnt = 0;
  let best = 0;
  let bestStart = 0;
  const counters = { compare: 0, assign: 0 };
  let askedMirror = false;
  let askedCnt = false;
  const mk = (anchor: string, message: string, c: Partial<I6State>, vars: Record<string, string | number>, extra: Partial<Step<I6State>> = {}): Step<I6State> => ({
    anchor,
    state: { t, p: [...known], i: -1, l, r, mirror: -1, k0: 0, k: 0, bad: false, cnt, best, bestStart, ...c },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  const show = (a: number, b: number) =>
    t
      .slice(a, b + 1)
      .replace(/#/g, '') || '(rỗng)';
  for (let i = 0; i < m; i++) {
    let k = 0;
    if (i <= r) {
      const j = l + r - i;
      k = Math.min(p[j], r - i);
      counters.assign++;
      if (record) {
        let extra: Partial<Step<I6State>> = {};
        if (!askedMirror && i < r && p[j] > 0) {
          askedMirror = true;
          const wrong = [p[j], r - i, 0, p[j] + 1].filter((x, q, a) => x !== k && a.indexOf(x) === q).slice(0, 3);
          extra = {
            ask: {
              prompt: `Tâm i = ${i} nằm trong hộp [${l}, ${r}], ảnh gương j = ${j} có p[j] = ${p[j]}, r − i = ${r - i}. Chưa so gì, bán kính quanh i chắc chắn ≥ ?`,
              ...choices(String(k), wrong.map(String)),
              explain: `Hộp đối xứng qua tâm ${(l + r) / 2}, nên quanh i giống hệt quanh j, nhưng chỉ trong phạm vi hộp: min(p[j], r − i) = min(${p[j]}, ${r - i}) = ${k}.`,
            },
          };
        }
        yield mk(
          'guong',
          `i = ${i} trong hộp [${l}, ${r}]. Ảnh gương j = ${l} + ${r} − ${i} = ${j}, p[j] = ${p[j]}. Bán kính bắt đầu từ min(${p[j]}, ${r - i}) = ${k}.`,
          { i, mirror: j, k0: k, k },
          { i, j, 'p[j]': p[j], 'r − i': r - i, k },
          extra,
        );
      }
    }
    const k0 = k;
    while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] === t[i + k + 1]) {
      counters.compare++;
      k++;
    }
    const bad = i - k - 1 >= 0 && i + k + 1 < m;
    if (bad) counters.compare++;
    p[i] = k;
    const add = Math.floor((k + 1) / 2);
    cnt += add;
    if (k > best) {
      best = k;
      bestStart = (i - k) / 2;
    }
    if (record) {
      known[i] = k;
      let extra: Partial<Step<I6State>> = {};
      if (!askedCnt && k >= 3) {
        askedCnt = true;
        extra = {
          ask: {
            prompt: `Tâm i = ${i} có bán kính p = ${k} (đoạn "${show(i - k, i + k)}"). Tâm này góp bao nhiêu đoạn đối xứng của s?`,
            ...choices(String(add), [k, add + 1, add - 1, 2 * k + 1].filter((x, q, a) => x !== add && x >= 0 && a.indexOf(x) === q).slice(0, 3).map(String)),
            explain: `Các đoạn đối xứng cùng tâm, ngắn dần hai ký tự một: độ dài ${Array.from({ length: add }, (_, q) => k - 2 * q).join(', ')}. Tức ⌊(p + 1)/2⌋ = ${add} đoạn.`,
          },
        };
      }
      const what = t[i] === '#' ? `tâm giữa hai ký tự (đoạn chẵn)` : `tâm tại ký tự ${t[i]} (đoạn lẻ)`;
      const msg = bad
        ? `${k > k0 ? `So thêm, khớp ${k - k0} cặp; ` : ''}t[${i - k - 1}] = ${t[i - k - 1]} ≠ t[${i + k + 1}] = ${t[i + k + 1]}. p[${i}] = ${k}: ${what}, dài nhất "${show(i - k, i + k)}", góp ${add} đoạn.`
        : `${k > k0 ? `So thêm, khớp ${k - k0} cặp ` : ''}đến mép xâu. p[${i}] = ${k}: ${what}, dài nhất "${show(i - k, i + k)}", góp ${add} đoạn.`;
      yield mk('mo-rong', msg, { i, k0, k, bad }, { i, 'p[i]': k, 'góp': add, 'tổng': cnt }, extra);
    }
    if (i + k > r) {
      l = i - k;
      r = i + k;
      if (record && k > 0) yield mk('hop', `Đoạn đối xứng quanh i vượt r cũ: dời hộp thành [${l}, ${r}].`, { i, k0: k, k }, { l, r });
    }
  }
  if (record) yield mk('in', `Dài nhất ${best}, bắt đầu ở vị trí ${bestStart + 1} ("${s.slice(bestStart, bestStart + best)}"); tổng ${cnt} đoạn đối xứng.`, {}, { 'dài nhất': best, 'tổng': cnt });
  return `${best} ${bestStart + 1}\n${cnt}`;
}

export function* traceI6(input: I6Input): Generator<Step<I6State>, string, void> {
  if (input.s.length > LIMIT) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { t: '', p: [], i: -1, l: 0, r: -1, mirror: -1, k0: 0, k: 0, bad: false, cnt: 0, best: 0, bestStart: 0 },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi xâu dài ≤ ${LIMIT}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI6: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: 'abaaba' },
  { label: 'Gương lồng nhau', kind: 'thuong', text: 'abacabacaba' },
  { label: 'Một ký tự', kind: 'bien', text: 'x' },
  { label: 'Không lặp', kind: 'bien', text: 'abcde' },
  { label: 'Toàn chữ a', kind: 'xau-nhat', text: 'aaaaaaaaaa' },
];

export const coreI6: SimCore<I6Input, I6State> = {
  inputHelp: 'Một xâu chữ thường dài 1..10^5. Hình được vẽ khi xâu dài ≤ 12 (xâu chèn # dài ≤ 25).',
  parse: parseI6,
  presets: presetsI6,
  random: () => {
    const alpha = randInt(0, 1) ? 'ab' : 'abc';
    const pick = () => alpha[randInt(0, alpha.length - 1)];
    const half = Array.from({ length: randInt(2, 4) }, pick).join('');
    const core = half + (randInt(0, 1) ? pick() : '') + [...half].reverse().join('');
    return (Array.from({ length: randInt(0, 2) }, pick).join('') + core + Array.from({ length: randInt(0, 2) }, pick).join('')).slice(0, 12);
  },
  trace: traceI6,
};

/** Giải trọn bài GUONG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI6(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
