// E13: đếm cách lát domino bằng QHĐ đường biên (broken profile), duyệt ô theo cột.
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

const MOD = 1000000007;

export interface E13Input {
  m: number;
  n: number;
  g: string[];
}

export interface E13State {
  m: number;
  n: number;
  g: string[];
  r: number;
  c: number;
  dp: number[];
  nd: number[];
  mask: number;
  /** Ô thứ hai của viên gạch đang đặt, [-1, -1] nếu không có. */
  other: [number, number];
}

/** Chuỗi bit của mask, ký tự đầu là hàng 1. */
export function bits(mask: number, m: number): string {
  let s = '';
  for (let r = 0; r < m; r++) s += (mask >> r) & 1;
  return s;
}

export function parseE13(text: string): ParseResult<E13Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2 || !/^\d+$/.test(tok[0]) || !/^\d+$/.test(tok[1])) return { ok: false, error: 'Dòng đầu cần hai số m n.' };
  const m = Number(tok[0]);
  const n = Number(tok[1]);
  if (m < 1 || m > 10) return { ok: false, error: `m = ${m}: đề cho 1 ≤ m ≤ 10.` };
  if (n < 1 || n > 300) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 300.` };
  const g = tok.slice(2);
  if (g.length !== m) return { ok: false, error: `Cần đúng ${m} dòng bảng, đang có ${g.length}.` };
  for (let r = 0; r < m; r++) {
    if (g[r].length !== n) return { ok: false, error: `Dòng ${r + 1} của bảng dài ${g[r].length}, cần ${n}.` };
    if (!/^[.#]+$/.test(g[r])) return { ok: false, error: `Dòng ${r + 1} chỉ được gồm '.' (trống) và '#' (cấm).` };
  }
  return { ok: true, value: { m, n, g } };
}

function* tile(input: E13Input, record: boolean): Generator<Step<E13State>, number, void> {
  const { m, n, g } = input;
  const S = 1 << m;
  let dp = new Array<number>(S).fill(0);
  let nd = new Array<number>(S).fill(0);
  dp[0] = 1;
  let r = 0;
  let c = 0;
  let mask = 0;
  let other: [number, number] = [-1, -1];
  let asg = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E13State>> = {}): Step<E13State> =>
    record
      ? {
          anchor,
          state: { m, n, g, r, c, dp: [...dp], nd: [...nd], mask, other },
          marks,
          vars: { 'ô': `(${r + 1}, ${c + 1})`, mask: bits(mask, m), 'số cách': dp[mask] },
          counters: { assign: asg },
          message,
          ...extra,
        }
      : ({ anchor: '', state: null as unknown as E13State, marks: [], vars: {}, counters: {}, message: '' } as Step<E13State>);
  const add = (to: number, v: number) => {
    nd[to] = (nd[to] + v) % MOD;
    asg++;
  };
  for (c = 0; c < n; c++)
    for (r = 0; r < m; r++) {
      nd = new Array<number>(S).fill(0);
      const bit = 1 << r;
      const cell = `(${r + 1}, ${c + 1})`;
      for (mask = 0; mask < S; mask++) {
        const v = dp[mask];
        if (!v) continue;
        other = [-1, -1];
        const from: Mark = { target: `m:${mask}`, role: 'dang-xet' };
        if (g[r][c] === '#') {
          if (!(mask & bit)) {
            add(mask, v);
            if (record) yield mk('chan', `Ô ${cell} bị cấm và chưa bị phủ: hợp lệ, giữ nguyên biên ${bits(mask, m)}, cộng ${v} cách.`, [from, { target: `n:${mask}`, role: 'so-sanh' }]);
          } else if (record) yield mk('chan', `Ô ${cell} bị cấm nhưng biên ${bits(mask, m)} nói nó đã bị gạch phủ: loại ${v} cách này.`, [{ target: `m:${mask}`, role: 'loai' }]);
        } else if (mask & bit) {
          add(mask ^ bit, v);
          if (record)
            yield mk('da-phu', `Ô ${cell} đã bị gạch ngang từ cột trước phủ. Không đặt gì, bit hàng ${r + 1} về 0: biên ${bits(mask, m)} → ${bits(mask ^ bit, m)}.`, [from, { target: `n:${mask ^ bit}`, role: 'so-sanh' }]);
        } else {
          let any = false;
          if (c + 1 < n && g[r][c + 1] === '.') {
            any = true;
            other = [r, c + 1];
            add(mask | bit, v);
            if (record)
              yield mk('ngang', `Đặt gạch ngang phủ ${cell} và (${r + 1}, ${c + 2}). Bit hàng ${r + 1} thành 1 (ô cột sau đã bị phủ): ${bits(mask, m)} → ${bits(mask | bit, m)}.`, [
                from,
                { target: `n:${mask | bit}`, role: 'so-sanh' },
              ]);
          }
          if (r + 1 < m && g[r + 1][c] === '.' && !(mask & (bit << 1))) {
            any = true;
            other = [r + 1, c];
            const to = mask | (bit << 1);
            const extra: Partial<Step<E13State>> = {};
            if (record && !asked) {
              asked = true;
              const wrong = [bits(mask | bit, m), bits(mask, m), bits(to | bit, m)].filter((x) => x !== bits(to, m));
              extra.ask = {
                prompt: `Biên ${bits(mask, m)}, đặt gạch dọc phủ ${cell} và (${r + 2}, ${c + 1}). Biên mới là gì?`,
                ...choices(bits(to, m), [...new Set(wrong)]),
                explain: `Bit hàng ${r + 1} chuyển sang nói về cột sau: 0. Bit hàng ${r + 2} (vẫn ở cột này) thành 1 vì ô đó đã bị phủ.`,
              };
            }
            add(to, v);
            if (record)
              yield mk('doc', `Đặt gạch dọc phủ ${cell} và (${r + 2}, ${c + 1}). Bit hàng ${r + 2} thành 1: ${bits(mask, m)} → ${bits(to, m)}.`, [from, { target: `n:${to}`, role: 'so-sanh' }], extra);
          }
          if (!any && record) {
            other = [-1, -1];
            yield mk('ngang', `Ô ${cell} còn trống nhưng không đặt được gạch ngang hay dọc: ${v} cách theo biên ${bits(mask, m)} đi vào ngõ cụt.`, [{ target: `m:${mask}`, role: 'loai' }]);
          }
        }
      }
      dp = nd;
    }
  r = m - 1;
  c = n - 1;
  mask = 0;
  other = [-1, -1];
  return dp[0];
}

function runQuiet(input: E13Input): number {
  const gen = tile(input, false);
  let it = gen.next();
  while (!it.done) it = gen.next();
  return it.value;
}

export const STEP_CAP = 300;

export function* traceE13(input: E13Input): Generator<Step<E13State>, string, void> {
  const big = input.m > 4 || input.n > 6;
  const steps: Step<E13State>[] = [];
  let res = 0;
  if (!big) {
    const gen = tile(input, true);
    let it = gen.next();
    while (!it.done && steps.length <= STEP_CAP) {
      steps.push(it.value);
      it = gen.next();
    }
    if (it.done) res = it.value;
  }
  if (big || steps.length > STEP_CAP) {
    res = runQuiet(input);
    yield {
      anchor: 'in-kq',
      state: { m: 0, n: 0, g: [], r: 0, c: 0, dp: [], nd: [], mask: 0, other: [-1, -1] },
      marks: [],
      vars: { 'số cách': res },
      counters: {},
      message: `Vẽ từng bước khi bảng tối đa 4 × 6 và không quá ${STEP_CAP} bước. Số cách lát: ${res}.`,
    };
    return String(res);
  }
  yield* steps;
  const last = steps.length ? steps[steps.length - 1] : null;
  const S = 1 << input.m;
  const final = new Array<number>(S).fill(0);
  final[0] = res;
  yield {
    anchor: 'in-kq',
    state: { m: input.m, n: input.n, g: input.g, r: input.m, c: input.n, dp: final, nd: new Array<number>(S).fill(0), mask: 0, other: [-1, -1] },
    marks: [{ target: 'm:0', role: 'ket-qua' }],
    vars: { 'số cách': res },
    counters: last ? last.counters : {},
    message: `Đã qua hết các ô. Chỉ biên 0…0 hợp lệ (không gạch nào thò ra ngoài bảng): ${res} cách.`,
  };
  return String(res);
}

export const presetsE13: Preset[] = [
  { label: 'Bảng 2 × 3', kind: 'thuong', text: '2 3\n...\n...' },
  { label: 'Có ô cấm', kind: 'thuong', text: '3 3\n...\n.#.\n...' },
  { label: 'Bảng 3 × 4', kind: 'xau-nhat', text: '3 4\n....\n....\n....' },
  { label: 'Số ô lẻ', kind: 'bien', text: '1 3\n...' },
  { label: 'Một cột', kind: 'bien', text: '4 1\n.\n.\n.\n.' },
];

export const coreE13: SimCore<E13Input, E13State> = {
  inputHelp: "Dòng đầu m n; m dòng bảng gồm '.' (trống) và '#' (cấm). Vẽ từng bước khi bảng tối đa 4 × 6.",
  parse: parseE13,
  presets: presetsE13,
  random: () => {
    const m = randInt(2, 3);
    const n = randInt(2, 4);
    const rows = Array.from({ length: m }, () => Array.from({ length: n }, () => (randInt(1, 8) === 1 ? '#' : '.')).join(''));
    return `${m} ${n}\n${rows.join('\n')}`;
  },
  trace: traceE13,
};

/** Giải trọn bài LATGACH bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE13(text);
  if (!p.ok) throw new Error(p.error);
  return `${runQuiet(p.value)}\n`;
}
