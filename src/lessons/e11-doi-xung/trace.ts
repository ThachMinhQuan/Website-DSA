// E11: xâu con đối xứng dài nhất (pal[l][r]) và dãy con đối xứng dài nhất (f[l][r]), l giảm dần, r tăng dần.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E11Input {
  s: string;
}

export interface E11State {
  s: string;
  pal: (boolean | null)[][];
  f: (number | null)[][];
  l: number;
  r: number;
  bestL: number;
  bestLen: number;
  /** Bước cuối: các ô f trên đường truy vết và dãy con tìm được. */
  path: [number, number][];
  lps: string;
}

const DUMMY = { anchor: '', state: null as unknown as E11State, marks: [], vars: {}, counters: {}, message: '' } as Step<E11State>;

export function parseE11(text: string): ParseResult<E11Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length !== 1) return { ok: false, error: 'Cần đúng một xâu, không chứa dấu cách.' };
  const s = tok[0];
  if (s.length > 2000) return { ok: false, error: `Xâu dài ${s.length}: đề cho 1 ≤ |s| ≤ 2000.` };
  if (!/^[a-z]+$/.test(s)) return { ok: false, error: 'Xâu chỉ gồm chữ cái thường a..z.' };
  return { ok: true, value: { s } };
}

function* palin(input: E11Input, record: boolean): Generator<Step<E11State>, [string, number, (number | null)[][]], void> {
  const { s } = input;
  const n = s.length;
  const pal: (boolean | null)[][] = Array.from({ length: n + 1 }, () => new Array<boolean | null>(n + 1).fill(null));
  const f: (number | null)[][] = Array.from({ length: n + 1 }, () => new Array<number | null>(n + 1).fill(null));
  let bestLen = 1;
  let bestL = 0;
  let l = n;
  let r = -1;
  let cmp = 0;
  let asked = false;
  const get = (a: number, b: number) => (a > b ? 0 : (f[a][b] as number));
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E11State>> = {}): Step<E11State> =>
    record
      ? {
          anchor,
          state: { s, pal: pal.map((x) => [...x]), f: f.map((x) => [...x]), l, r, bestL, bestLen, path: [], lps: '' },
          marks,
          vars: { l: l + 1, r: r + 1, 'xâu con dài nhất': bestLen },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  for (l = n - 1; l >= 0; l--) {
    r = l;
    pal[l][l] = true;
    f[l][l] = 1;
    if (record) yield mk('mot', `Đoạn một ký tự '${s[l]}' (vị trí ${l + 1}) luôn đối xứng: pal = 1, f = 1.`, [{ target: `p:${l},${l}`, role: 'dang-xet' }, { target: `f:${l},${l}`, role: 'dang-xet' }]);
    for (r = l + 1; r < n; r++) {
      const same = s[l] === s[r];
      cmp++;
      const inner = r - l < 2 || (pal[l + 1][r - 1] as boolean);
      pal[l][r] = same && inner;
      let grew = false;
      if (pal[l][r] && r - l + 1 >= bestLen) {
        bestLen = r - l + 1;
        bestL = l;
        grew = true;
      }
      if (record) {
        const why = !same
          ? `'${s[l]}' ≠ '${s[r]}' nên không đối xứng.`
          : r - l < 2
            ? `'${s[l]}' = '${s[r]}' và phần giữa rỗng: đối xứng.`
            : `'${s[l]}' = '${s[r]}', phần giữa ${l + 2}..${r} ${inner ? 'đối xứng' : 'không đối xứng'}: ${pal[l][r] ? 'đối xứng' : 'không đối xứng'}.`;
        const marks: Mark[] = [{ target: `p:${l},${r}`, role: 'dang-xet' }];
        if (same && r - l >= 2) marks.push({ target: `p:${l + 1},${r - 1}`, role: 'so-sanh' });
        yield mk('xau-con', `Xâu con ${l + 1}..${r + 1}: ${why}${grew ? ` Dài nhất hiện tại: "${s.slice(bestL, bestL + bestLen)}".` : ''}`, marks);
      }
      if (same) {
        const inside = get(l + 1, r - 1);
        const val = inside + 2;
        const extra: Partial<Step<E11State>> = {};
        if (record && !asked && inside > 0) {
          asked = true;
          extra.ask = {
            prompt: `s[${l + 1}] = s[${r + 1}] = '${s[l]}', f bên trong (${l + 2}..${r}) = ${inside}. f[${l + 1}][${r + 1}] = ?`,
            ...choices(val, [inside, inside + 1, val + 1].filter((x) => x !== val)),
            explain: `Lấy cả hai ký tự '${s[l]}' làm cặp ngoài cùng: ${inside} + 2 = ${val}.`,
          };
        }
        f[l][r] = val;
        if (record) {
          const marks: Mark[] = [{ target: `f:${l},${r}`, role: 'dang-xet' }];
          if (r - l >= 2) marks.push({ target: `f:${l + 1},${r - 1}`, role: 'so-sanh' });
          yield mk('khop', `Hai đầu cùng là '${s[l]}': bọc chúng quanh dãy con tốt nhất bên trong, f = ${inside} + 2 = ${val}.`, marks, extra);
        }
      } else {
        const down = get(l + 1, r);
        const left = get(l, r - 1);
        cmp++;
        f[l][r] = Math.max(down, left);
        if (record)
          yield mk('bo', `'${s[l]}' ≠ '${s[r]}': bỏ đầu trái (f = ${down}) hoặc bỏ đầu phải (f = ${left}), lấy ${f[l][r]}.`, [
            { target: `f:${l},${r}`, role: 'dang-xet' },
            { target: `f:${l + 1},${r}`, role: 'so-sanh' },
            { target: `f:${l},${r - 1}`, role: 'so-sanh' },
          ]);
      }
    }
  }
  return [s.slice(bestL, bestL + bestLen), get(0, n - 1), f];
}

