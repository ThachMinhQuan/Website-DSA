// I3: tính mã tiền tố h₁, h₂ (hai mô-đun), rồi mỗi câu hỏi lấy mã hai đoạn bằng h[r] − h[l]·B^len và so.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export const M1 = 1000000007;
export const M2 = 998244353;
export const B = 131;

export interface Query {
  l1: number;
  r1: number;
  l2: number;
  r2: number;
}

export interface I3Input {
  s: string;
  qs: Query[];
}

export interface QueryRow extends Query {
  a1?: number;
  b1?: number;
  a2?: number;
  b2?: number;
  res?: boolean;
}

export interface I3State {
  s: string;
  h1: number[];
  h2: number[];
  /** Số ô tiền tố đã tính (h[0..built]). */
  built: number;
  /** Câu hỏi đang xét, −1 khi đang dựng mã tiền tố. */
  cur: number;
  rows: QueryRow[];
}

export const LIMIT_N = 13;
export const LIMIT_Q = 6;

/** a · b mod m với a, b < 2^30 mà không vượt 2^53. */
export function mulmod(a: number, b: number, m: number): number {
  return (((a * Math.floor(b / 32768)) % m) * 32768 + a * (b % 32768)) % m;
}

export function parseI3(text: string): ParseResult<I3Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Cần dòng 1 là xâu s, dòng 2 là số câu hỏi q.' };
  const s = tok[0];
  if (s.length > 100000) return { ok: false, error: `s dài ${s.length}: đề cho 1..10^5 ký tự.` };
  const bad = s.search(/[^a-z]/);
  if (bad >= 0) return { ok: false, error: `s có ký tự "${s[bad]}" ở vị trí ${bad + 1}: chỉ dùng chữ thường a–z.` };
  if (!/^\d+$/.test(tok[1])) return { ok: false, error: `q = "${tok[1]}" không phải số nguyên dương.` };
  const q = Number(tok[1]);
  if (q < 1 || q > 50000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length !== 2 + 4 * q) return { ok: false, error: `Cần ${q} dòng câu hỏi, mỗi dòng 4 số (tức ${4 * q} số), đang có ${tok.length - 2} số.` };
  const n = s.length;
  const qs: Query[] = [];
  for (let k = 0; k < q; k++) {
    const v = tok.slice(2 + 4 * k, 6 + 4 * k);
    if (v.some((x) => !/^\d+$/.test(x))) return { ok: false, error: `Câu hỏi ${k + 1}: cần bốn số nguyên dương.` };
    const [l1, r1, l2, r2] = v.map(Number);
    if (!(l1 >= 1 && l1 <= r1 && r1 <= n)) return { ok: false, error: `Câu hỏi ${k + 1}: đoạn 1 [${l1}, ${r1}] phải thoả 1 ≤ l1 ≤ r1 ≤ ${n}.` };
    if (!(l2 >= 1 && l2 <= r2 && r2 <= n)) return { ok: false, error: `Câu hỏi ${k + 1}: đoạn 2 [${l2}, ${r2}] phải thoả 1 ≤ l2 ≤ r2 ≤ ${n}.` };
    qs.push({ l1, r1, l2, r2 });
  }
  return { ok: true, value: { s, qs } };
}

