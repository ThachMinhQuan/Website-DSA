// E26: đếm cặp rời nhau bằng QHĐ tổng trên tập con (SOS): F[mask] = số a_i là tập con của mask.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E26Input {
  B: number;
  a: number[];
}

export interface E26State {
  B: number;
  a: number[];
  /** layers[0] = đếm ban đầu, layers[b+1] = F sau khi lan bit b (null là chưa tới). */
  layers: (number[] | null)[];
  /** Ô của tầng đang tính đã cập nhật chưa. */
  b: number;
  mask: number;
  idx: number;
  total: number;
  phase: 'dem' | 'cong' | 'ghep' | 'xong';
}

const DUMMY = { anchor: '', state: null as unknown as E26State, marks: [], vars: {}, counters: {}, message: '' } as Step<E26State>;

export function parseE26(text: string): ParseResult<E26Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n B.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên không âm.' };
  const n = Number(tok[0]);
  const B = Number(tok[1]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (B < 1 || B > 18) return { ok: false, error: `B = ${B}: đề cho 1 ≤ B ≤ 18.` };
  if (tok.length !== n + 2) return { ok: false, error: `Cần đúng ${n} số a_i, đang có ${tok.length - 2}.` };
  const a = tok.slice(2).map(Number);
  const bad = a.findIndex((x) => x >= 1 << B);
  if (bad >= 0) return { ok: false, error: `a_${bad + 1} = ${a[bad]}: phải nhỏ hơn 2^B = ${1 << B}.` };
  return { ok: true, value: { B, a } };
}

export const bin = (x: number, B: number) => x.toString(2).padStart(B, '0');

function* sos(input: E26Input, record: boolean): Generator<Step<E26State>, number, void> {
  const { B, a } = input;
  const full = (1 << B) - 1;
  const F = new Array<number>(1 << B).fill(0);
  const layers: (number[] | null)[] = record ? new Array<number[] | null>(B + 1).fill(null) : [];
  let b = -1;
  let mask = -1;
  let idx = -1;
  let total = 0;
  let phase: E26State['phase'] = 'dem';
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E26State>> = {}): Step<E26State> =>
    record
      ? {
          anchor,
          state: { B, a, layers: layers.map((l) => (l ? [...l] : null)), b, mask, idx, total, phase },
          marks,
          vars: { bit: b >= 0 ? b : '', mask: mask >= 0 ? bin(mask, B) : '', 'F[mask]': mask >= 0 ? F[mask] : '', total },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  if (record) layers[0] = [...F];
  for (idx = 0; idx < a.length; idx++) {
    F[a[idx]]++;
    if (record) {
      layers[0] = [...F];
      mask = a[idx];
      yield mk('dem', `a[${idx + 1}] = ${a[idx]} = ${bin(a[idx], B)}₂: tăng F[${bin(a[idx], B)}] lên ${F[a[idx]]}.`, [
        { target: `a:${idx}`, role: 'dang-xet' },
        { target: `g:0,${a[idx]}`, role: 'dang-xet' },
      ]);
    }
  }
  idx = -1;
  phase = 'cong';
  for (b = 0; b < B; b++) {
    if (record) layers[b + 1] = [...F];
    for (mask = 0; mask <= full; mask++) {
      if (((mask >> b) & 1) === 0) continue;
      const from = mask ^ (1 << b);
      const old = F[mask];
      F[mask] += F[from];
      if (record) {
        const extra: Partial<Step<E26State>> = {};
        if (!asked && b >= 1 && F[from] > 0 && old > 0) {
          asked = true;
          extra.ask = {
            prompt: `Lan bit ${b}: F[${bin(mask, B)}] đang là ${old}, F[${bin(from, B)}] = ${F[from]}. F[${bin(mask, B)}] mới = ?`,
            ...choices(F[mask], [old, F[from], old * 2].filter((v) => v !== F[mask])),
            explain: `Cộng thêm các tập con có bit ${b} bằng 0: ${old} + ${F[from]} = ${F[mask]}.`,
          };
        }
        (layers[b + 1] as number[])[mask] = F[mask];
        yield mk(
          'cong',
          `Bit ${b}: F[${bin(mask, B)}] += F[${bin(from, B)}] (tắt bit ${b}). ${old} + ${F[from]} = ${F[mask]}. Giờ F[${bin(mask, B)}] đếm các tập con chỉ khác nó ở bit 0..${b}.`,
          [
            { target: `g:${b + 1},${mask}`, role: 'dang-xet' },
            { target: `g:${b},${from}`, role: 'so-sanh' },
            { target: `g:${b},${mask}`, role: 'so-sanh' },
            { target: `e:${from},${mask}`, role: 'dang-xet' },
          ],
          extra,
        );
      }
    }
  }
  mask = -1;
  b = B - 1;
  phase = 'ghep';
  for (idx = 0; idx < a.length; idx++) {
    const comp = full ^ a[idx];
    total += F[comp];
    if (record) {
      mask = comp;
      yield mk(
        'ghep',
        `a[${idx + 1}] = ${bin(a[idx], B)}: các số rời nó là tập con của phần bù ${bin(comp, B)}, có F = ${F[comp]} số${a[idx] === 0 ? ' (kể cả chính nó, vì 0 rời mọi số)' : ''}. Tổng = ${total}.`,
        [
          { target: `a:${idx}`, role: 'dang-xet' },
          { target: `g:${B},${comp}`, role: 'ket-qua' },
        ],
      );
    }
  }
  idx = -1;
  mask = -1;
  phase = 'xong';
  const zero = a.filter((x) => x === 0).length;
  return (total - zero) / 2;
}

