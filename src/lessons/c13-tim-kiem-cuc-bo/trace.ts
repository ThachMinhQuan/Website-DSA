// C13: tìm kiếm cục bộ cho N quân hậu. Chế độ "minconf" giống hệt code (cùng xorshift32, cùng hạt);
// "chat" chỉ nhận nước đi giảm hẳn xung đột; "toiluyen" là tôi luyện mô phỏng (nhận nước xấu với xác suất e^(−Δ/T)).
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C13Input {
  n: number;
}

export interface C13State {
  n: number;
  col: number[];
  /** hàng đang xét và số xung đột từng cột của hàng đó (khi tính) */
  row: number;
  rowCost: number[] | null;
  bad: number[];
  history: number[];
  temp: number | null;
  restarts: number;
}

const DUMMY = { anchor: '', state: null as unknown as C13State, marks: [], vars: {}, counters: {}, message: '' } as Step<C13State>;

export function parseC13(text: string): ParseResult<C13Input> {
  const t = text.trim();
  if (!/^\d+$/.test(t)) return { ok: false, error: 'Nhập một số nguyên n (1 ≤ n ≤ 2000).' };
  const n = Number(t);
  if (n < 1 || n > 2000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2000.` };
  return { ok: true, value: { n } };
}

class XorShift {
  x = 2463534242;
  next(k: number): number {
    let x = this.x;
    x = (x ^ (x << 13)) >>> 0;
    x = (x ^ (x >>> 17)) >>> 0;
    x = (x ^ (x << 5)) >>> 0;
    this.x = x;
    return x % k;
  }
}

type Mode = 'minconf' | 'chat' | 'toiluyen';

interface RunResult {
  ok: boolean;
  col: number[];
  steps: number;
  restarts: number;
  history: number[];
}

function* search(n: number, mode: Mode, record: boolean, maxRec = Infinity): Generator<Step<C13State>, RunResult, void> {
  const rng = new XorShift();
  const col = Array.from({ length: n }, (_, i) => i);
  let colCnt = new Array<number>(n).fill(0);
  let d1 = new Array<number>(2 * n).fill(0);
  let d2 = new Array<number>(2 * n).fill(0);
  const put = (r: number, c: number, v: number) => {
    colCnt[c] += v;
    d1[r + c] += v;
    d2[r - c + n - 1] += v;
  };
  const conf = (r: number, c: number) => colCnt[c] + d1[r + c] + d2[r - c + n - 1];
  const pairs = () => {
    let s = 0;
    for (const arr of [colCnt, d1, d2]) for (const v of arr) s += (v * (v - 1)) / 2;
    return s;
  };
  const history: number[] = [];
  let recorded = 0;
  let restarts = 0;
  let totalSteps = 0;
  let asked = false;
  let temp: number | null = mode === 'toiluyen' ? 2 : null;
  const rec = () => record && recorded < maxRec;
  const badRows = () => {
    const b: number[] = [];
    for (let r = 0; r < n; r++) if (conf(r, col[r]) > 3) b.push(r);
    return b;
  };
  const mk = (anchor: string, message: string, row: number, rowCost: number[] | null, marks: Mark[], extra: Partial<Step<C13State>> = {}): Step<C13State> => {
    if (!rec()) return DUMMY;
    recorded++;
    const bad = badRows();
    return {
      anchor,
      state: { n, col: [...col], row, rowCost: rowCost ? [...rowCost] : null, bad, history: [...history], temp, restarts },
      marks,
      vars: { bước: totalSteps, 'hậu bị tấn công': bad.length, 'cặp tấn công nhau': pairs(), ...(temp !== null ? { 'nhiệt độ T': temp.toFixed(3) } : {}) },
      counters: { visit: totalSteps },
      message,
      ...extra,
    };
  };

  const randomStart = () => {
    colCnt = new Array<number>(n).fill(0);
    d1 = new Array<number>(2 * n).fill(0);
    d2 = new Array<number>(2 * n).fill(0);
    for (let i = 0; i < n; i++) col[i] = i;
    for (let i = n - 1; i > 0; i--) {
      const j = rng.next(i + 1);
      [col[i], col[j]] = [col[j], col[i]];
    }
    for (let r = 0; r < n; r++) put(r, col[r], 1);
  };

  if (n === 2 || n === 3) return { ok: false, col, steps: 0, restarts: 0, history };
  randomStart();
  history.push(pairs());
  if (rec()) yield mk('khoi-tao', `Đặt hậu theo một hoán vị ngẫu nhiên: mỗi hàng, mỗi cột đúng một hậu, chỉ còn xung đột trên đường chéo. Có ${pairs()} cặp tấn công nhau.`, -1, null, []);
  const limit = 50 * n + 100;
  let steps = 0;
  const SA_LIMIT = 4000;
  for (;;) {
    const bad = badRows();
    if (!bad.length) {
      if (rec()) yield mk('xong', `Không còn hậu nào bị tấn công sau ${totalSteps} bước${restarts ? ` và ${restarts} lần làm lại` : ''}: đã có cách đặt.`, -1, null, []);
      return { ok: true, col, steps: totalSteps, restarts, history };
    }
    steps++;
    totalSteps++;
    if (mode === 'toiluyen' ? steps > SA_LIMIT : steps > limit) {
      if (mode === 'toiluyen') return { ok: false, col, steps: totalSteps, restarts, history };
      randomStart();
      restarts++;
      steps = 0;
      history.push(pairs());
      if (rec()) yield mk('lam-lai', `Đã ${limit} bước mà chưa xong: bỏ, làm lại từ một hoán vị ngẫu nhiên mới (lần ${restarts}).`, -1, null, []);
      continue;
    }
    if (mode === 'toiluyen') {
      // tôi luyện: chọn hàng và cột ngẫu nhiên, nhận nếu không tệ hơn, hoặc với xác suất e^(−Δ/T)
      const r = rng.next(n);
      let c = rng.next(n - 1);
      if (c >= col[r]) c++;
      const before = conf(r, col[r]) - 3;
      put(r, col[r], -1);
      const after = conf(r, c);
      const delta = after - before;
      const accept = delta <= 0 || rng.next(1000000) / 1000000 < Math.exp(-delta / (temp as number));
      const from = col[r];
      if (accept) col[r] = c;
      put(r, col[r], 1);
      history.push(pairs());
      if (rec())
        yield mk(
          'doi-cho',
          `T = ${(temp as number).toFixed(3)}. Thử dời hậu hàng ${r + 1} từ cột ${from + 1} sang ${c + 1}: xung đột của nó ${before} → ${after} (Δ = ${delta > 0 ? '+' : ''}${delta}). ${accept ? (delta > 0 ? `Tệ hơn nhưng vẫn nhận (xác suất e^(−Δ/T) = ${Math.exp(-delta / (temp as number)).toFixed(2)}).` : 'Không tệ hơn: nhận.') : 'Tệ hơn và không trúng xác suất: giữ nguyên.'}`,
          r,
          null,
          [
            { target: `q:${r},${from}`, role: accept ? 'loai' : 'dang-xet' },
            { target: `q:${r},${c}`, role: accept ? 'ket-qua' : 'so-sanh' },
          ],
        );
      temp = (temp as number) * 0.995;
      continue;
    }
    const r = bad[rng.next(bad.length)];
    const cur = col[r];
    const curCost = conf(r, cur) - 3;
    if (rec()) yield mk('chon-hau', `Có ${bad.length} hậu bị tấn công (hàng ${bad.map((x) => x + 1).join(', ')}). Chọn ngẫu nhiên hậu hàng ${r + 1}.`, r, null, [{ target: `q:${r},${cur}`, role: 'dang-xet' }]);
    put(r, cur, -1);
    const rowCost = Array.from({ length: n }, (_, c) => conf(r, c));
    let best = Infinity;
    let choice = cur;
    let ties = 0;
    for (let c = 0; c < n; c++) {
      const v = rowCost[c];
      if (v < best) {
        best = v;
        choice = c;
        ties = 1;
      } else if (v === best) {
        ties++;
        if (mode === 'minconf' && rng.next(ties) === 0) choice = c;
      }
    }
    if (mode === 'chat' && best >= curCost) choice = cur; // leo đồi chặt: không có nước tốt hơn hẳn thì đứng yên
    col[r] = choice;
    put(r, choice, 1);
    history.push(pairs());
    if (rec()) {
      const extra: Partial<Step<C13State>> = {};
      const mins = rowCost.map((v, c) => (v === best ? c + 1 : 0)).filter(Boolean);
      if (!asked && mode === 'minconf' && n <= 8) {
        asked = true;
        extra.ask = {
          prompt: `Hậu hàng ${r + 1} được nhấc lên. Số xung đột nếu đặt vào từng cột: ${rowCost.join(', ')}. Nó sẽ được đặt vào cột nào?`,
          options: [mins.length > 1 ? `Một trong các cột ${mins.join(', ')} (chọn ngẫu nhiên)` : `Cột ${mins[0]}`, `Cột ${cur + 1} (giữ nguyên)`, 'Cột có nhiều xung đột nhất'].filter((o, i, arr) => arr.indexOf(o) === i),
          answer: 0,
          explain: `Leo đồi chọn cột ít xung đột nhất (${best}); hòa thì chọn ngẫu nhiên để không lặp mãi một vòng.`,
        };
      }
      const msg =
        mode === 'chat' && choice === cur
          ? `Cột tốt nhất có ${best} xung đột, không ít hơn hẳn chỗ cũ (${curCost}): leo đồi chặt đứng yên.`
          : `Xung đột từng cột của hàng ${r + 1}: ${rowCost.join(', ')}. Ít nhất là ${best} ở cột ${mins.join(', ')}; đặt hậu vào cột ${choice + 1}.`;
      yield mk('doi-cho', msg, r, rowCost, [{ target: `q:${r},${choice}`, role: 'ket-qua' }, ...rowCost.map((v, c) => ({ target: `cost:${c}`, role: v === best ? ('ket-qua' as const) : ('so-sanh' as const) }))], extra);
    }
  }
}

const LIMIT = 12;
const MAX_REC = 2500;

export function* traceC13(input: C13Input, opts: Record<string, string>): Generator<Step<C13State>, string, void> {
  const { n } = input;
  const mode = (opts.mode as Mode) || 'minconf';
  const empty: C13State = { n: Math.min(n, LIMIT), col: [], row: -1, rowCost: null, bad: [], history: [], temp: null, restarts: 0 };
  if (n === 2 || n === 3) {
    yield { anchor: 'in-kq', state: empty, marks: [], vars: { n }, counters: {}, message: `Với n = ${n} không có cách đặt nào (thử tay vài phút là thấy): in -1. Tìm kiếm cục bộ không bao giờ chứng minh được "không có", nên trường hợp này phải xử lý riêng.` };
    return '-1';
  }
  const code = mode === 'minconf' ? null : runToEnd(search(n, 'minconf', false));
  if (n > LIMIT) {
    const res = runToEnd(search(n, mode, false));
    const outRes = res.ok ? res : (code as RunResult);
    yield {
      anchor: 'in-kq',
      state: { ...empty, n: 0, history: res.history },
      marks: [],
      vars: { n, bước: res.steps, 'làm lại': res.restarts },
      counters: {},
      message: `Bàn cờ được vẽ tới n = ${LIMIT}. Với n = ${n}: ${res.ok ? `xong sau ${res.steps} bước, ${res.restarts} lần làm lại` : 'tôi luyện chưa xong trong giới hạn bước; kết quả in theo cách của code'}.`,
    };
    return outRes.col.map((c) => c + 1).join(' ');
  }
  const res = yield* search(n, mode, true, MAX_REC);
  const outRes = res.ok ? res : (code as RunResult);
  yield {
    anchor: 'in-kq',
    state: { ...empty, n, col: outRes.col, history: res.history, restarts: res.restarts },
    marks: [],
    vars: { 'kết quả': outRes.col.map((c) => c + 1).join(' ') },
    counters: { visit: res.steps },
    message: res.ok
      ? `In cột của hậu ở từng hàng: ${res.col.map((c) => c + 1).join(' ')}.`
      : `Tôi luyện chưa tìm được cách đặt sau ${res.steps} bước (nhiệt độ đã nguội, mắc ở cực tiểu địa phương). Bảng dưới là kết quả của cách làm trong code.`,
  };
  return outRes.col.map((c) => c + 1).join(' ');
}

export const presetsC13: Preset[] = [
  { label: 'n = 8', kind: 'thuong', text: '8', options: { mode: 'minconf' } },
  { label: 'n = 12', kind: 'thuong', text: '12', options: { mode: 'minconf' } },
  { label: 'n = 8, tôi luyện', kind: 'thuong', text: '8', options: { mode: 'toiluyen' } },
  { label: 'n = 3: vô nghiệm', kind: 'bien', text: '3', options: { mode: 'minconf' } },
  { label: 'n = 8, leo đồi chặt', kind: 'xau-nhat', text: '8', options: { mode: 'chat' } },
];

export const coreC13: SimCore<C13Input, C13State> = {
  inputHelp: 'Một số n (1 ≤ n ≤ 2000). Bàn cờ được vẽ khi n ≤ 12.',
  parse: parseC13,
  presets: presetsC13,
  options: [
    {
      id: 'mode',
      label: 'Cách tìm',
      choices: [
        { value: 'minconf', label: 'Ít xung đột nhất (như code)' },
        { value: 'chat', label: 'Leo đồi chặt' },
        { value: 'toiluyen', label: 'Tôi luyện' },
      ],
    },
  ],
  random: () => String(randInt(5, 12)),
  trace: traceC13,
};

/** Giải trọn bài HAUNGAU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseC13(text);
  if (!p.ok) throw new Error(p.error);
  const n = p.value.n;
  if (n === 2 || n === 3) return '-1\n';
  return runToEnd(search(n, 'minconf', false)).col.map((c) => c + 1).join(' ') + '\n';
}
