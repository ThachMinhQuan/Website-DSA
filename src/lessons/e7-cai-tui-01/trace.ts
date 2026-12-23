// E7: quy hoạch động cái túi 0/1, hai chế độ: bảng hai chiều có truy vết, và mảng một chiều duyệt ngược.
import { runToEnd } from '../../engine/collect';
import { parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import type { GridArrow } from '../../renderers/GridView';

export interface E7Input {
  n: number;
  W: number;
  w: number[]; // 1-indexed, w[0] = 0
  v: number[];
}

export interface E7State {
  mode: '2d' | '1d';
  n: number;
  W: number;
  w: number[];
  v: number[];
  table: (number | null)[][]; // 2d: n+1 hàng; 1d: hàng 0 = trước vật i, hàng 1 = f hiện tại
  arrows: GridArrow[];
  i: number | null;
  chosen: number[];
}

const SIM_N = 6;
const SIM_W = 15;

export function parseE7(text: string, limits = { n: SIM_N, W: SIM_W, w: SIM_W, v: 99 }): ParseResult<E7Input> {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (!lines.length) return { ok: false, error: 'Dòng 1 cần hai số n và W.' };
  const h = parseInts(lines[0]);
  if (!h.ok) return { ok: false, error: `Dòng 1: "${h.bad}" không phải số nguyên.` };
  if (h.nums.length !== 2) return { ok: false, error: `Dòng 1 cần đúng hai số n và W, đang có ${h.nums.length} số.` };
  const [n, W] = h.nums;
  if (n < 1 || n > limits.n) return { ok: false, error: `n phải từ 1 đến ${limits.n}, đang là ${n}.` };
  if (W < 0 || W > limits.W) return { ok: false, error: `W phải từ 0 đến ${limits.W} để bảng còn đọc được, đang là ${W}.` };
  if (lines.length !== n + 1) return { ok: false, error: `Cần ${n} dòng mô tả vật sau dòng 1, đang có ${lines.length - 1} dòng.` };
  const w = [0];
  const v = [0];
  for (let i = 1; i <= n; i++) {
    const r = parseInts(lines[i]);
    if (!r.ok) return { ok: false, error: `Dòng ${i + 1}: "${r.bad}" không phải số nguyên.` };
    if (r.nums.length !== 2) return { ok: false, error: `Dòng ${i + 1}: cần hai số w và v của vật ${i}.` };
    const [wi, vi] = r.nums;
    if (wi < 1 || wi > limits.w) return { ok: false, error: `Dòng ${i + 1}: khối lượng w phải từ 1 đến ${limits.w}.` };
    if (vi < 0 || vi > limits.v) return { ok: false, error: `Dòng ${i + 1}: giá trị v phải từ 0 đến ${limits.v}.` };
    w.push(wi);
    v.push(vi);
  }
  return { ok: true, value: { n, W, w, v } };
}

const cellMarks = (roles: Record<string, Mark['role']>): Mark[] => Object.entries(roles).map(([k, role]) => ({ target: `cell:${k}`, role }));

export function* trace2D(inp: E7Input): Generator<Step<E7State>, { best: number; chosen: number[] }, void> {
  const { n, W, w, v } = inp;
  const dp: (number | null)[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: W + 1 }, () => (i === 0 ? 0 : null)));
  let compare = 0;
  let assign = W + 1;
  let chosen: number[] = [];
  const path: string[] = [];

  const mk = (anchor: string, message: string, o: { i?: number; j?: number; roles?: Record<string, Mark['role']>; arrows?: GridArrow[]; ask?: Step<E7State>['ask'] } = {}): Step<E7State> => {
    const roles: Record<string, Mark['role']> = {};
    for (const p of path) roles[p] = 'ket-qua';
    Object.assign(roles, o.roles ?? {});
    return {
      anchor,
      state: { mode: '2d', n, W, w, v, table: dp.map((r) => [...r]), arrows: o.arrows ?? [], i: o.i ?? null, chosen: [...chosen] },
      marks: cellMarks(roles),
      vars: {
        i: o.i ?? '–',
        j: o.j ?? '–',
        'w[i]': o.i ? w[o.i] : '–',
        'v[i]': o.i ? v[o.i] : '–',
        'dp[i][j]': o.i !== undefined && o.j !== undefined ? dp[o.i][o.j] ?? '–' : '–',
      },
      counters: { compare, assign },
      message,
      ask: o.ask,
    };
  };

  yield mk('khoi-tao', `Hàng 0: chưa dùng vật nào nên dp[0][j] = 0 với mọi sức chứa j.`, { roles: Object.fromEntries(Array.from({ length: W + 1 }, (_, j) => [`0,${j}`, 'da-chot' as const])) });
  for (let i = 1; i <= n; i++) {
    yield mk('vat', `Xét vật ${i}: khối lượng ${w[i]}, giá trị ${v[i]}. Điền hàng ${i} từ trái sang phải.`, { i });
    for (let j = 0; j <= W; j++) {
      dp[i][j] = dp[i - 1][j];
      assign++;
      yield mk('khong-chon', `dp[${i}][${j}] = dp[${i - 1}][${j}] = ${dp[i][j]}: tạm coi như không chọn vật ${i}.`, {
        i,
        j,
        roles: { [`${i},${j}`]: 'dang-xet', [`${i - 1},${j}`]: 'so-sanh' },
        arrows: [{ from: [i - 1, j], to: [i, j], role: 'so-sanh' }],
      });
      if (j >= w[i]) {
        compare++;
        const take = (dp[i - 1][j - w[i]] as number) + v[i];
        const better = take > (dp[i][j] as number);
        const msg = better
          ? `Chọn vật ${i}: dp[${i - 1}][${j - w[i]}] + ${v[i]} = ${take} > ${dp[i][j]}. Lấy giá trị lớn hơn.`
          : `Chọn vật ${i} được dp[${i - 1}][${j - w[i]}] + ${v[i]} = ${take}, không lớn hơn ${dp[i][j]}: giữ cách không chọn.`;
        yield mk('thu-chon', msg, {
          i,
          j,
          roles: { [`${i},${j}`]: 'dang-xet', [`${i - 1},${j}`]: 'so-sanh', [`${i - 1},${j - w[i]}`]: 'so-sanh' },
          arrows: [
            { from: [i - 1, j], to: [i, j], role: 'so-sanh' },
            { from: [i - 1, j - w[i]], to: [i, j], role: 'dang-xet' },
          ],
          ask: {
            prompt: `Ô dp[${i}][${j}]: không chọn vật ${i} được ${dp[i][j]}; chọn vật ${i} được dp[${i - 1}][${j - w[i]}] + ${v[i]} = ${take}. Ô này nhận giá trị nào?`,
            options: [`${dp[i][j]} (không chọn)`, `${take} (chọn vật ${i})`],
            answer: better ? 1 : 0,
            explain: 'Ô nhận giá trị lớn hơn trong hai cách. Nếu bằng nhau thì giữ cách không chọn.',
          },
        });
        if (better) {
          dp[i][j] = take;
          assign++;
          yield mk('chon', `Gán dp[${i}][${j}] = ${take}.`, { i, j, roles: { [`${i},${j}`]: 'da-chot', [`${i - 1},${j - w[i]}`]: 'so-sanh' }, arrows: [{ from: [i - 1, j - w[i]], to: [i, j], role: 'da-chot' }] });
        }
      }
    }
  }
  // Truy vết
  let j = W;
  path.push(`${n},${W}`);
  yield mk('truy-vet', `Bảng đã đầy. Đáp án là dp[${n}][${W}] = ${dp[n][W]}. Truy vết từ ô này ngược lên.`, { j });
  for (let i = n; i >= 1; i--) {
    compare++;
    const took = dp[i][j] !== dp[i - 1][j];
    yield mk(
      'tv-so-sanh',
      took
        ? `dp[${i}][${j}] = ${dp[i][j]} khác dp[${i - 1}][${j}] = ${dp[i - 1][j]}: giá trị này chỉ có được khi chọn vật ${i}.`
        : `dp[${i}][${j}] = dp[${i - 1}][${j}] = ${dp[i][j]}: không cần vật ${i}, đi thẳng lên.`,
      { i, j, roles: { [`${i},${j}`]: 'dang-xet', [`${i - 1},${j}`]: 'so-sanh' } },
    );
    if (took) {
      chosen = [i, ...chosen];
      j -= w[i];
      path.push(`${i - 1},${j}`);
      yield mk('tv-chon', `Thêm vật ${i} vào túi, sức chứa còn j = ${j}. Đi lên ô (${i - 1}, ${j}).`, { i, j, arrows: [{ from: [i, j + w[i]], to: [i - 1, j], role: 'ket-qua' }] });
    } else {
      path.push(`${i - 1},${j}`);
    }
  }
  const best = dp[n][W] as number;
  yield mk('in-kq', `Giá trị lớn nhất ${best}, chọn ${chosen.length} vật: ${chosen.length ? chosen.join(', ') : 'không vật nào'}.`);
  return { best, chosen };
}

