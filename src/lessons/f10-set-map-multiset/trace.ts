// F10: kho hàng với map<khối lượng, số thùng>: nhập, xuất một thùng, cận dưới, đếm.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F10Op {
  t: number;
  x: number;
}

export interface F10Input {
  ops: F10Op[];
}

export interface F10State {
  /** Các khoá đang có trong map (sắp tăng) và số thùng tương ứng. */
  keys: number[];
  counts: number[];
  /** Mọi khối lượng từng nhập, đã sắp: cột cố định cho từng khoá. */
  slots: number[];
  ops: F10Op[];
  cur: number;
  total: number;
  out: string[];
  /** Vị trí vạch x khi hỏi cận dưới (chỉ số cột, có thể lẻ .5), null nếu không vẽ. */
  probe: number | null;
}

export const LIMIT_Q = 20;

const DUMMY = { anchor: '', state: null as unknown as F10State, marks: [], vars: {}, counters: {}, message: '' } as Step<F10State>;

function lowerIdx(arr: number[], x: number): number {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (arr[m] < x) lo = m + 1;
    else hi = m;
  }
  return lo;
}

function* run(input: F10Input, record: boolean): Generator<Step<F10State>, string, void> {
  const { ops } = input;
  // map có thứ tự: danh sách khoá sắp tăng + bảng đếm
  const keys: number[] = [];
  const cnt = new Map<number, number>();
  let total = 0;
  const out: string[] = [];
  const slots = record ? [...new Set(ops.filter((o) => o.t === 1).map((o) => o.x))].sort((a, b) => a - b) : [];
  let cur = 0;
  let asked = false;
  const counters = { compare: 0, assign: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, probe: number | null = null, extra: Partial<Step<F10State>> = {}): Step<F10State> =>
    record
      ? {
          anchor,
          state: { keys: [...keys], counts: keys.map((k) => cnt.get(k) as number), slots, ops, cur, total, out: [...out], probe },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  for (cur = 0; cur < ops.length; cur++) {
    const { t, x } = ops[cur];
    if (t === 1) {
      const c = cnt.get(x) ?? 0;
      if (!c) keys.splice(lowerIdx(keys, x), 0, x);
      cnt.set(x, c + 1);
      total++;
      counters.assign++;
      if (record) yield mk('them', c ? `Nhập thùng ${x}: khoá ${x} đã có, tăng số thùng lên ${c + 1}.` : `Nhập thùng ${x}: khoá mới, map tự đặt nó đúng chỗ trong thứ tự tăng.`, [{ target: `k:${x}`, role: 'ket-qua' }], { x, 'số thùng': c + 1, 'tổng': total });
    } else if (t === 2) {
      const c = cnt.get(x) ?? 0;
      counters.compare++;
      if (record) yield mk('tim', c ? `Xuất thùng ${x}: find thấy khoá ${x} (${c} thùng).` : `Xuất thùng ${x}: find trả về end(), không có thùng nào, bỏ qua.`, c ? [{ target: `k:${x}`, role: 'so-sanh' }] : [], { x, 'số thùng': c });
      if (!c) continue;
      cnt.set(x, c - 1);
      total--;
      counters.assign++;
      if (record) yield mk('bot', `Bớt một thùng: còn ${c - 1}.`, [{ target: `k:${x}`, role: 'dang-xet' }], { x, 'số thùng': c - 1, 'tổng': total });
      if (c === 1) {
        if (record) yield mk('xoa', `Khoá ${x} về 0 thùng: xoá hẳn khỏi map.`, [{ target: `k:${x}`, role: 'loai' }], { x, 'số thùng': 0 });
        keys.splice(lowerIdx(keys, x), 1);
        cnt.delete(x);
      }
    } else if (t === 3) {
      const i = lowerIdx(keys, x);
      counters.compare += Math.ceil(Math.log2(keys.length + 1));
      const res = i < keys.length ? keys[i] : -1;
      out.push(String(res));
      if (record) {
        const si = lowerIdx(slots, x);
        const probe = si < slots.length && slots[si] === x ? si : si - 0.5;
        let extra: Partial<Step<F10State>> = {};
        if (!asked && keys.length) {
          asked = true;
          const wrong = new Set<string>();
          if (i > 0) wrong.add(String(keys[i - 1]));
          if (i + 1 < keys.length) wrong.add(String(keys[i + 1]));
          wrong.add('-1');
          wrong.add(String(x));
          wrong.delete(String(res));
          extra = {
            ask: {
              prompt: `Các khoá đang có: ${keys.join(', ')}. lower_bound(${x}) trả về khoá nào (-1 nếu là end)?`,
              ...choices(String(res), [...wrong].slice(0, 3)),
              explain: `lower_bound(x) là khoá nhỏ nhất ≥ x${res === -1 ? `: không khoá nào ≥ ${x} nên là end().` : `: ${res}.`}`,
            },
          };
        }
        yield mk(
          'can-duoi',
          res === -1 ? `Hỏi thùng nhẹ nhất ≥ ${x}: lower_bound trả về end() (mọi khoá đều < ${x}), in -1.` : `Hỏi thùng nhẹ nhất ≥ ${x}: lower_bound dừng ở khoá ${res}, in ${res}.`,
          res === -1 ? [] : [{ target: `k:${res}`, role: 'ket-qua' }],
          { x, 'cận dưới': res },
          probe,
          extra,
        );
      }
    } else {
      const c = cnt.get(x) ?? 0;
      out.push(String(c));
      counters.compare++;
      if (record) yield mk('dem', c ? `Đếm thùng nặng ${x}: find thấy, in ${c}.` : `Đếm thùng nặng ${x}: không có khoá, in 0 (dùng find, không dùng cnt[x] để khỏi tạo khoá rỗng).`, c ? [{ target: `k:${x}`, role: 'ket-qua' }] : [], { x, 'số thùng': c });
    }
  }
  out.push(`${keys.length} ${total}`);
  if (record) yield mk('in-kq', `Còn ${keys.length} khối lượng khác nhau, tổng ${total} thùng.`, [], { 'số khoá': keys.length, 'tổng': total });
  return out.join('\n');
}

export function parseF10(text: string): ParseResult<F10Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên dương.' };
  const q = Number(tok[0]);
  if (q < 1 || q > 50000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length !== 2 * q + 1) return { ok: false, error: `Cần đúng ${q} thao tác, mỗi thao tác hai số "t x".` };
  const ops: F10Op[] = [];
  for (let k = 0; k < q; k++) {
    const t = Number(tok[1 + 2 * k]);
    const x = Number(tok[2 + 2 * k]);
    if (t < 1 || t > 4) return { ok: false, error: `Thao tác ${k + 1}: loại ${t} không có (chỉ 1 đến 4).` };
    if (x < 1 || x > 1e9) return { ok: false, error: `Thao tác ${k + 1}: khối lượng ${x} ngoài [1, 10^9].` };
    ops.push({ t, x });
  }
  return { ok: true, value: { ops } };
}

