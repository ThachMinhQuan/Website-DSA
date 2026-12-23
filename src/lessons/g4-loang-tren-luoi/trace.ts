// G4: loang BFS trên lưới, đếm đảo và diện tích lớn nhất theo 4 hướng và 8 hướng.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface G4Input {
  r: number;
  c: number;
  land: boolean[][];
}

export interface G4State {
  r: number;
  c: number;
  land: boolean[][];
  /** số hiệu đảo của từng ô đất (0: chưa loang tới) */
  label: number[][];
  queue: [number, number][];
  dirs: number;
  cnt: number;
  best: number;
}

export const LIMIT = 8;
const D8: [number, number][] = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
];

const DUMMY = { anchor: '', state: null as unknown as G4State, marks: [], vars: {}, counters: {}, message: '' } as Step<G4State>;

function* pass(input: G4Input, dirs: number, record: boolean): Generator<Step<G4State>, [number, number], void> {
  const { r, c, land } = input;
  const label = Array.from({ length: r }, () => new Array<number>(c).fill(0));
  let queue: [number, number][] = [];
  let head = 0;
  let cnt = 0;
  let best = 0;
  let asked = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<G4State>> = {}): Step<G4State> =>
    record ? { anchor, state: { r, c, land, label: label.map((x) => [...x]), queue: queue.slice(head), dirs, cnt, best }, marks, vars, counters: { ...counters }, message, ...extra } : DUMMY;
  const regionMarks = (cur: [number, number] | null): Mark[] => {
    const out: Mark[] = [];
    const inQ = new Set(queue.slice(head).map(([i, j]) => `${i},${j}`));
    for (let i = 0; i < r; i++)
      for (let j = 0; j < c; j++) {
        if (!label[i][j]) continue;
        const key = `${i},${j}`;
        if (cur && cur[0] === i && cur[1] === j) out.push({ target: key, role: 'dang-xet' });
        else if (inQ.has(key)) out.push({ target: key, role: 'so-sanh' });
        else out.push({ target: key, role: label[i][j] === cnt ? 'ket-qua' : 'da-chot' });
      }
    return out;
  };
  for (let si = 0; si < r; si++)
    for (let sj = 0; sj < c; sj++) {
      if (!land[si][sj] || label[si][sj]) continue;
      cnt++;
      label[si][sj] = cnt;
      queue = [[si, sj]];
      head = 0;
      if (record) yield mk('vung-moi', `Ô (${si + 1}, ${sj + 1}) là đất chưa thuộc đảo nào: phát hiện đảo thứ ${cnt}. Đánh dấu và đưa vào hàng đợi.`, regionMarks(null), { 'đảo': cnt });
      while (head < queue.length) {
        const [i, j] = queue[head++];
        counters.visit++;
        let extra: Partial<Step<G4State>> = {};
        if (record && !asked) {
          const diag = D8.slice(4).find(([di, dj]) => {
            const a = i + di;
            const b = j + dj;
            return a >= 0 && a < r && b >= 0 && b < c && land[a][b] && !label[a][b] && !land[i][b] && !land[a][j];
          });
          if (diag) {
            asked = true;
            const [a, b] = [i + diag[0], j + diag[1]];
            const yes = dirs === 8;
            extra = {
              ask: {
                prompt: `Ô (${a + 1}, ${b + 1}) là đất, chỉ chạm ô (${i + 1}, ${j + 1}) ở góc. Với cách nối ${dirs} hướng, nó có được loang tới từ đây không?`,
                ...choices(yes ? 'có' : 'không', [yes ? 'không' : 'có']),
                explain: yes ? 'Nối 8 hướng tính cả bốn ô chéo góc là hàng xóm.' : 'Nối 4 hướng chỉ tính trên, dưới, trái, phải; ô chéo góc không phải hàng xóm.',
              },
            };
          }
        }
        if (record) yield mk('lay', `Lấy ô (${i + 1}, ${j + 1}) ở đầu hàng đợi, xét ${dirs} ô xung quanh.`, regionMarks([i, j]), { 'ô': `(${i + 1}, ${j + 1})` }, extra);
        for (let d = 0; d < dirs; d++) {
          const a = i + D8[d][0];
          const b = j + D8[d][1];
          counters.compare++;
          if (a < 0 || a >= r || b < 0 || b >= c || !land[a][b] || label[a][b]) continue;
          label[a][b] = cnt;
          queue.push([a, b]);
          if (record) yield mk('loang', `Ô (${a + 1}, ${b + 1}) là đất chưa đánh dấu: thuộc đảo ${cnt}, đưa vào hàng đợi.`, regionMarks([i, j]), { 'ô mới': `(${a + 1}, ${b + 1})`, 'đã có': queue.length });
        }
      }
      best = Math.max(best, queue.length);
      if (record) yield mk('dien-tich', `Hàng đợi rỗng: đảo ${cnt} có ${queue.length} ô. Lớn nhất tới giờ: ${best}.`, regionMarks(null), { 'diện tích': queue.length, 'lớn nhất': best });
    }
  queue = [];
  head = 0;
  return [cnt, best];
}

