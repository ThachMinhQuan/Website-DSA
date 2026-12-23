// E5: LCS. Lấp bảng dp (n+1)×(m+1), mỗi ô từ ô chéo (khớp) hoặc max(trên, trái); truy vết từ góc dưới phải.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E5Input {
  s: string;
  t: string;
}

export interface E5State {
  s: string;
  t: string;
  dp: (number | null)[][];
  cur: [number, number] | null;
  src: [number, number][]; // ô nguồn của ô đang xét
  path: [number, number][];
  picked: [number, number][]; // các ô chéo đã lấy ký tự khi truy vết
  res: string;
}

const DUMMY = { anchor: '', state: null as unknown as E5State, marks: [], vars: {}, counters: {}, message: '' } as Step<E5State>;

export function parseE5(text: string): ParseResult<E5Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length !== 2) return { ok: false, error: 'Cần đúng hai xâu, mỗi xâu một dòng (không chứa dấu cách).' };
  const [s, t] = tok;
  if (s.length > 2000 || t.length > 2000) return { ok: false, error: `Độ dài ${s.length}, ${t.length}: đề cho mỗi xâu dài 1..2000.` };
  if (!/^[A-Za-z0-9]+$/.test(s + t)) return { ok: false, error: 'Xâu chỉ gồm chữ cái và chữ số.' };
  return { ok: true, value: { s, t } };
}

function* lcs(input: E5Input, record: boolean): Generator<Step<E5State>, string, void> {
  const { s, t } = input;
  const n = s.length;
  const m = t.length;
  const dp: (number | null)[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 || j === 0 ? 0 : null)));
  let cur: [number, number] | null = null;
  let src: [number, number][] = [];
  const path: [number, number][] = [];
  const picked: [number, number][] = [];
  let res = '';
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E5State>> = {}): Step<E5State> =>
    record
      ? {
          anchor,
          state: { s, t, dp: dp.map((r) => [...r]), cur, src: [...src], path: [...path], picked: [...picked], res },
          marks,
          vars: { 'ô': cur ? `(${cur[0]}, ${cur[1]})` : '', dp: cur ? (dp[cur[0]][cur[1]] ?? '') : '', 'đã lấy': res ? [...res].reverse().join('') : '' },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++) {
      cmp++;
      cur = [i, j];
      if (s[i - 1] === t[j - 1]) {
        dp[i][j] = (dp[i - 1][j - 1] as number) + 1;
        src = [[i - 1, j - 1]];
        if (record) {
          const extra: Partial<Step<E5State>> = {};
          if (!asked && (dp[i - 1][j - 1] as number) > 0) {
            asked = true;
            const v = dp[i][j] as number;
            extra.ask = {
              prompt: `s[${i}] = t[${j}] = '${s[i - 1]}'. Ô chéo trên trái có dp = ${dp[i - 1][j - 1]}. dp[${i}][${j}] = ?`,
              ...choices(v, [v - 1, Math.max(dp[i - 1][j] as number, dp[i][j - 1] as number), v + 1].filter((x) => x !== v && x >= 0)),
              explain: `Ký tự khớp: lấy LCS của hai tiền tố ngắn hơn rồi thêm '${s[i - 1]}': ${dp[i - 1][j - 1]} + 1 = ${v}.`,
            };
          }
          yield mk('khop', `s[${i}] = t[${j}] = '${s[i - 1]}': dp = dp[${i - 1}][${j - 1}] + 1 = ${dp[i][j]}.`, [{ target: `d:${i},${j}`, role: 'dang-xet' }, { target: `d:${i - 1},${j - 1}`, role: 'so-sanh' }], extra);
        }
      } else {
        const up = dp[i - 1][j] as number;
        const left = dp[i][j - 1] as number;
        dp[i][j] = Math.max(up, left);
        src = [up >= left ? [i - 1, j] : [i, j - 1]];
        if (record)
          yield mk('khong-khop', `'${s[i - 1]}' ≠ '${t[j - 1]}': bỏ một trong hai ký tự cuối. dp = max(trên ${up}, trái ${left}) = ${dp[i][j]}.`, [
            { target: `d:${i},${j}`, role: 'dang-xet' },
            { target: `d:${i - 1},${j}`, role: 'so-sanh' },
            { target: `d:${i},${j - 1}`, role: 'so-sanh' },
          ]);
      }
    }
  cur = null;
  src = [];
  let i = n;
  let j = m;
  path.push([i, j]);
  while (i > 0 && j > 0) {
    let msg: string;
    if (s[i - 1] === t[j - 1]) {
      res += s[i - 1];
      picked.push([i, j]);
      msg = `Ô (${i}, ${j}): '${s[i - 1]}' khớp, lấy ký tự này và đi chéo lên (${i - 1}, ${j - 1}).`;
      i--;
      j--;
    } else if ((dp[i - 1][j] as number) >= (dp[i][j - 1] as number)) {
      msg = `Ô (${i}, ${j}): không khớp, ô trên (${dp[i - 1][j]}) ≥ ô trái (${dp[i][j - 1]}): đi lên.`;
      i--;
    } else {
      msg = `Ô (${i}, ${j}): không khớp, ô trái (${dp[i][j - 1]}) lớn hơn: đi sang trái.`;
      j--;
    }
    path.push([i, j]);
    if (record) yield mk('truy-vet', msg, picked.map(([a, b]) => ({ target: `d:${a},${b}`, role: 'ket-qua' as const })));
  }
  return `${dp[n][m]}\n${[...res].reverse().join('')}`;
}

