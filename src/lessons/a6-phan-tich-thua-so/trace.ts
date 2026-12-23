// A6: dựng bảng spf bằng sàng, rồi phân tích x bằng cách tra spf và chia liên tục.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A6Input {
  x: number;
}

export interface FactorRow {
  x: number;
  p: number;
}

export interface A6State {
  N: number;
  spf: number[];
  phase: 'sang' | 'pt';
  i: number | null;
  j: number | null;
  x: number | null;
  rows: FactorRow[];
  res: [number, number][];
}

const MAX_X = 120;

export function parseA6(text: string): ParseResult<A6Input> {
  const r = parseInts(text.replace(/\n/g, ' '));
  if (!r.ok) return { ok: false, error: `"${r.bad}" không phải số nguyên.` };
  if (r.nums.length !== 1) return { ok: false, error: `Cần đúng một số x, đang có ${r.nums.length} số.` };
  const x = r.nums[0];
  if (x < 2 || x > MAX_X) return { ok: false, error: `x = ${x}: mô phỏng nhận x từ 2 đến ${MAX_X} để bảng spf vừa màn hình.` };
  return { ok: true, value: { x } };
}

function* spfTrace(N: number, record: boolean): Generator<Step<A6State>, number[], void> {
  const spf = new Array<number>(N + 1).fill(0);
  let assign = 0;
  const mk = (anchor: string, i: number | null, j: number | null, message: string, extra: Partial<Step<A6State>> = {}): Step<A6State> => ({
    anchor,
    state: { N, spf: record ? [...spf] : [], phase: 'sang', i, j, x: null, rows: [], res: [] },
    marks: record
      ? Array.from({ length: N - 1 }, (_, k) => {
          const v = k + 2;
          return { target: `v:${v}`, role: v === j ? 'so-sanh' : v === i ? 'dang-xet' : spf[v] === v ? 'da-chot' : spf[v] ? 'loai' : 'chua-xet' } as Mark;
        })
      : [],
    vars: { N, i: i ?? '–', j: j ?? '–', 'spf[j]': j !== null ? spf[j] || 0 : '–' },
    counters: { assign },
    message,
    ...extra,
  });
  for (let i = 2; i <= N; i++) {
    yield mk('vong-i', i, null, `i = ${i}.`);
    if (spf[i] !== 0) {
      yield mk('la-nt', i, null, `spf[${i}] = ${spf[i]} ≠ 0: ${i} là hợp số, ước nhỏ nhất đã ghi. Bỏ qua.`);
      continue;
    }
    yield mk('la-nt', i, null, `spf[${i}] = 0: chưa số nguyên tố nhỏ hơn nào chia hết ${i}, nên ${i} nguyên tố.`);
    spf[i] = i;
    assign++;
    yield mk('gan-nt', i, null, `Gán spf[${i}] = ${i}.`);
    if (i * i > N) continue;
    yield mk('vong-j', i, i * i, `Duyệt các bội của ${i} từ ${i * i}.`);
    for (let j = i * i; j <= N; j += i) {
      if (spf[j] === 0) {
        spf[j] = i;
        assign++;
        yield mk('gan', i, j, `spf[${j}] còn 0: gán spf[${j}] = ${i}. ${i} là số nguyên tố nhỏ nhất chia hết ${j}.`, {
          ask: { prompt: `spf[${j}] đang là 0. Sau bước này spf[${j}] bằng bao nhiêu?`, ...choices(i, [j / i, 0, j]), explain: `Gán ${i} vì đang duyệt bội của ${i}.` },
        });
      } else {
        yield mk('gan', i, j, `spf[${j}] = ${spf[j]} đã có (số nhỏ hơn ${i}): giữ nguyên.`, {
          ask: { prompt: `spf[${j}] đang là ${spf[j]}. Sau bước này spf[${j}] bằng bao nhiêu?`, ...choices(spf[j], [i, 0, j]), explain: `Đã có ước nhỏ hơn nên không ghi đè.` },
        });
      }
    }
  }
  return spf;
}

