// A3: thử chia n cho 2 rồi các số lẻ d với d·d ≤ n. Mỗi d đã thử "che" luôn ước đối xứng n/d ở phía bên kia căn n.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A3Input {
  n: number;
}

export interface A3State {
  n: number;
  tested: number[];
  d: number | null;
  found: number | null;
  prime: boolean;
}

const MAX_N = 1_000_000;

export function parseA3(text: string): ParseResult<A3Input> {
  const r = parseInts(text.replace(/\n/g, ' '));
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== 1) return { ok: false, error: `Cần đúng một số n, đang có ${r.nums.length} số.` };
  const n = r.nums[0];
  if (n < 2) return { ok: false, error: `n = ${n}: số nguyên tố chỉ xét với n ≥ 2.` };
  if (n > MAX_N) return { ok: false, error: `n = ${n} lớn hơn 10^6: mô phỏng giới hạn để số bước không quá nhiều.` };
  return { ok: true, value: { n } };
}

function* divisorTrace(n: number, record: boolean): Generator<Step<A3State>, number, void> {
  const tested: number[] = [];
  let compare = 0;
  const mk = (anchor: string, d: number | null, message: string, found: number | null = null, prime = false, extra: Partial<Step<A3State>> = {}): Step<A3State> => {
    const marks: Mark[] = [];
    if (record) {
      for (const t of tested) marks.push({ target: `d:${t}`, role: t === found ? 'ket-qua' : 'loai' });
      if (d !== null && d !== found) marks.push({ target: `d:${d}`, role: anchor === 'vong' ? 'dang-xet' : 'so-sanh' });
    }
    return {
      anchor,
      state: { n, tested: record ? [...tested] : [], d, found, prime },
      marks,
      vars: { n, d: d ?? '–', 'd·d': d !== null ? d * d : '–', 'n mod d': d !== null ? n % d : '–', '√n ≈': Math.sqrt(n).toFixed(2) },
      counters: { compare },
      message,
      ...extra,
    };
  };
  compare++;
  if (n % 2 === 0) {
    tested.push(2);
    yield mk('chan', 2, n === 2 ? 'n = 2 chia hết cho 2 và ước nhỏ nhất chính là n: 2 là số nguyên tố.' : `${n} chẵn: ước nhỏ nhất lớn hơn 1 là 2, n là hợp số.`, 2, n === 2);
    return 2;
  }
  yield mk('chan', 2, `${n} lẻ nên không chia hết cho 2, cũng không chia hết cho số chẵn nào. Chỉ cần thử các d lẻ.`);
  tested.push(2);
  for (let d = 3; ; d += 2) {
    compare++;
    if (d * d > n) {
      yield mk('vong', d, `d = ${d}: d·d = ${d * d} > ${n}, tức d > √n. Nếu n có ước e với 1 < e < n thì ước nhỏ hơn trong cặp (e, n/e) phải ≤ √n và đã được thử. Dừng.`);
      break;
    }
    yield mk('vong', d, `d = ${d}: d·d = ${d * d} ≤ ${n}, còn phải thử.`);
    compare++;
    const ok = n % d === 0;
    tested.push(d);
    if (ok) {
      yield mk('chia', d, `${n} mod ${d} = 0: ${d} là ước. Cặp đối xứng của nó là ${n} / ${d} = ${n / d}.`, null, false, {
        ask: { prompt: `${n} có chia hết cho ${d} không?`, options: ['Có', 'Không'], answer: 0, explain: `${n} = ${d} · ${n / d}.` },
      });
      yield mk('tim-thay', d, `Trả về ${d}: ước nhỏ nhất lớn hơn 1. n là hợp số.`, d);
      return d;
    }
    yield mk('chia', d, `${n} mod ${d} = ${n % d} ≠ 0. Đồng thời loại luôn khả năng có ước n/${d} ≈ ${(n / d).toFixed(1)} ở phía bên kia √n.`, null, false, {
      ask: { prompt: `${n} có chia hết cho ${d} không?`, options: ['Có', 'Không'], answer: 1, explain: `${n} mod ${d} = ${n % d}.` },
    });
  }
  yield mk('nguyen-to', null, `Không có d nào ≤ √n chia hết n. Trả về n = ${n}: ${n} là số nguyên tố, sau ${compare} phép so sánh.`, null, true);
  return n;
}

export function* traceA3(input: A3Input): Generator<Step<A3State>, number, void> {
  return yield* divisorTrace(input.n, true);
}

export const presetsA3: Preset[] = [
  { label: '91 = 7 · 13', kind: 'thuong', text: '91' },
  { label: '97 nguyên tố', kind: 'thuong', text: '97' },
  { label: '49 = 7 · 7: dừng đúng ở √n', kind: 'bien', text: '49' },
  { label: 'n = 2', kind: 'bien', text: '2' },
  { label: '999 983: nguyên tố gần 10^6', kind: 'xau-nhat', text: '999983' },
];

export function randomA3(): string {
  return String(randInt(2, 5000));
}

export const coreA3: SimCore<A3Input, A3State> = {
  inputHelp: 'Một số nguyên n, 2 ≤ n ≤ 10^6.\nTrục số trong hình chia theo thang logarit: d và n/d nằm đối xứng qua √n.',
  parse: parseA3,
  presets: presetsA3,
  random: randomA3,
  trace: traceA3,
};

/** Giải trọn bài NGUYENTO bằng generator ở trên (không ghi lại danh sách đã thử để chạy nhanh). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const out: string[] = [];
  for (let k = 0; k < t[0]; k++) {
    const n = t[1 + k];
    const d = runToEnd(divisorTrace(n, false));
    out.push(d === n ? 'YES' : `NO ${d}`);
  }
  return out.join('\n') + '\n';
}
