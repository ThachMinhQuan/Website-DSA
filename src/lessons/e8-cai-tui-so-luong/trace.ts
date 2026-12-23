// E8: cái túi có số lượng. Loại đủ nhiều -> duyệt xuôi (không giới hạn); còn lại tách gói 1, 2, 4, ... rồi duyệt ngược.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface E8Item {
  w: number;
  v: number;
  c: number;
}

export interface E8Input {
  W: number;
  items: E8Item[];
}

export interface E8Pack {
  take: number;
  pw: number;
  pv: number;
}

export interface E8State {
  W: number;
  items: E8Item[];
  dp: number[];
  item: number;
  /** 'xuoi': không giới hạn; 'nguoc': các gói 0/1; 'sai': gói nhưng duyệt xuôi (minh họa lỗi). */
  kind: 'xuoi' | 'nguoc' | 'sai' | '';
  packs: E8Pack[];
  pack: number;
  j: number;
  from: number;
}

export type E8Mode = 'nhi-phan' | 'tung-mon' | 'sai-chieu';

const DUMMY = { anchor: '', state: null as unknown as E8State, marks: [], vars: {}, counters: {}, message: '' } as Step<E8State>;

export function parseE8(text: string): ParseResult<E8Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n và W.' };
  const nums = tok.map(Number);
  const bad = tok.findIndex((t, k) => !/^\d+$/.test(t) || !Number.isSafeInteger(nums[k]));
  if (bad >= 0) return { ok: false, error: `"${tok[bad]}" không phải số nguyên không âm.` };
  const [n, W] = nums;
  if (n < 1 || n > 50) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 50.` };
  if (W < 1 || W > 5000) return { ok: false, error: `W = ${W}: đề cho 1 ≤ W ≤ 5000.` };
  if (tok.length !== 2 + 3 * n) return { ok: false, error: `Cần ${n} dòng, mỗi dòng ba số w v c; đang có ${tok.length - 2} số sau dòng đầu.` };
  const items: E8Item[] = [];
  for (let i = 0; i < n; i++) {
    const [w, v, c] = nums.slice(2 + 3 * i, 5 + 3 * i);
    if (w < 1 || w > 5000) return { ok: false, error: `Loại ${i + 1}: w = ${w}, đề cho 1 ≤ w ≤ 5000.` };
    if (v < 1 || v > 10000) return { ok: false, error: `Loại ${i + 1}: v = ${v}, đề cho 1 ≤ v ≤ 10000.` };
    if (c < 1 || c > 1000) return { ok: false, error: `Loại ${i + 1}: c = ${c}, đề cho 1 ≤ c ≤ 1000.` };
    items.push({ w, v, c });
  }
  return { ok: true, value: { W, items } };
}

function splitPacks(it: E8Item, mode: E8Mode): E8Pack[] {
  const res: E8Pack[] = [];
  let c = it.c;
  if (mode === 'tung-mon') {
    for (let k = 0; k < c; k++) res.push({ take: 1, pw: it.w, pv: it.v });
    return res;
  }
  for (let k = 1; c > 0; k *= 2) {
    const take = Math.min(k, c);
    c -= take;
    res.push({ take, pw: take * it.w, pv: take * it.v });
  }
  return res;
}

function* knap(input: E8Input, mode: E8Mode, record: boolean): Generator<Step<E8State>, number, void> {
  const { W, items } = input;
  const dp = new Array<number>(W + 1).fill(0);
  let item = -1;
  let kind: E8State['kind'] = '';
  let packs: E8Pack[] = [];
  let pack = -1;
  let j = -1;
  let from = -1;
  let cmp = 0;
  let asg = 0;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<E8State>> = {}): Step<E8State> =>
    record
      ? {
          anchor,
          state: { W, items, dp: [...dp], item, kind, packs, pack, j, from },
          marks,
          vars: { 'loại': item + 1, j: j >= 0 ? j : '', 'dp[j]': j >= 0 ? dp[j] : '' },
          counters: { compare: cmp, assign: asg },
          message,
          ...extra,
        }
      : DUMMY;
  for (item = 0; item < items.length; item++) {
    const { w, v, c } = items[item];
    if (mode !== 'tung-mon' && c * w >= W) {
      kind = 'xuoi';
      packs = [{ take: c, pw: w, pv: v }];
      pack = 0;
      for (j = w; j <= W; j++) {
        from = j - w;
        const cand = dp[from] + v;
        const old = dp[j];
        cmp++;
        if (cand > old) {
          dp[j] = cand;
          asg++;
        }
        if (record)
          yield mk(
            'xuoi',
            `Loại ${item + 1} có ${c} món, ${c}·${w} ≥ W nên coi như không giới hạn. dp[${j}] = max(${old}, dp[${from}] + ${v} = ${cand}) = ${dp[j]}.${cand > old && from >= w ? ` dp[${from}] vừa được cập nhật ở lượt này, nên loại ${item + 1} được lấy thêm lần nữa.` : ''}`,
            [{ target: `d:${j}`, role: 'dang-xet' }, { target: `d:${from}`, role: 'so-sanh' }],
          );
      }
      continue;
    }
    kind = mode === 'sai-chieu' ? 'sai' : 'nguoc';
    packs = splitPacks(items[item], mode);
    for (pack = 0; pack < packs.length; pack++) {
      const { take, pw, pv } = packs[pack];
      j = -1;
      from = -1;
      if (record)
        yield mk(
          'tach',
          `Loại ${item + 1}: gói ${pack + 1}/${packs.length} gồm ${take} món, nặng ${pw}, giá trị ${pv}. Gói này là một món của cái túi 0/1.`,
          [],
        );
      if (pw > W) continue;
      const order: number[] = [];
      if (kind === 'sai') for (let x = pw; x <= W; x++) order.push(x);
      else for (let x = W; x >= pw; x--) order.push(x);
      for (const x of order) {
        j = x;
        from = j - pw;
        const old = dp[j];
        const cand = dp[from] + pv;
        cmp++;
        const extra: Partial<Step<E8State>> = {};
        if (record && !asked && kind === 'nguoc' && cand > old && dp[from] > 0) {
          asked = true;
          extra.ask = {
            prompt: `Gói (nặng ${pw}, giá trị ${pv}). dp[${j}] đang là ${old}, dp[${from}] = ${dp[from]}. dp[${j}] mới = ?`,
            ...choices(cand, [old, dp[from], cand + pv].filter((y) => y !== cand)),
            explain: `max(${old}, ${dp[from]} + ${pv}) = ${cand}.`,
          };
        }
        if (cand > old) {
          dp[j] = cand;
          asg++;
        }
        if (record) {
          const note =
            kind === 'sai' && cand > old && from >= pw
              ? ` Sai: dp[${from}] đã chứa gói này rồi, nên gói bị lấy hai lần.`
              : kind === 'nguoc'
                ? ` dp[${from}] (bên trái) chưa bị gói này sửa, nên gói dùng tối đa một lần.`
                : '';
          yield mk('nguoc', `dp[${j}] = max(${old}, dp[${from}] + ${pv} = ${cand}) = ${dp[j]}.${note}`, [
            { target: `d:${j}`, role: 'dang-xet' },
            { target: `d:${from}`, role: 'so-sanh' },
          ], extra);
        }
      }
    }
  }
  item = -1;
  kind = '';
  packs = [];
  j = -1;
  from = -1;
  return dp[W];
}

/** Ước số bước để quyết định có vẽ từng bước không. */
function stepCount(input: E8Input, mode: E8Mode): number {
  let s = 0;
  for (const it of input.items) {
    if (mode !== 'tung-mon' && it.c * it.w >= input.W) s += Math.max(0, input.W - it.w + 1);
    else for (const p of splitPacks(it, mode)) s += 1 + Math.max(0, input.W - p.pw + 1);
  }
  return s;
}

export const STEP_CAP = 400;

export function* traceE8(input: E8Input, opts: Record<string, string> = {}): Generator<Step<E8State>, string, void> {
  const mode = (opts.mode as E8Mode) ?? 'nhi-phan';
  const right = runToEnd(knap(input, 'nhi-phan', false));
  if (input.W > 20 || stepCount(input, mode) > STEP_CAP) {
    const res = runToEnd(knap(input, mode, false));
    yield {
      anchor: 'in-kq',
      state: { W: 0, items: [], dp: [], item: -1, kind: '', packs: [], pack: -1, j: -1, from: -1 },
      marks: [],
      vars: { 'giá trị lớn nhất': res },
      counters: {},
      message: `Dữ liệu quá lớn để vẽ từng bước (cần W ≤ 20 và không quá ${STEP_CAP} bước). Kết quả: ${res}${res !== right ? ` (đúng phải là ${right})` : ''}.`,
    };
    return String(res);
  }
  let last: E8State | null = null;
  let counters: Step<E8State>['counters'] = {};
  const gen = knap(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    counters = it.value.counters;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last ?? { W: input.W, items: input.items, dp: new Array<number>(input.W + 1).fill(0), item: -1, kind: '', packs: [], pack: -1, j: -1, from: -1 };
  const dp = [...st.dp];
  dp[input.W] = res;
  const msg =
    res === right
      ? `In dp[${input.W}] = ${res}.${mode === 'tung-mon' ? ' Đúng, nhưng phải xử lý mỗi món một lần; tách 1, 2, 4, ... ít gói hơn nhiều.' : ''}`
      : `In ${res}, nhưng đáp án đúng là ${right}: duyệt xuôi khiến một gói được lấy nhiều lần, vượt số lượng c.`;
  yield {
    anchor: 'in-kq',
    state: { ...st, dp, item: -1, kind: '', packs: [], pack: -1, j: -1, from: -1 },
    marks: [{ target: `d:${input.W}`, role: res === right ? 'ket-qua' : 'loai' }],
    vars: { 'giá trị lớn nhất': res },
    counters,
    message: msg,
  };
  return String(res);
}

const modeOpt = (mode: E8Mode) => ({ mode });

export const presetsE8: Preset[] = [
  { label: 'Ba loại', kind: 'thuong', text: '3 10\n3 4 2\n4 5 5\n2 3 1', options: modeOpt('nhi-phan') },
  { label: 'Tách 1, 2, 4', kind: 'thuong', text: '1 12\n1 2 7', options: modeOpt('nhi-phan') },
  { label: 'Duyệt sai chiều', kind: 'xau-nhat', text: '2 8\n2 5 1\n3 4 2', options: modeOpt('sai-chieu') },
  { label: 'Một món quá nặng', kind: 'bien', text: '2 5\n6 9 3\n2 1 1', options: modeOpt('nhi-phan') },
  { label: 'Tách từng món', kind: 'bien', text: '1 12\n1 2 7', options: modeOpt('tung-mon') },
];

export const coreE8: SimCore<E8Input, E8State> = {
  inputHelp: 'Dòng đầu n W; n dòng sau mỗi dòng w v c (khối lượng, giá trị, số món). Vẽ từng bước khi W ≤ 20.',
  parse: parseE8,
  presets: presetsE8,
  options: [
    {
      id: 'mode',
      label: 'Cách tách',
      choices: [
        { value: 'nhi-phan', label: '1, 2, 4, ...' },
        { value: 'tung-mon', label: 'Từng món' },
        { value: 'sai-chieu', label: 'Sai chiều' },
      ],
    },
  ],
  random: () => {
    const n = randInt(2, 3);
    const W = randInt(8, 14);
    const rows = Array.from({ length: n }, () => `${randInt(1, 5)} ${randInt(1, 9)} ${randInt(1, 4)}`);
    return `${n} ${W}\n${rows.join('\n')}`;
  },
  trace: traceE8,
};

/** Giải trọn bài TUISL bằng chính generator ở trên (record = false, cách tách nhị phân). */
export function solve(text: string): string {
  const p = parseE8(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(knap(p.value, 'nhi-phan', false))}\n`;
}
