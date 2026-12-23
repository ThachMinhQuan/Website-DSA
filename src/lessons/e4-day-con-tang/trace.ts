// E4: LIS bằng mảng đuôi nhỏ nhất. Mỗi phần tử: tìm nhị phân vị trí k (lower_bound), rồi thêm hoặc thay.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E4Input {
  a: number[];
}

export interface E4State {
  a: number[];
  i: number;
  tails: number[];
  tailIdx: number[]; // chỉ số trong a của từng đuôi
  dp: (number | null)[]; // độ dài dãy tăng dài nhất kết thúc tại i (= k + 1)
  k: number;
}

const DUMMY = { anchor: '', state: null as unknown as E4State, marks: [], vars: {}, counters: {}, message: '' } as Step<E4State>;

export function parseE4(text: string): ParseResult<E4Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, dòng sau n số nguyên.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + n) return { ok: false, error: `Cần đúng ${n} số, đang có ${tok.length - 1}.` };
  const a = tok.slice(1).map(Number);
  const bad = a.find((x) => Math.abs(x) > 1e9);
  if (bad !== undefined) return { ok: false, error: `${bad}: đề cho |a_i| ≤ 10^9.` };
  return { ok: true, value: { a } };
}

function* lis(input: E4Input, record: boolean): Generator<Step<E4State>, number, void> {
  const a = input.a;
  const n = a.length;
  const tails: number[] = [];
  const tailIdx: number[] = [];
  const dp: (number | null)[] = new Array(n).fill(null);
  let i = -1;
  let k = -1;
  let cmp = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E4State>> = {}): Step<E4State> =>
    record
      ? {
          anchor,
          state: { a, i, tails: [...tails], tailIdx: [...tailIdx], dp: [...dp], k },
          marks,
          vars: { i: i + 1, x: i >= 0 ? a[i] : '', k: k >= 0 ? k : '', 'độ dài': tails.length },
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;
  for (i = 0; i < n; i++) {
    const x = a[i];
    let lo = 0;
    let hi = tails.length;
    const probes: number[] = [];
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      cmp++;
      probes.push(mid);
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    k = lo;
    if (record) {
      const extra: Partial<Step<E4State>> = {};
      if (!asked && k < tails.length && tails.length >= 2) {
        asked = true;
        extra.ask = {
          prompt: `tails = [${tails.join(', ')}], x = ${x}. Vị trí đầu tiên có tails[k] ≥ x là k = ?`,
          ...choices(k, [k - 1, k + 1, tails.length].filter((v) => v >= 0 && v !== k)),
          explain: `tails[${k}] = ${tails[k]} ≥ ${x}${k > 0 ? ` và tails[${k - 1}] = ${tails[k - 1]} < ${x}` : ''}.`,
        };
      }
      yield mk(
        'tim',
        probes.length
          ? `x = ${x}. Tìm nhị phân trên tails, so với ${probes.map((p) => tails[p]).join(', ')}: vị trí đầu tiên có tails[k] ≥ ${x} là k = ${k}${k === tails.length ? ' (ngoài mảng)' : ''}.`
          : `x = ${x}. tails đang rỗng: k = 0.`,
        [{ target: `a:${i}`, role: 'dang-xet' }, ...probes.map((p) => ({ target: `t:${p}`, role: 'so-sanh' as const }))],
        extra,
      );
    }
    dp[i] = k + 1;
    if (k === tails.length) {
      tails.push(x);
      tailIdx.push(i);
      if (record) yield mk('them', `${x} lớn hơn mọi đuôi: nối vào dãy dài nhất, giờ dài ${tails.length}. dp[${i + 1}] = ${k + 1}.`, [{ target: `a:${i}`, role: 'dang-xet' }, { target: `t:${k}`, role: 'ket-qua' }]);
    } else {
      const old = tails[k];
      tails[k] = x;
      tailIdx[k] = i;
      if (record)
        yield mk(
          'thay',
          `Thay tails[${k}] = ${old} bằng ${x}: vẫn có dãy tăng dài ${k + 1} nhưng đuôi nhỏ hơn, dễ nối tiếp hơn. dp[${i + 1}] = ${k + 1}.`,
          [{ target: `a:${i}`, role: 'dang-xet' }, { target: `t:${k}`, role: 'dang-xet' }],
        );
    }
  }
  i = -1;
  k = -1;
  return tails.length;
}

export const LIMIT = 20;

export function* traceE4(input: E4Input): Generator<Step<E4State>, string, void> {
  const n = input.a.length;
  if (n > LIMIT) {
    const res = runToEnd(lis(input, false));
    yield {
      anchor: 'in-kq',
      state: { a: [], i: -1, tails: [], tailIdx: [], dp: [], k: -1 },
      marks: [],
      vars: { n, 'độ dài': res },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Dãy con tăng dài nhất dài ${res}.`,
    };
    return String(res);
  }
  let last: E4State | null = null;
  let counters: Step<E4State>['counters'] = {};
  const gen = lis(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last as E4State;
  // truy một dãy tăng dài nhất bằng dp (đi ngược, mỗi lần tìm phần tử nhỏ hơn có dp đúng bằng độ dài cần)
  const seq: number[] = [];
  let need = res;
  let bound = Infinity;
  for (let j = n - 1; j >= 0 && need > 0; j--)
    if (st.dp[j] === need && st.a[j] < bound) {
      seq.push(j);
      bound = st.a[j];
      need--;
    }
  seq.reverse();
  yield {
    anchor: 'in-kq',
    state: { ...st, i: -1, k: -1 },
    marks: seq.map((j) => ({ target: `a:${j}`, role: 'ket-qua' as const })),
    vars: { 'độ dài': res },
    counters,
    message: `In ${res}. Một dãy tăng dài nhất (truy theo dp): ${seq.map((j) => st.a[j]).join(' < ')}. Lưu ý tails = [${st.tails.join(', ')}] không nhất thiết là một dãy con hợp lệ.`,
  };
  return String(res);
}

export const presetsE4: Preset[] = [
  { label: '3 1 4 1 5 9 2 6', kind: 'thuong', text: '8\n3 1 4 1 5 9 2 6' },
  { label: 'Bằng nhau', kind: 'bien', text: '5\n5 5 5 5 5' },
  { label: 'Giảm dần', kind: 'bien', text: '5\n9 7 5 3 1' },
  { label: 'Tails không là dãy', kind: 'thuong', text: '6\n2 5 3 7 1 4' },
  { label: 'Thay nhiều', kind: 'xau-nhat', text: '12\n10 9 2 5 3 7 101 18 4 8 6 12' },
];

export const coreE4: SimCore<E4Input, E4State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 2·10^5), dòng sau n số nguyên (|a_i| ≤ 10^9). Hình được vẽ khi n ≤ 20.',
  parse: parseE4,
  presets: presetsE4,
  random: () => {
    const n = randInt(8, 12);
    return `${n}\n${Array.from({ length: n }, () => randInt(1, 20)).join(' ')}`;
  },
  trace: traceE4,
};

/** Giải trọn bài LIS bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE4(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(lis(p.value, false))}\n`;
}
