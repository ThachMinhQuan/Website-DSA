// E6: khoảng cách chỉnh sửa. Bảng dp với biên 0..n, 0..m; mỗi ô lấy ô chéo (giống) hoặc 1 + min ba ô.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E6Input {
  s: string;
  t: string;
}

export interface E6State {
  s: string;
  t: string;
  dp: (number | null)[][];
  cur: [number, number] | null;
  src: [number, number] | null;
  path: [number, number][];
  ops: string[];
}

const DUMMY = { anchor: '', state: null as unknown as E6State, marks: [], vars: {}, counters: {}, message: '' } as Step<E6State>;

export function parseE6(text: string): ParseResult<E6Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length !== 2) return { ok: false, error: 'Cần đúng hai xâu, mỗi xâu một dòng (không chứa dấu cách).' };
  const [s, t] = tok;
  if (s.length > 2000 || t.length > 2000) return { ok: false, error: `Độ dài ${s.length}, ${t.length}: đề cho mỗi xâu dài 1..2000.` };
  if (!/^[A-Za-z0-9]+$/.test(s + t)) return { ok: false, error: 'Xâu chỉ gồm chữ cái và chữ số.' };
  return { ok: true, value: { s, t } };
}

function* edit(input: E6Input, record: boolean): Generator<Step<E6State>, number, void> {
  const { s, t } = input;
  const n = s.length;
  const m = t.length;
  const dp: (number | null)[][] = Array.from({ length: n + 1 }, () => new Array<number | null>(m + 1).fill(null));
  let cur: [number, number] | null = null;
  let src: [number, number] | null = null;
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E6State>> = {}): Step<E6State> =>
    record
      ? {
          anchor,
          state: { s, t, dp: dp.map((r) => [...r]), cur, src, path: [], ops: [] },
          marks,
          vars: { 'ô': cur ? `(${cur[0]}, ${cur[1]})` : '', dp: cur ? (dp[cur[0]][cur[1]] ?? '') : '' },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  for (let i = 0; i <= n; i++) dp[i][0] = i;
  for (let j = 0; j <= m; j++) dp[0][j] = j;
  if (record) yield mk('co-so', `Biên: biến ${'i'} ký tự đầu của s thành xâu rỗng cần i phép xóa (cột 0); biến xâu rỗng thành j ký tự đầu của t cần j phép chèn (hàng 0).`, []);
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++) {
      cur = [i, j];
      if (s[i - 1] === t[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
        src = [i - 1, j - 1];
        if (record) yield mk('giong', `'${s[i - 1]}' = '${t[j - 1]}': giữ nguyên ký tự này, dp = ô chéo = ${dp[i][j]}.`, [{ target: `d:${i},${j}`, role: 'dang-xet' }, { target: `d:${i - 1},${j - 1}`, role: 'so-sanh' }]);
      } else {
        const del = dp[i - 1][j] as number;
        const ins = dp[i][j - 1] as number;
        const rep = dp[i - 1][j - 1] as number;
        cmp += 2;
        const best = Math.min(del, ins, rep);
        dp[i][j] = 1 + best;
        src = rep === best ? [i - 1, j - 1] : del === best ? [i - 1, j] : [i, j - 1];
        if (record) {
          const extra: Partial<Step<E6State>> = {};
          if (!asked && i >= 2 && j >= 2) {
            asked = true;
            extra.ask = {
              prompt: `'${s[i - 1]}' ≠ '${t[j - 1]}'. Ô trên = ${del}, ô trái = ${ins}, ô chéo = ${rep}. dp[${i}][${j}] = ?`,
              ...choices(1 + best, [best, 1 + Math.max(del, ins, rep), rep].filter((x) => x !== 1 + best)),
              explain: `1 + min(${del}, ${ins}, ${rep}) = ${1 + best}.`,
            };
          }
          const how = src[0] === i - 1 && src[1] === j - 1 ? `thay '${s[i - 1]}' bằng '${t[j - 1]}'` : src[1] === j ? `xóa '${s[i - 1]}'` : `chèn '${t[j - 1]}'`;
          yield mk(
            'sua',
            `'${s[i - 1]}' ≠ '${t[j - 1]}': 1 + min(xóa ${del}, chèn ${ins}, thay ${rep}) = ${dp[i][j]} (tốt nhất: ${how}).`,
            [
              { target: `d:${i},${j}`, role: 'dang-xet' },
              { target: `d:${i - 1},${j}`, role: 'so-sanh' },
              { target: `d:${i},${j - 1}`, role: 'so-sanh' },
              { target: `d:${i - 1},${j - 1}`, role: 'so-sanh' },
            ],
            extra,
          );
        }
      }
    }
  return dp[n][m] as number;
}

