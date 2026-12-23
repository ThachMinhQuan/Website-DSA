// E14: QHĐ chữ số. dem(N): đi qua chữ số của N, giữ fr[r] (tiền tố tự do) và tight (tiền tố bám chặn trên).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E14Input {
  A: bigint;
  B: bigint;
  K: number;
}

export interface E14State {
  K: number;
  /** Đang tính dem(N) cho N nào ('B' hoặc 'A − 1'). */
  which: string;
  N: string;
  pos: number;
  /** rows[p][r] = fr sau p chữ số đầu (chuỗi số), rows[p][K] = dư của tiền tố bám. */
  rows: string[][];
  demB: string;
  demA: string;
}

const DUMMY = { anchor: '', state: null as unknown as E14State, marks: [], vars: {}, counters: {}, message: '' } as Step<E14State>;
const LIMIT_B = 10n ** 18n;

export function parseE14(text: string): ParseResult<E14Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length !== 3) return { ok: false, error: 'Cần đúng ba số A B K.' };
  const bad = tok.find((t) => !/^\d+$/.test(t));
  if (bad) return { ok: false, error: `"${bad}" không phải số nguyên không âm.` };
  const A = BigInt(tok[0]);
  const B = BigInt(tok[1]);
  const K = Number(tok[2]);
  if (B > LIMIT_B) return { ok: false, error: 'B vượt 10^18.' };
  if (A > B) return { ok: false, error: `A = ${A} lớn hơn B = ${B}: đề cho 0 ≤ A ≤ B.` };
  if (K < 1 || K > 200) return { ok: false, error: `K = ${K}: đề cho 1 ≤ K ≤ 200.` };
  return { ok: true, value: { A, B, K } };
}

function* dem(N: bigint, K: number, which: string, record: boolean, ctx: { demB: string; demA: string }): Generator<Step<E14State>, bigint, void> {
  const D = N < 0n ? '' : N.toString();
  const rows: string[][] = [];
  let pos = 0;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E14State>> = {}): Step<E14State> =>
    record
      ? {
          anchor,
          state: { K, which, N: N < 0n ? String(N) : D, pos, rows: rows.map((r) => [...r]), demB: ctx.demB, demA: ctx.demA },
          marks,
          vars: { N: String(N), 'chữ số': pos < D.length ? D[pos] : '' },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  if (N < 0n) {
    if (record) yield mk('dem', `dem(${N}) = 0 vì N < 0.`, []);
    return 0n;
  }
  let fr = new Array<bigint>(K).fill(0n);
  let tight = 0;
  const snap = (f: bigint[], t: number) => [...f.map((x) => (x ? String(x) : '')), String(t)];
  rows.push(snap(fr, tight));
  for (pos = 0; pos < D.length; pos++) {
    const lim = Number(D[pos]);
    const nf = new Array<bigint>(K).fill(0n);
    rows.push(snap(nf, tight).map((x, k) => (k === K ? '' : x)));
    const cur = rows.length - 1;
    for (let r = 0; r < K; r++) {
      if (!fr[r]) continue;
      const targets = new Set<number>();
      for (let d = 0; d <= 9; d++) {
        nf[(r + d) % K] += fr[r];
        targets.add((r + d) % K);
      }
      rows[cur] = snap(nf, 0).map((x, k) => (k === K ? '' : x));
      if (record)
        yield mk(
          'tu-do',
          `${fr[r]} tiền tố tự do có dư ${r}: thêm chữ số 0..9 tùy ý, mỗi chữ số d đưa tới dư (${r} + d) mod ${K}.`,
          [{ target: `f:${cur - 1},${r}`, role: 'dang-xet' }, ...[...targets].map((t) => ({ target: `f:${cur},${t}`, role: 'so-sanh' as const }))],
        );
    }
    if (lim > 0) {
      const targets = new Set<number>();
      for (let d = 0; d < lim; d++) {
        nf[(tight + d) % K] += 1n;
        targets.add((tight + d) % K);
      }
      rows[cur] = snap(nf, 0).map((x, k) => (k === K ? '' : x));
      if (record)
        yield mk(
          'roi-chan',
          `Tiền tố bám "${D.slice(0, pos)}" (dư ${tight}) chọn chữ số d < ${lim}: số đã nhỏ hơn hẳn N, rời chặn trên. Có ${lim} cách, tới dư (${tight} + d) mod ${K}.`,
          [{ target: `f:${cur - 1},${K}`, role: 'dang-xet' }, ...[...targets].map((t) => ({ target: `f:${cur},${t}`, role: 'so-sanh' as const }))],
        );
    }
    const old = tight;
    tight = (tight + lim) % K;
    rows[cur][K] = String(tight);
    fr = nf;
    if (record)
      yield mk('bam-chan', `Tiền tố bám chọn đúng chữ số ${lim} của N, thành "${D.slice(0, pos + 1)}", dư (${old} + ${lim}) mod ${K} = ${tight}.`, [
        { target: `f:${cur - 1},${K}`, role: 'so-sanh' },
        { target: `f:${cur},${K}`, role: 'dang-xet' },
      ]);
  }
  const res = fr[0] + (tight === 0 ? 1n : 0n);
  if (record) {
    const extra: Partial<Step<E14State>> = {};
    if (which === 'B') {
      const wrong = [fr[0], fr[0] + (tight === 0 ? 0n : 1n), fr[0] + 2n].filter((x) => x !== res).map(String);
      extra.ask = {
        prompt: `Sau mọi chữ số: fr[0] = ${fr[0]}, tiền tố bám (chính là N) có dư ${tight}. dem(${N}) = ?`,
        ...choices(String(res), [...new Set(wrong)]),
        explain: `Các số tự do có dư 0 là ${fr[0]}${tight === 0 ? ', cộng thêm chính N vì dư 0' : '; N có dư khác 0 nên không cộng'}: ${res}.`,
      };
    }
    yield mk('dem', `dem(${N}) = fr[0]${tight === 0 ? ' + 1 (chính N)' : ''} = ${res}.`, [{ target: `f:${D.length},0`, role: 'ket-qua' }, { target: `f:${D.length},${K}`, role: tight === 0 ? 'ket-qua' : 'loai' }], extra);
  }
  return res;
}