export function* trace1D(inp: E7Input): Generator<Step<E7State>, number, void> {
  const { n, W, w, v } = inp;
  const f: number[] = new Array(W + 1).fill(0);
  let old: number[] = [...f];
  let compare = 0;
  let assign = W + 1;
  const mk = (anchor: string, message: string, o: { i?: number; j?: number; roles?: Record<string, Mark['role']>; arrows?: GridArrow[]; ask?: Step<E7State>['ask'] } = {}): Step<E7State> => ({
    anchor,
    state: { mode: '1d', n, W, w, v, table: [[...old], [...f]], arrows: o.arrows ?? [], i: o.i ?? null, chosen: [] },
    marks: cellMarks(o.roles ?? {}),
    vars: { i: o.i ?? '–', j: o.j ?? '–', 'w[i]': o.i ? w[o.i] : '–', 'v[i]': o.i ? v[o.i] : '–', 'f[j]': o.j !== undefined ? f[o.j] : '–' },
    counters: { compare, assign },
    message,
    ask: o.ask,
  });
  yield mk('1d-khoi-tao', `Chỉ giữ một mảng f[0..${W}], ban đầu toàn 0. Hàng trên chỉ để đối chiếu: là f trước khi xét vật hiện tại.`);
  for (let i = 1; i <= n; i++) {
    old = [...f];
    yield mk('1d-vat', `Xét vật ${i} (w = ${w[i]}, v = ${v[i]}). Duyệt j từ ${W} giảm về ${w[i]}.`, { i });
    for (let j = W; j >= w[i]; j--) {
      const done: Record<string, Mark['role']> = {};
      for (let k = j + 1; k <= W; k++) done[`1,${k}`] = 'da-chot';
      compare++;
      const take = f[j - w[i]] + v[i];
      const better = take > f[j];
      yield mk(
        '1d-duyet-nguoc',
        `j = ${j}: đọc f[${j - w[i]}] = ${f[j - w[i]]}. Ô này nằm bên trái j nên chưa bị ghi đè trong lượt vật ${i}, vẫn là giá trị cũ (chưa dùng vật ${i}).`,
        {
          i,
          j,
          roles: { ...done, [`1,${j}`]: 'dang-xet', [`1,${j - w[i]}`]: 'so-sanh', [`0,${j - w[i]}`]: 'so-sanh' },
          arrows: [{ from: [1, j - w[i]], to: [1, j], role: 'so-sanh' }],
        },
      );
      const ask = {
        prompt: `f[${j}] = ${f[j]}, f[${j - w[i]}] + v = ${f[j - w[i]]} + ${v[i]} = ${take}. Sau bước này f[${j}] bằng bao nhiêu?`,
        options: [`${f[j]} (giữ nguyên)`, `${take} (chọn vật ${i})`],
        answer: better ? 1 : 0,
        explain: 'f[j] = max(f[j], f[j − w] + v). Nếu bằng nhau thì giữ nguyên.',
      };
      if (better) {
        f[j] = take;
        assign++;
      }
      yield mk('1d-cap-nhat', better ? `f[${j}] = max(${old[j]}, ${take}) = ${f[j]}: cập nhật.` : `f[${j}] = max(${f[j]}, ${take}) = ${f[j]}: giữ nguyên.`, {
        i,
        j,
        roles: { ...done, [`1,${j}`]: better ? 'da-chot' : 'chua-xet' },
        ask,
      });
    }
  }
  old = [...f];
  yield mk('1d-tra-ve', `Kết quả f[${W}] = ${f[W]}, bằng ô dp[${n}][${W}] của bảng hai chiều.`, { roles: { [`1,${W}`]: 'ket-qua' } });
  return f[W];
}

