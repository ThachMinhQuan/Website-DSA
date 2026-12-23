// C2: mô phỏng hanoi(n, from, to, via) cùng ba cọc đĩa và ngăn xếp lời gọi.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C2Input {
  n: number;
}

export interface Frame {
  n: number;
  from: number;
  to: number;
  via: number;
}

export interface C2State {
  n: number;
  pegs: number[][];
  stack: Frame[];
  moves: number;
  /** đĩa vừa chuyển và hai cọc */
  last: { disk: number; from: number; to: number } | null;
}

const DUMMY = { anchor: '', state: null as unknown as C2State, marks: [], vars: {}, counters: {}, message: '' } as Step<C2State>;
const SIM_LIMIT = 6;

export function parseC2(text: string): ParseResult<C2Input> {
  const t = text.trim();
  if (!/^\d+$/.test(t)) return { ok: false, error: 'Nhập một số nguyên n (0 ≤ n ≤ 18).' };
  const n = Number(t);
  if (n > 18) return { ok: false, error: `n = ${n}: đề cho 0 ≤ n ≤ 18.` };
  return { ok: true, value: { n } };
}

function* hanoiGen(input: C2Input, record: boolean): Generator<Step<C2State>, string[], void> {
  const { n } = input;
  const pegs: number[][] = [[], Array.from({ length: n }, (_, i) => n - i), [], []];
  const stack: Frame[] = [];
  const out: string[] = [];
  let last: C2State['last'] = null;
  let asked = false;
  const mk = (anchor: string, message: string, vars: Record<string, string | number>, extra: Partial<Step<C2State>> = {}): Step<C2State> =>
    record ? { anchor, state: { n, pegs: pegs.map((p) => [...p]), stack: stack.map((f) => ({ ...f })), moves: out.length, last }, marks: [], vars, counters: { visit: out.length }, message, ...extra } : DUMMY;
  const fv = (f: Frame) => ({ 'lời gọi': `hanoi(${f.n}, ${f.from}→${f.to}, qua ${f.via})`, 'độ sâu': stack.length, 'số bước': out.length });

  const hanoi = function* (k: number, from: number, to: number, via: number): Generator<Step<C2State>, void, void> {
    const f: Frame = { n: k, from, to, via };
    stack.push(f);
    if (k === 0) {
      if (record) yield mk('co-so', `hanoi(0, ...): không có đĩa nào để chuyển, trả về ngay.`, fv(f));
      stack.pop();
      return;
    }
    if (record) yield mk('don-di', `Muốn đưa ${k} đĩa từ cọc ${from} sang cọc ${to}: trước hết dời ${k - 1} đĩa trên cùng sang cọc trung gian ${via}.`, fv(f));
    yield* hanoi(k - 1, from, via, to);
    const disk = pegs[from].pop() as number;
    pegs[to].push(disk);
    out.push(`${from} ${to}`);
    last = { disk, from, to };
    if (record)
      yield mk(
        'chuyen',
        `Cọc ${from} chỉ còn đĩa ${disk} (lớn nhất trong ${k} đĩa) ở trên: chuyển nó sang cọc ${to}. Bước thứ ${out.length}.`,
        fv(f),
        !asked && k === n && n >= 2
          ? ((asked = true),
            {
              ask: {
                prompt: `Lời gọi ngoài cùng hanoi(${n}, ${from}→${to}) vừa dời xong ${n - 1} đĩa sang cọc ${via}. Nước đi tiếp theo là gì?`,
                options: [`Chuyển đĩa ${n} từ cọc ${from} sang cọc ${to}`, `Chuyển đĩa 1 từ cọc ${via} sang cọc ${to}`, `Chuyển đĩa ${n} từ cọc ${from} sang cọc ${via}`],
                answer: 0,
                explain: `Đĩa lớn nhất nằm một mình trên cọc ${from}, cọc ${to} trống: chuyển nó đúng một lần.`,
              },
            })
          : {},
      );
    if (record) yield mk('don-lai', `Đĩa ${disk} đã ở cọc ${to}. Giờ dời ${k - 1} đĩa từ cọc ${via} chồng lên nó.`, fv(f));
    yield* hanoi(k - 1, via, to, from);
    stack.pop();
  };

  if (record && n > SIM_LIMIT) {
    yield mk('in-kq', `Mô phỏng vẽ tới n = ${SIM_LIMIT} (n = ${n} cần ${2 ** n - 1} bước). Hãy chọn n nhỏ hơn.`, { n });
    return runToEnd(hanoiGen(input, false));
  }
  yield* hanoi(n, 1, 3, 2);
  last = null;
  if (record) yield mk('in-kq', `Xong: ${out.length} = 2^${n} − 1 bước. Ngăn xếp sâu tối đa ${n + 1} khung.`, { 'số bước': out.length });
  return out;
}

export function* traceC2(input: C2Input): Generator<Step<C2State>, string, void> {
  const out = yield* hanoiGen(input, true);
  return [String(2 ** input.n - 1), ...out].join('\n');
}

export const presetsC2: Preset[] = [
  { label: '3 đĩa', kind: 'thuong', text: '3' },
  { label: '4 đĩa', kind: 'thuong', text: '4' },
  { label: '1 đĩa', kind: 'bien', text: '1' },
  { label: '0 đĩa', kind: 'bien', text: '0' },
  { label: '6 đĩa: 63 bước', kind: 'xau-nhat', text: '6' },
];

export const coreC2: SimCore<C2Input, C2State> = {
  inputHelp: 'Một số n (0 ≤ n ≤ 18). Mô phỏng vẽ được tới n = 6.',
  parse: parseC2,
  presets: presetsC2,
  random: () => String(randInt(2, 5)),
  trace: traceC2,
};

/** Giải trọn bài HANOI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const n = Number(text.trim());
  const out = runToEnd(hanoiGen({ n }, false));
  return [String(2 ** n - 1), ...out].join('\n') + '\n';
}
