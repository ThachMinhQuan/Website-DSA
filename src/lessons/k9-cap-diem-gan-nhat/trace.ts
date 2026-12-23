// K9: chia để trị theo x, trộn theo y, xét dải giữa. Toạ độ ≤ 10^6 nên bình phương khoảng cách ≤ 8·10^12: number chính xác.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface Pid {
  x: number;
  y: number;
  id: number;
}

export interface K9Input {
  n: number;
  pts: Pid[];
}

export interface K9State {
  pts: Pid[];
  /** id các điểm trong lời gọi hiện tại. */
  seg: number[];
  midx: number | null;
  best: number;
  pair: [number, number] | null;
  /** id các điểm trong dải giữa và cặp đang so. */
  strip: number[];
  cmp: [number, number] | null;
  depth: number;
  phase: 'chia' | 'co-so' | 'tron' | 'dai' | 'in' | 'none';
}

export const LIMIT = 12;

export function parseK9(text: string): ParseResult<K9Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const n = v[0];
  if (n < 2 || n > 50000) return { ok: false, error: `n = ${n}: đề cho 2 ≤ n ≤ 5·10^4.` };
  if (v.length !== 1 + 2 * n) return { ok: false, error: `Cần ${n} trạm (${2 * n} số), đang có ${v.length - 1} số.` };
  const big = v.slice(1).findIndex((t) => Math.abs(t) > 1e6);
  if (big >= 0) return { ok: false, error: `Trạm ${Math.floor(big / 2) + 1} có toạ độ ${v[big + 1]}: đề cho |toạ độ| ≤ 10^6.` };
  const pts: Pid[] = [];
  for (let i = 0; i < n; i++) pts.push({ x: v[1 + 2 * i], y: v[2 + 2 * i], id: i + 1 });
  return { ok: true, value: { n, pts } };
}

const d2 = (a: Pid, b: Pid) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

