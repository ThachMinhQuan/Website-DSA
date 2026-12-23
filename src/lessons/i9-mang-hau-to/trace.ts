// I9: nhân đôi độ dài (sắp theo cặp hạng, đánh hạng lại) đến khi mọi hạng khác nhau; rồi Kasai tính LCP.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface I9Input {
  s: string;
}

export interface I9State {
  s: string;
  sa: number[];
  /** Hạng theo vị trí trong xâu (sau vòng hiện tại hoặc vòng trước). */
  rank: number[];
  /** Cặp khoá theo vị trí, khi đang sắp. */
  keys: [number, number][] | null;
  k: number;
  phase: 'sap-xep' | 'hang' | 'lcp' | 'in';
  /** LCP theo chỉ số trong sa (ô 0 không dùng); null là chưa tính. */
  lcp: (number | null)[];
  /** Dòng (chỉ số trong sa) đang tính LCP, −1 nếu không. */
  row: number;
  distinct: number;
}

export const LIMIT = 10;

export function parseI9(text: string): ParseResult<I9Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length !== 1) return { ok: false, error: `Cần đúng một xâu (đang có ${tok.length} phần).` };
  const s = tok[0];
  if (s.length > 50000) return { ok: false, error: `Xâu dài ${s.length}: đề cho 1..5·10^4 ký tự.` };
  const k = s.search(/[^a-z]/);
  if (k >= 0) return { ok: false, error: `Ký tự "${s[k]}" ở vị trí ${k + 1}: chỉ dùng chữ thường a–z.` };
  return { ok: true, value: { s } };
}

