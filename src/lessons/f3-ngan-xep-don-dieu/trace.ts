// F3: hình chữ nhật lớn nhất trong biểu đồ cột bằng ngăn xếp đơn điệu (chiều cao tăng dần).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F3Input {
  h: number[];
}

export interface F3Rect {
  l: number;
  r: number;
  height: number;
}

export interface F3State {
  /** Chiều cao, kể cả cột giả 0 ở cuối. */
  h: number[];
  i: number;
  stack: number[];
  /** Các cột đã bị lấy ra khỏi ngăn xếp. */
  done: number[];
  rect: F3Rect | null;
  best: number;
  bestRect: F3Rect | null;
}

const DUMMY = { anchor: '', state: null as unknown as F3State, marks: [], vars: {}, counters: {}, message: '' } as Step<F3State>;

export function parseF3(text: string): ParseResult<F3Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên không âm.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 500000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 5·10^5.` };
  if (tok.length !== n + 1) return { ok: false, error: `Cần đúng ${n} chiều cao, đang có ${tok.length - 1}.` };
  const h = tok.slice(1).map(Number);
  const bad = h.findIndex((x) => x > 1e9);
  if (bad >= 0) return { ok: false, error: `h_${bad + 1} = ${h[bad]}: đề cho 0 ≤ h_i ≤ 10^9.` };
  return { ok: true, value: { h } };
}

function* hist(input: F3Input, record: boolean): Generator<Step<F3State>, number, void> {
  const n = input.h.length;
  const h = [...input.h, 0];
  const st: number[] = [];
  const done: number[] = [];
  let i = 0;
  let rect: F3Rect | null = null;
  let best = 0;
  let bestRect: F3Rect | null = null;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<F3State>> = {}): Step<F3State> =>
    record
      ? {
          anchor,
          state: { h, i, stack: [...st], done: [...done], rect, best, bestRect },
          marks,
          vars: { i: i < n ? i + 1 : `${n + 1} (cột giả)`, 'h[i]': h[i], 'ngăn xếp': st.map((k) => k + 1).join(' ') || '∅', best },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (i = 0; i <= n; i++) {
    const hi = h[i];
    while (st.length && h[st[st.length - 1]] >= hi) {
      const top = st.pop() as number;
      const left = st.length ? st[st.length - 1] : -1;
      const width = i - left - 1;
      const area = h[top] * width;
      if (record) {
        done.push(top);
        rect = { l: left + 1, r: i - 1, height: h[top] };
        const extra: Partial<Step<F3State>> = {};
        if (!asked && width >= 2 && h[top] > 0) {
          asked = true;
          extra.ask = {
            prompt: `Lấy cột ${top + 1} (cao ${h[top]}) ra. Cột bên dưới nó trong ngăn xếp là ${left >= 0 ? `cột ${left + 1}` : 'không có'}, cột đang xét là ${i + 1}. Diện tích hình chữ nhật cao ${h[top]}?`,
            ...choices(area, [h[top], h[top] * (width + 1), h[top] * (i - top)].filter((v, k, arr) => v !== area && arr.indexOf(v) === k)),
            explain: `Rộng từ cột ${left + 2} tới cột ${i}: ${width} cột. ${h[top]} · ${width} = ${area}.`,
          };
        }
        const better = area > best;
        if (better) {
          best = area;
          bestRect = rect;
        }
        yield mk(
          'lay',
          `h[${i + 1}] = ${hi} ≤ h[${top + 1}] = ${h[top]}: cột ${top + 1} không kéo sang phải được nữa. Bên trái nó chặn bởi ${left >= 0 ? `cột ${left + 1}` : 'mép trái'}, nên hình chữ nhật cao ${h[top]} trải cột ${left + 2}..${i}, rộng ${width}, diện tích ${area}.${better ? ' Lớn nhất mới!' : ''}`,
          [{ target: `c:${top}`, role: 'dang-xet' }, { target: `c:${i}`, role: 'so-sanh' }, ...(left >= 0 ? [{ target: `c:${left}`, role: 'so-sanh' as const }] : [])],
          extra,
        );
      } else if (area > best) best = area;
    }
    st.push(i);
    if (record) {
      rect = null;
      yield mk(
        'day',
        i < n
          ? `Đẩy cột ${i + 1} (cao ${hi}). Ngăn xếp vẫn tăng dần theo chiều cao: ${st.map((k) => h[k]).join(' < ')}.`
          : 'Cột giả cao 0 đã đẩy mọi cột thật ra khỏi ngăn xếp.',
        [{ target: `c:${i}`, role: 'dang-xet' }],
      );
    }
  }
  i = n;
  return best;
}

export const LIMIT_N = 16;

export function* traceF3(input: F3Input): Generator<Step<F3State>, string, void> {
  if (input.h.length > LIMIT_N) {
    const res = runToEnd(hist(input, false));
    yield {
      anchor: 'in-kq',
      state: { h: [], i: 0, stack: [], done: [], rect: null, best: res, bestRect: null },
      marks: [],
      vars: { 'diện tích lớn nhất': res },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N}. Kết quả: ${res}.`,
    };
    return String(res);
  }
  let last: F3State | null = null;
  const gen = hist(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as F3State;
  const br = st.bestRect;
  yield {
    anchor: 'in-kq',
    state: { ...st, rect: null, i: input.h.length },
    marks: [],
    vars: { 'diện tích lớn nhất': res },
    counters: {},
    message: br ? `Diện tích lớn nhất ${res}: cao ${br.height}, trải cột ${br.l + 1}..${br.r + 1}.` : `Diện tích lớn nhất ${res}.`,
  };
  return String(res);
}

export const presetsF3: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '7\n2 1 5 6 2 3 1' },
  { label: 'Núi', kind: 'thuong', text: '9\n1 3 4 6 7 5 4 2 1' },
  { label: 'Cao bằng nhau', kind: 'bien', text: '4\n3 3 3 3' },
  { label: 'Có cột 0', kind: 'bien', text: '6\n4 0 5 5 0 2' },
  { label: 'Tăng dần', kind: 'xau-nhat', text: '8\n1 2 3 4 5 6 7 8' },
];

export const coreF3: SimCore<F3Input, F3State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 5·10^5), dòng sau n chiều cao 0 ≤ h_i ≤ 10^9. Hình được vẽ khi n ≤ 16.',
  parse: parseF3,
  presets: presetsF3,
  random: () => {
    const n = randInt(6, 12);
    return `${n}\n${Array.from({ length: n }, () => randInt(0, 9)).join(' ')}`;
  },
  trace: traceF3,
};

/** Giải trọn bài BIEUDO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF3(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(hist(p.value, false))}\n`;
}
