// D3: đổi tiền. Tham lam lấy đồng lớn nhất trước, sau đó quy hoạch động dp[v] để so sánh.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface D3Input {
  S: number;
  coins: number[];
}

export const INF = 1e9;

export interface D3State {
  coins: number[]; // giảm dần
  phase: 'tham-lam' | 'qhd' | 'xong';
  ci: number; // đồng đang xét ở pha tham lam
  rest: number;
  take: number[]; // tham lam lấy bao nhiêu đồng mỗi loại
  greedy: number | null; // null: chưa xong pha tham lam
  dp: number[]; // -1: chưa tính, INF: không đổi được
  from: number[]; // đồng cuối cùng dùng để đạt dp[v] (0 nếu không có)
  v: number;
  /** chỉ ở bước cuối: số đồng tham lam dùng cho từng v (-1 nếu bế tắc) */
  greedyAt: number[] | null;
  path: number[]; // các số tiền trên đường truy vết tối ưu
}

const DUMMY = { anchor: '', state: null as unknown as D3State, marks: [], vars: {}, counters: {}, message: '' } as Step<D3State>;

export function parseD3(text: string): ParseResult<D3Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2 || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu k S, dòng sau k mệnh giá.' };
  const k = Number(tok[0]);
  const S = Number(tok[1]);
  if (k < 1 || k > 100) return { ok: false, error: `k = ${k}: đề cho 1 ≤ k ≤ 100.` };
  if (S < 0 || S > 10000) return { ok: false, error: `S = ${S}: đề cho 0 ≤ S ≤ 10^4.` };
  if (tok.length !== 2 + k) return { ok: false, error: `Cần đúng ${k} mệnh giá, đang có ${tok.length - 2}.` };
  const coins = tok.slice(2).map(Number);
  const bad = coins.find((c) => c < 1 || c > 10000);
  if (bad !== undefined) return { ok: false, error: `Mệnh giá ${bad}: đề cho 1 ≤ c ≤ 10^4.` };
  return { ok: true, value: { S, coins } };
}

/** Số đồng tham lam dùng để đổi v (-1 nếu còn dư mà bế tắc). coins giảm dần. */
export function greedyCount(coins: number[], v: number): number {
  let cnt = 0;
  for (const c of coins) {
    cnt += Math.floor(v / c);
    v %= c;
  }
  return v ? -1 : cnt;
}

