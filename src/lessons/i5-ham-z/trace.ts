// I5: hàm Z với hộp [l, r): trong hộp thì chép z[i − l] (cắt ở r), rồi so thêm qua r; vượt r thì dời hộp.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface I5Input {
  s: string;
}

export interface I5State {
  s: string;
  z: (number | null)[];
  i: number;
  l: number;
  r: number;
  /** Ô z được chép (i − l), −1 nếu không chép. */
  mirror: number;
  /** z[i] trước khi so thêm và sau khi so thêm. */
  z0: number;
  zi: number;
  /** Dừng vì gặp cặp ký tự khác nhau (không phải vì hết xâu). */
  bad: boolean;
  total: number;
}

export const LIMIT = 20;

export function parseI5(text: string): ParseResult<I5Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length !== 1) return { ok: false, error: `Cần đúng một xâu (đang có ${tok.length} phần).` };
  const s = tok[0];
  if (s.length > 200000) return { ok: false, error: `Xâu dài ${s.length}: đề cho 1..2·10^5 ký tự.` };
  const k = s.search(/[^a-z]/);
  if (k >= 0) return { ok: false, error: `Ký tự "${s[k]}" ở vị trí ${k}: chỉ dùng chữ thường a–z.` };
  return { ok: true, value: { s } };
}

function* run(input: I5Input, record: boolean): Generator<Step<I5State>, string, void> {
  const { s } = input;
  const n = s.length;
  const z = new Array<number>(n).fill(0);
  z[0] = n;
  const known: (number | null)[] = record ? Array.from({ length: n }, (_, i) => (i === 0 ? n : null)) : [];
  let l = 0;
  let r = 0;
  let total = 0;
  const counters = { compare: 0, assign: 0 };
  let askedCopy = false;
  const mk = (anchor: string, message: string, c: Partial<I5State>, vars: Record<string, string | number>, extra: Partial<Step<I5State>> = {}): Step<I5State> => ({
    anchor,
    state: { s, z: [...known], i: -1, l, r, mirror: -1, z0: 0, zi: 0, bad: false, total, ...c },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let i = 1; i < n; i++) {
    let zi = 0;
    if (i < r) {
      zi = Math.min(r - i, z[i - l]);
      counters.assign++;
      if (record) {
        let extra: Partial<Step<I5State>> = {};
        if (!askedCopy) {
          askedCopy = true;
          const wrong = [z[i - l], r - i, 0, r - l].filter((x, k, a) => x !== zi && a.indexOf(x) === k).slice(0, 3);
          extra = {
            ask: {
              prompt: `i = ${i} nằm trong hộp [${l}, ${r}). z[i − l] = z[${i - l}] = ${z[i - l]}, r − i = ${r - i}. Chưa so ký tự nào, ta biết chắc z[${i}] ≥ ?`,
              ...choices(String(zi), wrong.map(String)),
              explain: `s[${i}..${r - 1}] là bản sao của s[${i - l}..${r - l - 1}], nên z[${i}] ≥ min(r − i, z[i − l]) = min(${r - i}, ${z[i - l]}) = ${zi}. Phần ngoài hộp chưa biết, phải so.`,
            },
          };
        }
        yield mk(
          'dung-lai',
          `i = ${i} trong hộp [${l}, ${r}): s[${i}..${r - 1}] trùng s[${i - l}..${r - l - 1}]. Chép z[${i - l}] = ${z[i - l]}, cắt ở r − i = ${r - i}: z[${i}] bắt đầu từ ${zi}.`,
          { i, mirror: i - l, z0: zi, zi },
          { i, l, r, 'z[i − l]': z[i - l], 'z[i]': zi },
          extra,
        );
      }
    }
    const z0 = zi;
    while (i + zi < n && s[zi] === s[i + zi]) {
      counters.compare++;
      zi++;
    }
    const bad = i + zi < n;
    if (bad) counters.compare++;
    z[i] = zi;
    total += zi;
    if (record) {
      known[i] = zi;
      const msg =
        zi === z0 && bad
          ? `So s[${zi}] = ${s[zi]} với s[${i + zi}] = ${s[i + zi]}: khác ngay.${z0 > 0 ? ' Phần chép đã đủ,' : ''} z[${i}] = ${zi}.`
          : bad
            ? `So tiếp từ độ dài ${z0}: khớp thêm ${zi - z0} ký tự, rồi s[${zi}] = ${s[zi]} ≠ s[${i + zi}] = ${s[i + zi]}. z[${i}] = ${zi}.`
            : `So tiếp từ độ dài ${z0}: khớp thêm ${zi - z0} ký tự đến hết xâu. z[${i}] = ${zi}.`;
      yield mk('mo-rong', msg, { i, z0, zi, bad }, { i, 'z[i]': zi, 'so thêm': zi - z0 + (bad ? 1 : 0) });
    }
    if (i + zi > r) {
      l = i;
      r = i + zi;
      if (record) yield mk('hop', `i + z[i] = ${r} vượt r cũ: dời hộp thành [${l}, ${r}). Các ô sau trong hộp sẽ được chép thay vì so lại.`, { i, z0: zi, zi }, { l, r });
    }
  }
  if (record) {
    const wrong = [total + n, total - 1, total + 1, n * (n - 1) / 2].filter((x, k, a) => x !== total && x >= 0 && a.indexOf(x) === k).slice(0, 3);
    yield mk('in', `In z, rồi tổng z[1..${n - 1}] = ${total}. r chỉ tăng, mỗi lần so khớp đẩy r lên 1: tổng O(n).`, {}, { 'tổng': total }, n > 1 && wrong.length
      ? {
          ask: {
            prompt: 'Dòng 2 in ra bao nhiêu?',
            ...choices(String(total), wrong.map(String)),
            explain: `Cộng z[1] đến z[${n - 1}] (không tính z[0] = n): ${known.slice(1).join(' + ')} = ${total}.`,
          },
        }
      : {});
  }
  return `${z.join(' ')}\n${total}`;
}

export function* traceI5(input: I5Input): Generator<Step<I5State>, string, void> {
  if (input.s.length > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { s: '', z: [], i: -1, l: 0, r: 0, mirror: -1, z0: 0, zi: 0, bad: false, total: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi xâu dài ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI5: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: 'aabxaab' },
  { label: 'Hộp dài, chép nhiều', kind: 'thuong', text: 'abacabadabacaba' },
  { label: 'Một ký tự', kind: 'bien', text: 'q' },
  { label: 'Không ký tự lặp', kind: 'bien', text: 'abcdefg' },
  { label: 'Toàn chữ a', kind: 'xau-nhat', text: 'aaaaaaaaaaaa' },
];

export const coreI5: SimCore<I5Input, I5State> = {
  inputHelp: 'Một xâu chữ thường dài 1..2·10^5. Hình được vẽ khi xâu dài ≤ 20.',
  parse: parseI5,
  presets: presetsI5,
  random: () => {
    const alpha = randInt(0, 1) ? 'ab' : 'abc';
    const per = Array.from({ length: randInt(2, 4) }, () => alpha[randInt(0, alpha.length - 1)]).join('');
    const n = randInt(10, 18);
    const t = [...per.repeat(n)].slice(0, n);
    for (let k = randInt(0, 2); k > 0; k--) t[randInt(1, n - 1)] = alpha[randInt(0, alpha.length - 1)];
    return t.join('');
  },
  trace: traceI5,
};

/** Giải trọn bài LAPLAI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI5(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
