// K10: đường quét + cây phân đoạn đếm phủ trên y đã nén. Diện tích tới 10^18 nên cộng dồn bằng BigInt.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Rect = [number, number, number, number];

export interface K10Input {
  n: number;
  r: Rect[];
}

export interface K10State {
  r: Rect[];
  /** Vị trí đường quét (null trước khi bắt đầu). */
  x: number | null;
  /** Các đoạn y đang bị phủ trên đường quét. */
  cover: [number, number][];
  /** Các dải đã cộng: [x trái, x phải, các đoạn y]. */
  strips: [number, number, [number, number][]][];
  area: string;
  /** Sự kiện vừa xử lý: chỉ số tấm và loại (+1/−1). */
  ev: [number, number] | null;
  len: number;
  phase: 'su-kien' | 'quet' | 'cap-nhat' | 'in' | 'none';
}

export const LIMIT = 6;

export function parseK10(text: string): ParseResult<K10Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((s) => !/^\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên không âm.` };
  const v = tok.map(Number);
  const n = v[0];
  if (n < 1 || n > 10000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^4.` };
  if (v.length !== 1 + 4 * n) return { ok: false, error: `Cần ${n} tấm, mỗi tấm 4 số (tổng ${4 * n} số), đang có ${v.length - 1} số.` };
  const r: Rect[] = [];
  for (let i = 0; i < n; i++) {
    const [x1, y1, x2, y2] = v.slice(1 + 4 * i, 5 + 4 * i);
    if ([x1, y1, x2, y2].some((t) => t > 1e9)) return { ok: false, error: `Tấm ${i + 1}: toạ độ vượt 10^9.` };
    if (x1 >= x2 || y1 >= y2) return { ok: false, error: `Tấm ${i + 1}: cần x1 < x2 và y1 < y2 (đang có ${x1} ${y1} ${x2} ${y2}).` };
    r.push([x1, y1, x2, y2]);
  }
  return { ok: true, value: { n, r } };
}

