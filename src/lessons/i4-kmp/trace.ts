// I4: pha 1 dựng π của P (k lùi theo π[k − 1]); pha 2 chạy i trên T, j là độ dài đang khớp, lệch thì j = π[j − 1] (mẫu nhảy).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface I4Input {
  t: string;
  p: string;
}

export interface I4State {
  t: string;
  p: string;
  /** π đã tính; null là chưa tính. */
  pi: (number | null)[];
  phase: 'pi' | 'match' | 'end';
  /** Pha 1: i, k đang so P[i] với P[k]. Pha 2: i trên T. */
  i: number;
  k: number;
  /** Pha 2: P đặt ở vị trí off của T; ok ký tự đầu của P đang khớp; cur là ô của P đang so (−1 nếu không). */
  off: number;
  ok: number;
  cur: number;
  bad: boolean;
  /** Ô π vừa được dùng để nhảy (−1 nếu không). */
  used: number;
  found: number[];
}

export const LIMIT_T = 30;
export const LIMIT_P = 12;
const MAXLEN = 200000;

export function parseI4(text: string): ParseResult<I4Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length !== 2) return { ok: false, error: `Cần đúng hai dòng: T rồi P (đang có ${tok.length} phần).` };
  const [t, p] = tok;
  for (const [name, s] of [
    ['T', t],
    ['P', p],
  ] as const) {
    if (s.length > MAXLEN) return { ok: false, error: `${name} dài ${s.length}: đề cho 1..2·10^5 ký tự.` };
    const k = s.search(/[^a-z]/);
    if (k >= 0) return { ok: false, error: `${name} có ký tự "${s[k]}" ở vị trí ${k + 1}: chỉ dùng chữ thường a–z.` };
  }
  return { ok: true, value: { t, p } };
}

