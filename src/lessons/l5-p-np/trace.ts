// L5: vét cạn chính xác (nhân đôi danh sách tổng) và tham lam gần đúng cho bài chia hai nhóm.
// Tổng ≤ 2·10^10 < 2^53 nên number chính xác.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface L5Input {
  n: number;
  a: number[];
}

export interface L5State {
  a: number[];
  total: number;
  sums: number[];
  fresh: number; // sums[fresh..] vừa sinh ở bước này
  best: number; // chỉ số tổng tốt nhất (-1: chưa chọn)
  exactA: number[]; // chỉ số món của nhóm A trong lời giải chính xác
  b: number[];
  g: [number[], number[]]; // món (giá trị) của hai nhóm tham lam
  cur: number; // vị trí món đang xét trong b
  exact: number | null;
  greedy: number | null;
  phase: 'nhan-doi' | 'chon' | 'sap-xep' | 'tham' | 'in' | 'none';
}

export const LIMIT = 8;

export function parseL5(text: string): ParseResult<L5Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const n = v[0];
  if (n < 1 || n > 20) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 20 (vét cạn 2^n).` };
  if (v.length !== 1 + n) return { ok: false, error: `Cần ${n} món, đang có ${v.length - 1} số.` };
  const a = v.slice(1);
  const bad = a.findIndex((x) => x < 1 || x > 1e9);
  if (bad >= 0) return { ok: false, error: `Món ${bad + 1} nặng ${a[bad]}: đề cho 1 ≤ a_i ≤ 10^9.` };
  return { ok: true, value: { n, a } };
}

function* run(input: L5Input, record: boolean): Generator<Step<L5State>, string, void> {
  const { n, a } = input;
  const total = a.reduce((s, x) => s + x, 0);
  const counters = { visit: 0, compare: 0 };
  let sums: number[] = [a[0]];
  let masks: number[] = [1];
  let fresh = 0;
  let best = -1;
  let exactA: number[] = [];
  let b: number[] = [];
  const g: [number[], number[]] = [[], []];
  let cur = -1;
  let exact: number | null = null;
  let greedy: number | null = null;
  let asked = false;
  const mk = (anchor: string, message: string, vars: Record<string, string | number>, extra: Partial<Step<L5State>> = {}): Step<L5State> => ({
    anchor,
    state: { a, total, sums: record ? [...sums] : [], fresh, best, exactA: [...exactA], b, g: [[...g[0]], [...g[1]]], cur, exact, greedy, phase: anchor as L5State['phase'] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  if (record) yield mk('nhan-doi', `Món 1 (${a[0]}) luôn ở nhóm A: đổi tên hai nhóm không làm đổi chênh lệch, nên chỉ cần xét 2^${n - 1} cách. Danh sách tổng của nhóm A: [${a[0]}].`, { 'món': 1, 'số tổng': 1 });
  for (let i = 1; i < n; i++) {
    const m = sums.length;
    fresh = m;
    for (let k = 0; k < m; k++) {
      sums.push(sums[k] + a[i]);
      masks.push(masks[k] | (1 << i));
      counters.visit++;
    }
    if (record) yield mk('nhan-doi', `Món ${i + 1} (${a[i]}): mỗi tổng cũ s có thêm phương án s + ${a[i]} (cho món vào nhóm A). Danh sách gấp đôi: ${sums.length} tổng.`, { 'món': i + 1, 'số tổng': sums.length });
  }
  fresh = sums.length;
  let ex = Infinity;
  for (let k = 0; k < sums.length; k++) {
    counters.compare++;
    const d = Math.abs(total - 2 * sums[k]);
    if (d < ex) {
      ex = d;
      best = k;
    }
  }
  exact = ex;
  exactA = a.map((_, i) => i).filter((i) => masks[best] & (1 << i));
  if (record) yield mk('chon', `Tổng cả n món là ${total}. Nhóm A nặng s thì nhóm B nặng ${total} − s, chênh |${total} − 2s|. Tốt nhất: s = ${sums[best]}, chênh lệch ${ex}.`, { 'tổng': total, s: sums[best], 'chính xác': ex });
  sums = [];
  masks = [];

  b = [...a].sort((x, y) => y - x);
  if (record) yield mk('sap-xep', `Tham lam: xếp các món từ nặng đến nhẹ: ${b.join(', ')}.`, { 'chính xác': ex });
  let s1 = 0;
  let s2 = 0;
  for (let k = 0; k < b.length; k++) {
    cur = k;
    const x = b[k];
    const to1 = s1 <= s2;
    let extra: Partial<Step<L5State>> = {};
    if (record && !asked && s1 !== s2) {
      asked = true;
      const right = to1 ? 'Nhóm 1 (đang nhẹ hơn)' : 'Nhóm 2 (đang nhẹ hơn)';
      extra = {
        ask: {
          prompt: `Nhóm 1 nặng ${s1}, nhóm 2 nặng ${s2}. Tham lam bỏ món ${x} vào đâu?`,
          ...choices(right, [to1 ? 'Nhóm 2 (đang nặng hơn)' : 'Nhóm 1 (đang nặng hơn)', 'Để lại, xét món sau trước']),
          explain: 'Quy tắc chỉ nhìn hiện tại: bỏ vào nhóm nhẹ hơn để thu hẹp chênh lệch ngay bước này. Nó không nhìn trước các món còn lại, đó là lý do có thể không tối ưu.',
        },
      };
    }
    if (to1) {
      s1 += x;
      g[0].push(x);
    } else {
      s2 += x;
      g[1].push(x);
    }
    counters.compare++;
    if (record) yield mk('tham', `Món ${x} vào nhóm ${to1 ? 1 : 2} (${to1 ? 'nhóm 1 nhẹ hơn hoặc bằng' : 'nhóm 2 nhẹ hơn'}). Hai nhóm: ${s1} và ${s2}.`, { 'món': x, 'nhóm 1': s1, 'nhóm 2': s2, 'chính xác': ex }, extra);
  }
  cur = -1;
  greedy = Math.abs(s1 - s2);
  if (record)
    yield mk(
      'in',
      `Chính xác: ${ex}, tham lam: ${greedy}. ${greedy === ex ? 'Lần này tham lam may mắn trùng tối ưu.' : `Tham lam lệch thêm ${greedy - ex}: nhanh nhưng không bảo đảm tối ưu.`}`,
      { 'chính xác': ex, 'tham lam': greedy },
    );
  return `${ex} ${greedy}`;
}

export function* traceL5(input: L5Input): Generator<Step<L5State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { a: [], total: 0, sums: [], fresh: 0, best: -1, exactA: [], b: [], g: [[], []], cur: -1, exact: null, greedy: null, phase: 'none' },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT} (danh sách 2^${LIMIT - 1} tổng). Kết quả: ${res}.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsL5: Preset[] = [
  { label: 'Ví dụ trong đề: bẫy tham lam', kind: 'thuong', text: '5\n3 3 2 2 2' },
  { label: 'Tham lam trùng tối ưu', kind: 'thuong', text: '7\n8 7 6 5 4 3 2' },
  { label: 'Một món', kind: 'bien', text: '1\n42' },
  { label: 'Một món áp đảo', kind: 'bien', text: '4\n100 1 2 3' },
  { label: 'Bẫy lớn hơn: 8 món', kind: 'xau-nhat', text: '8\n9 9 6 6 6 4 4 4' },
];

export const coreL5: SimCore<L5Input, L5State> = {
  inputHelp: 'Dòng 1: n (1 ≤ n ≤ 20). Dòng 2: n số a_i (1 ≤ a_i ≤ 10^9). Hình được vẽ khi n ≤ 8.',
  parse: parseL5,
  presets: presetsL5,
  random: () => {
    const n = randInt(4, 7);
    return `${n}\n${Array.from({ length: n }, () => randInt(1, 12)).join(' ')}`;
  },
  trace: traceL5,
};

/** Giải trọn bài CHIAQUA bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseL5(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