function* run(input: K9Input, record: boolean): Generator<Step<K9State>, string, void> {
  const all = [...input.pts].sort((a, b) => a.x - b.x || a.y - b.y);
  let best = Infinity;
  let pair: [number, number] | null = null;
  const counters = { compare: 0 };
  let asked = false;
  const fmt = (v: number) => (Number.isFinite(v) ? String(v) : '∞');
  const mk = (anchor: string, message: string, st: Partial<K9State>, vars: Record<string, string | number>, extra: Partial<Step<K9State>> = {}): Step<K9State> => ({
    anchor,
    state: { pts: input.pts, seg: [], midx: null, best, pair, strip: [], cmp: null, depth: 0, phase: anchor as K9State['phase'], ...st },
    marks: [],
    vars: { best: fmt(best), ...vars },
    counters: { ...counters },
    message,
    ...extra,
  });
  const upd = (a: Pid, b: Pid) => {
    counters.compare++;
    const v = d2(a, b);
    if (v < best) {
      best = v;
      pair = [a.id, b.id];
      return true;
    }
    return false;
  };

  function* solve(a: Pid[], depth: number): Generator<Step<K9State>, Pid[], void> {
    const seg = a.map((p) => p.id);
    if (a.length <= 3) {
      for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) upd(a[i], a[j]);
      if (record) yield mk('co-so', `Nhóm nhỏ ${a.length} điểm: xét mọi cặp. best = ${fmt(best)}.`, { seg, depth }, { 'số điểm': a.length });
      return [...a].sort((p, q) => p.y - q.y);
    }
    const m = a.length >> 1;
    const midx = a[m].x;
    if (record) yield mk('chia', `Chia ${a.length} điểm theo đường thẳng đứng x = ${midx}: trái ${m} điểm, phải ${a.length - m} điểm.`, { seg, midx, depth }, { 'số điểm': a.length, midx });
    const L = yield* solve(a.slice(0, m), depth + 1);
    const R = yield* solve(a.slice(m), depth + 1);
    const merged: Pid[] = [];
    let i = 0;
    let j = 0;
    while (i < L.length && j < R.length) merged.push(R[j].y < L[i].y ? R[j++] : L[i++]);
    while (i < L.length) merged.push(L[i++]);
    while (j < R.length) merged.push(R[j++]);
    const inStrip = merged.filter((p) => (p.x - midx) ** 2 < best);
    if (record) {
      let extra: Partial<Step<K9State>> = {};
      if (!asked && Number.isFinite(best)) {
        asked = true;
        const right = String(inStrip.length);
        extra = {
          ask: {
            prompt: `Sau khi giải hai nửa, best = ${best} (d ≈ ${Math.sqrt(best).toFixed(2)}). Có bao nhiêu điểm thoả (x − ${midx})² < best, tức nằm trong dải giữa?`,
            ...choices(
              right,
              [String(merged.length), String(Math.max(0, inStrip.length - 1)), String(inStrip.length + 1)].filter((v, k, arr) => v !== right && arr.indexOf(v) === k),
            ),
            explain: `Chỉ những điểm cách đường chia dưới d mới có thể tạo cặp gần hơn best với một điểm bên kia. Ở đây có ${inStrip.length} điểm.`,
          },
        };
      }
      yield mk('tron', `Trộn hai nửa theo y. best = ${fmt(best)}: chỉ giữ điểm có (x − ${midx})² < best, dải giữa còn ${inStrip.length}/${merged.length} điểm.`, { seg, midx, depth, strip: inStrip.map((p) => p.id) }, { 'số điểm': a.length, 'dải': inStrip.length }, extra);
    }
    const strip: Pid[] = [];
    for (const q of merged) {
      if ((q.x - midx) ** 2 >= best) continue;
      for (let k = strip.length - 1; k >= 0; k--) {
        const dy = q.y - strip[k].y;
        if (dy * dy >= best) break;
        const old = best;
        const better = upd(q, strip[k]);
        if (record)
          yield mk(
            'dai',
            `So #${q.id} với #${strip[k].id} trong dải: khoảng cách² = ${d2(q, strip[k])}${better ? ` < ${fmt(old)}, cập nhật best` : ` ≥ ${fmt(old)}`}.`,
            { seg, midx, depth, strip: inStrip.map((p) => p.id), cmp: [q.id, strip[k].id] },
            { 'cặp': `#${q.id}, #${strip[k].id}`, 'khoảng cách²': d2(q, strip[k]) },
          );
      }
      strip.push(q);
    }
    return merged;
  }

  yield* solve(all, 0);
  if (record) yield mk('in', `Khoảng cách² nhỏ nhất = ${best}${pair ? `, giữa trạm #${pair[0]} và #${pair[1]}` : ''}.`, {}, {});
  return String(best);
}

export function* traceK9(input: K9Input): Generator<Step<K9State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { pts: [], seg: [], midx: null, best: 0, pair: null, strip: [], cmp: null, depth: 0, phase: 'none' }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK9: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '8\n0 0\n7 1\n2 5\n9 6\n4 2\n6 7\n1 8\n5 4' },
  { label: 'Cặp gần nhất cắt ngang', kind: 'thuong', text: '8\n0 0\n1 6\n2 3\n4 9\n5 4\n7 1\n8 7\n9 3' },
  { label: 'Hai trạm trùng nhau', kind: 'bien', text: '4\n3 3\n-1 2\n3 3\n5 -2' },
  { label: 'Cùng một cột', kind: 'xau-nhat', text: '8\n2 0\n2 9\n2 4\n2 13\n2 20\n3 7\n2 17\n3 2' },
];

export const coreK9: SimCore<K9Input, K9State> = {
  inputHelp: 'Dòng 1: n (2 ≤ n ≤ 5·10^4). n dòng sau: x y (|toạ độ| ≤ 10^6, có thể trùng). Hình được vẽ khi n ≤ 12.',
  parse: parseK9,
  presets: presetsK9,
  random: () => {
    const n = randInt(6, 11);
    return `${n}\n${Array.from({ length: n }, () => `${randInt(0, 12)} ${randInt(0, 10)}`).join('\n')}`;
  },
  trace: traceK9,
};

/** Giải trọn bài TRAMPHAT bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK9(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