function* change(input: D3Input, record: boolean): Generator<Step<D3State>, [number, number], void> {
  const coins = [...input.coins].sort((a, b) => b - a);
  const S = input.S;
  const k = coins.length;
  const take = new Array<number>(k).fill(0);
  const dp = new Array<number>(S + 1).fill(-1);
  const from = new Array<number>(S + 1).fill(0);
  let phase: D3State['phase'] = 'tham-lam';
  let ci = -1;
  let rest = S;
  let greedy: number | null = null;
  let v = -1;
  let cmp = 0;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<D3State>> = {}): Step<D3State> =>
    record
      ? {
          anchor,
          state: { coins, phase, ci, rest, take: [...take], greedy, dp: [...dp], from: [...from], v, greedyAt: null, path: [] },
          marks,
          vars,
          counters: { compare: cmp },
          message,
          ...extra,
        }
      : DUMMY;

  // Pha 1: tham lam
  let asked = false;
  let cnt = 0;
  for (ci = 0; ci < k; ci++) {
    const c = coins[ci];
    const t = Math.floor(rest / c);
    const before = rest;
    take[ci] = t;
    cnt += t;
    rest %= c;
    if (record) {
      const extra: Partial<Step<D3State>> = {};
      if (!asked && before >= c && t >= 1) {
        asked = true;
        extra.ask = {
          prompt: `Còn ${before} đồng cần đổi, mệnh giá lớn nhất chưa xét là ${c}. Tham lam lấy bao nhiêu đồng ${c}?`,
          ...choices(t, [t - 1, t + 1, 1].filter((x) => x >= 0 && x !== t)),
          explain: `Lấy nhiều nhất có thể: ${before} / ${c} = ${t} (chia nguyên), còn dư ${before} % ${c} = ${rest}.`,
        };
      }
      yield mk(
        'tham-lam',
        t ? `Lấy ${t} đồng ${c}: ${before} = ${t}·${c} + ${rest}. Còn ${rest}.` : `Đồng ${c} lớn hơn số còn lại ${before}: bỏ qua.`,
        [{ target: `c:${ci}`, role: t ? 'dang-xet' : 'loai' }],
        { 'còn lại': rest, 'tham lam': cnt },
        extra,
      );
    }
  }
  ci = -1;
  greedy = rest === 0 ? cnt : -1;
  if (record)
    yield mk(
      'tham-lam',
      greedy >= 0 ? `Tham lam đổi được ${S} bằng ${greedy} đồng. Nhưng đã chắc là ít nhất chưa? Kiểm bằng quy hoạch động.` : `Còn dư ${rest} mà không đồng nào vừa: tham lam bế tắc (in −1). Có thể vẫn có cách đổi khác!`,
      [],
      { 'còn lại': rest, 'tham lam': greedy },
    );

  // Pha 2: quy hoạch động
  phase = 'qhd';
  dp[0] = 0;
  let askedDp = false;
  for (v = 1; v <= S; v++) {
    let best = INF;
    let bestC = 0;
    const cand: Mark[] = [];
    for (let j = 0; j < k; j++) {
      const c = coins[j];
      if (c > v) continue;
      cmp++;
      if (record) cand.push({ target: `d:${v - c}`, role: 'so-sanh' });
      if (dp[v - c] + 1 < best) {
        best = dp[v - c] + 1;
        bestC = c;
      }
    }
    if (best >= INF) best = INF;
    if (record) {
      const extra: Partial<Step<D3State>> = {};
      const parts = coins.filter((c) => c <= v).map((c) => `dp[${v - c}]+1 = ${dp[v - c] >= INF ? '∞' : dp[v - c] + 1}`);
      if (!askedDp && v === S && S >= 2 && best < INF && parts.length >= 2) {
        askedDp = true;
        const g = greedyCount(coins, v);
        extra.ask = {
          prompt: `dp[${v}] = min(${parts.join(', ')}) = ?`,
          ...choices(best, [best + 1, best - 1, g].filter((x) => x >= 1 && x !== best)),
          explain: `Lấy nhỏ nhất trong các giá trị trên: dp[${v}] = ${best}.`,
        };
      }
      dp[v] = best;
      from[v] = best < INF ? bestC : 0;
      const marks: Mark[] = [...cand, { target: `d:${v}`, role: 'dang-xet' }];
      if (best < INF) marks.push({ target: `d:${v - bestC}`, role: 'ket-qua' });
      yield mk(
        'qhd',
        parts.length
          ? best < INF
            ? `dp[${v}] = min(${parts.join(', ')}) = ${best}, đồng cuối là ${bestC} (từ dp[${v - bestC}]).`
            : `dp[${v}]: mọi dp[v − c] đều ∞, không đổi được ${v}.`
          : `dp[${v}]: mọi mệnh giá đều lớn hơn ${v}, không đổi được.`,
        marks,
        { v, 'dp[v]': best >= INF ? '∞' : best },
        extra,
      );
    } else {
      dp[v] = best;
      from[v] = best < INF ? bestC : 0;
    }
  }
  v = -1;
  const opt = dp[S] >= INF ? -1 : dp[S];
  phase = 'xong';
  return [greedy, opt];
}

export const LIMIT_S = 40;
export const LIMIT_K = 10;

/** Số tiền nhỏ nhất ≤ S mà tham lam làm sai (nhiều đồng hơn hoặc bế tắc dù đổi được); -1 nếu không có. */
function firstFail(coinsDesc: number[], S: number): number {
  const dp = new Array<number>(S + 1).fill(INF);
  dp[0] = 0;
  for (let v = 1; v <= S; v++) for (const c of coinsDesc) if (c <= v && dp[v - c] + 1 < dp[v]) dp[v] = dp[v - c] + 1;
  for (let v = 1; v <= S; v++) {
    if (dp[v] >= INF) continue;
    const g = greedyCount(coinsDesc, v);
    if (g < 0 || g > dp[v]) return v;
  }
  return -1;
}

