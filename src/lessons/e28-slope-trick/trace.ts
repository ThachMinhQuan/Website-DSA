// E28: slope trick hai heap có cộng lười. Mỗi phút: dời (trái −d, phải +d), rồi cộng |x − a| theo ba trường hợp.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E28Input {
  n: number;
  d: number;
  a: number[];
}

export interface E28State {
  /** Điểm gãy thật (đã cộng lười), trái giảm dần, phải tăng dần. */
  L: number[];
  R: number[];
  ans: number;
  /** Phút đang xét (−1 khi xong), mục tiêu a[i]. */
  i: number;
  target: number | null;
  d: number;
  /** Đỉnh vừa bị chuyển sang heap kia (để tô). */
  moved: number | null;
  a: number[];
}

export const LIMIT = 10;

/** Heap nhị phân với hàm so sánh (less(x, y) = x phải nằm trên y). */
class Heap {
  private h: number[] = [];
  constructor(private less: (x: number, y: number) => boolean) {}
  get size() {
    return this.h.length;
  }
  top() {
    return this.h[0];
  }
  values() {
    return [...this.h];
  }
  push(v: number) {
    const h = this.h;
    h.push(v);
    let i = h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!this.less(h[i], h[p])) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
  }
  pop() {
    const h = this.h;
    const top = h[0];
    const last = h.pop()!;
    if (h.length) {
      h[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < h.length && this.less(h[l], h[m])) m = l;
        if (r < h.length && this.less(h[r], h[m])) m = r;
        if (m === i) break;
        [h[i], h[m]] = [h[m], h[i]];
        i = m;
      }
    }
    return top;
  }
}

export function parseE28(text: string): ParseResult<E28Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng 1 cần hai số n và d.' };
  if (tok.some((x) => !/^\d+$/.test(x))) return { ok: false, error: 'Dữ liệu chỉ gồm số nguyên không âm.' };
  const v = tok.map(Number);
  const [n, d] = v;
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (d > 1e9) return { ok: false, error: `d = ${d}: đề cho 0 ≤ d ≤ 10^9.` };
  if (v.length !== 2 + n) return { ok: false, error: `Cần đúng ${n} số a[i], đang có ${v.length - 2}.` };
  const a = v.slice(2);
  const bad = a.findIndex((x) => x > 1e9);
  if (bad >= 0) return { ok: false, error: `a[${bad + 1}] = ${a[bad]}: đề cho 0 ≤ a[i] ≤ 10^9.` };
  return { ok: true, value: { n, d, a } };
}

