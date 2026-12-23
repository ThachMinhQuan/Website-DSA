// I1: duyệt một lượt, tách từ [i, j), đếm tần suất, hai con trỏ kiểm tra đối xứng, rồi tìm chữ nhiều nhất.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, Role, SimCore, Step } from '../../engine/types';

export interface I1Input {
  s: string;
}

export interface I1State {
  s: string;
  roles: (Role | undefined)[];
  ptr: { index: number; label: string }[];
  cnt: number[];
  words: number;
  pal: number;
  best: number;
}

export const LIMIT = 40;

export function parseI1(text: string): ParseResult<I1Input> {
  const lines = text.replace(/\r/g, '').split('\n');
  while (lines.length > 1 && lines[lines.length - 1] === '') lines.pop();
  if (lines.length !== 1) return { ok: false, error: 'Dữ liệu chỉ gồm một dòng.' };
  const s = lines[0];
  if (s.length < 1 || s.length > 100000) return { ok: false, error: `Dòng dài ${s.length}: đề cho 1..10^5 ký tự.` };
  const bad = s.search(/[^a-z ]/);
  if (bad >= 0) return { ok: false, error: `Ký tự "${s[bad]}" ở vị trí ${bad}: chỉ được dùng chữ thường a–z và dấu cách.` };
  if (!/[a-z]/.test(s)) return { ok: false, error: 'Dòng phải có ít nhất một chữ cái.' };
  return { ok: true, value: { s } };
}

function* run(input: I1Input, record: boolean): Generator<Step<I1State>, string, void> {
  const { s } = input;
  const n = s.length;
  const cnt = new Array<number>(26).fill(0);
  let words = 0;
  let pal = 0;
  let best = 0;
  const done = new Array<Role | undefined>(n).fill(undefined);
  let askedPal = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { from?: number; to?: number; l?: number; r?: number; bad?: boolean; ptr?: { index: number; label: string }[] }, vars: Record<string, string | number>, extra: Partial<Step<I1State>> = {}): Step<I1State> => {
    const roles = [...done];
    if (cur.from !== undefined && cur.to !== undefined) for (let k = cur.from; k < cur.to; k++) roles[k] = 'so-sanh';
    if (cur.l !== undefined) roles[cur.l] = cur.bad ? 'loai' : 'dang-xet';
    if (cur.r !== undefined) roles[cur.r] = cur.bad ? 'loai' : 'dang-xet';
    return { anchor, state: { s, roles, ptr: cur.ptr ?? [], cnt: [...cnt], words, pal, best }, marks: [], vars, counters: { ...counters }, message, ...extra };
  };
  let i = 0;
  while (i < n) {
    if (s[i] === ' ') {
      i++;
      continue;
    }
    let j = i;
    while (j < n && s[j] !== ' ') {
      cnt[s.charCodeAt(j) - 97]++;
      j++;
    }
    counters.visit += j - i;
    const w = s.slice(i, j);
    if (record) yield mk('dem', `Gặp chữ ở vị trí ${i}: đi tới dấu cách hoặc hết dòng, được từ "${w}" ở [${i}, ${j}). Cộng tần suất từng chữ.`, { from: i, to: j, ptr: [{ index: i, label: 'i' }, { index: j, label: 'j' }] }, { i, j, 'từ': w });
    words++;
    const isPal = w === [...w].reverse().join('');
    if (record) {
      let extra: Partial<Step<I1State>> = {};
      if (!askedPal && w.length >= 2) {
        askedPal = true;
        extra = {
          ask: {
            prompt: `Từ "${w}" có đối xứng (đọc xuôi ngược như nhau) không?`,
            ...choices(isPal ? 'có' : 'không', [isPal ? 'không' : 'có']),
            explain: isPal ? `"${w}" đảo ngược vẫn là "${w}".` : `Đảo ngược thành "${[...w].reverse().join('')}", khác "${w}".`,
          },
        };
      }
      yield mk('tach', `Từ thứ ${words}: "${w}".${w.length === 1 ? ' Một chữ: luôn đối xứng.' : ' Kiểm tra đối xứng bằng hai con trỏ.'}`, { from: i, to: j }, { 'số từ': words }, extra);
    }
    let l = i;
    let r = j - 1;
    let ok = true;
    while (l < r) {
      counters.compare++;
      if (s[l] !== s[r]) {
        ok = false;
        if (record) yield mk('doi-xung', `s[${l}] = '${s[l]}' ≠ s[${r}] = '${s[r]}': "${w}" không đối xứng, dừng.`, { from: i, to: j, l, r, bad: true, ptr: [{ index: l, label: 'l' }, { index: r, label: 'r' }] }, { l, r });
        break;
      }
      if (record) yield mk('doi-xung', `s[${l}] = s[${r}] = '${s[l]}'.${l + 1 >= r - 1 ? ` Hai con trỏ gặp nhau: "${w}" đối xứng.` : ' Tiến l, lùi r.'}`, { from: i, to: j, l, r, ptr: [{ index: l, label: 'l' }, { index: r, label: 'r' }] }, { l, r });
      l++;
      r--;
    }
    if (ok) pal++;
    for (let k = i; k < j; k++) done[k] = ok ? 'ket-qua' : 'loai';
    i = j;
  }
  for (let c = 1; c < 26; c++) {
    if (cnt[c] > cnt[best]) {
      const before = best;
      best = c;
      if (record) yield mk('tan-suat', `'${String.fromCharCode(97 + c)}' xuất hiện ${cnt[c]} lần > ${cnt[before]} lần của '${String.fromCharCode(97 + before)}': đổi chữ nhiều nhất.`, {}, { 'chữ': String.fromCharCode(97 + c), 'số lần': cnt[c] });
    }
  }
  const letter = String.fromCharCode(97 + best);
  if (record) {
    const others = cnt
      .map((x, c) => ({ x, c }))
      .filter((o) => o.x > 0 && o.c !== best)
      .slice(0, 3)
      .map((o) => `'${String.fromCharCode(97 + o.c)}'`);
    const tie = cnt.findIndex((x, c) => c > best && x === cnt[best]);
    const extra: Partial<Step<I1State>> = {
      ask: {
        prompt: 'Chữ nào được in ra là chữ xuất hiện nhiều nhất?',
        ...choices(`'${letter}'`, [...(tie >= 0 ? [`'${String.fromCharCode(97 + tie)}'`] : []), ...others].filter((x, k, a) => x !== `'${letter}'` && a.indexOf(x) === k).slice(0, 3)),
        explain: `'${letter}' xuất hiện ${cnt[best]} lần${tie >= 0 ? `, bằng '${String.fromCharCode(97 + tie)}' nhưng đứng trước trong bảng chữ cái` : ''}. Chỉ đổi khi lớn hơn hẳn nên chữ nhỏ hơn được giữ.`,
      },
    };
    yield mk('in', `${words} từ, ${pal} từ đối xứng, chữ nhiều nhất '${letter}' (${cnt[best]} lần).`, {}, { 'số từ': words, 'đối xứng': pal }, others.length || tie >= 0 ? extra : {});
  }
  return `${words}\n${pal}\n${letter} ${cnt[best]}`;
}

