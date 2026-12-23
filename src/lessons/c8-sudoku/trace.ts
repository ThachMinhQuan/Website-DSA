// C8: Sudoku. Mỗi lời gọi quét ô trống, chọn ô ít ứng viên nhất (hoặc ô trống đầu tiên), thử từng số, quay lui khi bế tắc.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C8Input {
  n: number;
  grid: number[][];
}

export interface C8State {
  n: number;
  g: number[][];
  given: boolean[][];
  /** số ứng viên của mỗi ô trống (chỉ có ở bước chọn ô), null nếu không hiện */
  counts: (number | null)[][] | null;
  cur: [number, number] | null;
  mrv: boolean;
  calls: number;
  backs: number;
}

const DUMMY = { anchor: '', state: null as unknown as C8State, marks: [], vars: {}, counters: {}, message: '' } as Step<C8State>;

export function parseC8(text: string): ParseResult<C8Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu là n (4 hoặc 9), sau đó n dòng, mỗi dòng n số từ 0 tới n (0 là ô trống).' };
  const n = Number(tok[0]);
  if (n !== 4 && n !== 9) return { ok: false, error: `n = ${n}: đề chỉ cho n = 4 hoặc n = 9.` };
  if (tok.length !== 1 + n * n) return { ok: false, error: `Cần đúng ${n * n} số sau n, đang có ${tok.length - 1}.` };
  const vals = tok.slice(1).map(Number);
  const bad = vals.findIndex((v) => v < 0 || v > n);
  if (bad >= 0) return { ok: false, error: `Ô hàng ${Math.floor(bad / n) + 1}, cột ${(bad % n) + 1} = ${vals[bad]}: phải từ 0 tới ${n}.` };
  return { ok: true, value: { n, grid: Array.from({ length: n }, (_, r) => vals.slice(r * n, r * n + n)) } };
}

