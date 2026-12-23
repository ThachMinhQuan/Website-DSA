// K8: sắp theo góc cực bằng (nửa mặt phẳng, tích có hướng, khoảng cách², chỉ số). Toạ độ ≤ 10^6 nên tích ≤ 2·10^12: number chính xác.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface Tg {
  x: number;
  y: number;
  id: number;
}

export interface K8Input {
  n: number;
  t: Tg[];
}

export interface K8State {
  t: Tg[];
  /** Chỉ số (id) theo thứ tự đã quét. */
  order: number[];
  /** id điểm tia đang chỉ vào và điểm đứng trước nó. */
  cur: number | null;
  prev: number | null;
  phase: 'nua' | 'so-sanh' | 'gan' | 'in' | 'none';
}

export const LIMIT = 12;

export function parseK8(text: string): ParseResult<K8Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const n = v[0];
  if (n < 1 || n > 50000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^4.` };
  if (v.length !== 1 + 2 * n) return { ok: false, error: `Cần ${n} điểm (${2 * n} số), đang có ${v.length - 1} số.` };
  const t: Tg[] = [];
  for (let i = 0; i < n; i++) {
    const x = v[1 + 2 * i];
    const y = v[2 + 2 * i];
    if (Math.abs(x) > 1e6 || Math.abs(y) > 1e6) return { ok: false, error: `Mục tiêu ${i + 1} có toạ độ (${x}, ${y}): đề cho |toạ độ| ≤ 10^6.` };
    if (x === 0 && y === 0) return { ok: false, error: `Mục tiêu ${i + 1} trùng gốc toạ độ: góc không xác định.` };
    t.push({ x, y, id: i + 1 });
  }
  return { ok: true, value: { n, t } };
}

export const half = (p: Tg) => (p.y < 0 || (p.y === 0 && p.x < 0) ? 1 : 0);

/** Trả về [âm nếu a trước b, lý do quyết định]. */
function cmp(a: Tg, b: Tg): [number, 'nua' | 'so-sanh' | 'gan'] {
  const ha = half(a);
  const hb = half(b);
  if (ha !== hb) return [ha - hb, 'nua'];
  const cr = a.x * b.y - a.y * b.x;
  if (cr !== 0) return [cr > 0 ? -1 : 1, 'so-sanh'];
  const da = a.x * a.x + a.y * a.y;
  const db = b.x * b.x + b.y * b.y;
  if (da !== db) return [da < db ? -1 : 1, 'gan'];
  return [a.id - b.id, 'gan'];
}

const nm = (p: Tg) => `#${p.id}(${p.x}, ${p.y})`;

function* run(input: K8Input, record: boolean): Generator<Step<K8State>, string, void> {
  const t = input.t;
  const sorted = [...t].sort((a, b) => cmp(a, b)[0]);
  if (record) {
    const counters = { compare: 0 };
    let asked = false;
    const order: number[] = [];
    const mk = (anchor: string, message: string, cur: number | null, prev: number | null, vars: Record<string, string | number>, extra: Partial<Step<K8State>> = {}): Step<K8State> => ({
      anchor,
      state: { t, order: [...order], cur, prev, phase: anchor as K8State['phase'] },
      marks: [],
      vars,
      counters: { ...counters },
      message,
      ...extra,
    });
    const up = t.filter((p) => half(p) === 0).length;
    yield mk('nua', `Chia mặt phẳng: nửa trên (góc 0° tới dưới 180°, gồm tia +x) có ${up} mục tiêu, nửa dưới (180° tới dưới 360°, gồm tia −x) có ${t.length - up}. Mọi điểm nửa trên bị quét trước.`, null, null, { 'nửa trên': up, 'nửa dưới': t.length - up });
    order.push(sorted[0].id);
    yield mk('nua', `Tia bắt đầu ở hướng +x và gặp ${nm(sorted[0])} đầu tiên.`, sorted[0].id, null, { 'thứ tự': order.join(' ') });
    for (let k = 1; k < sorted.length; k++) {
      const a = sorted[k - 1];
      const b = sorted[k];
      counters.compare++;
      const [, why] = cmp(a, b);
      let msg: string;
      const cr = a.x * b.y - a.y * b.x;
      if (why === 'nua') msg = `${nm(a)} ở nửa trên, ${nm(b)} ở nửa dưới: khác nửa, nửa trên trước. Không cần nhân.`;
      else if (why === 'so-sanh') msg = `Cùng nửa. a × b = ${a.x}·${b.y} − ${a.y}·${b.x} = ${cr} > 0: ${nm(b)} nằm bên trái tia qua ${nm(a)}, nên bị quét sau.`;
      else {
        const da = a.x * a.x + a.y * a.y;
        const db = b.x * b.x + b.y * b.y;
        msg = da !== db ? `Cùng hướng (a × b = 0). |a|² = ${da} < |b|² = ${db}: gần hơn bị quét trước.` : `Trùng vị trí: chỉ số nhỏ trước, #${a.id} rồi #${b.id}.`;
      }
      let extra: Partial<Step<K8State>> = {};
      if (!asked && why === 'so-sanh') {
        asked = true;
        const right = `#${a.id} trước`;
        extra = {
          ask: {
            prompt: `${nm(a)} và ${nm(b)} cùng nửa, a × b = ${cr}. Tia quét điểm nào trước?`,
            ...choices(right, [`#${b.id} trước`]),
            explain: `a × b > 0 nghĩa là quay từ a sang b ngược chiều kim đồng hồ: b ở góc lớn hơn, bị quét sau.`,
          },
        };
      }
      order.push(b.id);
      yield mk(why, msg, b.id, a.id, { a: `#${a.id}`, b: `#${b.id}`, 'thứ tự': order.join(' ') }, extra);
    }
    yield mk('in', `Thứ tự quét: ${order.join(' ')}.`, null, null, { 'thứ tự': order.join(' ') });
  }
  return sorted.map((p) => p.id).join(' ');
}

export function* traceK8(input: K8Input): Generator<Step<K8State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { t: [], order: [], cur: null, prev: null, phase: 'none' }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsK8: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '7\n2 1\n-1 3\n0 -2\n4 2\n-3 0\n1 -1\n3 0' },
  { label: 'Cùng hướng, trùng nhau', kind: 'bien', text: '5\n1 1\n-2 -2\n2 2\n1 1\n-1 -1' },
  { label: 'Trên bốn nửa trục', kind: 'bien', text: '4\n0 -1\n-1 0\n0 1\n1 0' },
  { label: 'Sát hai bên tia +x', kind: 'xau-nhat', text: '4\n1000000 -1\n1000000 1\n1000000 0\n-1000000 -1' },
];

export const coreK8: SimCore<K8Input, K8State> = {
  inputHelp: 'Dòng 1: n (1 ≤ n ≤ 5·10^4). n dòng sau: x y (|toạ độ| ≤ 10^6, khác (0, 0)). Hình được vẽ khi n ≤ 12.',
  parse: parseK8,
  presets: presetsK8,
  random: () => {
    const n = randInt(5, 9);
    const rows: string[] = [];
    while (rows.length < n) {
      const x = randInt(-5, 5);
      const y = randInt(-5, 5);
      if (x || y) rows.push(`${x} ${y}`);
    }
    return `${n}\n${rows.join('\n')}`;
  },
  trace: traceK8,
};

/** Giải trọn bài RADAR bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseK8(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
