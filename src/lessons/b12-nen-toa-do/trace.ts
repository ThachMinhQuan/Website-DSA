// B12: gom mọi mốc l và r + 1, sắp xếp, khử trùng → mảng vals; tra chỉ số bằng tìm nhị phân;
// mảng hiệu chạy trên chỉ số 0..k-1 thay vì trên trục thật tới 10^9.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface B12Input {
  segs: [number, number][];
}

export type B12Stage = 'gom' | 'sap-xep' | 'khu-trung' | 'tra' | 'quet' | 'xong';

export interface B12State {
  segs: [number, number][];
  stage: B12Stage;
  /** danh sách mốc đã gom (theo thứ tự gom, hoặc đã sắp xếp) */
  raw: number[];
  vals: number[];
  D: number[];
  /** chỉ số (x, y) của các đoạn đã tra */
  mapped: [number, number][];
  seg: number;
  t: number;
  cur: number;
  best: number;
  covered: number;
}

const DUMMY = { anchor: '', state: null as unknown as B12State, marks: [], vars: {}, counters: {}, message: '' } as Step<B12State>;

export function parseB12(text: string): ParseResult<B12Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (lines.length < 1) return { ok: false, error: 'Dòng 1 cần số đoạn n.' };
  const h = parseInts(lines[0]);
  if (!h.ok || h.nums.length !== 1) return { ok: false, error: 'Dòng 1 cần đúng một số n.' };
  const n = h.nums[0];
  if (n < 1 || n > 6) return { ok: false, error: `n = ${n}: mô phỏng nhận 1 ≤ n ≤ 6 đoạn.` };
  if (lines.length !== n + 1) return { ok: false, error: `Cần ${n} dòng đoạn sau dòng 1, đang có ${lines.length - 1}.` };
  const segs: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const p = parseInts(lines[1 + i]);
    if (!p.ok) return { ok: false, error: `Dòng ${i + 2}: "${p.bad}" không phải số nguyên.` };
    if (p.nums.length !== 2) return { ok: false, error: `Dòng ${i + 2}: cần hai số l r.` };
    const [l, r] = p.nums;
    if (!(0 <= l && l <= r && r <= 98)) return { ok: false, error: `Dòng ${i + 2}: cần 0 ≤ l ≤ r ≤ 98 (mô phỏng vẽ trục tới 99).` };
    segs.push([l, r]);
  }
  return { ok: true, value: { segs } };
}