function* run(input: E28Input, record: boolean): Generator<Step<E28State>, string, void> {
  const { n, d, a } = input;
  const L = new Heap((x, y) => x > y);
  const R = new Heap((x, y) => x < y);
  let addL = 0;
  let addR = 0;
  let ans = 0;
  const counters = { visit: 0, swap: 0 };
  let asked = false;
  const mk = (anchor: string, message: string, c: Partial<E28State>, vars: Record<string, string | number>, extra: Partial<Step<E28State>> = {}): Step<E28State> => ({
    anchor,
    state: {
      L: L.values()
        .map((x) => x + addL)
        .sort((x, y) => y - x),
      R: R.values()
        .map((x) => x + addR)
        .sort((x, y) => x - y),
      ans,
      i: -1,
      target: null,
      d,
      moved: null,
      a,
      ...c,
    },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  for (let i = 0; i < n; i++) {
    const x = a[i];
    counters.visit++;
    if (i > 0) {
      addL -= d;
      addR += d;
      if (record) yield mk('dich', `Phút ${i + 1}: camera được dời tối đa ${d}. Lấy min trên cửa sổ [x − ${d}, x + ${d}]: phần đi xuống lùi trái ${d}, phần đi lên tiến phải ${d}, đáy phẳng rộng thêm ${2 * d}.`, { i, target: x }, { 'phút': i + 1, d });
    }
    const lt = L.size ? L.top() + addL : -Infinity;
    const rt = R.size ? R.top() + addR : Infinity;
    const lo = Number.isFinite(lt) ? lt : null;
    const hi = Number.isFinite(rt) ? rt : null;
    const flat = lo === null ? 'cả trục số' : `[${lo}, ${hi}]`;
    let anchor: string;
    let msg: string;
    let moved: number | null = null;
    let gain = 0;
    if (x < lt) {
      gain = lt - x;
      ans += gain;
      L.pop();
      R.push(lt - addR);
      L.push(x - addL);
      L.push(x - addL);
      counters.swap++;
      anchor = 'trai';
      moved = lt;
      msg = `Mục tiêu a = ${x} nằm trái đáy ${flat}. Giá trị nhỏ nhất tăng ${lt} − ${x} = ${gain}. Điểm gãy ${lt} chuyển sang heap phải, thêm ${x} hai lần vào heap trái.`;
    } else if (x > rt) {
      gain = x - rt;
      ans += gain;
      R.pop();
      L.push(rt - addL);
      R.push(x - addR);
      R.push(x - addR);
      counters.swap++;
      anchor = 'phai';
      moved = rt;
      msg = `Mục tiêu a = ${x} nằm phải đáy ${flat}. Giá trị nhỏ nhất tăng ${x} − ${rt} = ${gain}. Điểm gãy ${rt} chuyển sang heap trái, thêm ${x} hai lần vào heap phải.`;
    } else {
      L.push(x - addL);
      R.push(x - addR);
      anchor = 'giua';
      msg = `Mục tiêu a = ${x} nằm trong đáy ${flat}: đặt camera ngay tại ${x} không tốn thêm. Thêm ${x} vào cả hai heap (đáy co lại quanh ${x}).`;
    }
    if (record) {
      let extra: Partial<Step<E28State>> = {};
      if (!asked && anchor !== 'giua') {
        asked = true;
        const right = String(gain);
        extra = {
          ask: {
            prompt: `Đáy hiện tại (đoạn đạt giá trị nhỏ nhất) là ${flat}, mục tiêu a = ${x}. Giá trị nhỏ nhất tăng thêm bao nhiêu?`,
            ...choices(right, ['0', String(Math.abs(x - (anchor === 'trai' ? (hi ?? x) : (lo ?? x)))), String(gain + d)].filter((v2, k, arr) => v2 !== right && arr.indexOf(v2) === k)),
            explain: `Camera tốt nhất đứng ở mép đáy gần a nhất (${moved}); cộng |x − ${x}| ở đó được ${gain}. Đi vào gần a hơn thì |x − a| giảm 1 nhưng f cũ tăng ít nhất 1.`,
          },
        };
      }
      yield mk(anchor, msg, { i, target: x, moved }, { 'phút': i + 1, a: x, ans }, extra);
    }
  }
  if (record) yield mk('in', `Đã xử lý ${n} phút. Chi phí nhỏ nhất là ${ans}: đáy của hàm cuối cùng.`, {}, { ans });
  return String(ans);
}

export function* traceE28(input: E28Input): Generator<Step<E28State>, string, void> {
  if (input.n > LIMIT || input.a.some((x) => x > 1000)) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { L: [], R: [], ans: 0, i: -1, target: null, d: 0, moved: null, a: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT} và a[i] ≤ 1000. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsE28: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '5 2\n3 9 4 10 2' },
  { label: 'Mục tiêu đi chậm', kind: 'thuong', text: '6 3\n1 3 5 7 9 11' },
  { label: 'd = 0 (đứng yên)', kind: 'bien', text: '5 0\n1 8 2 9 3' },
  { label: 'Một phút', kind: 'bien', text: '1 5\n7' },
  { label: 'Dao động mạnh', kind: 'xau-nhat', text: '8 1\n0 20 0 20 0 20 0 20' },
];

export const coreE28: SimCore<E28Input, E28State> = {
  inputHelp: 'Dòng 1: n d (1 ≤ n ≤ 2·10^5, 0 ≤ d ≤ 10^9). Dòng 2: a[1..n] (0..10^9). Hình được vẽ khi n ≤ 10 và a[i] ≤ 1000.',
  parse: parseE28,
  presets: presetsE28,
  random: () => {
    const n = randInt(5, 9);
    const a = Array.from({ length: n }, () => randInt(0, 20));
    return `${n} ${randInt(0, 4)}\n${a.join(' ')}`;
  },
  trace: traceE28,
};

/** Giải trọn bài DUOI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE28(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
