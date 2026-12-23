// L4: hàm đọc số tự viết, mô phỏng từng ký tự. Tổng ≤ 2·10^14 < 2^53 nên number đủ chính xác.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface L4Input {
  n: number;
  raw: string;
}

export interface L4State {
  chars: string[];
  pos: number; // ký tự đang xét (-1: chưa đọc)
  done: number; // các ký tự < done đã dùng xong
  numFrom: number; // ký tự đầu của số đang ghép
  skip: [number, number] | null;
  x: number;
  neg: boolean;
  read: number[]; // các số đã đọc (số đầu là n)
  sum: number;
  mx: number | null;
  phase: 'doc-ky-tu' | 'bo-trang' | 'dau' | 'chu-so' | 'xong' | 'cong' | 'in' | 'none';
}

export const LIMIT = 90;
const WS = new Set([' ', '\n', '\r', '\t']);

export function parseL4(text: string): ParseResult<L4Input> {
  const bad = [...text].find((c) => !WS.has(c) && c !== '-' && !(c >= '0' && c <= '9'));
  if (bad !== undefined) return { ok: false, error: `Ký tự "${bad}" không hợp lệ: dữ liệu chỉ gồm chữ số, dấu "-" và khoảng trắng.` };
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const n = Number(tok[0]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + n) return { ok: false, error: `Cần ${n} số sau n, đang có ${tok.length - 1} số.` };
  const big = tok.slice(1).findIndex((s) => Math.abs(Number(s)) > 1e9);
  if (big >= 0) return { ok: false, error: `Số thứ ${big + 1} là ${tok[big + 1]}: đề cho |a_i| ≤ 10^9.` };
  return { ok: true, value: { n, raw: text } };
}

export const show = (c: string) => (c === ' ' ? '␣' : c === '\n' ? '↵' : c === '\r' ? '␍' : c === '\t' ? '⇥' : c);