const cell = (r: number, c: number) => `(${r + 1}, ${c + 1})`;
const popcount = (m: number) => {
  let k = 0;
  for (; m; m &= m - 1) k++;
  return k;
};
const digitsOf = (m: number, n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((v) => (m >> v) & 1);

interface RunResult {
  ok: boolean;
  g: number[][];
  calls: number;
  backs: number;
  recorded: number;
}

function* sudoku(input: C8Input, mrv: boolean, record: boolean, maxRec = Infinity): Generator<Step<C8State>, RunResult, void> {
  const { n } = input;
  const b = n === 4 ? 2 : 3;
  const g = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  const given = input.grid.map((row) => row.map((v) => v > 0));
  const rowM = new Array<number>(n).fill(0);
  const colM = new Array<number>(n).fill(0);
  const boxM = new Array<number>(n).fill(0);
  const boxOf = (r: number, c: number) => Math.floor(r / b) * b + Math.floor(c / b);
  const full = ((1 << (n + 1)) - 1) & ~1;
  let counts: (number | null)[][] | null = null;
  let cur: [number, number] | null = null;
  let calls = 0;
  let backs = 0;
  let recorded = 0;
  let asked = false;
  let filledByAlgo = 0;
  const rec = () => record && recorded < maxRec;
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<C8State>> = {}): Step<C8State> => {
    if (!rec()) return DUMMY;
    recorded++;
    return {
      anchor,
      state: { n, g: g.map((row) => [...row]), given, counts: counts ? counts.map((row) => [...row]) : null, cur, mrv, calls, backs },
      marks,
      vars: { ...vars, 'đã điền': filledByAlgo, 'quay lui': backs },
      counters: { visit: calls },
      message,
      ...extra,
    };
  };
  const toggle = (r: number, c: number, v: number) => {
    rowM[r] ^= 1 << v;
    colM[c] ^= 1 << v;
    boxM[boxOf(r, c)] ^= 1 << v;
  };

  // Đọc đề, kiểm tra mâu thuẫn
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const v = input.grid[r][c];
      if (!v) continue;
      if (((rowM[r] | colM[c] | boxM[boxOf(r, c)]) >> v) & 1) {
        if (rec()) {
          let other: [number, number] = [r, c];
          for (let i = 0; i < n; i++)
            for (let j = 0; j < n; j++)
              if ((i !== r || j !== c) && g[i][j] === v && (i === r || j === c || boxOf(i, j) === boxOf(r, c))) other = [i, j];
          const where = other[0] === r ? 'cùng hàng' : other[1] === c ? 'cùng cột' : 'cùng khối';
          yield mk(
            'mau-thuan',
            `Đề cho số ${v} ở ô ${cell(r, c)} nhưng số ${v} đã có ở ô ${cell(other[0], other[1])} (${where}). Đề mâu thuẫn, không cần quay lui.`,
            [
              { target: `cell:${r},${c}`, role: 'loai' },
              { target: `cell:${other[0]},${other[1]}`, role: 'loai' },
            ],
            { ô: cell(r, c) },
          );
        }
        return { ok: false, g, calls, backs, recorded };
      }
      g[r][c] = v;
      toggle(r, c, v);
    }

  const solve = function* (): Generator<Step<C8State>, boolean, void> {
    calls++;
    let br = -1;
    let bc = -1;
    let best = n + 1;
    let bestMask = 0;
    const cnt: (number | null)[][] = Array.from({ length: n }, () => new Array<number | null>(n).fill(null));
    const empties: { r: number; c: number; k: number }[] = [];
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++)
        if (g[r][c] === 0) {
          const m = full & ~(rowM[r] | colM[c] | boxM[boxOf(r, c)]);
          const k = popcount(m);
          cnt[r][c] = k;
          empties.push({ r, c, k });
          if (mrv ? k < best : br < 0) {
            best = k;
            br = r;
            bc = c;
            bestMask = m;
          }
        }
    if (br < 0) {
      counts = null;
      cur = null;
      if (rec()) yield mk('xong', 'Không còn ô trống: bảng đã điền đầy và hợp lệ. Báo thành công ngược lên.', [], { ô: '–', 'ứng viên': '–' });
      return true;
    }
    counts = cnt;
    cur = [br, bc];
    const ds = digitsOf(bestMask, n);
    if (rec()) {
      const extra: Partial<Step<C8State>> = {};
      const others = empties.filter((e) => e.k > best);
      if (mrv && !asked && others.length >= 3) {
        asked = true;
        extra.ask = {
          prompt: 'Code sẽ chọn ô trống nào để điền tiếp?',
          options: [`${cell(br, bc)}: ${best} ứng viên`, ...others.slice(0, 3).map((e) => `${cell(e.r, e.c)}: ${e.k} ứng viên`)],
          answer: 0,
          explain: `Ô ít ứng viên nhất được chọn (hòa thì lấy ô gặp trước theo hàng). Ô ${cell(br, bc)} chỉ có ${best} khả năng nên cây con nhỏ nhất.`,
        };
      }
      const msg =
        best === 0
          ? `Ô ${cell(br, bc)} không còn số nào điền được (hàng, cột, khối đã dùng hết): bế tắc ngay.`
          : mrv
            ? `Quét ${empties.length} ô trống, đếm số điền được của từng ô. Ô ${cell(br, bc)} ít nhất: ${best} số {${ds.join(', ')}}.`
            : `Lấy ô trống đầu tiên theo hàng: ${cell(br, bc)}, điền được ${best} số {${ds.join(', ')}}.`;
      yield mk('chon-o', msg, [{ target: `cell:${br},${bc}`, role: best === 0 ? 'loai' : 'dang-xet' }], { ô: cell(br, bc), 'ứng viên': ds.length ? ds.join(' ') : '∅' }, extra);
    }
    counts = null;
    for (const v of ds) {
      g[br][bc] = v;
      toggle(br, bc, v);
      filledByAlgo++;
      cur = [br, bc];
      if (rec()) yield mk('dat', `Điền ${v} vào ô ${cell(br, bc)}${ds.length > 1 ? ` (thử số ${ds.indexOf(v) + 1}/${ds.length})` : ', số duy nhất có thể'}.`, [{ target: `cell:${br},${bc}`, role: 'dang-xet' }], { ô: cell(br, bc), 'ứng viên': ds.join(' ') });
      if (yield* solve()) return true;
      g[br][bc] = 0;
      toggle(br, bc, v);
      filledByAlgo--;
      cur = [br, bc];
      counts = null;
      if (rec()) yield mk('go', `Điền ${v} ở ${cell(br, bc)} dẫn tới bế tắc: xóa ${v}, thử số tiếp theo.`, [{ target: `cell:${br},${bc}`, role: 'so-sanh' }], { ô: cell(br, bc), 'ứng viên': ds.join(' ') });
    }
    backs++;
    cur = [br, bc];
    counts = null;
    if (rec()) yield mk('quay-lui', `Ô ${cell(br, bc)} đã thử hết số: trả false, quay lui về ô điền trước đó.`, [{ target: `cell:${br},${bc}`, role: 'loai' }], { ô: cell(br, bc), 'ứng viên': ds.join(' ') || '∅' });
    return false;
  };

  const ok = yield* solve();
  counts = null;
  cur = null;
  return { ok, g, calls, backs, recorded };
}

const REC = { mrv: 3000, thuong: 600 };