export function* traceE7(inp: E7Input, opts: Record<string, string>): Generator<Step<E7State>, unknown, void> {
  if (opts.mode === '1d') return yield* trace1D(inp);
  return yield* trace2D(inp);
}

export const presetsE7: Preset[] = [
  { label: '4 vật, W = 7', kind: 'thuong', text: '4 7\n1 1\n3 4\n4 5\n5 7' },
  { label: 'Không vật nào vừa túi', kind: 'bien', text: '2 1\n2 5\n3 7' },
  { label: 'Một vật nặng đáng giá hơn nhiều vật nhẹ', kind: 'bien', text: '4 10\n10 30\n3 7\n3 7\n3 7' },
  { label: '6 vật, W = 15', kind: 'xau-nhat', text: '6 15\n2 3\n3 4\n4 6\n5 8\n6 9\n7 11' },
];

export function randomE7(): string {
  const n = randInt(3, 5);
  const W = randInt(6, 12);
  const items = Array.from({ length: n }, () => `${randInt(1, 6)} ${randInt(1, 15)}`);
  return `${n} ${W}\n${items.join('\n')}`;
}

export const coreE7: SimCore<E7Input, E7State> = {
  inputHelp: `Dòng 1: n (số vật, 1 đến ${SIM_N}) và W (sức chứa, 0 đến ${SIM_W}).\nn dòng tiếp: khối lượng w (1 đến ${SIM_W}) và giá trị v (0 đến 99) của từng vật.`,
  parse: (t) => parseE7(t),
  presets: presetsE7,
  random: randomE7,
  options: [
    {
      id: 'mode',
      label: 'Cách lưu',
      choices: [
        { value: '2d', label: 'Bảng hai chiều, có truy vết' },
        { value: '1d', label: 'Mảng một chiều, duyệt ngược' },
      ],
    },
  ],
  trace: traceE7,
};

/** Giải bài TUI bằng chính hai generator trên. Dòng 1 lấy từ bản một chiều như code C++. */
export function solve(text: string): string {
  const r = parseE7(text, { n: 100, W: 100000, w: 100000, v: 1e9 });
  if (!r.ok) throw new Error(r.error);
  const { chosen } = runToEnd(trace2D(r.value));
  const best = runToEnd(trace1D(r.value));
  return `${best}\n${[chosen.length, ...chosen].join(' ')}\n`;
}