function* run(input: I4Input, record: boolean): Generator<Step<I4State>, string, void> {
  const { t, p } = input;
  const n = t.length;
  const m = p.length;
  const pi = new Array<number>(m).fill(0);
  const known: (number | null)[] = record ? Array.from({ length: m }, (_, i) => (i === 0 ? 0 : null)) : [];
  const found: number[] = [];
  const counters = { compare: 0, visit: 0 };
  type Cur = Partial<Omit<I4State, 't' | 'p' | 'pi' | 'found'>>;
  const mk = (anchor: string, message: string, c: Cur, vars: Record<string, string | number>, extra: Partial<Step<I4State>> = {}): Step<I4State> => ({
    anchor,
    state: { t, p, pi: [...known], phase: 'match', i: -1, k: -1, off: -1, ok: 0, cur: -1, bad: false, used: -1, ...c, found: [...found] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });

  // Pha 1: hàm tiền tố
  let askedPi = false;
  for (let i = 1; i < m; i++) {
    let k = pi[i - 1];
    while (k > 0 && p[i] !== p[k]) {
      counters.compare++;
      const nk = pi[k - 1];
      if (record) yield mk('pi-lui', `P[${i}] = ${p[i]} ≠ P[${k}] = ${p[k]}: không nối dài được biên dài ${k}. Thử biên ngắn hơn k = π[${k - 1}] = ${nk}.`, { phase: 'pi', i, k, used: k - 1, bad: true }, { i, k, 'k mới': nk });
      k = nk;
    }
    counters.compare++;
    const eq = p[i] === p[k];
    if (eq) k++;
    pi[i] = k;
    if (record) {
      let extra: Partial<Step<I4State>> = {};
      if (!askedPi && i >= 2) {
        askedPi = true;
        const wrong = [k + 1, k - 1, pi[i - 1], 0, i].filter((x, q, a) => x !== k && x >= 0 && x <= i && a.indexOf(x) === q).slice(0, 3);
        extra = {
          ask: {
            prompt: `P[0..${i}] = "${p.slice(0, i + 1)}". π[${i}] (độ dài tiền tố thật dài nhất đồng thời là hậu tố) bằng bao nhiêu?`,
            ...choices(String(k), wrong.map(String)),
            explain: k ? `"${p.slice(0, k)}" vừa là tiền tố vừa là hậu tố của "${p.slice(0, i + 1)}", và không có cái nào dài hơn.` : `Không có tiền tố thật nào của "${p.slice(0, i + 1)}" trùng với hậu tố cùng độ dài.`,
          },
        };
      }
      known[i] = k;
      yield mk(
        'pi',
        eq ? `P[${i}] = P[${k - 1}] = ${p[i]}: nối dài biên, π[${i}] = ${k} ("${p.slice(0, k)}").` : `P[${i}] = ${p[i]} ≠ P[0] = ${p[0]}: không có biên, π[${i}] = 0.`,
        { phase: 'pi', i, k: eq ? k - 1 : 0, bad: !eq },
        { i, [`π[${i}]`]: k },
        extra,
      );
    }
  }

  // Pha 2: so khớp
  let j = 0;
  let askedJump = false;
  for (let i = 0; i < n; i++) {
    counters.visit++;
    while (j > 0 && t[i] !== p[j]) {
      counters.compare++;
      const nj = pi[j - 1];
      if (record) {
        let extra: Partial<Step<I4State>> = {};
        if (!askedJump) {
          askedJump = true;
          const wrong = [0, j - 1, j + 1, nj + 1].filter((x, q, a) => x !== nj && x >= 0 && x < m && a.indexOf(x) === q).slice(0, 3);
          extra = {
            ask: {
              prompt: `T[${i}] = ${t[i]} ≠ P[${j}] = ${p[j]} sau khi đã khớp ${j} ký tự. j mới bằng bao nhiêu?`,
              ...choices(String(nj), wrong.map(String)),
              explain: `j = π[${j - 1}] = ${nj}: ${nj ? `"${p.slice(0, nj)}" là phần cuối của đoạn vừa khớp và cũng là đầu của P, nên giữ được ${nj} ký tự` : 'đoạn vừa khớp không có biên nào, phải bắt đầu lại từ đầu P'}.`,
            },
          };
        }
        yield mk(
          'lui',
          `T[${i}] = ${t[i]} ≠ P[${j}] = ${p[j]}. Không lùi i; đặt j = π[${j - 1}] = ${nj}: mẫu nhảy sang phải ${j - nj} ô, ${nj} ký tự đầu vẫn khớp.`,
          { i, off: i - j, ok: j, cur: j, bad: true, used: j - 1 },
          { i, j, 'j mới': nj },
          extra,
        );
      }
      j = nj;
    }
    counters.compare++;
    const eq = t[i] === p[j];
    if (record)
      yield mk(
        'khop',
        eq ? `T[${i}] = P[${j}] = ${t[i]}: khớp thêm một ký tự, j = ${j + 1}.` : `T[${i}] = ${t[i]} ≠ P[0] = ${p[0]}: j vẫn 0, sang i = ${i + 1}.`,
        { i, off: i - j, ok: eq ? j + 1 : j, cur: j, bad: !eq },
        { i, j: eq ? j + 1 : j },
      );
    if (eq) j++;
    if (j === m) {
      found.push(i - m + 2);
      const nj = pi[j - 1];
      if (record) yield mk('tim-thay', `Khớp đủ ${m} ký tự: P xuất hiện ở vị trí ${i - m + 2}. Tiếp tục với j = π[${m - 1}] = ${nj} để bắt cả lần chồng nhau.`, { i, off: i - m + 1, ok: m, used: m - 1 }, { 'vị trí': i - m + 2, 'j mới': nj });
      j = nj;
    }
  }
  if (record) yield mk('in', `In π, rồi ${found.length} lần xuất hiện. i chỉ tiến, j tăng tối đa n lần nên cũng lùi tối đa n lần: O(n + m).`, { phase: 'end' }, { 'số lần': found.length });
  return `${pi.join(' ')}\n${found.length}${found.length ? `\n${found.join(' ')}` : ''}`;
}

export function* traceI4(input: I4Input): Generator<Step<I4State>, string, void> {
  if (input.t.length > LIMIT_T || input.p.length > LIMIT_P) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { t: '', p: '', pi: [], phase: 'end', i: -1, k: -1, off: -1, ok: 0, cur: -1, bad: false, used: -1, found: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi |T| ≤ ${LIMIT_T} và |P| ≤ ${LIMIT_P}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI4: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: 'abababcabab\nabab' },
  { label: 'Mẫu có biên lồng nhau', kind: 'thuong', text: 'aabaabaaabaabaab\naabaab' },
  { label: 'Mẫu một ký tự', kind: 'bien', text: 'banana\na' },
  { label: 'Mẫu dài hơn văn bản', kind: 'bien', text: 'abc\nabcd' },
  { label: 'Lùi liên tiếp', kind: 'xau-nhat', text: 'aaaaaaaaaaaaab\naaaab' },
];

export const coreI4: SimCore<I4Input, I4State> = {
  inputHelp: 'Dòng 1: văn bản T, dòng 2: mẫu P (mỗi xâu 1..2·10^5 chữ thường). Hình được vẽ khi |T| ≤ 30 và |P| ≤ 12.',
  parse: parseI4,
  presets: presetsI4,
  random: () => {
    const alpha = randInt(0, 1) ? 'ab' : 'abc';
    const per = Array.from({ length: randInt(1, 3) }, () => alpha[randInt(0, alpha.length - 1)]).join('');
    const n = randInt(12, 24);
    const t = [...per.repeat(n)].slice(0, n);
    for (let k = randInt(0, 2); k > 0; k--) t[randInt(0, n - 1)] = alpha[randInt(0, alpha.length - 1)];
    const m = randInt(3, 6);
    const a = randInt(0, n - m);
    return `${t.join('')}\n${t.slice(a, a + m).join('')}`;
  },
  trace: traceI4,
};

/** Giải trọn bài KHAUHIEU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI4(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
