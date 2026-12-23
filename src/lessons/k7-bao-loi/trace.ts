// K7: chuỗi đơn điệu (Andrew). Sắp theo (x, y), nửa dưới rồi nửa trên; bỏ đỉnh cuối khi không rẽ trái. Toạ độ ≤ 10^6: number đủ chính xác.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Pt = [number, number];

export interface K7Input {
  n: number;
  pts: Pt[];
}

export interface K7State {
  /** Điểm phân biệt đã sắp theo (x, y). */
  sorted: Pt[];
  /** Ngăn xếp hiện tại (lượt trên tiếp nối lượt dưới). */
  h: Pt[];
  /** Vị trí bắt đầu của lượt hiện tại trong h. */
  start: number;
  pass: number;
  cur: Pt | null;
  /** Điểm vừa bị bỏ (để tô). */
  dropped: Pt | null;
  cross: number | null;
  phase: 'sap-xep' | 'bo' | 'them' | 'noi' | 'in' | 'none';
  hull: Pt[] | null;
  area: string | null;
}

export const LIMIT = 14;

export function parseK7(text: string): ParseResult<K7Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((t) => !/^-?\d+$/.test(t));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const n = v[0];
  if (n < 1 || n > 100000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (v.length !== 1 + 2 * n) return { ok: false, error: `Cần ${n} điểm (${2 * n} số), đang có ${v.length - 1} số.` };
  const big = v.slice(1).findIndex((t) => Math.abs(t) > 1e6);
  if (big >= 0) return { ok: false, error: `Điểm ${Math.floor(big / 2) + 1} có toạ độ ${v[big + 1]}: đề cho |toạ độ| ≤ 10^6.` };
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) pts.push([v[1 + 2 * i], v[2 + 2 * i]]);
  return { ok: true, value: { n, pts } };
}

const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const name = (p: Pt) => `(${p[0]}, ${p[1]})`;

