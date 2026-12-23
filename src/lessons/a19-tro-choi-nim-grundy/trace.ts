// A19: hai pha. Pha 1 (khi k > 0): tính Grundy g[0..max a] của một đống, mỗi ô là mex của các ô
// đi tới được (x − s với s thuộc S). Pha 2: XOR Grundy của các đống, kết luận thắng thua và chỉ ra nước thắng.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface A19Input {
  S: number[];
  heaps: number[];
}

export interface A19State {
  S: number[];
  heaps: number[];
  /** Grundy của đống x viên, null là chưa tính; rỗng khi k = 0 (Nim thường) */
  g: (number | null)[];
  cur: number;
  /** các trạng thái x − s đi tới được từ cur */
  targets: number[];
  reach: number[] | null;
  mex: number | null;
  /** số heap đã XOR xong */
  xored: number;
  X: number;
  move: string | null;
  done: boolean;
}

const DUMMY = { anchor: '', state: null as unknown as A19State, marks: [], vars: {}, counters: {}, message: '' } as Step<A19State>;

const MAX_SG = 40;
const MAX_NIM = 65535;

export function parseA19(text: string): ParseResult<A19Input> {
  const lines = text.split('\n').map((l) => l.trim()).filter((l) => l !== '');
  if (lines.length !== 2) return { ok: false, error: `Cần đúng 2 dòng (dòng 1: k và tập S; dòng 2: các đống), đang có ${lines.length} dòng.` };
  const nums: number[][] = [];
  for (const [i, l] of lines.entries()) {
    const t = l.split(/\s+/);
    const bad = t.find((v) => !/^\d+$/.test(v));
    if (bad !== undefined) return { ok: false, error: `Dòng ${i + 1}: "${bad}" không phải số nguyên không âm.` };
    nums.push(t.map(Number));
  }
  const [k, ...S] = nums[0];
  if (k > 10) return { ok: false, error: `k = ${k}: cần 0 ≤ k ≤ 10.` };
  if (S.length !== k) return { ok: false, error: `Dòng 1: k = ${k} nhưng có ${S.length} số trong tập S.` };
  const bs = S.find((s) => s < 1 || s > MAX_SG);
  if (bs !== undefined) return { ok: false, error: `s = ${bs}: mô phỏng nhận 1 ≤ s ≤ ${MAX_SG}.` };
  if (new Set(S).size !== k) return { ok: false, error: `Các số trong tập S phải khác nhau.` };
  const heaps = nums[1];
  if (heaps.length > 8) return { ok: false, error: `Có ${heaps.length} đống: mô phỏng nhận tối đa 8 đống.` };
  const lim = k > 0 ? MAX_SG : MAX_NIM;
  const ba = heaps.find((a) => a > lim);
  if (ba !== undefined) return { ok: false, error: `Đống ${ba} viên: mô phỏng nhận tối đa ${lim} viên mỗi đống${k > 0 ? ' khi k > 0' : ' với Nim thường'}.` };
  return { ok: true, value: { S: [...S].sort((a, b) => a - b), heaps } };
}

function mexOf(vals: Iterable<number>): number {
  const set = new Set(vals);
  let m = 0;
  while (set.has(m)) m++;
  return m;
}

