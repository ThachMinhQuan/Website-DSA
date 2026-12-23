// A2: đổi một số từ cơ số b1 sang b2, qua hai pha: Horner về thập phân, rồi chia lấy dư liên tiếp.
// Dùng BigInt để đúng với số tới 10^18 khi chạy hàm solve.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export const DIGITS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export interface A2Input {
  s: string;
  b1: number;
  b2: number;
}

export interface DivRow {
  x: string;
  q: string;
  r: number;
}

export interface A2State {
  s: string;
  b1: number;
  b2: number;
  phase: 'h' | 'd';
  pos: number | null;
  x: string;
  rows: DivRow[];
  res: string[];
  reversed: boolean;
}

const SIM_MAX = 10n ** 12n;

export function parseA2(text: string): ParseResult<A2Input> {
  const toks = text.trim().toUpperCase().split(/\s+/).filter(Boolean);
  if (toks.length !== 3) return { ok: false, error: `Cần đúng 3 mục trên một dòng: số s, cơ số b1, cơ số b2. Đang có ${toks.length} mục.` };
  const [s, t1, t2] = toks;
  const b1 = Number(t1);
  const b2 = Number(t2);
  if (!/^\d+$/.test(t1) || b1 < 2 || b1 > 36) return { ok: false, error: `Cơ số b1 = "${t1}" phải là số nguyên từ 2 đến 36.` };
  if (!/^\d+$/.test(t2) || b2 < 2 || b2 > 36) return { ok: false, error: `Cơ số b2 = "${t2}" phải là số nguyên từ 2 đến 36.` };
  for (let i = 0; i < s.length; i++) {
    const d = DIGITS.indexOf(s[i]);
    if (d < 0) return { ok: false, error: `Ký tự "${s[i]}" ở vị trí ${i + 1} không phải chữ số (chỉ dùng 0-9, A-Z).` };
    if (d >= b1) return { ok: false, error: `Chữ số "${s[i]}" có giá trị ${d}, không dùng được trong cơ số ${b1} (chữ số phải nhỏ hơn ${b1}).` };
  }
  if (s.length > 1 && s[0] === '0') return { ok: false, error: 'Số s không được bắt đầu bằng chữ số 0 (trừ chính số 0).' };
  let v = 0n;
  for (const c of s) v = v * BigInt(b1) + BigInt(DIGITS.indexOf(c));
  if (v > SIM_MAX) return { ok: false, error: `Giá trị của s là ${v}, lớn hơn 10^12: mô phỏng giới hạn để bảng chia không quá dài.` };
  return { ok: true, value: { s, b1, b2 } };
}