/** Truy vết một dãy phép sửa tối ưu (ưu tiên giữ/thay, rồi xóa, rồi chèn). */
function traceOps(s: string, t: string, dp: number[][]): { path: [number, number][]; ops: string[] } {
  let i = s.length;
  let j = t.length;
  const path: [number, number][] = [[i, j]];
  const ops: string[] = [];
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && s[i - 1] === t[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
      ops.push(`giữ '${s[i - 1]}'`);
      i--;
      j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      ops.push(`thay '${s[i - 1]}'→'${t[j - 1]}'`);
      i--;
      j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      ops.push(`xóa '${s[i - 1]}'`);
      i--;
    } else {
      ops.push(`chèn '${t[j - 1]}'`);
      j--;
    }
    path.push([i, j]);
  }
  ops.reverse();
  return { path, ops };
}

export const LIMIT = 10;

export function* traceE6(input: E6Input): Generator<Step<E6State>, string, void> {
  if (input.s.length > LIMIT || input.t.length > LIMIT) {
    const res = runToEnd(edit(input, false));
    yield {
      anchor: 'in-kq',
      state: { s: '', t: '', dp: [], cur: null, src: null, path: [], ops: [] },
      marks: [],
      vars: { 'khoảng cách': res },
      counters: {},
      message: `Bảng được vẽ khi hai xâu dài ≤ ${LIMIT}. Khoảng cách chỉnh sửa: ${res}.`,
    };
    return String(res);
  }
  let last: E6State | null = null;
  let counters: Step<E6State>['counters'] = {};
  const gen = edit(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E6State;
  const { path, ops } = traceOps(input.s, input.t, st.dp as number[][]);
  const real = ops.filter((o) => !o.startsWith('giữ'));
  yield {
    anchor: 'in-kq',
    state: { ...st, cur: null, src: null, path, ops },
    marks: path.map(([a, b]) => ({ target: `d:${a},${b}`, role: 'ket-qua' as const })),
    vars: { 'khoảng cách': res },
    counters,
    message: `In ${res}. Một cách sửa (truy vết từ góc dưới phải): ${real.length ? real.join(', ') : 'không cần sửa gì'}.`,
  };
  return String(res);
}

export const presetsE6: Preset[] = [
  { label: 'kitten → sitting', kind: 'thuong', text: 'kitten\nsitting' },
  { label: 'Giống hệt', kind: 'bien', text: 'abc\nabc' },
  { label: 'Một ký tự', kind: 'bien', text: 'a\nb' },
  { label: 'Chèn hết', kind: 'bien', text: 'x\nxyzw' },
  { label: 'Đảo ngược', kind: 'xau-nhat', text: 'abcdef\nfedcba' },
];

export const coreE6: SimCore<E6Input, E6State> = {
  inputHelp: 'Hai dòng: xâu s rồi xâu t (chữ cái, chữ số; dài 1..2000). Bảng vẽ khi cả hai xâu dài ≤ 10.',
  parse: parseE6,
  presets: presetsE6,
  random: () => {
    const g = (k: number) => Array.from({ length: k }, () => 'abcd'[randInt(0, 3)]).join('');
    return `${g(randInt(4, 7))}\n${g(randInt(4, 7))}`;
  },
  trace: traceE6,
};

/** Giải trọn bài SUAXAU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE6(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(edit(p.value, false))}\n`;
}