export const LIMIT_B = 4;
export const LIMIT_N = 16;

export function* traceE26(input: E26Input): Generator<Step<E26State>, string, void> {
  if (input.B > LIMIT_B || input.a.length > LIMIT_N) {
    const res = runToEnd(sos(input, false));
    yield {
      anchor: 'in-kq',
      state: { B: 0, a: [], layers: [], b: -1, mask: -1, idx: -1, total: 0, phase: 'xong' },
      marks: [],
      vars: { 'số cặp': res },
      counters: {},
      message: `Hình được vẽ khi B ≤ ${LIMIT_B} và n ≤ ${LIMIT_N}. Kết quả: ${res}.`,
    };
    return String(res);
  }
  let last: E26State | null = null;
  const gen = sos(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E26State;
  const zero = input.a.filter((x) => x === 0).length;
  yield {
    anchor: 'in-kq',
    state: { ...st, idx: -1, mask: -1, phase: 'xong' },
    marks: [],
    vars: { 'số cặp': res },
    counters: {},
    message: `Tổng ${st.total} đếm mỗi cặp hai lần (i, j) và (j, i)${zero ? `, cộng ${zero} lần i = j của các số 0` : ''}. Số cặp i < j: (${st.total} − ${zero}) / 2 = ${res}.`,
  };
  return String(res);
}

export const presetsE26: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '5 3\n1 2 4 3 6' },
  { label: '4 bit', kind: 'thuong', text: '8 4\n1 2 4 8 3 12 5 10' },
  { label: 'Có số 0', kind: 'bien', text: '3 2\n0 0 3' },
  { label: 'B = 1', kind: 'bien', text: '4 1\n0 1 1 0' },
  { label: 'Không cặp nào', kind: 'xau-nhat', text: '6 3\n7 7 3 5 6 7' },
];

export const coreE26: SimCore<E26Input, E26State> = {
  inputHelp: 'Dòng đầu n B (1 ≤ n ≤ 2·10^5, 1 ≤ B ≤ 18), dòng sau n số 0 ≤ a_i < 2^B. Hình được vẽ khi B ≤ 4 và n ≤ 16.',
  parse: parseE26,
  presets: presetsE26,
  random: () => {
    const B = randInt(2, 4);
    const n = randInt(4, 9);
    return `${n} ${B}\n${Array.from({ length: n }, () => randInt(0, (1 << B) - 1)).join(' ')}`;
  },
  trace: traceE26,
};

/** Giải trọn bài ROINHAU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE26(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(sos(p.value, false))}\n`;
}