function* convertTrace(s: string, b1: number, b2: number): Generator<Step<A2State>, string, void> {
  let x = 0n;
  const B1 = BigInt(b1);
  const B2 = BigInt(b2);
  const rows: DivRow[] = [];
  const res: string[] = [];
  let compare = 0;
  let assign = 0;
  const mk = (anchor: string, phase: 'h' | 'd', pos: number | null, message: string, extra: Partial<Step<A2State>> = {}, reversed = false, done = false): Step<A2State> => {
    const marks: Mark[] = [];
    for (let i = 0; i < s.length; i++)
      marks.push({ target: `s:${i}`, role: phase === 'd' ? 'da-chot' : pos === null ? 'chua-xet' : i < pos ? 'da-chot' : i === pos ? 'dang-xet' : 'chua-xet' });
    rows.forEach((_, k) => marks.push({ target: `r:${k}`, role: phase === 'd' && k === rows.length - 1 && !reversed ? 'dang-xet' : 'da-chot' }));
    res.forEach((_, k) => marks.push({ target: `o:${k}`, role: done ? 'ket-qua' : k === res.length - 1 && !reversed ? 'dang-xet' : 'chua-xet' }));
    return {
      anchor,
      state: { s, b1, b2, phase, pos, x: x.toString(), rows: rows.map((r) => ({ ...r })), res: [...res], reversed },
      marks,
      vars: phase === 'h' ? { s, b1, x: x.toString(), 'chữ số d': pos !== null && pos < s.length ? DIGITS.indexOf(s[pos]) : '–' } : { b2, x: x.toString(), res: res.join('') || '""' },
      counters: { compare, assign },
      message,
      ...extra,
    };
  };

  // Pha 1: Horner
  yield mk('h-khoi-tao', 'h', null, `Pha 1: đọc "${s}" ở cơ số ${b1}. Bắt đầu với x = 0.`);
  for (let i = 0; i < s.length; i++) {
    yield mk('h-vong', 'h', i, `Đọc ký tự thứ ${i + 1} từ trái: "${s[i]}".`);
    const d = DIGITS.indexOf(s[i]);
    yield mk('h-chu-so', 'h', i, `"${s[i]}" có giá trị ${d}.`);
    const old = x;
    x = x * B1 + BigInt(d);
    assign++;
    yield mk('h-nhan-cong', 'h', i, `x = ${old} · ${b1} + ${d} = ${x}. Nhân với ${b1} đẩy các chữ số đã đọc lên một hàng, rồi cộng chữ số mới vào hàng đơn vị.`, {
      ask: {
        prompt: `x đang là ${old}, đọc thêm chữ số ${d} ở cơ số ${b1}. x mới bằng bao nhiêu?`,
        ...choices(x.toString(), [(old + BigInt(d)).toString(), (old * 10n + BigInt(d)).toString(), (old * B1).toString()]),
        explain: `x · ${b1} + ${d} = ${x}.`,
      },
    });
  }
  yield mk('h-tra-ve', 'h', s.length, `Pha 1 xong: "${s}" ở cơ số ${b1} là ${x} ở cơ số 10.`);

  // Pha 2: chia lấy dư
  if (x === 0n) {
    res.push('0');
    yield mk('d-so-0', 'd', null, 'x = 0: vòng lặp chia sẽ không chạy lần nào, nên trả về "0" ngay.', {}, true, true);
    return '0';
  }
  yield mk('d-khoi-tao', 'd', null, `Pha 2: viết ${x} ở cơ số ${b2}. Xâu kết quả res bắt đầu rỗng.`);
  for (;;) {
    compare++;
    if (x <= 0n) {
      yield mk('d-vong', 'd', null, 'x = 0: đã lấy hết các chữ số, dừng.', {}, true);
      break;
    }
    yield mk('d-vong', 'd', null, `x = ${x} > 0: còn chữ số cần lấy.`);
    const r = Number(x % B2);
    const q = x / B2;
    rows.push({ x: x.toString(), q: q.toString(), r });
    res.push(DIGITS[r]);
    assign++;
    yield mk('d-lay-du', 'd', null, `${x} mod ${b2} = ${r}: chữ số hàng thấp nhất còn lại là "${DIGITS[r]}". Ghi vào cuối res.`, {
      ask: {
        prompt: `x = ${x}, cơ số ${b2}. Chữ số tiếp theo ghi vào res là gì?`,
        ...choices(DIGITS[r], [DIGITS[Number(q % 36n)], DIGITS[(r + 1) % b2]]),
        explain: `Chữ số là x mod ${b2} = ${r}.`,
      },
    });
    x = q;
    assign++;
    yield mk('d-chia', 'd', null, `x = x / ${b2} = ${x}: bỏ hàng vừa lấy, các hàng còn lại dịch xuống một bậc.`);
  }
  const before = res.join('');
  res.reverse();
  yield mk('d-dao', 'd', null, `Các chữ số được lấy từ hàng thấp lên hàng cao ("${before}"), nên phải đảo ngược: "${res.join('')}".`, {}, true);
  yield mk('d-tra-ve', 'd', null, `Kết quả: ${s} (cơ số ${b1}) = ${res.join('')} (cơ số ${b2}).`, {}, true, true);
  return res.join('');
}

export function* traceA2(input: A2Input): Generator<Step<A2State>, string, void> {
  return yield* convertTrace(input.s, input.b1, input.b2);
}

export const presetsA2: Preset[] = [
  { label: '13 từ cơ số 10 sang 2', kind: 'thuong', text: '13 10 2' },
  { label: 'FF từ cơ số 16 sang 10', kind: 'thuong', text: 'FF 16 10' },
  { label: 'Số 0', kind: 'bien', text: '0 7 3' },
  { label: 'Cùng cơ số', kind: 'bien', text: '2024 10 10' },
  { label: '10^12 sang cơ số 2: 40 chữ số', kind: 'xau-nhat', text: '1000000000000 10 2' },
];

export function randomA2(): string {
  const x = randInt(0, 5000);
  const b1 = [2, 8, 10, 16, randInt(3, 36)][randInt(0, 4)];
  const b2 = [2, 3, 8, 16, randInt(3, 36)][randInt(0, 4)];
  return `${x.toString(b1).toUpperCase()} ${b1} ${b2}`;
}

export const coreA2: SimCore<A2Input, A2State> = {
  inputHelp: 'Một dòng: số s, cơ số b1 của s, cơ số b2 cần đổi sang (2 đến 36).\nChữ số lớn hơn 9 viết bằng A = 10, B = 11, …, Z = 35.\nGiá trị của s không quá 10^12.',
  parse: parseA2,
  presets: presetsA2,
  random: randomA2,
  trace: traceA2,
};

/** Giải trọn bài DOICOSO bằng chính generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const q = Number(t[0]);
  const out: string[] = [];
  for (let k = 0; k < q; k++) out.push(runToEnd(convertTrace(t[1 + 3 * k], Number(t[2 + 3 * k]), Number(t[3 + 3 * k]))));
  return out.join('\n') + '\n';
}