/** Pha 1: bảng Grundy g[0..M] cho tập nước đi S. */
function* grundyGen(st: A19State, S: number[], M: number, record: boolean, cnt: { compare: number }): Generator<Step<A19State>, number[], void> {
  const g: number[] = new Array(M + 1).fill(0);
  const mk = (anchor: string, message: string, extra: Partial<Step<A19State>> = {}): Step<A19State> =>
    record
      ? {
          anchor,
          state: { ...st, g: [...st.g], targets: [...st.targets], reach: st.reach && [...st.reach] },
          marks: [],
          vars: { x: st.cur, 'đi tới': st.targets.length ? st.targets.join(', ') : '–', 'Grundy đi tới': st.reach ? `{${st.reach.join(', ')}}` : '–', mex: st.mex ?? '–' },
          counters: cnt,
          message,
          ...extra,
        }
      : DUMMY;
  for (let x = 0; x <= M; x++) {
    st.cur = x;
    st.targets = S.filter((s) => s <= x).map((s) => x - s);
    st.reach = null;
    st.mex = null;
    if (record)
      yield mk(
        'g-dinh',
        st.targets.length ? `Đống ${x} viên: bốc ${S.filter((s) => s <= x).join(' hoặc ')} viên, đi tới các đống ${st.targets.join(', ')} viên.` : `Đống ${x} viên: không bốc được (mọi s > ${x}). Người phải đi bị thua.`,
      );
    const reach = [...new Set(st.targets.map((t) => g[t]))].sort((a, b) => a - b);
    cnt.compare += st.targets.length;
    st.reach = reach;
    if (record) yield mk('g-ke', reach.length ? `Grundy các trạng thái đi tới: {${reach.join(', ')}}.` : `Không có trạng thái nào đi tới: tập rỗng.`);
    const m = mexOf(reach);
    st.mex = m;
    if (record)
      yield mk('g-mex', `mex{${reach.join(', ')}} = ${m}: số tự nhiên nhỏ nhất không có trong tập.`, {
        ask: { prompt: `mex của {${reach.join(', ')}} bằng bao nhiêu?`, ...choices(m, [m + 1, m + 2, m > 0 ? m - 1 : m + 3]), explain: 'mex = minimum excludant: số tự nhiên nhỏ nhất không thuộc tập.' },
      });
    g[x] = m;
    if (record) st.g[x] = m;
    if (record) yield mk('g-gan', m === 0 ? `g[${x}] = 0: đống ${x} viên là thế THUA cho người phải đi (mọi nước đều dẫn tới thế thắng của đối thủ).` : `g[${x}] = ${m} > 0: thế THẮNG, vì có nước đi tới một thế có Grundy 0.`);
  }
  st.cur = -1;
  st.targets = [];
  st.reach = null;
  st.mex = null;
  return g;
}

/** Pha 2: XOR Grundy của các đống. g rỗng nghĩa là Nim thường (Grundy của đống a là a). */
function* xorGen(st: A19State, S: number[], g: number[], heaps: number[], record: boolean, cnt: { compare: number }): Generator<Step<A19State>, number, void> {
  const gv = (a: number) => (S.length > 0 ? g[a] : a);
  const mk = (anchor: string, i: number, message: string, extra: Partial<Step<A19State>> = {}): Step<A19State> =>
    record
      ? {
          anchor,
          state: { ...st, g: [...st.g] },
          marks: [],
          vars: { 'đống': i >= 0 ? `${i + 1}: ${heaps[i]} viên` : '–', 'Grundy đống': i >= 0 ? gv(heaps[i]) : '–', X: st.X },
          counters: cnt,
          message,
          ...extra,
        }
      : DUMMY;
  let X = 0;
  for (let i = 0; i < heaps.length; i++) {
    const before = X;
    X ^= gv(heaps[i]);
    st.X = X;
    st.xored = i + 1;
    if (record) {
      const b = gv(heaps[i]);
      const wrong = [before + b, before | b, before & b, X + 1, X + 2].filter((v, j, arr) => v !== X && arr.indexOf(v) === j).slice(0, 3);
      yield mk('xor', i, `X = ${before} xor ${b} = ${X}.`, {
        ask: { prompt: `${before} xor ${b} = ?`, ...choices(X, wrong), explain: 'XOR từng bit: bit kết quả bằng 1 khi đúng một trong hai số có bit 1 (bài A12).' },
      });
    }
  }
  if (record) {
    st.move = X === 0 ? null : winningMove(S, g, heaps, X);
    st.done = true;
    yield mk(
      'in-kq',
      -1,
      X === 0 ? `X = 0: người đi trước (An) thua nếu Bình chơi đúng. In "BINH 0".` : `X = ${X} ≠ 0: An thắng, in "AN ${X}". Một nước thắng: ${st.move}.`,
    );
  }
  return X;
}

