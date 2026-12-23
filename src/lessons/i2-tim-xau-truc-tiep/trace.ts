// I2: đặt mẫu P ở từng vị trí i của T, so từ trái sang tới ký tự lệch đầu tiên; so hết m ký tự là một lần xuất hiện.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface I2Input {
  t: string;
  p: string;
}

export interface I2State {
  t: string;
  p: string;
  /** Vị trí (0-based) đang đặt mẫu; −1 khi chưa đặt hoặc đã xong. */
  at: number;
  /** Số ký tự đã so khớp ở vị trí hiện tại. */
  ok: number;
  /** Có ký tự lệch ở vị trí ok không. */
  bad: boolean;
  found: number[];
}

export const LIMIT = 30;
const ALPHA = /^[ACGT]+$/;

export function parseI2(text: string): ParseResult<I2Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length !== 2)
    return {
      ok: false,
      error: `Cần đúng hai dòng: chuỗi gen T rồi mẫu P (đang có ${tok.length} phần).`,
    };
  const [t, p] = tok;
  if (t.length > 10000) return { ok: false, error: `T dài ${t.length}: đề cho 1..10^4 ký tự.` };
  if (p.length > 100) return { ok: false, error: `P dài ${p.length}: đề cho 1..100 ký tự.` };
  for (const [name, s] of [
    ['T', t],
    ['P', p],
  ] as const) {
    if (!ALPHA.test(s)) {
      const k = s.search(/[^ACGT]/);
      return {
        ok: false,
        error: `${name} có ký tự "${s[k]}" ở vị trí ${k + 1}: chỉ dùng A, C, G, T (chữ in hoa).`,
      };
    }
  }
  return { ok: true, value: { t, p } };
}