export const LIMIT = 10;

export function* traceE11(input: E11Input): Generator<Step<E11State>, string, void> {
  const { s } = input;
  const n = s.length;
  if (n > LIMIT) {
    const [sub, len] = runToEnd(palin(input, false));
    yield {
      anchor: 'in-kq',
      state: { s: '', pal: [], f: [], l: -1, r: -1, bestL: 0, bestLen: 0, path: [], lps: '' },
      marks: [],
      vars: { 'xâu con': sub, 'dãy con dài': len },
      counters: {},
      message: `Bảng được vẽ khi xâu dài ≤ ${LIMIT}. Xâu con đối xứng dài nhất: "${sub}"; dãy con đối xứng dài nhất dài ${len}.`,
    };
    return `${sub}\n${len}`;
  }
  let last: E11State | null = null;
  let counters: Step<E11State>['counters'] = {};
  const gen = palin(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const [sub, len, f] = it.value;
  const get = (a: number, b: number) => (a > b ? 0 : (f[a][b] as number));
  // truy vết một dãy con đối xứng dài nhất
  const path: [number, number][] = [];
  let left = '';
  let mid = '';
  let a = 0;
  let b = n - 1;
  while (a <= b) {
    path.push([a, b]);
    if (a === b) {
      mid = s[a];
      break;
    }
    if (s[a] === s[b]) {
      left += s[a];
      a++;
      b--;
    } else if (get(a + 1, b) >= get(a, b - 1)) a++;
    else b--;
  }
  const lps = left + mid + [...left].reverse().join('');
  const st = last as E11State;
  const marks: Mark[] = path.map(([x, y]) => ({ target: `f:${x},${y}`, role: 'ket-qua' as const }));
  marks.push({ target: `p:${st.bestL},${st.bestL + st.bestLen - 1}`, role: 'ket-qua' });
  yield {
    anchor: 'in-kq',
    state: { ...st, l: -1, r: -1, path, lps },
    marks,
    vars: { 'xâu con': sub, 'dãy con dài': len },
    counters,
    message: `In "${sub}" (ô ★ ở bảng pal) và f[1][${n}] = ${len}. Truy vết bảng f cho một dãy con: "${lps}".`,
  };
  return `${sub}\n${len}`;
}

export const presetsE11: Preset[] = [
  { label: 'babad', kind: 'thuong', text: 'babad' },
  { label: 'character', kind: 'thuong', text: 'character' },
  { label: 'Một ký tự', kind: 'bien', text: 'x' },
  { label: 'Toàn chữ a', kind: 'bien', text: 'aaaaaa' },
  { label: 'Không lặp', kind: 'xau-nhat', text: 'abcdefg' },
];

export const coreE11: SimCore<E11Input, E11State> = {
  inputHelp: 'Một xâu chữ cái thường, dài 1..2000. Bảng được vẽ khi xâu dài ≤ 10.',
  parse: parseE11,
  presets: presetsE11,
  random: () => Array.from({ length: randInt(6, 9) }, () => 'abc'[randInt(0, 2)]).join(''),
  trace: traceE11,
};

/** Giải trọn bài DOIXUNG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE11(text);
  if (!p.ok) throw new Error(p.error);
  const [sub, len] = runToEnd(palin(p.value, false));
  return `${sub}\n${len}\n`;
}