function winningMove(S: number[], g: number[], heaps: number[], X: number): string {
  for (let i = 0; i < heaps.length; i++) {
    const a = heaps[i];
    if (S.length === 0) {
      const to = a ^ X;
      if (to < a) return `bốc ${a - to} viên ở đống ${i + 1} (còn ${to}), XOR trở về 0`;
    } else {
      const want = g[a] ^ X;
      for (const s of S) if (s <= a && g[a - s] === want) return `bốc ${s} viên ở đống ${i + 1} (còn ${a - s}, Grundy ${want}), XOR trở về 0`;
    }
  }
  return '–';
}

export function* traceA19(input: A19Input): Generator<Step<A19State>, string, void> {
  const { S, heaps } = input;
  const M = Math.max(0, ...heaps);
  const st: A19State = { S, heaps, g: S.length ? new Array(M + 1).fill(null) : [], cur: -1, targets: [], reach: null, mex: null, xored: 0, X: 0, move: null, done: false };
  const cnt = { compare: 0 };
  const g = S.length ? yield* grundyGen(st, S, M, true, cnt) : [];
  const X = yield* xorGen(st, S, g, heaps, true, cnt);
  return X ? `AN ${X}` : 'BINH 0';
}

export const presetsA19: Preset[] = [
  { label: 'Nim 3, 4, 5', kind: 'thuong', text: '0\n3 4 5' },
  { label: 'Bốc 1 đến 3 viên', kind: 'thuong', text: '3 1 2 3\n5 7 9' },
  { label: 'S = {1, 3, 4}', kind: 'thuong', text: '3 1 3 4\n2 5 7' },
  { label: 'Nim 1, 2, 3: thua', kind: 'bien', text: '0\n1 2 3' },
  { label: 'Không ai đi được', kind: 'bien', text: '2 2 3\n0 1 1' },
  { label: '8 đống tới 40 viên', kind: 'xau-nhat', text: '4 1 3 4 7\n40 37 33 29 25 21 18 15' },
];

export const coreA19: SimCore<A19Input, A19State> = {
  inputHelp: `Dòng 1: k rồi k số của tập S (k = 0 là Nim thường, bốc bao nhiêu cũng được).\nDòng 2: số viên của từng đống (tối đa 8 đống; mỗi đống ≤ 40 viên khi k > 0, ≤ 65535 khi k = 0).`,
  parse: parseA19,
  presets: presetsA19,
  random: () => {
    if (Math.random() < 0.3) return `0\n${Array.from({ length: randInt(2, 4) }, () => randInt(1, 15)).join(' ')}`;
    const k = randInt(1, 3);
    const S = new Set<number>();
    while (S.size < k) S.add(randInt(1, 5));
    return `${k} ${[...S].join(' ')}\n${Array.from({ length: randInt(1, 4) }, () => randInt(0, 15)).join(' ')}`;
  },
  trace: traceA19,
};

/** Giải trọn bài BOCSOI bằng chính hai generator ở trên (record = false). */
export function solve(text: string): string {
  const t = text.split(/\s+/).filter(Boolean).map(Number);
  const k = t[0];
  const S = t.slice(1, 1 + k);
  let pos = 1 + k;
  const T = t[pos++];
  const games: number[][] = [];
  for (let i = 0; i < T; i++) {
    const m = t[pos];
    games.push(t.slice(pos + 1, pos + 1 + m));
    pos += 1 + m;
  }
  const M = games.flat().reduce((a, b) => Math.max(a, b), 0);
  const st: A19State = { S, heaps: [], g: [], cur: -1, targets: [], reach: null, mex: null, xored: 0, X: 0, move: null, done: false };
  const cnt = { compare: 0 };
  const g = k > 0 ? runToEnd(grundyGen(st, S, M, false, cnt)) : [];
  return games.map((h) => runToEnd(xorGen(st, S, g, h, false, cnt))).map((X) => (X ? `AN ${X}` : 'BINH 0')).join('\n') + '\n';
}
