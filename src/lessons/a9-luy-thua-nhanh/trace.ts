// A9: lũy thừa nhanh. Đi qua các bit của b từ thấp lên cao; a lần lượt là a^1, a^2, a^4, ...
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A9Input {
  a: bigint;
  b: bigint;
  m: bigint;
}

export interface PowRow {
  k: number;
  bit: number;
  pw: string;
  res: string;
}

export interface A9State {
  A: string;
  B: string;
  M: string;
  bits: number[];
  k: number | null;
  rows: PowRow[];
  res: string;
  done: boolean;
}

export function parseA9(text: string): ParseResult<A9Input> {
  const toks = text.trim().split(/\s+/).filter(Boolean);
  if (toks.length !== 3) return { ok: false, error: `Cần đúng 3 số a, b, m trên một dòng, đang có ${toks.length} số.` };
  for (const t of toks) if (!/^\d+$/.test(t)) return { ok: false, error: `"${t}" không phải số nguyên không âm.` };
  const [a, b, m] = toks.map((t) => BigInt(t));
  if (a > 10n ** 18n || b > 10n ** 18n) return { ok: false, error: 'a và b cần ≤ 10^18.' };
  if (m < 1n || m > 10n ** 9n + 7n) return { ok: false, error: 'm cần nằm trong khoảng 1 đến 10^9 + 7.' };
  return { ok: true, value: { a, b, m } };
}

function bitsOf(b: bigint): number[] {
  const out: number[] = [];
  let x = b;
  while (x > 0n) {
    out.push(Number(x & 1n));
    x >>= 1n;
  }
  return out;
}

function* powTrace(A: bigint, B: bigint, M: bigint): Generator<Step<A9State>, bigint, void> {
  const bits = bitsOf(B);
  const rows: PowRow[] = [];
  let a = A;
  let b = B;
  let res = 1n % M;
  let k = 0;
  let compare = 0;
  let assign = 0;
  const mk = (anchor: string, kk: number | null, message: string, extra: Partial<Step<A9State>> = {}, done = false): Step<A9State> => {
    const marks: Mark[] = bits.map((bit, i) => ({
      target: `b:${i}`,
      role: done ? (bit ? 'ket-qua' : 'loai') : kk === null ? 'chua-xet' : i < kk ? (bit ? 'da-chot' : 'loai') : i === kk ? 'dang-xet' : 'chua-xet',
    }));
    return {
      anchor,
      state: { A: A.toString(), B: B.toString(), M: M.toString(), bits, k: kk, rows: rows.map((r) => ({ ...r })), res: res.toString(), done },
      marks,
      vars: { a: a.toString(), b: b.toString(), res: res.toString(), k: kk ?? '–' },
      counters: { compare, assign },
      message,
      ...extra,
    };
  };
  yield mk('khoi-tao', null, `res = 1 mod ${M} = ${res}. (Khi m = 1 mọi số đều ≡ 0.)`);
  a %= M;
  assign++;
  yield mk('rut-gon', null, `a = ${A} mod ${M} = ${a}. Rút gọn trước để mọi tích sau đều nhỏ hơn m².`);
  for (;;) {
    compare++;
    if (b <= 0n) {
      yield mk('vong', null, 'b = 0: đã xét hết các bit.');
      break;
    }
    yield mk('vong', k, `b = ${b} > 0. Bit thứ ${k} của số mũ ban đầu là ${b & 1n}; a hiện bằng ${A}^(2^${k}) mod ${M} = ${a}.`);
    compare++;
    const bit = Number(b & 1n);
    if (bit) {
      yield mk('bit', k, `Bit ${k} bằng 1: số mũ có chứa 2^${k}, nhân thêm a vào res.`);
      const old = res;
      res = (res * a) % M;
      assign++;
      yield mk('nhan', k, `res = ${old} · ${a} mod ${M} = ${res}.`, {
        ask: { prompt: `res = ${old}, a = ${a}, m = ${M}. res mới là bao nhiêu?`, ...choices(res.toString(), [((old + a) % M).toString(), old.toString(), a.toString()]), explain: `${old}·${a} mod ${M} = ${res}.` },
      });
    } else {
      yield mk('bit', k, `Bit ${k} bằng 0: số mũ không chứa 2^${k}, res giữ nguyên.`);
    }
    rows.push({ k, bit, pw: a.toString(), res: res.toString() });
    const oldA = a;
    a = (a * a) % M;
    assign++;
    yield mk('binh-phuong', k, `Bình phương: a = ${oldA}² mod ${M} = ${a}, tức ${A}^(2^${k + 1}) mod ${M}, chuẩn bị cho bit tiếp theo.`);
    b >>= 1n;
    assign++;
    k++;
    yield mk('dich', k - 1, `Dịch phải: b = ${b}. Bit vừa xét bị bỏ đi.`);
  }
  yield mk('tra-ve', null, `${A}^${B} mod ${M} = ${res}, chỉ sau ${bits.length} vòng lặp thay vì ${B} lần nhân.`, {}, true);
  return res;
}

export function* traceA9(input: A9Input): Generator<Step<A9State>, bigint, void> {
  return yield* powTrace(input.a, input.b, input.m);
}

export const presetsA9: Preset[] = [
  { label: '3^13 mod 100', kind: 'thuong', text: '3 13 100' },
  { label: '2^10 mod 1000', kind: 'thuong', text: '2 10 1000' },
  { label: 'b = 0', kind: 'bien', text: '5 0 7' },
  { label: 'm = 1', kind: 'bien', text: '7 5 1' },
  { label: 'b = 10^18: 60 bit', kind: 'xau-nhat', text: '2 1000000000000000000 1000000007' },
];

export const coreA9: SimCore<A9Input, A9State> = {
  inputHelp: 'Một dòng gồm a, b, m: 0 ≤ a, b ≤ 10^18; 1 ≤ m ≤ 10^9 + 7.\nCác bit của b viết từ phải sang trái: bit 0 ở bên phải.',
  parse: parseA9,
  presets: presetsA9,
  random: () => `${randInt(2, 50)} ${randInt(5, 300)} ${randInt(7, 1000)}`,
  trace: traceA9,
};

/** Giải trọn bài LUYTHUA bằng generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean);
  const out: string[] = [];
  for (let k = 0; k < Number(t[0]); k++) out.push(runToEnd(powTrace(BigInt(t[1 + 3 * k]), BigInt(t[2 + 3 * k]), BigInt(t[3 + 3 * k]))).toString());
  return out.join('\n') + '\n';
}