function* run(input: I2Input, record: boolean): Generator<Step<I2State>, string, void> {
  const { t, p } = input;
  const n = t.length;
  const m = p.length;
  const found: number[] = [];
  const counters = { compare: 0, visit: 0 };
  let asked = false;
  const mk = (anchor: string, message: string, at: number, ok: number, bad: boolean, vars: Record<string, string | number>, extra: Partial<Step<I2State>> = {}): Step<I2State> => ({
    anchor,
    state: { t, p, at, ok, bad, found: [...found] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  if (m > n && record) yield mk('dat', `Mẫu dài ${m} > chuỗi dài ${n}: không có vị trí nào để đặt, vòng lặp không chạy.`, -1, 0, false, { n, m });
  for (let i = 0; i + m <= n; i++) {
    counters.visit++;
    let j = 0;
    while (j < m && t[i + j] === p[j]) j++;
    const cmp = j < m ? j + 1 : m;
    const hit = j === m;
    if (record) {
      let extra: Partial<Step<I2State>> = {};
      if (!asked && m >= 2 && i >= 1) {
        asked = true;
        extra = {
          ask: {
            prompt: `Đặt mẫu ở vị trí ${i + 1}. So từ trái sang, cần bao nhiêu phép so sánh ở vị trí này?`,
            ...choices(String(cmp), [1, m, j, cmp + 1].filter((x, k, a) => x !== cmp && x >= 1 && x <= m && a.indexOf(x) === k).map(String)),
            explain: hit ? `Cả ${m} ký tự đều khớp: ${m} phép so sánh.` : `${j} ký tự đầu khớp, ký tự thứ ${j + 1} lệch (${t[i + j]} ≠ ${p[j]}): ${cmp} phép so sánh rồi dừng.`,
          },
        };
      }
      yield mk('dat', `Đặt mẫu ở vị trí ${i + 1} (i = ${i}): P[0] thẳng hàng với T[${i}].`, i, 0, false, { i, j: 0 }, extra);
    }
    counters.compare += cmp;
    if (record) {
      const msg = hit
        ? `Cả ${m} ký tự khớp (T[${i}..${i + m - 1}] = "${p}").`
        : j === 0
          ? `Lệch ngay ký tự đầu: T[${i}] = ${t[i]} ≠ P[0] = ${p[0]}. Dừng sau 1 phép so sánh.`
          : `Khớp ${j} ký tự, lệch ở P[${j}]: T[${i + j}] = ${t[i + j]} ≠ ${p[j]}. Dừng sớm, sang vị trí kế tiếp.`;
      yield mk('so', msg, i, j, !hit, { i, j });
    }
    if (hit) {
      found.push(i + 1);
      if (record)
        yield mk('khop', `Ghi nhận vị trí ${i + 1}. Lần sau vẫn chỉ dịch mẫu đi 1, nên các lần xuất hiện chồng lên nhau đều được đếm.`, i, m, false, { 'vị trí': i + 1, 'đã tìm': found.length });
    }
  }
  if (record) {
    const nonOverlap = (() => {
      let c = 0;
      let last = -Infinity;
      for (const x of found) {
        if (x >= last + m) {
          c++;
          last = x;
        }
      }
      return c;
    })();
    const cnt = found.length;
    const wrong = [nonOverlap, cnt + 1, cnt - 1, Math.max(0, n - m + 1)].filter((x, k, a) => x !== cnt && x >= 0 && a.indexOf(x) === k).map(String);
    yield mk(
      'in',
      `${cnt} lần xuất hiện${cnt ? `: ${found.join(' ')}` : ''}. Tổng ${counters.compare} phép so sánh cho ${counters.visit} lần đặt mẫu.`,
      -1,
      0,
      false,
      { 'số lần': cnt },
      wrong.length && n <= LIMIT
        ? {
            ask: {
              prompt: 'Chương trình in ra bao nhiêu lần xuất hiện?',
              ...choices(String(cnt), wrong.slice(0, 3)),
              explain: `Mẫu được dịch từng ô một nên mọi lần xuất hiện đều được thấy, kể cả chồng nhau: ${cnt} lần${nonOverlap !== cnt ? ` (nếu không cho chồng nhau chỉ còn ${nonOverlap})` : ''}.`,
            },
          }
        : {},
    );
  }
  return found.length ? `${found.length}\n${found.join(' ')}` : '0';
}

export function* traceI2(input: I2Input): Generator<Step<I2State>, string, void> {
  if (input.t.length > LIMIT || input.p.length > LIMIT) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { t: '', p: '', at: -1, ok: 0, bad: false, found: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi T và P dài ≤ ${LIMIT}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI2: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: 'GATATATCGATA\nATA' },
  { label: 'Không xuất hiện', kind: 'thuong', text: 'ACGTTGCA\nGA' },
  { label: 'Mẫu dài hơn chuỗi', kind: 'bien', text: 'ACG\nACGT' },
  { label: 'Mẫu một ký tự', kind: 'bien', text: 'CAGCC\nC' },
  {
    label: 'Gần khớp mọi chỗ',
    kind: 'xau-nhat',
    text: 'AAAAAAAAAAAAAAAAAA\nAAAAC',
  },
];

export const coreI2: SimCore<I2Input, I2State> = {
  inputHelp: 'Dòng 1: chuỗi gen T (1..10^4 ký tự A, C, G, T). Dòng 2: mẫu P (1..100 ký tự). Hình được vẽ khi cả hai dài ≤ 30.',
  parse: parseI2,
  presets: presetsI2,
  random: () => {
    const alpha = ['AC', 'ACG', 'ACGT'][randInt(0, 2)];
    let t = '';
    for (let k = randInt(10, 22); k > 0; k--) t += alpha[randInt(0, alpha.length - 1)];
    let p = '';
    if (randInt(0, 1) === 0) {
      const a = randInt(0, t.length - 3);
      p = t.slice(a, a + randInt(2, 3));
    } else {
      for (let k = randInt(2, 3); k > 0; k--) p += alpha[randInt(0, alpha.length - 1)];
    }
    return `${t}\n${p}`;
  },
  trace: traceI2,
};

/** Giải trọn bài TIMMAU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI2(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