function* run(input: I3Input, record: boolean): Generator<Step<I3State>, string, void> {
  const { s, qs } = input;
  const n = s.length;
  const h1 = new Array<number>(n + 1).fill(0);
  const h2 = new Array<number>(n + 1).fill(0);
  const p1 = new Array<number>(n + 1).fill(1);
  const p2 = new Array<number>(n + 1).fill(1);
  const rows: QueryRow[] = record ? qs.map((q) => ({ ...q })) : [];
  const counters = { visit: 0, compare: 0 };
  let built = 0;
  let cur = -1;
  const mk = (anchor: string, message: string, vars: Record<string, string | number>, extra: Partial<Step<I3State>> = {}): Step<I3State> => ({
    anchor,
    state: { s, h1: [...h1], h2: [...h2], built, cur, rows: rows.map((r) => ({ ...r })) },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 96;
    p1[i + 1] = (p1[i] * B) % M1;
    p2[i + 1] = (p2[i] * B) % M2;
    h1[i + 1] = (mulmod(h1[i], B, M1) + c) % M1;
    h2[i + 1] = (mulmod(h2[i], B, M2) + c) % M2;
    counters.visit++;
    built = i + 1;
    if (record) {
      let extra: Partial<Step<I3State>> = {};
      if (i === 1) {
        const ok = h1[2];
        const wrong = [h1[1] + c, h1[1] * B, c * B + h1[1], h1[1] * c].filter((x, k, a) => x !== ok && a.indexOf(x) === k).slice(0, 3);
        extra = {
          ask: {
            prompt: `h₁[1] = ${h1[1]}, ký tự '${s[1]}' có mã ${c}, B = ${B}. Tính h₁[2]?`,
            ...choices(String(ok), wrong.map(String)),
            explain: `h₁[2] = h₁[1] · ${B} + ${c} = ${h1[1]} · ${B} + ${c} = ${ok} (chưa vượt M₁ nên chưa phải lấy dư).`,
          },
        };
      }
      yield mk('tien-to', `h[${i + 1}] = h[${i}] · ${B} + mã('${s[i]}' = ${c}): h₁[${i + 1}] = ${h1[i + 1]}, h₂[${i + 1}] = ${h2[i + 1]}.`, { i, mã: c, 'h₁': h1[i + 1], 'h₂': h2[i + 1] }, extra);
    }
  }
  const get = (h: number[], p: number[], M: number, l: number, r: number) => (h[r] - mulmod(h[l], p[r - l], M) + M) % M;
  const out: string[] = [];
  let askedNo = false;
  for (let k = 0; k < qs.length; k++) {
    const { l1, r1, l2, r2 } = qs[k];
    cur = k;
    let same = false;
    const len1 = r1 - l1 + 1;
    const len2 = r2 - l2 + 1;
    if (len1 === len2) {
      counters.compare++;
      const a1 = get(h1, p1, M1, l1 - 1, r1);
      const b1 = get(h1, p1, M1, l2 - 1, r2);
      const a2 = get(h2, p2, M2, l1 - 1, r1);
      const b2 = get(h2, p2, M2, l2 - 1, r2);
      same = a1 === b1 && a2 === b2;
      if (record) {
        Object.assign(rows[k], { a1, b1, a2, b2 });
        yield mk(
          'doan',
          `Câu ${k + 1}: mã đoạn [${l1}, ${r1}] = h[${r1}] − h[${l1 - 1}]·B^${len1} = ${a1} (M₁), ${a2} (M₂); đoạn [${l2}, ${r2}] = h[${r2}] − h[${l2 - 1}]·B^${len2} = ${b1} (M₁), ${b2} (M₂).`,
          { 'đoạn 1': s.slice(l1 - 1, r1), 'đoạn 2': s.slice(l2 - 1, r2), 'mã 1': a1, 'mã 2': b1 },
        );
      }
    }
    out.push(same ? 'YES' : 'NO');
    if (record) {
      rows[k].res = same;
      let extra: Partial<Step<I3State>> = {};
      if (len1 !== len2 && !askedNo) {
        askedNo = true;
        extra = {
          ask: {
            prompt: `Câu ${k + 1}: đoạn dài ${len1} và đoạn dài ${len2}. Trả lời gì?`,
            ...choices('NO, không cần tính mã', ['YES', 'Phải tính mã mới biết']),
            explain: 'Hai đoạn khác độ dài thì không thể giống nhau. Còn nếu cứ đem so mã, hai độ dài khác nhau vẫn có thể ra cùng mã.',
          },
        };
      }
      const msg =
        len1 !== len2
          ? `Câu ${k + 1}: độ dài ${len1} ≠ ${len2}, trả lời NO ngay.`
          : same
            ? `Câu ${k + 1}: cả hai cặp mã bằng nhau, trả lời YES ("${s.slice(l1 - 1, r1)}").`
            : `Câu ${k + 1}: mã khác nhau, chắc chắn hai đoạn khác nhau: NO.`;
      yield mk('so', msg, { 'kết quả': out[k] }, extra);
    }
  }
  if (record) {
    cur = -2;
    yield mk('in', `In ${qs.length} câu trả lời. Dựng mã tiền tố O(n), mỗi câu hỏi O(1).`, { YES: out.filter((x) => x === 'YES').length });
  }
  return out.join('\n');
}

export function* traceI3(input: I3Input): Generator<Step<I3State>, string, void> {
  if (input.s.length > LIMIT_N || input.qs.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { s: '', h1: [], h2: [], built: 0, cur: -1, rows: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi s dài ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI3: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: 'abcabcab\n4\n1 3 4 6\n2 4 5 8\n2 3 4 5\n3 5 6 8' },
  { label: 'Đoạn chồng nhau', kind: 'thuong', text: 'aaaaaa\n2\n1 4 3 6\n1 1 6 6' },
  { label: 'Cùng một đoạn', kind: 'bien', text: 'z\n1\n1 1 1 1' },
  { label: 'Khác độ dài', kind: 'bien', text: 'abab\n2\n1 2 3 4\n1 2 2 4' },
  { label: 'Chỉ lệch ký tự cuối', kind: 'xau-nhat', text: 'abababababab\n3\n1 6 7 12\n1 5 7 11\n2 6 6 10' },
];

export const coreI3: SimCore<I3Input, I3State> = {
  inputHelp: 'Dòng 1: xâu s (1..10^5 chữ thường). Dòng 2: q (1..5·10^4). Mỗi dòng sau: l1 r1 l2 r2. Hình được vẽ khi |s| ≤ 13 và q ≤ 6.',
  parse: parseI3,
  presets: presetsI3,
  random: () => {
    const alpha = randInt(0, 1) ? 'ab' : 'abc';
    const n = randInt(6, 12);
    const per = Array.from({ length: randInt(1, 3) }, () => alpha[randInt(0, alpha.length - 1)]).join('');
    const s = [...per.repeat(n)].slice(0, n);
    if (randInt(0, 1)) s[randInt(0, n - 1)] = alpha[randInt(0, alpha.length - 1)];
    const q = randInt(2, 4);
    const lines: string[] = [];
    for (let k = 0; k < q; k++) {
      const len = randInt(1, n - 1);
      const l1 = randInt(1, n - len + 1);
      const l2 = randInt(1, n - len + 1);
      lines.push(`${l1} ${l1 + len - 1} ${l2} ${l2 + len - 1}`);
    }
    return `${s.join('')}\n${q}\n${lines.join('\n')}`;
  },
  trace: traceI3,
};

/** Giải trọn bài SOSANH bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI3(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
