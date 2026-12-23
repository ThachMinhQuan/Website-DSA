// F2: kiểm tra dãy ngoặc bằng ngăn xếp.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F2Input {
  s: string;
}

export interface F2State {
  s: string;
  i: number;
  /** Ngăn xếp: vị trí (0-based) của các ngoặc mở chưa đóng, đáy ở đầu mảng. */
  stack: number[];
  /** Cặp đã khớp: vị trí mở -> vị trí đóng. */
  pairs: [number, number][];
  bad: number;
}

const DUMMY = { anchor: '', state: null as unknown as F2State, marks: [], vars: {}, counters: {}, message: '' } as Step<F2State>;

export function parseF2(text: string): ParseResult<F2Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length !== 1) return { ok: false, error: 'Nhập đúng một xâu ngoặc, không có dấu cách.' };
  const s = tok[0];
  if (s.length > 1000000) return { ok: false, error: `Độ dài ${s.length}: đề cho n ≤ 10^6.` };
  const k = s.search(/[^()[\]{}]/);
  if (k >= 0) return { ok: false, error: `Ký tự "${s[k]}" ở vị trí ${k + 1}: chỉ dùng ( ) [ ] { }.` };
  return { ok: true, value: { s } };
}

const OPEN_OF: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

function* check(input: F2Input, record: boolean): Generator<Step<F2State>, string, void> {
  const { s } = input;
  const n = s.length;
  const st: number[] = [];
  const pairs: [number, number][] = [];
  let i = -1;
  let bad = -1;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<F2State>> = {}): Step<F2State> =>
    record
      ? {
          anchor,
          state: { s, i, stack: [...st], pairs: [...pairs], bad },
          marks,
          vars: { i: i >= 0 && i < n ? i + 1 : '', 'ký tự': i >= 0 && i < n ? s[i] : '', 'đỉnh': st.length ? s[st[st.length - 1]] : '∅', 'cỡ ngăn xếp': st.length },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (i = 0; i < n; i++) {
    const c = s[i];
    if (c === '(' || c === '[' || c === '{') {
      st.push(i);
      if (record) yield mk('mo', `"${c}" là ngoặc mở: đẩy vào ngăn xếp, chờ ngoặc đóng khớp với nó.`, [{ target: `s:${i}`, role: 'dang-xet' }]);
      continue;
    }
    const top = st.length ? st[st.length - 1] : -1;
    const ok = top >= 0 && s[top] === OPEN_OF[c];
    let extra: Partial<Step<F2State>> = {};
    if (record && !asked) {
      asked = true;
      const right = ok ? 'Khớp: lấy đỉnh ra' : 'Sai: in vị trí này';
      extra = {
        ask: {
          prompt: `Gặp "${c}" ở vị trí ${i + 1}. Đỉnh ngăn xếp là ${top >= 0 ? `"${s[top]}"` : 'rỗng'}. Điều gì xảy ra?`,
          ...choices(right, [ok ? 'Sai: in vị trí này' : 'Khớp: lấy đỉnh ra', 'Đẩy vào ngăn xếp']),
          explain: ok ? `"${s[top]}" là ngoặc mở của "${c}": khớp.` : top < 0 ? 'Không còn ngoặc mở nào để đóng.' : `"${c}" cần "${OPEN_OF[c]}" nhưng đỉnh là "${s[top]}".`,
        },
      };
    }
    if (!ok) {
      bad = i;
      if (record)
        yield mk(
          'loi',
          top < 0 ? `"${c}" ở vị trí ${i + 1} nhưng ngăn xếp rỗng: không có ngoặc mở nào để đóng. In ${i + 1}.` : `"${c}" cần đóng "${OPEN_OF[c]}" nhưng đỉnh là "${s[top]}" (vị trí ${top + 1}). In ${i + 1}.`,
          [{ target: `s:${i}`, role: 'loai' }, ...(top >= 0 ? [{ target: `s:${top}`, role: 'so-sanh' as const }] : [])],
          extra,
        );
      return String(i + 1);
    }
    st.pop();
    pairs.push([top, i]);
    if (record)
      yield mk('khop', `"${c}" khớp với "${s[top]}" ở đỉnh (vị trí ${top + 1}): lấy ra. Cặp ${top + 1}–${i + 1} đã đóng.`, [
        { target: `s:${i}`, role: 'dang-xet' },
        { target: `s:${top}`, role: 'ket-qua' },
      ], extra);
  }
  i = n;
  if (st.length) {
    if (record)
      yield mk(
        'het',
        `Hết xâu mà ngăn xếp còn ${st.length} ngoặc mở (vị trí ${st.map((p) => p + 1).join(', ')}) chưa được đóng. In n + 1 = ${n + 1}.`,
        st.map((p) => ({ target: `s:${p}`, role: 'loai' as const })),
      );
    return String(n + 1);
  }
  if (record) yield mk('in-kq', 'Hết xâu, ngăn xếp rỗng: mọi ngoặc đều khớp. In DUNG.', []);
  return 'DUNG';
}

export const LIMIT_N = 40;

export function* traceF2(input: F2Input): Generator<Step<F2State>, string, void> {
  if (input.s.length > LIMIT_N) {
    const res = runToEnd(check(input, false));
    yield {
      anchor: 'in-kq',
      state: { s: '', i: -1, stack: [], pairs: [], bad: -1 },
      marks: [],
      vars: { 'kết quả': res },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N}. Kết quả: ${res}.`,
    };
    return res;
  }
  return yield* check(input, true);
}

export const presetsF2: Preset[] = [
  { label: 'Dãy đúng', kind: 'thuong', text: '{[()]}()' },
  { label: 'Lồng chéo', kind: 'thuong', text: '([)]' },
  { label: 'Thiếu ngoặc đóng', kind: 'bien', text: '(()' },
  { label: 'Đóng khi rỗng', kind: 'bien', text: '())(' },
  { label: 'Lồng sâu', kind: 'xau-nhat', text: '{{[[(())]]}}[{()}]({[]})' },
];

export const coreF2: SimCore<F2Input, F2State> = {
  inputHelp: 'Một xâu gồm các ký tự ( ) [ ] { }, độ dài ≤ 10^6. Hình được vẽ khi độ dài ≤ 40.',
  parse: parseF2,
  presets: presetsF2,
  random: () => {
    const n = randInt(6, 14);
    const out: string[] = [];
    const st: string[] = [];
    const P = ['()', '[]', '{}'];
    for (let k = 0; k < n; k++) {
      if (st.length && (st.length >= n - k || Math.random() < 0.45)) out.push(st.pop() as string);
      else {
        const p = P[randInt(0, 2)];
        st.push(p[1]);
        out.push(p[0]);
      }
    }
    if (Math.random() < 0.5) out[randInt(0, out.length - 1)] = '([{)]}'[randInt(0, 5)];
    return out.join('');
  },
  trace: traceF2,
};

/** Giải trọn bài NGOAC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF2(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(check(p.value, false))}\n`;
}
