// C10: đoạn con tổng lớn nhất bằng chia để trị. Mỗi nút [l, r]: giải hai nửa, tính đoạn vắt qua giữa, lấy max.
import { runToEnd } from '../../engine/collect';
import { choices, parseInts, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C10Input {
  a: number[];
}

export type NodeStatus = 'cho' | 'dang' | 'xong';

export interface DNode {
  id: number;
  parent: number;
  l: number;
  r: number;
  res: number | null;
  status: NodeStatus;
}

export interface C10State {
  a: number[];
  l: number;
  r: number;
  m: number;
  /** đoạn hậu tố tốt nhất bên trái và tiền tố tốt nhất bên phải (đã tính tới bước này) */
  suf: [number, number] | null;
  pre: [number, number] | null;
  nodes: DNode[];
  winner: [number, number] | null;
}

const DUMMY = { anchor: '', state: null as unknown as C10State, marks: [], vars: {}, counters: {}, message: '' } as Step<C10State>;

export function parseC10(text: string): ParseResult<C10Input> {
  const p = parseInts(text);
  if (!p.ok) return { ok: false, error: `"${p.bad}" không phải số nguyên.` };
  const v = p.nums;
  if (!v.length) return { ok: false, error: 'Nhập n rồi n số nguyên.' };
  const n = v[0];
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (v.length - 1 !== n) return { ok: false, error: `Cần đúng ${n} số sau n, đang có ${v.length - 1}.` };
  const bad = v.slice(1).find((x) => Math.abs(x) > 1e9);
  if (bad !== undefined) return { ok: false, error: `Giá trị ${bad} vượt |a_i| ≤ 10^9.` };
  return { ok: true, value: { a: v.slice(1) } };
}

const seg = (l: number, r: number) => `[${l + 1}, ${r + 1}]`;

function* dc(a: number[], record: boolean): Generator<Step<C10State>, number, void> {
  const n = a.length;
  const nodes: DNode[] = [];
  // dựng sẵn cây lời gọi để vẽ cả các nút chưa tới
  if (record) {
    const build = (l: number, r: number, parent: number) => {
      const id = nodes.length;
      nodes.push({ id, parent, l, r, res: null, status: 'cho' });
      if (l < r) {
        const m = Math.floor((l + r) / 2);
        build(l, m, id);
        build(m + 1, r, id);
      }
    };
    build(0, n - 1, -1);
  }
  let calls = 0;
  let nodeIdx = 0;
  let asked = false;
  const mk = (anchor: string, message: string, st: Omit<C10State, 'a' | 'nodes'>, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<C10State>> = {}): Step<C10State> =>
    record ? { anchor, state: { a, nodes: nodes.map((x) => ({ ...x })), ...st }, marks, vars, counters: { visit: calls }, message, ...extra } : DUMMY;
  const range = (from: number, to: number, role: 'dang-xet' | 'so-sanh' | 'ket-qua'): Mark[] => Array.from({ length: to - from + 1 }, (_, k) => ({ target: `i:${from + k}`, role }));

  const best = function* (l: number, r: number): Generator<Step<C10State>, number, void> {
    calls++;
    const id = nodeIdx++;
    if (record) nodes[id].status = 'dang';
    if (l === r) {
      if (record) {
        nodes[id].res = a[l];
        nodes[id].status = 'xong';
        yield mk('co-so', `Đoạn ${seg(l, r)} chỉ có một phần tử: đáp án là ${a[l]}.`, { l, r, m: -1, suf: null, pre: null, winner: [l, r] }, range(l, r, 'ket-qua'), { đoạn: seg(l, r), 'kết quả': a[l] });
      }
      return a[l];
    }
    const m = Math.floor((l + r) / 2);
    if (record) yield mk('chia', `Chia ${seg(l, r)} tại giữa: nửa trái ${seg(l, m)}, nửa phải ${seg(m + 1, r)}. Giải từng nửa bằng đệ quy.`, { l, r, m, suf: null, pre: null, winner: null }, range(l, r, 'dang-xet'), { đoạn: seg(l, r) });
    const left = yield* best(l, m);
    const right = yield* best(m + 1, r);
    // hậu tố tốt nhất của [l, m]
    let s = 0;
    let sufL = -Infinity;
    let sufFrom = m;
    for (let i = m; i >= l; i--) {
      s += a[i];
      if (s > sufL) {
        sufL = s;
        sufFrom = i;
      }
    }
    if (record)
      yield mk(
        'trai-giua',
        `Cộng dồn từ vị trí ${m + 1} lùi về ${l + 1}: hậu tố lớn nhất của nửa trái là ${seg(sufFrom, m)}, tổng ${sufL}.`,
        { l, r, m, suf: [sufFrom, m], pre: null, winner: null },
        range(sufFrom, m, 'so-sanh'),
        { đoạn: seg(l, r), trái: left, phải: right, 'hậu tố trái': sufL },
      );
    s = 0;
    let preR = -Infinity;
    let preTo = m + 1;
    for (let j = m + 1; j <= r; j++) {
      s += a[j];
      if (s > preR) {
        preR = s;
        preTo = j;
      }
    }
    const cross = sufL + preR;
    if (record)
      yield mk(
        'phai-giua',
        `Cộng dồn từ vị trí ${m + 2} tới ${r + 1}: tiền tố lớn nhất của nửa phải là ${seg(m + 1, preTo)}, tổng ${preR}. Đoạn vắt qua giữa tốt nhất: ${seg(sufFrom, preTo)} = ${sufL} + ${preR} = ${cross}.`,
        { l, r, m, suf: [sufFrom, m], pre: [m + 1, preTo], winner: null },
        range(sufFrom, preTo, 'so-sanh'),
        { đoạn: seg(l, r), trái: left, phải: right, 'hậu tố trái': sufL, 'tiền tố phải': preR, 'vắt qua giữa': cross },
      );
    const res = Math.max(left, right, cross);
    if (record) {
      nodes[id].res = res;
      nodes[id].status = 'xong';
      const from = res === cross ? 'đoạn vắt qua giữa' : res === left ? 'nửa trái' : 'nửa phải';
      const extra: Partial<Step<C10State>> = {};
      if (!asked && new Set([left, right, cross]).size === 3) {
        asked = true;
        const ch = choices(res, [left + right, Math.min(left, right, cross), cross === res ? Math.max(left, right) : cross].filter((x) => x !== res));
        extra.ask = {
          prompt: `Nửa trái cho ${left}, nửa phải cho ${right}, đoạn vắt qua giữa ${cross}. Đáp án của ${seg(l, r)} là bao nhiêu?`,
          ...ch,
          explain: `Mọi đoạn con của ${seg(l, r)} hoặc nằm hẳn bên trái, hoặc hẳn bên phải, hoặc chứa cả vị trí ${m + 1} và ${m + 2}. Lấy max của ba: ${res}.`,
        };
      }
      yield mk(
        'gop',
        `Đáp án của ${seg(l, r)} = max(${left}, ${right}, ${cross}) = ${res}, đến từ ${from}.`,
        { l, r, m, suf: [sufFrom, m], pre: [m + 1, preTo], winner: null },
        [{ target: `node:${id}`, role: 'ket-qua' }],
        { đoạn: seg(l, r), trái: left, phải: right, 'vắt qua giữa': cross, 'kết quả': res },
        extra,
      );
    }
    return res;
  };

  return yield* best(0, n - 1);
}

const LIMIT = 16;

export function* traceC10(input: C10Input): Generator<Step<C10State>, string, void> {
  const { a } = input;
  if (a.length > LIMIT) {
    const res = runToEnd(dc(a, false));
    yield {
      anchor: 'in-kq',
      state: { a: a.slice(0, 40), l: 0, r: Math.min(a.length, 40) - 1, m: -1, suf: null, pre: null, nodes: [], winner: null },
      marks: [],
      vars: { n: a.length, 'kết quả': res },
      counters: {},
      message: `Cây chia để trị được vẽ tới n = ${LIMIT}. Với n = ${a.length}, tổng lớn nhất là ${res}.`,
    };
    return String(res);
  }
  const res = yield* dc(a, true);
  // tìm một đoạn đạt kết quả để tô (đoạn ngắn nhất, trái nhất)
  let win: [number, number] | null = null;
  for (let i = 0; i < a.length && !win; i++) {
    let s = 0;
    for (let j = i; j < a.length; j++) {
      s += a[j];
      if (s === res && (!win || j - i < win[1] - win[0])) win = [i, j];
    }
  }
  yield {
    anchor: 'in-kq',
    state: { a, l: 0, r: a.length - 1, m: -1, suf: null, pre: null, nodes: [], winner: win },
    marks: win ? Array.from({ length: win[1] - win[0] + 1 }, (_, k) => ({ target: `i:${win![0] + k}`, role: 'ket-qua' as const })) : [],
    vars: { 'kết quả': res },
    counters: {},
    message: `In ${res}${win ? `, chẳng hạn đoạn ${seg(win[0], win[1])}` : ''}.`,
  };
  return String(res);
}

export const presetsC10: Preset[] = [
  { label: '8 số', kind: 'thuong', text: '8\n3 -5 4 -1 2 -6 5 1' },
  { label: 'Đáp án vắt qua giữa', kind: 'thuong', text: '6\n-1 2 3 4 5 -9' },
  { label: 'Toàn số âm', kind: 'bien', text: '4\n-3 -1 -4 -2' },
  { label: 'n = 1', kind: 'bien', text: '1\n-7' },
  { label: '16 số', kind: 'xau-nhat', text: '16\n2 -3 4 -1 -2 1 5 -3 -4 6 -2 3 -8 7 1 -1' },
];

export const coreC10: SimCore<C10Input, C10State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 2·10^5), dòng sau n số nguyên |a_i| ≤ 10^9. Cây được vẽ khi n ≤ 16.',
  parse: parseC10,
  presets: presetsC10,
  random: () => {
    const n = randInt(5, 12);
    return `${n}\n${Array.from({ length: n }, () => randInt(-9, 9)).join(' ')}`;
  },
  trace: traceC10,
};

/** Giải trọn bài DOANCON bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseC10(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(dc(p.value.a, false))}\n`;
}