export function* traceF10(input: F10Input): Generator<Step<F10State>, string, void> {
  if (input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in-kq',
      state: { keys: [], counts: [], slots: [], ops: [], cur: 0, total: 0, out: [], probe: null },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

const toText = (ops: [number, number][]) => `${ops.length}\n${ops.map(([t, x]) => `${t} ${x}`).join('\n')}`;

export const presetsF10: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '10\n1 5\n1 3\n1 5\n3 4\n4 5\n2 5\n2 5\n3 4\n4 5\n2 9' },
  {
    label: 'Kho nhiều loại',
    kind: 'thuong',
    text: toText([
      [1, 40],
      [1, 15],
      [1, 70],
      [1, 15],
      [1, 55],
      [3, 16],
      [3, 55],
      [2, 15],
      [4, 15],
      [3, 71],
      [2, 40],
      [3, 30],
    ]),
  },
  { label: 'Chỉ hỏi, kho rỗng', kind: 'bien', text: '3\n3 1\n4 1\n2 1' },
  { label: 'Một khối lượng, nhiều thùng', kind: 'bien', text: '6\n1 7\n1 7\n1 7\n2 7\n4 7\n3 7' },
  { label: 'Xuất hết rồi hỏi', kind: 'xau-nhat', text: '7\n1 2\n1 9\n2 2\n2 2\n3 1\n2 9\n3 1' },
];

export const coreF10: SimCore<F10Input, F10State> = {
  inputHelp: 'Dòng đầu q (1 ≤ q ≤ 5·10^4); mỗi dòng sau "t x": 1 nhập thùng nặng x, 2 xuất một thùng nặng x, 3 hỏi thùng nhẹ nhất ≥ x, 4 đếm thùng nặng x. 1 ≤ x ≤ 10^9. Hình được vẽ khi q ≤ 20.',
  parse: parseF10,
  presets: presetsF10,
  random: () => {
    const ops: [number, number][] = [];
    const pool = Array.from({ length: randInt(4, 6) }, () => randInt(1, 30));
    const n = randInt(10, 14);
    for (let k = 0; k < n; k++) {
      const t = k < 4 ? 1 : randInt(1, 4);
      ops.push([t, t === 3 ? randInt(1, 32) : pool[randInt(0, pool.length - 1)]]);
    }
    return toText(ops);
  },
  trace: traceF10,
};

/** Giải trọn bài KHOHANG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF10(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