export function* traceI1(input: I1Input): Generator<Step<I1State>, string, void> {
  if (input.s.length > LIMIT) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { s: '', roles: [], ptr: [], cnt: [], words: 0, pal: 0, best: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi dòng dài ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI1: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '  anna  ve  level kayak xe ' },
  { label: 'Không từ nào đối xứng', kind: 'thuong', text: 'hoc tin vui' },
  { label: 'Một chữ', kind: 'bien', text: 'a' },
  { label: 'Hoà tần suất', kind: 'bien', text: 'ba ab' },
  { label: 'Từ dài đối xứng', kind: 'xau-nhat', text: 'abcdefgfedcba x abcdefggfedcba' },
];

export const coreI1: SimCore<I1Input, I1State> = {
  inputHelp: 'Một dòng (1..10^5 ký tự) chỉ gồm chữ thường a–z và dấu cách, có ít nhất một chữ. Hình được vẽ khi dòng dài ≤ 40.',
  parse: parseI1,
  presets: presetsI1,
  random: () => {
    const alpha = 'abc';
    const ws: string[] = [];
    for (let k = randInt(2, 5); k > 0; k--) {
      let w = '';
      for (let t = randInt(1, 4); t > 0; t--) w += alpha[randInt(0, 2)];
      if (randInt(0, 2) === 0) w += [...w].reverse().join('');
      ws.push(w);
    }
    return ws.join(' '.repeat(randInt(1, 2)));
  },
  trace: traceI1,
};

/** Giải trọn bài SOTAY bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI1(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