function* run(input: K7Input, record: boolean): Generator<Step<K7State>, string, void> {
  const p = [...input.pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]).filter((q, k, arr) => k === 0 || q[0] !== arr[k - 1][0] || q[1] !== arr[k - 1][1]);
  const sorted = [...p];
  let h: Pt[] = [];
  let start = 0;
  let pass = 0;
  const counters = { compare: 0, assign: 0 };
  let asked = false;
  const mk = (anchor: string, message: string, st: Partial<K7State>, vars: Record<string, string | number>, extra: Partial<Step<K7State>> = {}): Step<K7State> => ({
    anchor,
    state: { sorted, h: [...h], start, pass, cur: null, dropped: null, cross: null, phase: anchor as K7State['phase'], hull: null, area: null, ...st },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  if (record) yield mk('sap-xep', `Sắp ${p.length} điểm phân biệt theo x, rồi theo y (đã bỏ ${input.pts.length - p.length} điểm trùng). Điểm đầu và cuối chắc chắn thuộc bao.`, {}, { 'số điểm': p.length });
  if (p.length === 1) h = [p[0]];
  else {
    for (pass = 0; pass < 2; pass++) {
      start = h.length;
      for (const q of p) {
        for (;;) {
          if (h.length < start + 2) break;
          const c = cross(h[h.length - 2], h[h.length - 1], q);
          counters.compare++;
          if (c > 0) break;
          const top = h[h.length - 1];
          if (record) {
            let extra: Partial<Step<K7State>> = {};
            if (!asked) {
              asked = true;
              const right = c < 0 ? 'Rẽ phải: bỏ đỉnh cuối' : 'Thẳng hàng: bỏ đỉnh cuối';
              extra = {
                ask: {
                  prompt: `Hai đỉnh cuối ${name(h[h.length - 2])}, ${name(top)} và điểm mới ${name(q)}: tích có hướng = ${c}. Làm gì?`,
                  ...choices(right, ['Rẽ trái: giữ, thêm điểm mới', c < 0 ? 'Thẳng hàng: bỏ đỉnh cuối' : 'Rẽ phải: bỏ đỉnh cuối']),
                  explain: `Bao lồi đi ngược chiều kim đồng hồ chỉ được rẽ trái. ${c < 0 ? 'Rẽ phải' : 'Thẳng hàng'} nghĩa là ${name(top)} nằm ${c < 0 ? 'trong' : 'giữa cạnh của'} bao, bỏ nó đi.`,
                },
              };
            }
            yield mk(
              'bo',
              `${name(h[h.length - 2])} → ${name(top)} → ${name(q)}: tích có hướng = ${c} ${c < 0 ? '< 0, rẽ phải' : '= 0, thẳng hàng'}. ${name(top)} không phải đỉnh bao, bỏ khỏi ngăn xếp.`,
              { cur: q, dropped: top, cross: c },
              { 'lượt': pass ? 'trên' : 'dưới', 'điểm mới': name(q), 'tích có hướng': c, 'cỡ ngăn xếp': h.length - start },
              extra,
            );
          }
          h.pop();
          counters.assign++;
        }
        h.push(q);
        counters.assign++;
        if (record) yield mk('them', `Thêm ${name(q)} vào ${pass ? 'nửa trên' : 'nửa dưới'}${h.length - start >= 3 ? ' (ba đỉnh cuối rẽ trái)' : ''}.`, { cur: q }, { 'lượt': pass ? 'trên' : 'dưới', 'điểm mới': name(q), 'cỡ ngăn xếp': h.length - start });
      }
      h.pop();
      if (record) yield mk('noi', pass === 0 ? `Xong nửa dưới. Bỏ điểm cuối ${name(p[p.length - 1])} vì nó sẽ là điểm đầu của nửa trên. Đảo thứ tự để đi ngược lại.` : `Xong nửa trên. Bỏ điểm cuối ${name(sorted[0])} vì đó là điểm đầu của nửa dưới.`, {}, { 'lượt': pass ? 'trên' : 'dưới', 'số đỉnh': h.length });
      p.reverse();
    }
  }
  let s2 = 0;
  for (let i = 0; i < h.length; i++) {
    const a = h[i];
    const b = h[(i + 1) % h.length];
    s2 += a[0] * b[1] - b[0] * a[1];
  }
  const area = `${Math.floor(s2 / 2)}${s2 % 2 ? '.5' : ''}`;
  if (record) yield mk('in', `Bao lồi có ${h.length} đỉnh, diện tích ${area}.`, { hull: [...h], area }, { 'số đỉnh': h.length, S: area });
  return [String(h.length), ...h.map((q) => `${q[0]} ${q[1]}`), area].join('\n');
}

export function* traceK7(input: K7Input): Generator<Step<K7State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { sorted: [], h: [], start: 0, pass: 0, cur: null, dropped: null, cross: null, phase: 'none', hull: null, area: null }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK7: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '9\n0 0\n4 0\n2 0\n5 3\n2 2\n3 5\n0 4\n1 1\n4 0' },
  { label: 'Nhiều điểm trong', kind: 'thuong', text: '10\n0 0\n6 1\n3 2\n2 4\n5 4\n7 5\n1 6\n4 7\n3 4\n4 3' },
  { label: 'Toàn thẳng hàng, có trùng', kind: 'bien', text: '4\n1 1\n3 3\n2 2\n3 3' },
  { label: 'Mọi điểm là đỉnh (đa giác lồi)', kind: 'xau-nhat', text: '8\n3 0\n5 1\n6 3\n5 5\n3 6\n1 5\n0 3\n1 1' },
];

export const coreK7: SimCore<K7Input, K7State> = {
  inputHelp: 'Dòng 1: n (1 ≤ n ≤ 10^5). n dòng sau: x y (|toạ độ| ≤ 10^6, có thể trùng). Hình được vẽ khi n ≤ 14.',
  parse: parseK7,
  presets: presetsK7,
  random: () => {
    const n = randInt(7, 12);
    return `${n}\n${Array.from({ length: n }, () => `${randInt(-5, 5)} ${randInt(-5, 5)}`).join('\n')}`;
  },
  trace: traceK7,
};

/** Giải trọn bài HANGRAO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK7(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
