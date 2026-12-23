// K11: bao lồi (chuỗi đơn điệu) rồi thước kẹp xoay tìm cặp xa nhất. Toạ độ ≤ 10^6: tích và bình phương ≤ 8·10^12, number chính xác.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Pt = [number, number];

export interface K11Input {
  n: number;
  pts: Pt[];
}

export interface K11State {
  pts: Pt[];
  hull: Pt[];
  i: number;
  j: number;
  best: number;
  pair: [Pt, Pt] | null;
  phase: 'bao' | 'xoay' | 'doi' | 'in' | 'none';
}

export const LIMIT = 14;

export function parseK11(text: string): ParseResult<K11Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const n = v[0];
  if (n < 1 || n > 100000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10^5.` };
  if (v.length !== 1 + 2 * n) return { ok: false, error: `Cần ${n} trụ (${2 * n} số), đang có ${v.length - 1} số.` };
  const big = v.slice(1).findIndex((t) => Math.abs(t) > 1e6);
  if (big >= 0) return { ok: false, error: `Trụ ${Math.floor(big / 2) + 1} có toạ độ ${v[big + 1]}: đề cho |toạ độ| ≤ 10^6.` };
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) pts.push([v[1 + 2 * i], v[2 + 2 * i]]);
  return { ok: true, value: { n, pts } };
}

const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const d2 = (a: Pt, b: Pt) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
const nm = (p: Pt) => `(${p[0]}, ${p[1]})`;

export function hullOf(pts: Pt[]): Pt[] {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]).filter((q, k, arr) => k === 0 || q[0] !== arr[k - 1][0] || q[1] !== arr[k - 1][1]);
  if (p.length === 1) return p;
  const h: Pt[] = [];
  for (let pass = 0; pass < 2; pass++) {
    const start = h.length;
    for (const q of p) {
      while (h.length >= start + 2 && cross(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop();
      h.push(q);
    }
    h.pop();
    p.reverse();
  }
  return h;
}

function* run(input: K11Input, record: boolean): Generator<Step<K11State>, string, void> {
  const h = hullOf(input.pts);
  const m = h.length;
  let best = 0;
  let pair: [Pt, Pt] | null = null;
  const counters = { compare: 0 };
  let asked = false;
  const mk = (anchor: string, message: string, i: number, j: number, vars: Record<string, string | number>, extra: Partial<Step<K11State>> = {}): Step<K11State> => ({
    anchor,
    state: { pts: input.pts, hull: h, i, j, best, pair, phase: anchor as K11State['phase'] },
    marks: [],
    vars: { best, ...vars },
    counters: { ...counters },
    message,
    ...extra,
  });
  if (record) yield mk('bao', `Dựng bao lồi (K7): ${m} đỉnh theo chiều ngược kim đồng hồ. Cặp xa nhất chắc chắn là hai đỉnh bao.`, -1, -1, { 'số đỉnh bao': m });
  if (m === 2) {
    best = d2(h[0], h[1]);
    pair = [h[0], h[1]];
    if (record) yield mk('doi', `Bao chỉ là một đoạn: cặp xa nhất là hai đầu, khoảng cách² = ${best}.`, 0, 1, {});
  } else if (m >= 3) {
    let j = 1;
    for (let i = 0; i < m; i++) {
      const ni = (i + 1) % m;
      for (;;) {
        const nj = (j + 1) % m;
        const a1 = cross(h[i], h[ni], h[nj]);
        const a0 = cross(h[i], h[ni], h[j]);
        counters.compare++;
        if (!(a1 > a0)) break;
        if (record) {
          let extra: Partial<Step<K11State>> = {};
          if (!asked) {
            asked = true;
            extra = {
              ask: {
                prompt: `Cạnh ${nm(h[i])}→${nm(h[ni])}. Hai lần diện tích tam giác với đỉnh ${nm(h[j])} là ${a0}, với đỉnh kế tiếp ${nm(h[nj])} là ${a1}. Làm gì với j?`,
                ...choices('Đẩy j sang đỉnh kế', ['Dừng, h[j] đã xa cạnh nhất', 'Lùi j về đỉnh trước']),
                explain: `Cùng đáy là cạnh đang xét, diện tích lớn hơn nghĩa là đỉnh kế xa đường thẳng chứa cạnh hơn. Còn xa hơn thì còn đẩy.`,
              },
            };
          }
          yield mk('xoay', `Với cạnh ${nm(h[i])}→${nm(h[ni])}: đỉnh ${nm(h[nj])} cho diện tích ${a1} > ${a0} của ${nm(h[j])}, xa cạnh hơn. Đẩy j.`, i, nj, { 'cạnh': `${i + 1}→${ni + 1}`, j: nj + 1 }, extra);
        }
        j = nj;
      }
      const c1 = d2(h[i], h[j]);
      const c2 = d2(h[ni], h[j]);
      const old = best;
      if (c1 > best) {
        best = c1;
        pair = [h[i], h[j]];
      }
      if (c2 > best) {
        best = c2;
        pair = [h[ni], h[j]];
      }
      if (record)
        yield mk(
          'doi',
          `${nm(h[j])} là điểm đối của cạnh ${nm(h[i])}→${nm(h[ni])}: hai đường song song kẹp sát bao. Xét cặp với hai đầu cạnh: ${c1} và ${c2}${best > old ? `, best tăng lên ${best}` : `, best giữ ${best}`}.`,
          i,
          j,
          { 'cạnh': `${i + 1}→${ni + 1}`, j: j + 1, 'cặp 1': c1, 'cặp 2': c2 },
        );
    }
  }
  if (record) yield mk('in', `Khoảng cách² lớn nhất = ${best}${pair ? `, giữa ${nm(pair[0])} và ${nm(pair[1])}` : ''}.`, -1, -1, {});
  return String(best);
}

export function* traceK11(input: K11Input): Generator<Step<K11State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { pts: [], hull: [], i: -1, j: -1, best: 0, pair: null, phase: 'none' }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK11: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '8\n0 0\n4 -1\n7 2\n6 5\n2 6\n-1 3\n3 2\n4 3' },
  { label: 'Hình thoi dẹt', kind: 'thuong', text: '6\n0 0\n5 1\n10 0\n5 -1\n4 0\n6 0' },
  { label: 'Thẳng hàng, có trùng', kind: 'bien', text: '4\n2 2\n2 2\n-1 -2\n5 6' },
  { label: 'Đa giác đều 8 đỉnh (nhiều cặp bằng nhau)', kind: 'xau-nhat', text: '8\n3 0\n5 0\n7 2\n7 4\n5 6\n3 6\n1 4\n1 2' },
];

export const coreK11: SimCore<K11Input, K11State> = {
  inputHelp: 'Dòng 1: n (1 ≤ n ≤ 10^5). n dòng sau: x y (|toạ độ| ≤ 10^6, có thể trùng). Hình được vẽ khi n ≤ 14.',
  parse: parseK11,
  presets: presetsK11,
  random: () => {
    const n = randInt(6, 12);
    return `${n}\n${Array.from({ length: n }, () => `${randInt(-6, 6)} ${randInt(-6, 6)}`).join('\n')}`;
  },
  trace: traceK11,
};

/** Giải trọn bài CAPTREO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK11(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
