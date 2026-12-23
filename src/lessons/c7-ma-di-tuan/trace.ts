// C7: mã đi tuần. Mỗi lời gọi go(r, c, step) đặt mã, liệt kê ô kế tiếp (kèm số lối ra), thử lần lượt, quay lui khi bế tắc.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export const DR = [-2, 2, 1, 2, -1, 1, -2, -1];
export const DC = [-1, 1, -2, -1, 2, 2, 1, -2];

export interface C7Input {
  n: number;
  r0: number;
  c0: number;
}

export interface Cand {
  r: number;
  c: number;
  deg: number; // -1 khi chế độ thứ tự cố định (không tính)
  d: number;
}

export interface C7State {
  n: number;
  board: number[][];
  cur: [number, number] | null;
  cand: Cand[];
  /** chỉ số ứng viên đang thử, -1 nếu chưa thử */
  tryIdx: number;
  warn: boolean;
  calls: number;
  backs: number;
}

const DUMMY = { anchor: '', state: null as unknown as C7State, marks: [], vars: {}, counters: {}, message: '' } as Step<C7State>;

export function parseC7(text: string): ParseResult<C7Input> {
  const parts = text.trim().split(/\s+/).filter(Boolean);
  if (parts.length !== 3 || parts.some((p) => !/^-?\d+$/.test(p))) return { ok: false, error: 'Nhập ba số nguyên: n r c (1 ≤ n ≤ 10, 1 ≤ r, c ≤ n).' };
  const [n, r0, c0] = parts.map(Number);
  if (n < 1 || n > 10) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10.` };
  if (r0 < 1 || r0 > n || c0 < 1 || c0 > n) return { ok: false, error: `Ô (${r0}, ${c0}) nằm ngoài bàn ${n} × ${n}.` };
  return { ok: true, value: { n, r0, c0 } };
}

const cell = (r: number, c: number) => `(${r + 1}, ${c + 1})`;

export function boardText(board: number[][]): string {
  return board.map((row) => row.join(' ')).join('\n');
}

interface RunResult {
  ok: boolean;
  board: number[][];
  calls: number;
  backs: number;
  recorded: number;
}

/** Ghi tối đa maxRec bước (chế độ thứ tự cố định có thể cần hàng trăm nghìn lời gọi). */
function* tour(input: C7Input, warn: boolean, record: boolean, maxRec = Infinity): Generator<Step<C7State>, RunResult, void> {
  const { n } = input;
  const board: number[][] = Array.from({ length: n }, () => new Array(n).fill(0));
  let cur: [number, number] | null = null;
  let cand: Cand[] = [];
  let tryIdx = -1;
  let calls = 0;
  let backs = 0;
  let recorded = 0;
  let askedPick = false;
  const rec = () => record && recorded < maxRec;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<C7State>> = {}): Step<C7State> => {
    if (!rec()) return DUMMY;
    recorded++;
    return {
      anchor,
      state: { n, board: board.map((row) => [...row]), cur, cand: cand.map((x) => ({ ...x })), tryIdx, warn, calls, backs },
      marks,
      vars: {
        bước: cur ? board[cur[0]][cur[1]] : '',
        ô: cur ? cell(cur[0], cur[1]) : '',
        'ứng viên': cand.length ? cand.map((x) => (warn ? `${cell(x.r, x.c)}:${x.deg}` : cell(x.r, x.c))).join(' ') : '–',
        'quay lui': backs,
      },
      counters: { visit: calls },
      message,
      ...extra,
    };
  };
  const free = (r: number, c: number) => r >= 0 && r < n && c >= 0 && c < n && board[r][c] === 0;
  const degree = (r: number, c: number) => {
    let k = 0;
    for (let d = 0; d < 8; d++) if (free(r + DR[d], c + DC[d])) k++;
    return k;
  };

  const go = function* (r: number, c: number, step: number): Generator<Step<C7State>, boolean, void> {
    calls++;
    board[r][c] = step;
    cur = [r, c];
    cand = [];
    tryIdx = -1;
    if (step === n * n) {
      if (rec()) yield mk('xong', `Bước ${step} = n²: mã đã đi qua cả ${n * n} ô. Báo thành công ngược lên mọi lời gọi.`, [{ target: `cell:${r},${c}`, role: 'ket-qua' }]);
      return true;
    }
    if (rec()) yield mk('dat', `Bước ${step}: mã đứng ở ô ${cell(r, c)}, ghi số ${step} vào ô.`, [{ target: `cell:${r},${c}`, role: 'dang-xet' }]);
    const list: Cand[] = [];
    for (let d = 0; d < 8; d++) {
      const nr = r + DR[d];
      const nc = c + DC[d];
      if (free(nr, nc)) list.push({ r: nr, c: nc, deg: warn ? degree(nr, nc) : -1, d });
    }
    if (warn) list.sort((a, b) => a.deg - b.deg || a.d - b.d);
    cand = list;
    if (rec()) {
      let msg: string;
      if (!list.length) msg = `Từ ${cell(r, c)} không còn ô trống nào mã nhảy tới được: bế tắc.`;
      else if (warn)
        msg = `Các ô kế tiếp và số lối ra của chúng: ${list.map((x) => `${cell(x.r, x.c)} có ${x.deg}`).join(', ')}. Thử ô ít lối ra nhất trước.`;
      else msg = `Các ô kế tiếp theo thứ tự hướng: ${list.map((x) => cell(x.r, x.c)).join(', ')}. Thử lần lượt, không ưu tiên.`;
      const extra: Partial<Step<C7State>> = {};
      if (warn && !askedPick && list.length >= 3 && list[0].deg < list[1].deg) {
        askedPick = true;
        const opts = list.slice(0, 4).map((x) => `${cell(x.r, x.c)}, ${x.deg} lối ra`);
        extra.ask = {
          prompt: `Mã đang ở ${cell(r, c)}. Theo Warnsdorff, ô nào được thử trước?`,
          options: opts,
          answer: 0,
          explain: `Ô ${cell(list[0].r, list[0].c)} có ít lối ra nhất (${list[0].deg}). Ô khó tới được đi trước, kẻo về sau nó bị bỏ lại thành ngõ cụt.`,
        };
      }
      yield mk('ung-vien', msg, list.map((x) => ({ target: `cell:${x.r},${x.c}`, role: 'so-sanh' as const })), extra);
    }
    for (let i = 0; i < list.length; i++) {
      const x = list[i];
      if (i > 0) {
        cur = [r, c];
        cand = list;
        tryIdx = i;
        if (rec())
          yield mk('thu', `Quay về ô ${cell(r, c)} (bước ${step}). Nhánh trước thất bại, thử ứng viên kế tiếp ${cell(x.r, x.c)}.`, [
            { target: `cell:${r},${c}`, role: 'dang-xet' },
            { target: `cell:${x.r},${x.c}`, role: 'so-sanh' },
          ]);
      }
      if (yield* go(x.r, x.c, step + 1)) return true;
    }
    board[r][c] = 0;
    backs++;
    cur = [r, c];
    cand = [];
    tryIdx = -1;
    if (rec()) yield mk('quay-lui', `Mọi hướng từ ${cell(r, c)} đều thất bại: xóa số ${step} khỏi ô, quay lui về bước ${step - 1}.`, [{ target: `cell:${r},${c}`, role: 'loai' }]);
    return false;
  };

  const ok = yield* go(input.r0 - 1, input.c0 - 1, 1);
  cur = null;
  cand = [];
  return { ok, board, calls, backs, recorded };
}

const PLAIN_LIMIT = 5;
const PLAIN_REC = 300;
/** n = 2, 3, 4 phải duyệt hết cây (tới hơn 2000 lời gọi): chỉ ghi phần đầu */
const WARN_REC = 2000;

const emptyState = (input: C7Input, warn: boolean): C7State => ({
  n: input.n,
  board: Array.from({ length: input.n }, () => new Array(input.n).fill(0)),
  cur: [input.r0 - 1, input.c0 - 1],
  cand: [],
  tryIdx: -1,
  warn,
  calls: 0,
  backs: 0,
});

export function* traceC7(input: C7Input, opts: Record<string, string>): Generator<Step<C7State>, string, void> {
  const { n, r0, c0 } = input;
  const warn = opts.mode !== 'thuong';
  if (n % 2 === 1 && (r0 + c0) % 2 === 1) {
    yield {
      anchor: 'to-mau',
      state: emptyState(input, warn),
      marks: [{ target: `cell:${r0 - 1},${c0 - 1}`, role: 'loai' }],
      vars: { ô: `(${r0}, ${c0})`, 'r + c': r0 + c0 },
      counters: {},
      message: `Tô bàn cờ như bàn cờ vua: mỗi nước mã đổi màu ô. n = ${n} lẻ nên màu của ô (1, 1) có ${(n * n + 1) / 2} ô, màu kia ${(n * n - 1) / 2} ô. Hành trình xen kẽ màu, dài ${n * n} ô lẻ, nên phải bắt đầu và kết thúc ở màu nhiều hơn. Ô (${r0}, ${c0}) có r + c lẻ: in -1 ngay, không cần quay lui.`,
    };
    return '-1';
  }
  if (!warn && n > PLAIN_LIMIT) {
    const res = runToEnd(tour(input, true, false));
    yield {
      anchor: res.ok ? 'in-kq' : 'khong-co',
      state: { ...emptyState(input, true), board: res.board, cur: null },
      marks: [],
      vars: { 'lời gọi (Warnsdorff)': res.calls },
      counters: {},
      message: `Quay lui thuần chỉ mô phỏng tới n = ${PLAIN_LIMIT}: với n = ${n} nó có thể cần hàng triệu lời gọi. Bảng dưới đây là kết quả của Warnsdorff (${res.calls} lời gọi).`,
    };
    return res.ok ? boardText(res.board) : '-1';
  }
  const res = yield* tour(input, warn, true, warn ? WARN_REC : PLAIN_REC);
  const summary: string[] = [];
  if (!warn) {
    const w = runToEnd(tour(input, true, false));
    summary.push(
      `Quay lui thuần cần ${res.calls} lời gọi và ${res.backs} lần quay lui${res.recorded >= PLAIN_REC ?` (chỉ ghi ${PLAIN_REC} bước đầu)` : ''}. Warnsdorff với cùng ô xuất phát: ${w.calls} lời gọi, ${w.backs} lần quay lui.`,
    );
  } else summary.push(`${res.calls} lời gọi, ${res.backs} lần quay lui${res.recorded >= WARN_REC ? ` (chỉ ghi ${WARN_REC} bước đầu)` : ''}.`);
  yield {
    anchor: res.ok ? 'in-kq' : 'khong-co',
    state: { n, board: res.board.map((row) => [...row]), cur: null, cand: [], tryIdx: -1, warn, calls: res.calls, backs: res.backs },
    marks: [],
    vars: { 'lời gọi': res.calls, 'quay lui': res.backs },
    counters: { visit: res.calls },
    message: res.ok ? `In bảng: số ở mỗi ô là bước mã đi qua ô đó. ${summary[0]}` : `Đã thử hết mọi nhánh mà không phủ được bàn ${n} × ${n}: in -1. ${summary[0]}`,
  };
  return res.ok ? boardText(res.board) : '-1';
}

export const presetsC7: Preset[] = [
  { label: '5 × 5 từ góc', kind: 'thuong', text: '5 1 1', options: { mode: 'warnsdorff' } },
  { label: '6 × 6 từ ô giữa', kind: 'thuong', text: '6 3 4', options: { mode: 'warnsdorff' } },
  { label: '8 × 8 (bàn cờ vua)', kind: 'thuong', text: '8 1 1', options: { mode: 'warnsdorff' } },
  { label: 'n lẻ, ô khác màu', kind: 'bien', text: '5 1 2', options: { mode: 'warnsdorff' } },
  { label: '4 × 4: không có hành trình', kind: 'bien', text: '4 1 1', options: { mode: 'warnsdorff' } },
  { label: 'Quay lui thuần 5 × 5', kind: 'xau-nhat', text: '5 1 1', options: { mode: 'thuong' } },
];

export const coreC7: SimCore<C7Input, C7State> = {
  inputHelp: 'Một dòng n r c: bàn n × n (1 ≤ n ≤ 10), mã xuất phát ở hàng r, cột c (đánh số từ 1).',
  parse: parseC7,
  presets: presetsC7,
  options: [
    {
      id: 'mode',
      label: 'Thứ tự thử',
      choices: [
        { value: 'warnsdorff', label: 'Warnsdorff (như code)' },
        { value: 'thuong', label: 'Quay lui thuần (n ≤ 5)' },
      ],
    },
  ],
  random: () => {
    const n = randInt(5, 8);
    const r = randInt(1, n);
    let c = randInt(1, n);
    if (n % 2 === 1 && (r + c) % 2 === 1) c = c > 1 ? c - 1 : c + 1;
    return `${n} ${r} ${c}`;
  },
  trace: traceC7,
};

/** Giải trọn bài MADITUAN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseC7(text);
  if (!p.ok) throw new Error(p.error);
  const { n, r0, c0 } = p.value;
  if (n % 2 === 1 && (r0 + c0) % 2 === 1) return '-1\n';
  const res = runToEnd(tour(p.value, true, false));
  return (res.ok ? boardText(res.board) : '-1') + '\n';
}
