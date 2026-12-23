// E9: (1) đếm cách trả S, mệnh giá không giới hạn (mệnh giá ở vòng ngoài); (2) tổng tập con bằng bitset dịch và OR.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

const MOD = 1000000007;

export interface E9Input {
  S: number;
  a: number[];
}

export interface E9State {
  S: number;
  a: number[];
  cnt: number[];
  phase: 'dem' | 'dich' | 'xong';
  coin: number;
  j: number;
  from: number;
  before: boolean[];
  shifted: boolean[];
  can: boolean[];
}

export type E9Mode = 'to-hop' | 'thu-tu';

const DUMMY = { anchor: '', state: null as unknown as E9State, marks: [], vars: {}, counters: {}, message: '' } as Step<E9State>;

export function parseE9(text: string): ParseResult<E9Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n và S.' };
  const nums = tok.map(Number);
  const bad = tok.findIndex((t, k) => !/^\d+$/.test(t) || !Number.isSafeInteger(nums[k]));
  if (bad >= 0) return { ok: false, error: `"${tok[bad]}" không phải số nguyên không âm.` };
  const [n, S] = nums;
  if (n < 1 || n > 100) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 100.` };
  if (S < 1 || S > 50000) return { ok: false, error: `S = ${S}: đề cho 1 ≤ S ≤ 50000.` };
  if (tok.length !== 2 + n) return { ok: false, error: `Cần đúng ${n} mệnh giá ở dòng hai, đang có ${tok.length - 2}.` };
  const a = nums.slice(2);
  const big = a.findIndex((x) => x < 1 || x > 10000);
  if (big >= 0) return { ok: false, error: `a${big + 1} = ${a[big]}: đề cho 1 ≤ a_i ≤ 10000.` };
  return { ok: true, value: { S, a } };
}

function* solveGen(input: E9Input, mode: E9Mode, record: boolean): Generator<Step<E9State>, [number, number], void> {
  const { S, a } = input;
  const total = a.reduce((x, y) => x + y, 0);
  const cnt = new Array<number>(S + 1).fill(0);
  cnt[0] = 1;
  let phase: E9State['phase'] = 'dem';
  let coin = -1;
  let j = -1;
  let from = -1;
  let before: boolean[] = [];
  let shifted: boolean[] = [];
  let can: boolean[] = [];
  let asg = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E9State>> = {}): Step<E9State> =>
    record
      ? {
          anchor,
          state: { S, a, cnt: [...cnt], phase, coin, j, from, before, shifted, can: [...can] },
          marks,
          vars: phase === 'dem' ? { 'mệnh giá': coin >= 0 ? a[coin] : '', j: j >= 0 ? j : '', 'cnt[j]': j >= 0 ? cnt[j] : '' } : { 'mệnh giá': coin >= 0 ? a[coin] : '' },
          counters: { assign: asg },
          message,
          ...extra,
        }
      : DUMMY;

  const step = function* (k: number, jj: number): Generator<Step<E9State>, void, void> {
    coin = k;
    j = jj;
    from = jj - a[k];
    const old = cnt[j];
    const add = cnt[from];
    const extra: Partial<Step<E9State>> = {};
    const val = (old + add) % MOD;
    if (record && !asked && old > 0 && add > 0 && val < 1000) {
      asked = true;
      extra.ask = {
        prompt: `Mệnh giá ${a[k]}. cnt[${j}] đang là ${old}, cnt[${from}] = ${add}. cnt[${j}] mới = ?`,
        ...choices(val, [old, add, old + 2 * add].filter((y) => y !== val)),
        explain: `Cách trả ${j} cũ (chưa dùng ${a[k]}) cộng cách trả ${from} rồi thêm một tờ ${a[k]}: ${old} + ${add} = ${val}.`,
      };
    }
    cnt[j] = val;
    asg++;
    if (record)
      yield mk(
        'dem',
        `cnt[${j}] += cnt[${from}]: ${old} + ${add} = ${cnt[j]}. Mỗi cách trả ${from} thêm một tờ ${a[k]} thành một cách trả ${j}.`,
        [{ target: `c:${j}`, role: 'dang-xet' }, { target: `c:${from}`, role: 'so-sanh' }],
        extra,
      );
  };

  if (mode === 'to-hop') {
    for (let k = 0; k < a.length; k++) for (let jj = a[k]; jj <= S; jj++) yield* step(k, jj);
  } else {
    for (let jj = 1; jj <= S; jj++) for (let k = 0; k < a.length; k++) if (jj >= a[k]) yield* step(k, jj);
  }
  const ways = cnt[S];

  phase = 'dich';
  j = -1;
  from = -1;
  if (record) {
    can = new Array<boolean>(total + 1).fill(false);
    can[0] = true;
  }
  // bitset dạng mảng byte, cập nhật từ phải sang trái để mỗi tờ dùng một lần
  const bits = new Uint8Array(total + 1);
  bits[0] = 1;
  let reach = 0;
  for (let k = 0; k < a.length; k++) {
    coin = k;
    const x = a[k];
    for (let t = reach; t >= 0; t--) if (bits[t]) bits[t + x] = 1;
    reach += x;
    if (record) {
      before = can;
      shifted = new Array<boolean>(total + 1).fill(false);
      for (let t = 0; t + x <= total; t++) shifted[t + x] = before[t];
      can = before.map((b, t) => b || shifted[t]);
      const fresh = can.map((b, t) => (b && !before[t] ? t : -1)).filter((t) => t >= 0);
      yield mk('dich', `can |= can << ${x}: mọi tổng t đã có sinh thêm tổng t + ${x}. Bit mới bật: ${fresh.length ? fresh.join(', ') : 'không có'}.`, fresh.map((t) => ({ target: `b:${t}`, role: 'dang-xet' as const })));
    }
  }
  let sums = 0;
  for (let t = 1; t <= total; t++) sums += bits[t];
  phase = 'xong';
  coin = -1;
  return [ways, sums];
}

export const LIMIT_S = 20;
export const LIMIT_SUM = 40;

export function* traceE9(input: E9Input, opts: Record<string, string> = {}): Generator<Step<E9State>, string, void> {
  const mode = (opts.mode as E9Mode) ?? 'to-hop';
  const right = runToEnd(solveGen(input, 'to-hop', false))[0];
  const total = input.a.reduce((x, y) => x + y, 0);
  if (input.S > LIMIT_S || total > LIMIT_SUM || input.a.length > 8) {
    const [w, s] = runToEnd(solveGen(input, mode, false));
    yield {
      anchor: 'in-kq',
      state: { S: 0, a: [], cnt: [], phase: 'xong', coin: -1, j: -1, from: -1, before: [], shifted: [], can: [] },
      marks: [],
      vars: { 'số cách': w, 'số tổng': s },
      counters: {},
      message: `Vẽ từng bước khi S ≤ ${LIMIT_S}, tổng mệnh giá ≤ ${LIMIT_SUM} và n ≤ 8. Kết quả: ${w}${w !== right ? ` (đúng phải là ${right})` : ''} và ${s}.`,
    };
    return `${w}\n${s}`;
  }
  let last: E9State | null = null;
  let counters: Step<E9State>['counters'] = {};
  const gen = solveGen(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const [w, s] = it.value;
  const st = last as E9State;
  const marks: Mark[] = [{ target: `c:${input.S}`, role: w === right ? 'ket-qua' : 'loai' }];
  st.can.forEach((b, t) => {
    if (b && t > 0) marks.push({ target: `b:${t}`, role: 'ket-qua' });
  });
  yield {
    anchor: 'in-kq',
    state: { ...st, phase: 'xong', coin: -1, j: -1, from: -1 },
    marks,
    vars: { 'số cách': w, 'số tổng': s },
    counters,
    message:
      w === right
        ? `In cnt[${input.S}] = ${w} và số bit bật (trừ bit 0) = ${s}.`
        : `In ${w}, nhưng đáp án đúng là ${right}: đặt j ở vòng ngoài thì 1 + 2 và 2 + 1 bị đếm là hai cách. Số tổng: ${s}.`,
  };
  return `${w}\n${s}`;
}

export const presetsE9: Preset[] = [
  { label: '1, 2, 5 và S = 5', kind: 'thuong', text: '3 5\n1 2 5', options: { mode: 'to-hop' } },
  { label: 'Đếm cả thứ tự', kind: 'xau-nhat', text: '2 4\n1 2', options: { mode: 'thu-tu' } },
  { label: 'Không trả được', kind: 'bien', text: '2 7\n2 4', options: { mode: 'to-hop' } },
  { label: 'Trùng mệnh giá', kind: 'bien', text: '3 6\n3 3 3', options: { mode: 'to-hop' } },
  { label: 'Bốn tờ', kind: 'thuong', text: '4 12\n2 3 5 7', options: { mode: 'to-hop' } },
];

export const coreE9: SimCore<E9Input, E9State> = {
  inputHelp: 'Dòng đầu n S; dòng hai n mệnh giá. Vẽ từng bước khi S ≤ 20, tổng mệnh giá ≤ 40, n ≤ 8.',
  parse: parseE9,
  presets: presetsE9,
  options: [
    {
      id: 'mode',
      label: 'Vòng ngoài',
      choices: [
        { value: 'to-hop', label: 'Mệnh giá' },
        { value: 'thu-tu', label: 'j (sai)' },
      ],
    },
  ],
  random: () => {
    const n = randInt(2, 4);
    const a = Array.from({ length: n }, () => randInt(1, 8));
    return `${n} ${randInt(6, 16)}\n${a.join(' ')}`;
  },
  trace: traceE9,
};

/** Giải trọn bài DOITIEN2 bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseE9(text);
  if (!p.ok) throw new Error(p.error);
  const [w, s] = runToEnd(solveGen(p.value, 'to-hop', false));
  return `${w}\n${s}\n`;
}