function* whole(input: E14Input, record: boolean): Generator<Step<E14State>, bigint, void> {
  const ctx = { demB: '', demA: '' };
  const b = yield* dem(input.B, input.K, 'B', record, ctx);
  ctx.demB = String(b);
  const a = yield* dem(input.A - 1n, input.K, 'A − 1', record, ctx);
  ctx.demA = String(a);
  return b - a;
}

export function* traceE14(input: E14Input): Generator<Step<E14State>, string, void> {
  if (input.K > 9 || input.B >= 100000n) {
    const res = runToEnd(whole(input, false));
    yield {
      anchor: 'in-kq',
      state: { K: 0, which: '', N: '', pos: 0, rows: [], demB: '', demA: '' },
      marks: [],
      vars: { 'đáp án': String(res) },
      counters: {},
      message: `Bảng được vẽ khi K ≤ 9 và B < 100000. Đáp án: ${res}.`,
    };
    return String(res);
  }
  let last: E14State | null = null;
  const gen = whole(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const b = runToEnd(dem(input.B, input.K, 'B', false, { demB: '', demA: '' }));
  const a = runToEnd(dem(input.A - 1n, input.K, 'A − 1', false, { demB: '', demA: '' }));
  yield {
    anchor: 'in-kq',
    state: { ...(last as E14State), demB: String(b), demA: String(a) },
    marks: [],
    vars: { 'đáp án': String(res) },
    counters: {},
    message: `Đáp án = dem(${input.B}) − dem(${input.A - 1n}) = ${b} − ${a} = ${res}.`,
  };
  return String(res);
}

export const presetsE14: Preset[] = [
  { label: '10..30, K = 5', kind: 'thuong', text: '10 30 5' },
  { label: '1..100, K = 3', kind: 'thuong', text: '1 100 3' },
  { label: 'A = 0', kind: 'bien', text: '0 9 2' },
  { label: 'K = 1', kind: 'bien', text: '5 25 1' },
  { label: 'N nhiều chữ số 0', kind: 'xau-nhat', text: '1 1000 4' },
];

export const coreE14: SimCore<E14Input, E14State> = {
  inputHelp: 'Một dòng A B K (0 ≤ A ≤ B ≤ 10^18, 1 ≤ K ≤ 200). Bảng được vẽ khi K ≤ 9 và B < 100000.',
  parse: parseE14,
  presets: presetsE14,
  random: () => {
    const A = randInt(0, 200);
    return `${A} ${A + randInt(10, 400)} ${randInt(2, 7)}`;
  },
  trace: traceE14,
};

/** Giải trọn bài CHUSO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE14(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(whole(p.value, false))}\n`;
}