function* run(input: K10Input, record: boolean): Generator<Step<K10State>, string, void> {
  const { r } = input;
  const ev: [number, number, number, number, number][] = []; // x, loại, y1, y2, chỉ số tấm
  const ysAll: number[] = [];
  r.forEach(([x1, y1, x2, y2], i) => {
    ev.push([x1, 1, y1, y2, i]);
    ev.push([x2, -1, y1, y2, i]);
    ysAll.push(y1, y2);
  });
  // cùng thứ tự với sort mảng (x, loại, y1, y2) của C++: −1 trước +1 khi cùng x
  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || a[3] - b[3]);
  const ys = [...new Set(ysAll)].sort((a, b) => a - b);
  const m = ys.length;
  const cnt = new Array<number>(4 * m).fill(0);
  const len = new Array<number>(4 * m).fill(0);
  const update = (node: number, l: number, rr: number, ql: number, qr: number, v: number) => {
    if (qr <= l || rr <= ql) return;
    if (ql <= l && rr <= qr) cnt[node] += v;
    else {
      const mid = (l + rr) >> 1;
      update(2 * node, l, mid, ql, qr, v);
      update(2 * node + 1, mid, rr, ql, qr, v);
    }
    if (cnt[node] > 0) len[node] = ys[rr] - ys[l];
    else if (rr - l === 1) len[node] = 0;
    else len[node] = len[2 * node] + len[2 * node + 1];
  };
  const idx = (y: number) => {
    let lo = 0;
    let hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ys[mid] < y) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  // độ phủ từng đoạn sơ cấp, chỉ để vẽ
  const cov = new Array<number>(Math.max(0, m - 1)).fill(0);
  const coverList = (): [number, number][] => {
    const out: [number, number][] = [];
    for (let k = 0; k + 1 < m; k++)
      if (cov[k] > 0) {
        if (out.length && out[out.length - 1][1] === ys[k]) out[out.length - 1][1] = ys[k + 1];
        else out.push([ys[k], ys[k + 1]]);
      }
    return out;
  };
  let area = BigInt(0);
  let prevX = ev[0][0];
  const strips: K10State['strips'] = [];
  const counters = { visit: 0 };
  let asked = false;
  const mk = (anchor: string, message: string, st: Partial<K10State>, vars: Record<string, string | number>, extra: Partial<Step<K10State>> = {}): Step<K10State> => ({
    anchor,
    state: { r, x: null, cover: coverList(), strips: strips.map((s) => [s[0], s[1], s[2].map((c) => [...c] as [number, number])]), area: String(area), ev: null, len: len[1], phase: anchor as K10State['phase'], ...st },
    marks: [],
    vars: { 'diện tích': String(area), ...vars },
    counters: { ...counters },
    message,
    ...extra,
  });
  if (record) yield mk('su-kien', `${ev.length} sự kiện: mỗi tấm có cạnh trái (+1) và cạnh phải (−1). Sắp theo x. Nén ${m} giá trị y thành ${m - 1} đoạn sơ cấp cho cây phân đoạn.`, {}, { 'sự kiện': ev.length, 'đoạn y': m - 1 });
  for (const [x, t, y1, y2, id] of ev) {
    counters.visit++;
    const dx = x - prevX;
    const L = len[1];
    const add = BigInt(L) * BigInt(dx);
    area += add;
    if (record && dx > 0) {
      if (L > 0) strips.push([prevX, x, coverList()]);
      let extra: Partial<Step<K10State>> = {};
      if (!asked && L > 0) {
        asked = true;
        const right = String(add);
        extra = {
          ask: {
            prompt: `Đường quét đi từ x = ${prevX} tới x = ${x}. Độ dài bị phủ trên đường quét là ${L}. Diện tích dải mới?`,
            ...choices(right, [String(L + dx), String(L * x), String(dx * (len[1] + 1))].filter((v, k, arr) => v !== right && arr.indexOf(v) === k)),
            explain: `Giữa hai sự kiện, phần bị phủ trên đường quét không đổi: dải là các hình chữ nhật cao tổng ${L}, rộng ${dx}. Diện tích ${L} × ${dx} = ${add}.`,
          },
        };
      }
      yield mk('quet', `Quét từ x = ${prevX} tới x = ${x}: độ dài phủ ${L} × bề rộng ${dx} = ${add}. Tổng = ${area}.`, { x }, { x, 'độ dài phủ': L, 'dải': String(add) }, extra);
    }
    prevX = x;
    update(1, 0, m - 1, idx(y1), idx(y2), t);
    for (let k = idx(y1); k < idx(y2); k++) cov[k] += t;
    if (record) yield mk('cap-nhat', `Tại x = ${x}: ${t > 0 ? 'cạnh trái' : 'cạnh phải'} của tấm ${id + 1}, ${t > 0 ? 'cộng' : 'trừ'} 1 trên đoạn y [${y1}, ${y2}). Độ dài phủ mới = ${len[1]}.`, { x, ev: [id, t] }, { x, 'độ dài phủ': len[1] });
  }
  if (record) yield mk('in', `Đường quét đã qua hết. Diện tích phần được phủ = ${area}.`, { x: prevX }, {});
  return String(area);
}

export function* traceK10(input: K10Input): Generator<Step<K10State>, string, void> {
  if (input.n > LIMIT || input.r.some((q) => q.some((v) => v > 1000))) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { r: [], x: null, cover: [], strips: [], area: '0', ev: null, len: 0, phase: 'none' }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT} và toạ độ ≤ 1000. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK10: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '3\n1 1 5 4\n3 2 8 6\n6 0 9 3' },
  { label: 'Lồng nhau, chung cạnh', kind: 'bien', text: '3\n0 0 4 4\n1 1 3 3\n4 0 6 2' },
  { label: 'Rời nhau', kind: 'thuong', text: '2\n0 0 2 2\n5 3 7 6' },
  { label: 'Chồng nhiều lớp', kind: 'xau-nhat', text: '5\n0 0 6 6\n1 1 7 7\n2 2 8 8\n3 3 9 9\n4 4 10 10' },
];

export const coreK10: SimCore<K10Input, K10State> = {
  inputHelp: 'Dòng 1: n (1 ≤ n ≤ 10^4). n dòng sau: x1 y1 x2 y2 (0 ≤ x1 < x2 ≤ 10^9, 0 ≤ y1 < y2 ≤ 10^9). Hình được vẽ khi n ≤ 6 và toạ độ ≤ 1000.',
  parse: parseK10,
  presets: presetsK10,
  random: () => {
    const n = randInt(2, 5);
    const rows: string[] = [];
    for (let k = 0; k < n; k++) {
      const x1 = randInt(0, 8);
      const y1 = randInt(0, 8);
      rows.push(`${x1} ${y1} ${x1 + randInt(1, 5)} ${y1 + randInt(1, 5)}`);
    }
    return `${n}\n${rows.join('\n')}`;
  },
  trace: traceK10,
};

/** Giải trọn bài PHUBAT bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK10(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