export function* traceC8(input: C8Input, opts: Record<string, string>): Generator<Step<C8State>, string, void> {
  const mrv = opts.mode !== 'thuong';
  const cap = mrv ? REC.mrv : REC.thuong;
  const res = yield* sudoku(input, mrv, true, cap);
  const given = input.grid.map((row) => row.map((v) => v > 0));
  let note = `${res.calls} lời gọi, ${res.backs} lần quay lui${res.recorded >= cap ? ` (chỉ ghi ${cap} bước đầu)` : ''}.`;
  if (!mrv && res.calls > 0) {
    const w = runToEnd(sudoku(input, true, false));
    note += ` Chọn ô ít ứng viên nhất: ${w.calls} lời gọi, ${w.backs} lần quay lui.`;
  }
  yield {
    anchor: res.ok ? 'in-kq' : 'khong-co',
    state: { n: input.n, g: res.ok ? res.g.map((row) => [...row]) : input.grid.map((row) => [...row]), given, counts: null, cur: null, mrv, calls: res.calls, backs: res.backs },
    marks: [],
    vars: { 'lời gọi': res.calls, 'quay lui': res.backs },
    counters: { visit: res.calls },
    message: res.ok ? `In bảng đã giải. ${note}` : `Không có cách điền: in -1. ${res.calls ? note : ''}`.trim(),
  };
  return res.ok ? res.g.map((row) => row.join(' ')).join('\n') : '-1';
}

const MED9 = `9
9 0 6 0 7 0 4 0 2
0 3 0 1 0 9 0 8 0
5 0 0 0 2 0 0 0 6
0 9 1 0 0 0 7 4 0
7 0 0 9 0 2 0 0 8
0 5 8 0 0 0 2 9 0
3 0 0 0 5 0 0 0 4
0 7 0 2 0 3 0 6 0
1 0 5 0 4 0 3 0 9`;

const HARD9 = `9
0 1 0 0 0 5 4 3 2
0 0 2 0 0 0 0 0 0
5 8 7 0 0 0 0 0 0
0 0 0 5 8 0 7 0 0
0 4 3 0 0 2 6 0 0
0 0 0 0 0 0 0 0 0
0 0 9 6 0 0 0 0 4
8 0 0 2 0 0 0 6 0
0 0 0 0 0 0 3 0 9`;

export const presetsC8: Preset[] = [
  { label: '4 × 4 dễ', kind: 'thuong', text: '4\n1 0 0 0\n0 0 3 0\n0 4 0 0\n0 0 0 2', options: { mode: 'mrv' } },
  { label: '9 × 9 vừa', kind: 'thuong', text: MED9, options: { mode: 'mrv' } },
  { label: 'Ô hết ứng viên', kind: 'bien', text: '4\n0 2 3 0\n0 1 0 0\n4 0 0 0\n0 0 0 0', options: { mode: 'mrv' } },
  { label: 'Đề mâu thuẫn', kind: 'bien', text: '4\n1 0 0 1\n0 0 0 0\n0 0 0 0\n0 0 0 0', options: { mode: 'mrv' } },
  { label: '9 × 9 chỉ 24 ô cho sẵn', kind: 'xau-nhat', text: HARD9, options: { mode: 'mrv' } },
  { label: 'Cùng đề, điền theo hàng', kind: 'xau-nhat', text: HARD9, options: { mode: 'thuong' } },
];

function randomPuzzle(): string {
  const n = Math.random() < 0.5 ? 4 : 9;
  const b = n === 4 ? 2 : 3;
  const shuffle = <T,>(a: T[]) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const idx = (k: number) => Array.from({ length: k }, (_, i) => i);
  const rows = shuffle(idx(b)).flatMap((bb) => shuffle(idx(b)).map((x) => bb * b + x));
  const cols = shuffle(idx(b)).flatMap((bb) => shuffle(idx(b)).map((x) => bb * b + x));
  const digits = [0, ...shuffle(idx(n).map((i) => i + 1))];
  const g = rows.map((r) => cols.map((c) => digits[((b * (r % b) + Math.floor(r / b) + c) % n) + 1]));
  const holes = n === 4 ? randInt(8, 11) : randInt(40, 50);
  for (const k of shuffle(idx(n * n)).slice(0, holes)) g[Math.floor(k / n)][k % n] = 0;
  return `${n}\n${g.map((row) => row.join(' ')).join('\n')}`;
}

export const coreC8: SimCore<C8Input, C8State> = {
  inputHelp: 'Dòng đầu n (4 hoặc 9), sau đó n dòng, mỗi dòng n số từ 0 tới n; 0 là ô trống.',
  parse: parseC8,
  presets: presetsC8,
  options: [
    {
      id: 'mode',
      label: 'Chọn ô',
      choices: [
        { value: 'mrv', label: 'Ít ứng viên nhất (như code)' },
        { value: 'thuong', label: 'Ô trống đầu tiên theo hàng' },
      ],
    },
  ],
  random: randomPuzzle,
  trace: traceC8,
};

/** Giải trọn bài SUDOKU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseC8(text);
  if (!p.ok) throw new Error(p.error);
  const res = runToEnd(sudoku(p.value, true, false));
  return (res.ok ? res.g.map((row) => row.join(' ')).join('\n') : '-1') + '\n';
}