export const LIMIT = 10;

export function* traceE5(input: E5Input): Generator<Step<E5State>, string, void> {
  if (input.s.length > LIMIT || input.t.length > LIMIT) {
    const res = runToEnd(lcs(input, false));
    const [len, z] = res.split('\n');
    yield {
      anchor: 'in-kq',
      state: { s: '', t: '', dp: [], cur: null, src: [], path: [], picked: [], res: z },
      marks: [],
      vars: { 'độ dài': len },
      counters: {},
      message: `Bảng được vẽ khi hai xâu dài ≤ ${LIMIT}. LCS dài ${len}${z.length <= 60 ? `: ${z || '(rỗng)'}` : ''}.`,
    };
    return res;
  }
  let last: E5State | null = null;
  let counters: Step<E5State>['counters'] = {};
  const gen = lcs(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E5State;
  const [len, z] = res.split('\n');
  yield {
    anchor: 'in-kq',
    state: { ...st, cur: null },
    marks: st.picked.map(([a, b]) => ({ target: `d:${a},${b}`, role: 'ket-qua' as const })),
    vars: { 'độ dài': len, LCS: z || '(rỗng)' },
    counters,
    message: `In ${len} và "${z}". Các ô ★ là chỗ lấy ký tự; đọc từ trên trái xuống dưới phải.`,
  };
  return res;
}

export const presetsE5: Preset[] = [
  { label: 'ABCBDAB, BDCABA', kind: 'thuong', text: 'ABCBDAB\nBDCABA' },
  { label: 'Không chung', kind: 'bien', text: 'abc\nxyz' },
  { label: 'Giống hệt', kind: 'bien', text: 'hello\nhello' },
  { label: 'Một ký tự', kind: 'bien', text: 'a\nbab' },
  { label: 'ADN', kind: 'thuong', text: 'GATTACA\nTAGACCA' },
];

export const coreE5: SimCore<E5Input, E5State> = {
  inputHelp: 'Hai dòng, mỗi dòng một xâu (chữ cái, chữ số; dài 1..2000). Bảng vẽ khi cả hai xâu dài ≤ 10.',
  parse: parseE5,
  presets: presetsE5,
  random: () => {
    const g = (k: number) => Array.from({ length: k }, () => 'ABCD'[randInt(0, 3)]).join('');
    return `${g(randInt(5, 8))}\n${g(randInt(5, 8))}`;
  },
  trace: traceE5,
};

/** Giải trọn bài LCS bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE5(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(lcs(p.value, false))}\n`;
}
