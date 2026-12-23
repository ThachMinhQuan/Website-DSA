// K6: tia ngang sang phải từ Q, đếm cạnh cắt (quy tắc nửa mở), kiểm tra biên trước. Toạ độ ≤ 10^6 nên tích ≤ 8·10^12, number đủ chính xác.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type Pt = [number, number];

export interface K6Input {
  n: number;
  q: number;
  pts: Pt[];
  qs: Pt[];
}

export interface K6State {
  pts: Pt[];
  Q: Pt | null;
  k: number;
  /** Cạnh đang xét (−1 khi không có). */
  i: number;
  phase: 'bien' | 'cat' | 'dem' | 'in' | 'none';
  /** Cạnh đang xét có cắt tia không. */
  hit: boolean;
  /** Giao điểm đã đếm (để vẽ). */
  crosses: Pt[];
  res: string | null;
  lines: string[];
}

export const LIMIT_N = 10;
export const LIMIT_Q = 4;

export function parseK6(text: string): ParseResult<K6Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng 1 cần hai số n và q.' };
  const badTok = tok.findIndex((t) => !/^-?\d+$/.test(t));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const [n, q] = v;
  if (n < 3 || n > 1000) return { ok: false, error: `n = ${n}: đề cho 3 ≤ n ≤ 1000.` };
  if (q < 1 || q > 1000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 1000.` };
  if (v.length !== 2 + 2 * n + 2 * q) return { ok: false, error: `Cần ${n} đỉnh và ${q} điểm hỏi (${2 * (n + q)} số), đang có ${v.length - 2} số.` };
  const big = v.slice(2).findIndex((t) => Math.abs(t) > 1e6);
  if (big >= 0) return { ok: false, error: `Toạ độ ${v[big + 2]}: đề cho |toạ độ| ≤ 10^6.` };
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) pts.push([v[2 + 2 * i], v[3 + 2 * i]]);
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    if (pts[i][0] === pts[j][0] && pts[i][1] === pts[j][1]) return { ok: false, error: `Đỉnh ${i + 1} trùng đỉnh ${j + 1}.` };
  }
  const qs: Pt[] = [];
  for (let k = 0; k < q; k++) qs.push([v[2 + 2 * n + 2 * k], v[3 + 2 * n + 2 * k]]);
  return { ok: true, value: { n, q, pts, qs } };
}

function* run(input: K6Input, record: boolean): Generator<Step<K6State>, string, void> {
  const { n, pts, qs } = input;
  const lines: string[] = [];
  const counters = { compare: 0 };
  let asked = false;
  const mk = (anchor: string, message: string, st: Partial<K6State>, vars: Record<string, string | number>, extra: Partial<Step<K6State>> = {}): Step<K6State> => ({
    anchor,
    state: { pts, Q: null, k: -1, i: -1, phase: anchor as K6State['phase'], hit: false, crosses: [], res: null, lines: [...lines], ...st },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let k = 0; k < qs.length; k++) {
    const [qx, qy] = qs[k];
    const Q = qs[k];
    let inside = false;
    let res: string | null = null;
    const crosses: Pt[] = [];
    let cnt = 0;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[j];
      counters.compare++;
      const cr = (x2 - x1) * (qy - y1) - (y2 - y1) * (qx - x1);
      if (cr === 0 && Math.min(x1, x2) <= qx && qx <= Math.max(x1, x2) && Math.min(y1, y2) <= qy && qy <= Math.max(y1, y2)) {
        res = 'BIEN';
        if (record) yield mk('bien', `Cạnh P${i + 1}P${j + 1}: tích có hướng = 0 và Q nằm trong hình chữ nhật bao của cạnh, nên Q nằm trên biên. Dừng ngay.`, { Q, k, i, hit: true, crosses: [...crosses], res }, { 'điểm': k + 1, 'cạnh': `P${i + 1}P${j + 1}`, 'kết quả': res });
        break;
      }
      const straddle = y1 > qy !== y2 > qy;
      const right = straddle && cr > 0 === y2 > y1;
      if (right) {
        inside = !inside;
        cnt++;
        crosses.push([x1 + ((x2 - x1) * (qy - y1)) / (y2 - y1), qy]);
      }
      if (record) {
        const why = !straddle
          ? `${y1 > qy ? `cả hai đầu có y > ${qy}` : `cả hai đầu có y ≤ ${qy}`} (quy tắc nửa mở), cạnh không vắt qua đường ngang của tia`
          : right
            ? `vắt qua y = ${qy} và giao điểm nằm bên phải Q (Q ở ${y2 > y1 ? 'bên trái cạnh hướng lên' : 'bên phải cạnh hướng xuống'}): đếm, số giao = ${cnt}`
            : `vắt qua y = ${qy} nhưng giao điểm nằm bên trái Q: không đếm`;
        yield mk('cat', `Cạnh P${i + 1}P${j + 1}: ${why}.`, { Q, k, i, hit: right, crosses: [...crosses] }, { 'điểm': k + 1, 'cạnh': `P${i + 1}P${j + 1}`, 'số giao': cnt });
      }
    }
    if (res === null) {
      res = inside ? 'TRONG' : 'NGOAI';
      if (record) {
        let extra: Partial<Step<K6State>> = {};
        if (!asked) {
          asked = true;
          extra = {
            ask: {
              prompt: `Tia từ Q cắt biên ${cnt} lần. Q nằm ở đâu?`,
              ...choices(
                res,
                ['TRONG', 'NGOAI'].filter((t) => t !== res),
              ),
              explain: `Mỗi lần cắt biên, tia đổi giữa trong và ngoài. Đi đủ xa thì chắc chắn ở ngoài; ${cnt} lần là số ${cnt % 2 ? 'lẻ: Q ở trong' : 'chẵn: Q ở ngoài'}.`,
            },
          };
        }
        yield mk('dem', `Tia cắt biên ${cnt} lần: ${cnt % 2 ? 'lẻ, Q ở trong' : 'chẵn, Q ở ngoài'}.`, { Q, k, crosses: [...crosses], res }, { 'điểm': k + 1, 'số giao': cnt, 'kết quả': res }, extra);
      }
    }
    lines.push(res);
    if (record) yield mk('in', `In "${res}".`, { Q, k, crosses: [...crosses], res }, { 'điểm': k + 1, 'kết quả': res });
  }
  return lines.join('\n');
}

export function* traceK6(input: K6Input): Generator<Step<K6State>, string, void> {
  if (input.n > LIMIT_N || input.q > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { pts: [], Q: null, k: -1, i: -1, phase: 'none', hit: false, crosses: [], res: null, lines: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK6: Preset[] = [
  { label: 'Ví dụ trong đề (chữ M)', kind: 'thuong', text: '5 4\n0 0\n8 0\n8 6\n4 2\n0 6\n2 2\n4 4\n1 2\n9 0' },
  { label: 'Biên: trên cạnh, trùng đỉnh', kind: 'bien', text: '5 2\n0 0\n8 0\n8 6\n4 2\n0 6\n8 3\n4 2' },
  { label: 'Tia đi qua đỉnh và dọc cạnh', kind: 'xau-nhat', text: '6 3\n0 0\n4 0\n4 2\n6 2\n6 5\n0 5\n1 2\n-1 2\n2 0' },
  { label: 'Tam giác', kind: 'thuong', text: '3 3\n0 0\n6 0\n0 6\n1 1\n4 3\n-1 0' },
];

export const coreK6: SimCore<K6Input, K6State> = {
  inputHelp: 'Dòng 1: n q (3 ≤ n ≤ 1000, 1 ≤ q ≤ 1000). n dòng đỉnh, rồi q dòng điểm hỏi (|toạ độ| ≤ 10^6, đa giác đơn). Hình được vẽ khi n ≤ 10 và q ≤ 4.',
  parse: parseK6,
  presets: presetsK6,
  random: () => {
    const n = randInt(4, 8);
    const pts: number[][] = [];
    const seen = new Set<string>();
    for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * (k + Math.random() * 0.6)) / n;
      const r = randInt(3, 7);
      const p = [Math.round(r * Math.cos(a)), Math.round(r * Math.sin(a))];
      const key = String(Math.atan2(p[1], p[0]));
      if (!seen.has(key) && (p[0] || p[1])) {
        seen.add(key);
        pts.push(p);
      }
    }
    pts.sort((p, q) => Math.atan2(p[1], p[0]) - Math.atan2(q[1], q[0]));
    const q = randInt(2, 4);
    const qs = Array.from({ length: q }, () => [randInt(-7, 7), randInt(-7, 7)]);
    return `${pts.length} ${q}\n${pts.map((p) => p.join(' ')).join('\n')}\n${qs.map((p) => p.join(' ')).join('\n')}`;
  },
  trace: traceK6,
};

/** Giải trọn bài HONUOC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK6(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