export function* traceD3(input: D3Input): Generator<Step<D3State>, string, void> {
  const { S, coins } = input;
  const desc = [...coins].sort((a, b) => b - a);
  if (S > LIMIT_S || coins.length > LIMIT_K) {
    const [g, o] = runToEnd(change(input, false));
    const f = firstFail(desc, S);
    yield {
      anchor: 'in-kq',
      state: { coins: desc, phase: 'xong', ci: -1, rest: 0, take: [], greedy: g, dp: [], from: [], v: -1, greedyAt: null, path: [] },
      marks: [],
      vars: { 'tham lam': g, 'tối ưu': o },
      counters: {},
      message: `Hình được vẽ khi S ≤ ${LIMIT_S} và k ≤ ${LIMIT_K}. Tham lam: ${g}, tối ưu: ${o}. ${f > 0 ? `Số tiền nhỏ nhất ≤ S mà tham lam sai là ${f}.` : 'Với mọi số tiền ≤ S, tham lam đều cho kết quả tối ưu.'}`,
    };
    return `${g}\n${o}`;
  }
  let last: D3State | null = null;
  let lastCounters: Record<string, number> = {};
  const gen = change(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    lastCounters = it.value.counters as Record<string, number>;
    yield it.value;
    it = gen.next();
  }
  const [g, o] = it.value;
  const st = last as D3State;
  const dp = [...st.dp];
  const from = [...st.from];
  // tính lại bảng đầy đủ (khi S = 0 chưa có bước qhd nào ghi dp[0])
  const full = new Array<number>(S + 1).fill(INF);
  full[0] = 0;
  const fromFull = new Array<number>(S + 1).fill(0);
  for (let v = 1; v <= S; v++)
    for (const c of desc)
      if (c <= v && full[v - c] + 1 < full[v]) {
        full[v] = full[v - c] + 1;
        fromFull[v] = c;
      }
  for (let v = 0; v <= S; v++) {
    dp[v] = full[v];
    from[v] = full[v] < INF ? fromFull[v] : 0;
  }
  const path: number[] = [];
  const used: number[] = [];
  if (o >= 0) {
    let v = S;
    path.push(v);
    while (v > 0) {
      used.push(from[v]);
      v -= from[v];
      path.push(v);
    }
  }
  const greedyAt = Array.from({ length: S + 1 }, (_, v) => greedyCount(desc, v));
  const fails = greedyAt.map((gv, v) => (dp[v] < INF && (gv < 0 || gv > dp[v]) ? v : -1)).filter((v) => v > 0);
  const gUsed = desc.flatMap((c, j) => Array<number>(st.take[j] ?? 0).fill(c));
  const marks: Mark[] = [...fails.map((v) => ({ target: `d:${v}`, role: 'loai' as const })), ...path.map((v) => ({ target: `d:${v}`, role: 'ket-qua' as const }))];
  let msg = '';
  if (o < 0) msg = `Không có cách nào đổi được ${S}: in −1 và −1.`;
  else if (g === o) msg = `Tham lam (${gUsed.join(' + ')}) dùng ${g} đồng, đúng bằng tối ưu (${used.join(' + ')}).`;
  else if (g < 0) msg = `Tham lam bế tắc, nhưng vẫn đổi được: ${S} = ${used.join(' + ')} (${o} đồng).`;
  else msg = `Tham lam ${S} = ${gUsed.join(' + ')} (${g} đồng), còn tối ưu là ${S} = ${used.join(' + ')} (${o} đồng). Tham lam sai!`;
  if (fails.length) msg += ` Ô ★ là đường truy vết; ô × là các số tiền tham lam làm sai (nhỏ nhất là ${fails[0]}).`;
  yield {
    anchor: 'in-kq',
    state: { ...st, phase: 'xong', v: -1, dp, from, greedy: g, greedyAt, path },
    marks,
    vars: { 'tham lam': g, 'tối ưu': o },
    counters: lastCounters,
    message: msg,
  };
  return `${g}\n${o}`;
}

export const presetsD3: Preset[] = [
  { label: 'Tiền 1-2-5-10', kind: 'thuong', text: '4 18\n1 2 5 10' },
  { label: 'Tham lam sai', kind: 'xau-nhat', text: '3 6\n1 3 4' },
  { label: 'Sai rất xa', kind: 'xau-nhat', text: '3 30\n1 15 25' },
  { label: 'Tham lam bế tắc', kind: 'bien', text: '2 6\n4 3' },
  { label: 'Không đổi được', kind: 'bien', text: '2 7\n4 6' },
  { label: 'S = 0', kind: 'bien', text: '2 0\n1 5' },
];

export const coreD3: SimCore<D3Input, D3State> = {
  inputHelp: 'Dòng đầu k S (1 ≤ k ≤ 100, 0 ≤ S ≤ 10^4), dòng sau k mệnh giá (1 ≤ c ≤ 10^4). Hình được vẽ khi S ≤ 40, k ≤ 10.',
  parse: parseD3,
  presets: presetsD3,
  random: () => {
    const k = randInt(2, 4);
    const set = new Set<number>([1]);
    while (set.size < k) set.add(randInt(2, 12));
    return `${k} ${randInt(8, 30)}\n${[...set].join(' ')}`;
  },
  trace: traceD3,
};

/** Giải trọn bài DOITIEN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseD3(text);
  if (!p.ok) throw new Error(p.error);
  const [g, o] = runToEnd(change(p.value, false));
  return `${g}\n${o}\n`;
}