function* run(input: I9Input, record: boolean): Generator<Step<I9State>, string, void> {
  const { s } = input;
  const n = s.length;
  let sa = Array.from({ length: n }, (_, i) => i);
  let rank = [...s].map((c) => c.charCodeAt(0));
  const lcp: (number | null)[] = new Array<number | null>(n).fill(null);
  const counters = { compare: 0, visit: 0 };
  let k = 1;
  let distinct = 0;
  const mk = (anchor: I9State['phase'], message: string, c: Partial<I9State>, vars: Record<string, string | number>, extra: Partial<Step<I9State>> = {}): Step<I9State> => ({
    anchor,
    state: { s, sa: [...sa], rank: [...rank], keys: null, k, phase: anchor, lcp: [...lcp], row: -1, distinct, ...c },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  let asked = false;
  for (;;) {
    const keyOf = (i: number): [number, number] => [rank[i], i + k < n ? rank[i + k] : -1];
    const keys = sa.map(() => [0, 0] as [number, number]);
    for (let i = 0; i < n; i++) keys[i] = keyOf(i);
    sa = [...sa].sort((a, b) => keys[a][0] - keys[b][0] || keys[a][1] - keys[b][1]);
    counters.compare += n;
    if (record)
      yield mk(
        'sap-xep',
        `Vòng k = ${k}: khoá của hậu tố i là (hạng ${k} ký tự đầu, hạng ${k} ký tự tiếp theo từ i + ${k}; −1 nếu đã hết xâu). Sắp theo cặp = sắp theo ${2 * k} ký tự đầu.`,
        { keys },
        { k, 'so theo': `${2 * k} ký tự` },
      );
    const tmp = new Array<number>(n).fill(0);
    for (let t = 1; t < n; t++) tmp[sa[t]] = tmp[sa[t - 1]] + (keys[sa[t]][0] !== keys[sa[t - 1]][0] || keys[sa[t]][1] !== keys[sa[t - 1]][1] ? 1 : 0);
    rank = tmp;
    const groups = n ? rank[sa[n - 1]] + 1 : 0;
    const done = groups === n;
    if (record) {
      let extra: Partial<Step<I9State>> = {};
      if (!asked && n >= 3) {
        asked = true;
        const letters = new Set(s).size;
        extra = {
          ask: {
            prompt: `Sau vòng k = ${k}, có bao nhiêu hạng khác nhau (bao nhiêu xâu ${2 * k} ký tự đầu khác nhau)?`,
            ...choices(String(groups), [n, letters, groups + 1, groups - 1].filter((x, q, a) => x !== groups && x > 0 && a.indexOf(x) === q).slice(0, 3).map(String)),
            explain: `Hai hậu tố cùng hạng khi cặp khoá giống nhau, tức ${2 * k} ký tự đầu (hoặc cả hậu tố nếu ngắn hơn) giống nhau. Có ${groups} nhóm.`,
          },
        };
      }
      yield mk(
        'hang',
        `Đánh hạng lại theo thứ tự vừa sắp: cặp khoá khác cặp trước thì hạng tăng 1. Có ${groups}/${n} hạng khác nhau${done ? ': mọi hậu tố đã phân biệt, xong mảng hậu tố.' : `, còn trùng, nhân đôi k = ${2 * k}.`}`,
        { keys },
        { k, 'số hạng': groups },
        extra,
      );
    }
    if (done) break;
    k *= 2;
  }
  // Kasai
  let sum = 0;
  let h = 0;
  let askedH = false;
  for (let i = 0; i < n; i++) {
    counters.visit++;
    if (rank[i] === 0) {
      h = 0;
      continue;
    }
    const j = sa[rank[i] - 1];
    const h0 = h;
    while (i + h < n && j + h < n && s[i + h] === s[j + h]) {
      counters.compare++;
      h++;
    }
    lcp[rank[i]] = h;
    sum += h;
    if (record) {
      let extra: Partial<Step<I9State>> = {};
      if (!askedH && h0 > 0) {
        askedH = true;
        extra = {
          ask: {
            prompt: `Hậu tố trước (vị trí ${i}) có LCP = ${h0 + 1} với hậu tố đứng trước nó. Kasai bắt đầu so hậu tố vị trí ${i + 1} từ độ dài nào?`,
            ...choices(String(h0), ['0', String(h0 + 1), String(Math.max(0, h0 - 1))].filter((x, q, a) => x !== String(h0) && a.indexOf(x) === q)),
            explain: `Bỏ ký tự đầu của hai hậu tố có LCP ${h0 + 1} được hai hậu tố có LCP ${h0}, và hậu tố đứng ngay trước hậu tố ${i + 1} giống nó ít nhất bằng đó. Nên h chỉ giảm 1, không về 0.`,
          },
        };
      }
      yield mk(
        'lcp',
        `Hậu tố vị trí ${i + 1} ("${s.slice(i)}") đứng ở dòng ${rank[i] + 1}; hậu tố ngay trước là vị trí ${j + 1} ("${s.slice(j)}"). ${h0 ? `Biết sẵn ${h0} ký tự chung, so` : 'So'} tiếp: LCP = ${h}.`,
        { row: rank[i] },
        { 'vị trí': i + 1, 'bắt đầu từ': h0, LCP: h },
        extra,
      );
    }
    if (h > 0) h--;
  }
  distinct = (n * (n + 1)) / 2 - sum;
  if (record) {
    const all = (n * (n + 1)) / 2;
    yield mk(
      'in',
      `Số xâu con khác nhau = n(n + 1)/2 − tổng LCP = ${all} − ${sum} = ${distinct}.`,
      {},
      { 'tổng LCP': sum, 'khác nhau': distinct },
      n > 1
        ? {
            ask: {
              prompt: 'Số xâu con khác nhau in ra là bao nhiêu?',
              ...choices(String(distinct), [all, distinct + 1, sum, all - n].filter((x, q, a) => x !== distinct && x > 0 && a.indexOf(x) === q).slice(0, 3).map(String)),
              explain: `Mỗi hậu tố (theo thứ tự) góp các tiền tố của nó, trừ ${'LCP'} tiền tố đầu đã có ở hậu tố đứng trước: ${all} − ${sum} = ${distinct}.`,
            },
          }
        : {},
    );
  }
  const lines = [sa.map((x) => x + 1).join(' '), String(distinct)];
  if (n > 1) lines.push((lcp.slice(1) as number[]).join(' '));
  return lines.join('\n');
}

export function* traceI9(input: I9Input): Generator<Step<I9State>, string, void> {
  if (input.s.length > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { s: '', sa: [], rank: [], keys: null, k: 1, phase: 'in', lcp: [], row: -1, distinct: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi xâu dài ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI9: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: 'abaab' },
  { label: 'Nhiều hậu tố giống đầu', kind: 'thuong', text: 'cabcabca' },
  { label: 'Một ký tự', kind: 'bien', text: 'k' },
  { label: 'Các chữ khác nhau', kind: 'bien', text: 'dcba' },
  { label: 'Toàn chữ a (nhiều vòng)', kind: 'xau-nhat', text: 'aaaaaaaab' },
];

export const coreI9: SimCore<I9Input, I9State> = {
  inputHelp: 'Một xâu chữ thường dài 1..5·10^4. Hình được vẽ khi xâu dài ≤ 10.',
  parse: parseI9,
  presets: presetsI9,
  random: () => {
    const alpha = randInt(0, 1) ? 'ab' : 'abc';
    const per = Array.from({ length: randInt(1, 3) }, () => alpha[randInt(0, alpha.length - 1)]).join('');
    const n = randInt(6, 10);
    const t = [...per.repeat(n)].slice(0, n);
    for (let q = randInt(0, 2); q > 0; q--) t[randInt(0, n - 1)] = alpha[randInt(0, alpha.length - 1)];
    return t.join('');
  },
  trace: traceI9,
};

/** Giải trọn bài HAUTO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI9(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