function* run(input: G4Input, record: boolean, show: number): Generator<Step<G4State>, string, void> {
  const res: Record<number, [number, number]> = {};
  for (const dirs of [4, 8]) res[dirs] = dirs === show ? yield* pass(input, dirs, record) : runToEnd(pass(input, dirs, false));
  const text = `${res[4][0]} ${res[4][1]}\n${res[8][0]} ${res[8][1]}`;
  if (record)
    yield {
      anchor: 'in',
      state: { r: input.r, c: input.c, land: input.land, label: [], queue: [], dirs: show, cnt: res[show][0], best: res[show][1] },
      marks: [],
      vars: { '4 hướng': `${res[4][0]} đảo, lớn nhất ${res[4][1]}`, '8 hướng': `${res[8][0]} đảo, lớn nhất ${res[8][1]}` },
      counters: {},
      message: `Nối 4 hướng: ${res[4][0]} đảo, lớn nhất ${res[4][1]} ô. Nối 8 hướng: ${res[8][0]} đảo, lớn nhất ${res[8][1]} ô (đảo chạm góc được gộp lại).`,
    };
  return text;
}

export function parseG4(text: string): ParseResult<G4Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số r, c.' };
  const r = Number(tok[0]);
  const c = Number(tok[1]);
  if (!Number.isInteger(r) || r < 1 || r > 700) return { ok: false, error: `r = ${tok[0]}: đề cho 1 ≤ r ≤ 700.` };
  if (!Number.isInteger(c) || c < 1 || c > 700) return { ok: false, error: `c = ${tok[1]}: đề cho 1 ≤ c ≤ 700.` };
  if (tok.length !== 2 + r) return { ok: false, error: `Cần đúng ${r} dòng ảnh sau dòng đầu, đang có ${tok.length - 2}.` };
  const land: boolean[][] = [];
  for (let i = 0; i < r; i++) {
    const row = tok[2 + i];
    if (row.length !== c) return { ok: false, error: `Dòng ảnh ${i + 1} có ${row.length} ký tự, cần đúng ${c}.` };
    if (!/^[#.]+$/.test(row)) return { ok: false, error: `Dòng ảnh ${i + 1}: chỉ dùng '#' (đất) và '.' (nước).` };
    land.push([...row].map((ch) => ch === '#'));
  }
  return { ok: true, value: { r, c, land } };
}

export function* traceG4(input: G4Input, opts: Record<string, string> = {}): Generator<Step<G4State>, string, void> {
  const show = opts.mode === '8' ? 8 : 4;
  if (input.r > LIMIT || input.c > LIMIT) {
    const res = runToEnd(run(input, false, show));
    yield { anchor: 'in', state: { r: 0, c: 0, land: [], label: [], queue: [], dirs: show, cnt: 0, best: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi r, c ≤ ${LIMIT}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true, show);
}

export const presetsG4: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '4 5\n##..#\n#..#.\n..##.\n#...#' },
  { label: 'Ví dụ, nối 8 hướng', kind: 'thuong', text: '4 5\n##..#\n#..#.\n..##.\n#...#', options: { mode: '8' } },
  { label: 'Bàn cờ', kind: 'bien', text: '4 4\n#.#.\n.#.#\n#.#.\n.#.#' },
  { label: 'Toàn nước', kind: 'bien', text: '2 3\n...\n...' },
  { label: 'Đảo hình xoắn', kind: 'xau-nhat', text: '7 7\n#######\n......#\n#####.#\n#...#.#\n#.###.#\n#.....#\n#######' },
];

export const coreG4: SimCore<G4Input, G4State> = {
  inputHelp: "Dòng đầu r c (≤ 700). r dòng sau, mỗi dòng c ký tự: '#' là đất, '.' là nước. Hình được vẽ khi r, c ≤ 8; chọn cách nối để xem lượt loang tương ứng.",
  parse: parseG4,
  presets: presetsG4,
  options: [
    {
      id: 'mode',
      label: 'Lượt được vẽ',
      choices: [
        { value: '4', label: 'Nối 4 hướng' },
        { value: '8', label: 'Nối 8 hướng' },
      ],
    },
  ],
  random: () => {
    const r = randInt(4, 7);
    const c = randInt(4, 8);
    const rows = Array.from({ length: r }, () => Array.from({ length: c }, () => (Math.random() < 0.45 ? '#' : '.')).join(''));
    return `${r} ${c}\n${rows.join('\n')}`;
  },
  trace: traceG4,
};

/** Giải trọn bài VETINH bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG4(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false, 4))}\n`;
}