function* run(input: L4Input, record: boolean): Generator<Step<L4State>, string, void> {
  const s = input.raw;
  const chars = [...s];
  const counters = { visit: 0 };
  let pos = 0;
  let done = 0;
  let numFrom = 0;
  let skip: [number, number] | null = null;
  let x = 0;
  let neg = false;
  const read: number[] = [];
  let sum = 0;
  let mx: number | null = null;
  let asked = false;
  const mk = (anchor: string, message: string, vars: Record<string, string | number>, extra: Partial<Step<L4State>> = {}): Step<L4State> => ({
    anchor,
    state: { chars, pos, done, numFrom, skip, x, neg, read: [...read], sum, mx, phase: anchor as L4State['phase'] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  const at = (p: number) => (p < chars.length ? chars[p] : '');
  if (record) yield mk('doc-ky-tu', `fread lấy cả khối ${chars.length} byte vào bộ đệm trong một lần gọi. Từ đây mỗi readChar() chỉ là lấy buf[pos++], không gọi hệ thống.`, { 'số byte': chars.length });

  const readInt = function* (label: string): Generator<Step<L4State>, number, void> {
    const st = pos;
    while (WS.has(at(pos))) {
      pos++;
      counters.visit++;
    }
    if (pos > st) {
      skip = [st, pos - 1];
      done = pos;
      if (record) yield mk('bo-trang', `Bỏ qua ${pos - st} ký tự trắng (${chars.slice(st, pos).map(show).join('')}). Dấu cách, xuống dòng, kể cả \\r của tệp Windows, đều là khoảng trắng.`, { 'đang đọc': label });
      skip = null;
    }
    numFrom = pos;
    x = 0;
    neg = false;
    if (at(pos) === '-') {
      neg = true;
      pos++;
      counters.visit++;
      if (record) yield mk('dau', `Gặp "-": ghi nhớ số âm, đọc tiếp chữ số.`, { 'đang đọc': label, x: 0, 'âm': 'có' });
    }
    while (at(pos) >= '0' && at(pos) <= '9' && at(pos) !== '') {
      const d = at(pos).charCodeAt(0) - 48;
      const old = x;
      x = x * 10 + d;
      counters.visit++;
      if (record) {
        let extra: Partial<Step<L4State>> = {};
        if (!asked && old > 0) {
          asked = true;
          const right = String(old * 10 + d);
          const wrongs = [String(old + d), String(d * 10 ** String(old).length + old), String(old * 10)].filter((w, k, arr) => w !== right && arr.indexOf(w) === k).slice(0, 2);
          extra = {
            ask: {
              prompt: `Đang có x = ${old}, đọc tiếp ký tự '${at(pos)}'. x mới bằng bao nhiêu?`,
              ...choices(right, wrongs),
              explain: `Chữ số mới đứng ở hàng đơn vị, các chữ số cũ lên một hàng: x = ${old}·10 + ${d} = ${right}. Mã ký tự '${at(pos)}' là ${48 + d}, trừ '0' (48) được ${d}.`,
            },
          };
        }
        yield mk('chu-so', `Ký tự '${at(pos)}' là chữ số ${d}: x = ${old}·10 + ${d} = ${x}.`, { 'đang đọc': label, x, 'âm': neg ? 'có' : 'không' }, extra);
      }
      pos++;
    }
    const v = neg ? -x : x;
    x = v; // hiển thị giá trị có dấu
    read.push(v);
    done = pos;
    if (record) {
      const end = at(pos);
      yield mk('xong', `${end === '' ? 'Hết dữ liệu' : `Ký tự '${show(end)}' không phải chữ số`}: số đã xong, ${label} = ${v}.`, { 'đang đọc': label, x: v });
    }
    return v;
  };

  const n = yield* readInt('n');
  for (let i = 0; i < n; i++) {
    const v = yield* readInt(`a${i + 1}`);
    sum += v;
    const better = mx === null || v > mx;
    if (better) mx = v;
    if (record) yield mk('cong', `Cộng ${v} vào tổng: ${sum}. ${better ? `Số lớn nhất cập nhật thành ${mx}.` : `Số lớn nhất vẫn là ${mx}.`}`, { 'đang đọc': `a${i + 1}`, 'tổng': sum, max: mx ?? 0 });
  }
  if (record) yield mk('in', `In tổng ${sum} và số lớn nhất ${mx} bằng một lần printf.`, { 'tổng': sum, max: mx ?? 0 });
  return `${sum}\n${mx}`;
}

export function* traceL4(input: L4Input): Generator<Step<L4State>, string, void> {
  if ([...input.raw].length > LIMIT) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { chars: [], pos: 0, done: 0, numFrom: 0, skip: null, x: 0, neg: false, read: [], sum: 0, mx: null, phase: 'none' },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi dữ liệu dài không quá ${LIMIT} ký tự. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsL4: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '5\n12 -7 305 0 -48\n' },
  { label: 'Khoảng trắng lộn xộn', kind: 'thuong', text: '4\n  17\t-3\n\n\n 8   -20  \n' },
  { label: 'Tệp Windows (CRLF)', kind: 'bien', text: '3\r\n-1\r\n-1\r\n-5\r\n' },
  { label: 'Số ±10^9, không xuống dòng cuối', kind: 'bien', text: '3\n1000000000 -1000000000 999999999' },
  { label: 'Một số rất dài', kind: 'xau-nhat', text: '2\n-999999999 -999999998\n' },
];

export const coreL4: SimCore<L4Input, L4State> = {
  inputHelp: 'Dòng 1: n (1 ≤ n ≤ 2·10^5). Sau đó n số nguyên (|a_i| ≤ 10^9), ngăn cách bởi khoảng trắng bất kỳ. Hình được vẽ khi dữ liệu ≤ 90 ký tự.',
  parse: parseL4,
  presets: presetsL4,
  random: () => {
    const n = randInt(3, 6);
    const seps = [' ', '  ', '\n', '\t'];
    return `${n}\n${Array.from({ length: n }, () => (Math.random() < 0.4 ? -1 : 1) * randInt(0, 999)).join(seps[randInt(0, 3)])}\n`;
  },
  trace: traceL4,
};

/** Giải trọn bài DOCNHANH bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseL4(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