function lowerBound(a: number[], x: number): number {
  let lo = 0;
  let hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function* compressGen(input: B12Input, record: boolean): Generator<Step<B12State>, [number, number], void> {
  const { segs } = input;
  const n = segs.length;
  let raw: number[] = [];
  let vals: number[] = [];
  let D: number[] = [];
  const mapped: [number, number][] = [];
  let stage: B12Stage = 'gom';
  let seg = -1;
  let t = -1;
  let cur = 0;
  let best = 0;
  let covered = 0;
  let assign = 0;
  let visit = 0;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<B12State>> = {}): Step<B12State> =>
    record
      ? {
          anchor,
          state: { segs, stage, raw: [...raw], vals: [...vals], D: [...D], mapped: mapped.map((p) => [...p] as [number, number]), seg, t, cur, best, covered },
          marks,
          vars,
          counters: { assign, visit },
          message,
          ...extra,
        }
      : DUMMY;

  for (let i = 0; i < n; i++) {
    const [l, r] = segs[i];
    raw.push(l, r + 1);
    assign += 2;
    seg = i;
    if (record)
      yield mk('gom', `Đoạn ${i}: [${l}, ${r}] phủ nửa khoảng [${l}, ${r + 1}). Gom hai mốc ${l} và ${r + 1}.`, [{ target: `raw:${2 * i}`, role: 'dang-xet' }, { target: `raw:${2 * i + 1}`, role: 'dang-xet' }], {
        'đoạn': `[${l}, ${r}]`,
        'số mốc': raw.length,
      });
  }
  seg = -1;
  raw = [...raw].sort((x, y) => x - y);
  stage = 'sap-xep';
  if (record) yield mk('sap-xep', `Sắp xếp ${raw.length} mốc: ${raw.join(', ')}.`, [], { 'số mốc': raw.length });
  vals = raw.filter((v, i) => i === 0 || v !== raw[i - 1]);
  stage = 'khu-trung';
  if (record) {
    const dup: Mark[] = raw.map((v, i) => ({ target: `raw:${i}`, role: i > 0 && v === raw[i - 1] ? 'loai' : 'da-chot' }) as Mark);
    yield mk(
      'khu-trung',
      `Khử trùng: còn k = ${vals.length} mốc khác nhau. Từ giờ chỉ số 0..${vals.length - 1} thay cho tọa độ thật.`,
      dup,
      { k: vals.length },
      {
        ask: {
          prompt: `Các mốc đã sắp xếp: ${raw.join(', ')}. Sau khi khử trùng còn bao nhiêu mốc?`,
          ...choices(vals.length, [raw.length, Math.max(1, vals.length - 1), vals.length + 1].filter((x, i, arr) => x !== vals.length && arr.indexOf(x) === i)),
          explain: 'Mỗi giá trị chỉ giữ một lần; mảng đã sắp xếp nên các giá trị trùng đứng cạnh nhau.',
        },
      },
    );
  }
  stage = 'tra';
  D = new Array<number>(vals.length + 1).fill(0);
  for (let i = 0; i < n; i++) {
    const [l, r] = segs[i];
    const x = lowerBound(vals, l);
    const y = lowerBound(vals, r + 1);
    seg = i;
    mapped.push([x, y]);
    if (record)
      yield mk(
        'tra-chi-so',
        `Đoạn ${i}: tìm nhị phân trong vals: ${l} ở chỉ số ${x}, ${r + 1} ở chỉ số ${y}.`,
        [{ target: `vals:${x}`, role: 'ket-qua' }, { target: `vals:${y}`, role: 'loai' }],
        { 'đoạn': `[${l}, ${r}]`, x, y },
        i === 0
          ? {
              ask: {
                prompt: `vals = ${vals.join(', ')}. Mốc ${l} nằm ở chỉ số nào?`,
                ...choices(x, [l, x + 1, Math.max(0, x - 1)].filter((v, j, arr) => v !== x && arr.indexOf(v) === j)),
                explain: 'Chỉ số là số mốc nhỏ hơn nó trong vals (lower_bound), không phải chính tọa độ.',
              },
            }
          : {},
      );
    D[x]++;
    D[y]--;
    assign += 2;
    if (record) yield mk('danh-dau', `Mảng hiệu trên chỉ số: D[${x}] += 1, D[${y}] −= 1.`, [{ target: `D:${x}`, role: 'ket-qua' }, { target: `D:${y}`, role: 'loai' }], { x, y });
  }
  seg = -1;
  stage = 'quet';
  const k = vals.length;
  const askT = Math.floor((k - 1) / 2);
  for (t = 0; t + 1 < k; t++) {
    const before = cur;
    cur += D[t];
    visit++;
    best = Math.max(best, cur);
    const len = vals[t + 1] - vals[t];
    if (cur > 0) covered += len;
    if (record)
      yield mk(
        'cong-don',
        `Nửa khoảng [${vals[t]}, ${vals[t + 1]}) dài ${len}: số đoạn phủ = ${before} + D[${t}] = ${cur}.${cur > 0 ? ` Cộng ${len} điểm, tổng ${covered}.` : ' Không ai phủ.'}`,
        [{ target: `vals:${t}`, role: 'dang-xet' }, { target: `vals:${t + 1}`, role: 'so-sanh' }, { target: `D:${t}`, role: 'dang-xet' }],
        { t, 'khoảng': `[${vals[t]}, ${vals[t + 1]})`, 'số phủ': cur, 'lớn nhất': best, 'điểm phủ': covered },
        t === askT
          ? {
              ask: {
                prompt: `Trước nửa khoảng này số phủ là ${before}, D[${t}] = ${D[t]}. Số đoạn phủ [${vals[t]}, ${vals[t + 1]}) là?`,
                ...choices(cur, [before, before - D[t], cur + 1].filter((v, j, arr) => v !== cur && arr.indexOf(v) === j)),
                explain: 'Cộng dồn mảng hiệu: số phủ hiện tại = số phủ trước + D tại chỉ số này.',
              },
            }
          : {},
      );
  }
  t = -1;
  stage = 'xong';
  if (record) yield mk('in-kq', `Kết quả: tối đa ${best} đoạn cùng phủ một điểm; ${covered} điểm nguyên được phủ. Mảng hiệu chỉ dài k + 1 = ${k + 1}, không phụ thuộc tọa độ lớn cỡ nào.`, [], { 'lớn nhất': best, 'điểm phủ': covered });
  return [best, covered];
}

export function* traceB12(input: B12Input): Generator<Step<B12State>, string, void> {
  return (yield* compressGen(input, true)).join('\n');
}

export const presetsB12: Preset[] = [
  { label: 'Ví dụ 1', kind: 'thuong', text: '4\n1 5\n3 8\n4 4\n10 12' },
  { label: 'Đoạn nối tiếp nhau', kind: 'thuong', text: '3\n2 6\n7 9\n10 20' },
  { label: 'Một đoạn một điểm', kind: 'bien', text: '1\n50 50' },
  { label: 'Các đoạn trùng nhau', kind: 'bien', text: '4\n5 30\n5 30\n5 30\n30 30' },
  { label: 'Lồng nhau, mốc xa', kind: 'xau-nhat', text: '6\n0 98\n10 90\n20 80\n30 70\n40 60\n49 51' },
];

export const coreB12: SimCore<B12Input, B12State> = {
  inputHelp: 'Dòng 1: n (1 ≤ n ≤ 6). n dòng tiếp: l r với 0 ≤ l ≤ r ≤ 98 (bài thật cho tọa độ tới 10^9).',
  parse: parseB12,
  presets: presetsB12,
  random: () => {
    const n = randInt(3, 6);
    const segs = Array.from({ length: n }, () => {
      const l = randInt(0, 80);
      return `${l} ${Math.min(98, l + randInt(0, 25))}`;
    });
    return `${n}\n${segs.join('\n')}`;
  },
  trace: traceB12,
};

/** Giải trọn bài NENTOADO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const n = t[0];
  const segs: [number, number][] = [];
  for (let i = 0; i < n; i++) segs.push([t[1 + 2 * i], t[2 + 2 * i]]);
  return runToEnd(compressGen({ segs }, false)).join('\n') + '\n';
}