function* factorTrace(x0: number, spf: number[], N: number, record: boolean): Generator<Step<A6State>, [number, number][], void> {
  let x = x0;
  const rows: FactorRow[] = [];
  const res: [number, number][] = [];
  let compare = 0;
  const mk = (anchor: string, message: string, cur: number | null, extra: Partial<Step<A6State>> = {}): Step<A6State> => ({
    anchor,
    state: { N, spf: record ? spf : [], phase: 'pt', i: null, j: null, x, rows: [...rows], res: res.map((r) => [r[0], r[1]] as [number, number]) },
    marks: cur !== null && record ? [{ target: `v:${cur}`, role: 'so-sanh' }] : [],
    vars: { x, 'spf[x]': x > 1 ? spf[x] : '–', 'kết quả': res.map(([p, e]) => (e > 1 ? `${p}^${e}` : String(p))).join(' · ') || '–' },
    counters: { compare },
    message,
    ...extra,
  });
  for (;;) {
    compare++;
    if (x <= 1) {
      yield mk('pt-vong', `x = 1: đã chia hết các thừa số. ${x0} = ${res.map(([p, e]) => (e > 1 ? `${p}^${e}` : String(p))).join(' · ')}.`, null);
      break;
    }
    yield mk('pt-vong', `x = ${x} > 1: còn thừa số.`, x);
    const p = spf[x];
    yield mk('pt-tra', `Tra bảng: spf[${x}] = ${p}. Không cần thử chia, ước nguyên tố nhỏ nhất có sẵn.`, x, {
      ask: { prompt: `x = ${x}. Thừa số nguyên tố tiếp theo là gì?`, ...choices(p, [2, 3, 5, x].filter((v) => v !== p).slice(0, 3)), explain: `spf[${x}] = ${p}.` },
    });
    let e = 0;
    const before = x;
    while (x % p === 0) {
      rows.push({ x, p });
      x /= p;
      e++;
    }
    yield mk('pt-chia', `Chia ${before} cho ${p} được ${e} lần, còn x = ${x}.`, null);
    res.push([p, e]);
    yield mk('pt-ghi', `Ghi ${p}${e > 1 ? `^${e}` : ''}.`, null);
  }
  return res;
}

export function* traceA6(input: A6Input): Generator<Step<A6State>, string, void> {
  const N = input.x;
  const spf = yield* spfTrace(N, true);
  const res = yield* factorTrace(input.x, spf, N, true);
  return fmt(res);
}

function fmt(f: [number, number][]): string {
  return f.map(([p, e]) => (e > 1 ? `${p}^${e}` : String(p))).join(' * ');
}

export const presetsA6: Preset[] = [
  { label: 'x = 60', kind: 'thuong', text: '60' },
  { label: 'x = 90', kind: 'thuong', text: '90' },
  { label: 'x = 64 = 2^6', kind: 'bien', text: '64' },
  { label: 'x = 97 nguyên tố', kind: 'bien', text: '97' },
  { label: 'x = 120', kind: 'xau-nhat', text: '120' },
];

export const coreA6: SimCore<A6Input, A6State> = {
  inputHelp: `Một số nguyên x, từ 2 đến ${MAX_X}. Mô phỏng dựng bảng spf đến N = x rồi phân tích x.\nMỗi ô ghi spf[v], số v ở bên dưới; ô trống là spf chưa gán.`,
  parse: parseA6,
  presets: presetsA6,
  random: () => String(randInt(12, MAX_X)),
  trace: traceA6,
};

/** Giải trọn bài PHANTICH bằng các generator ở trên. */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const xs = t.slice(1, 1 + t[0]);
  const N = Math.max(...xs);
  const spf = runToEnd(spfTrace(N, false));
  return xs.map((x) => fmt(runToEnd(factorTrace(x, spf, N, false)))).join('\n') + '\n';
}
