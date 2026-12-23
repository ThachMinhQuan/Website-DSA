// G18: quay lui tìm đường Hamilton nhỏ nhất theo từ điển, nhớ các trạng thái (mask, v) đã thất bại.
// Tuỳ chọn "thuần" chỉ đổi cách vẽ (bỏ nhớ) để so số lời gọi; kết quả luôn như nhau.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G18Input = GraphInput;

export interface G18State {
  n: number;
  edges: GEdge[];
  path: number[];
  calls: number;
  memoHits: number;
  deadCount: number;
  found: boolean;
  hidden: number;
}

export const SPEC: GraphSpec = { directed: false, weighted: false, maxN: 16, maxM: 120 };
export const LIMIT_N = 8;
export const LIMIT_M = 20;
const STEP_CAP = 1200;

function* run(input: G18Input, record: boolean, memo = true): Generator<Step<G18State>, string, void> {
  const { n, edges } = input;
  const nb: number[][] = Array.from({ length: n }, () => []);
  const eid = new Map<number, number>();
  edges.forEach((e, k) => {
    nb[e.u - 1].push(e.v - 1);
    nb[e.v - 1].push(e.u - 1);
    eid.set(Math.min(e.u, e.v) * 64 + Math.max(e.u, e.v), k);
  });
  for (const a of nb) a.sort((x, y) => x - y);
  const full = (1 << n) - 1;
  const dead: Uint8Array[] = Array.from({ length: 1 << n }, () => new Uint8Array(n));
  const path: number[] = [];
  let calls = 0;
  let memoHits = 0;
  let deadCount = 0;
  let found = false;
  let shown = 0;
  let hidden = 0;
  let askedMemo = false;
  let askedFail = false;
  const edgeOf = (a: number, b: number) => eid.get(Math.min(a, b) * 64 + Math.max(a, b)) as number;
  const want = () => {
    if (!record) return false;
    if (shown < STEP_CAP) {
      shown++;
      return true;
    }
    hidden++;
    return false;
  };
  const mk = (anchor: string, message: string, cur: { w?: number; skip?: number }, extra: Partial<Step<G18State>> = {}): Step<G18State> => {
    const marks: Mark[] = [];
    const onPath = new Set(path);
    const v = path[path.length - 1];
    for (let x = 0; x < n; x++) {
      if (x === cur.skip) marks.push({ target: `node:${x + 1}`, role: 'loai' });
      else if (x === cur.w) marks.push({ target: `node:${x + 1}`, role: 'so-sanh' });
      else if (found && onPath.has(x)) marks.push({ target: `node:${x + 1}`, role: 'ket-qua' });
      else if (x === v) marks.push({ target: `node:${x + 1}`, role: 'dang-xet' });
      else if (onPath.has(x)) marks.push({ target: `node:${x + 1}`, role: 'da-chot' });
    }
    for (let i = 0; i + 1 < path.length; i++) marks.push({ target: `edge:${edgeOf(path[i] + 1, path[i + 1] + 1)}`, role: found ? 'ket-qua' : 'da-chot' });
    const t = cur.w ?? cur.skip;
    if (t !== undefined && v !== undefined) marks.push({ target: `edge:${edgeOf(v + 1, t + 1)}`, role: cur.skip !== undefined ? 'loai' : 'dang-xet' });
    const mask = path.reduce((s, x) => s | (1 << x), 0);
    return {
      anchor,
      state: { n, edges, path: path.map((x) => x + 1), calls, memoHits, deadCount, found, hidden },
      marks,
      vars: { 'đường': path.map((x) => x + 1).join(' ') || '–', mask: mask.toString(2).padStart(n, '0') },
      counters: { visit: calls, compare: memoHits },
      message,
      ...extra,
    };
  };
  function* dfs(v: number, mask: number): Generator<Step<G18State>, boolean, void> {
    path.push(v);
    calls++;
    if (want()) yield mk('vao', `Đi tới ${v + 1}. Đường hiện tại ${path.map((x) => x + 1).join(' → ')} (${path.length}/${n} điểm).`, {});
    if (mask === full) {
      found = true;
      if (want()) yield mk('du', `Đã qua đủ ${n} điểm: tìm được đường Hamilton.`, {});
      return true;
    }
    for (const w of nb[v]) {
      if ((mask >> w) & 1) continue;
      const nm = mask | (1 << w);
      if (memo && dead[nm][w]) {
        memoHits++;
        if (want()) {
          let extra: Partial<Step<G18State>> = {};
          if (!askedMemo) {
            askedMemo = true;
            extra = {
              ask: {
                prompt: `Đi tới ${w + 1} sẽ được tập đã thăm {${[...Array(n).keys()].filter((x) => (nm >> x) & 1).map((x) => x + 1).join(', ')}} và đứng ở ${w + 1}. Trạng thái này đã từng thất bại. Có thử lại không?`,
                ...choices('không: phần còn lại chỉ phụ thuộc vào tập đã thăm và đỉnh đang đứng, chắc chắn lại thất bại', ['có: thứ tự đi trước đó khác nên có thể thành công', 'có, nếu đỉnh xuất phát khác']),
                explain: 'Cách đi tiếp chỉ phụ thuộc vào (tập đã thăm, đỉnh hiện tại), không phụ thuộc thứ tự đã đi. Đây chính là trạng thái của QHĐ bitmask ở bài E12.',
              },
            };
          }
          yield mk('nho', `Thử ${w + 1}: trạng thái (tập đã thăm, ${w + 1}) đã biết là thất bại, bỏ qua không gọi lại.`, { skip: w }, extra);
        }
        continue;
      }
      if (yield* dfs(w, nm)) return true;
    }
    if (memo) {
      dead[mask][v] = 1;
      deadCount++;
    }
    let extra: Partial<Step<G18State>> = {};
    if (record && !askedFail && shown < STEP_CAP) {
      askedFail = true;
      extra = {
        ask: {
          prompt: `Từ ${v + 1} không còn láng giềng nào đi tiếp được mà vẫn thiếu ${n - path.length} điểm. Làm gì?`,
          ...choices(`ghi nhớ thất bại, bỏ ${v + 1} khỏi đường và lùi về ${path.length > 1 ? path[path.length - 2] + 1 : 'đỉnh xuất phát kế tiếp'}`, ['in NO ngay', `quay lại đầu, xuất phát từ ${v + 1}`]),
          explain: 'Quay lui: huỷ lựa chọn cuối cùng và thử lựa chọn kế tiếp ở bước trước. Chỉ in NO khi mọi đỉnh xuất phát đều thất bại.',
        },
      };
    }
    if (want()) yield mk('that-bai', `${v + 1} hết lựa chọn: ${memo ? 'ghi nhớ trạng thái này là thất bại, ' : ''}lùi lại.`, {}, extra);
    path.pop();
    if (path.length && want()) yield mk('lui', `Lùi về ${path[path.length - 1] + 1}, thử láng giềng kế tiếp của nó.`, {});
    return false;
  }
  for (let s = 0; s < n; s++) {
    if (want()) yield mk('goc', s === 0 ? `Thử xuất phát từ điểm 1 (nhỏ nhất).` : `Mọi đường xuất phát từ ${s} đều hỏng. Thử xuất phát từ ${s + 1}.`, { w: s });
    if (yield* dfs(s, 1 << s)) {
      if (record) yield mk('in', `Đường Hamilton nhỏ nhất theo từ điển: ${path.map((x) => x + 1).join(' ')}. Đã gọi ${calls} lần${memo ? `, nhớ chặn ${memoHits} lần` : ''}.${hidden ? ` (Ẩn ${hidden} bước giữa cho gọn.)` : ''}`, {});
      return `YES\n${path.map((x) => x + 1).join(' ')}`;
    }
  }
  if (record) yield mk('khong', `Mọi đỉnh xuất phát đều thất bại: không có đường Hamilton. Đã gọi ${calls} lần${memo ? `, nhớ chặn ${memoHits} lần` : ''}.${hidden ? ` (Ẩn ${hidden} bước giữa cho gọn.)` : ''}`, {});
  return 'NO';
}

export const parseG18 = (text: string): ParseResult<G18Input> => parseGraph(text, SPEC);

export function* traceG18(input: G18Input, opts: Record<string, string> = {}): Generator<Step<G18State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], path: [], calls: 0, memoHits: 0, deadCount: 0, found: false, hidden: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true, opts.mode !== 'thuan');
}

export const presetsG18: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '6 8\n1 2\n1 3\n2 3\n2 4\n3 5\n4 5\n4 6\n5 6',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 220, y: 80 }, 3: { x: 220, y: 320 }, 4: { x: 420, y: 80 }, 5: { x: 420, y: 320 }, 6: { x: 570, y: 200 } },
  },
  {
    label: 'Hình sao',
    kind: 'thuong',
    text: '5 4\n1 2\n1 3\n1 4\n1 5',
    pos: { 1: { x: 320, y: 200 }, 2: { x: 140, y: 80 }, 3: { x: 500, y: 80 }, 4: { x: 500, y: 330 }, 5: { x: 140, y: 330 } },
  },
  { label: 'Một điểm', kind: 'bien', text: '1 0' },
  {
    label: 'Cần lùi nhiều',
    kind: 'bien',
    text: '6 7\n1 2\n1 3\n2 3\n3 4\n2 5\n4 6\n5 6',
    pos: { 1: { x: 70, y: 200 }, 2: { x: 220, y: 90 }, 3: { x: 220, y: 310 }, 4: { x: 410, y: 310 }, 5: { x: 410, y: 90 }, 6: { x: 570, y: 200 } },
  },
  {
    label: 'Khối đầy đủ và điểm lẻ loi',
    kind: 'xau-nhat',
    text: '6 10\n1 2\n1 3\n1 4\n1 5\n2 3\n2 4\n2 5\n3 4\n3 5\n4 5',
    options: { mode: 'nho' },
    pos: { 1: { x: 320, y: 60 }, 2: { x: 530, y: 170 }, 3: { x: 450, y: 350 }, 4: { x: 190, y: 350 }, 5: { x: 110, y: 170 }, 6: { x: 600, y: 360 } },
  },
];

export const coreG18: SimCore<G18Input, G18State> = {
  inputHelp: 'Dòng đầu n m (n ≤ 16). m dòng u v: có đường đi thẳng giữa hai điểm u, v (hai chiều, không lặp). Hình được vẽ khi n ≤ 8 và m ≤ 20; có thể sửa đồ thị bằng hình.',
  parse: parseG18,
  presets: presetsG18,
  options: [
    {
      id: 'mode',
      label: 'Cách quay lui',
      choices: [
        { value: 'nho', label: 'Có nhớ trạng thái thất bại (như code)' },
        { value: 'thuan', label: 'Quay lui thuần (để so số lời gọi)' },
      ],
    },
  ],
  random: () => {
    const n = randInt(5, 7);
    const es = randomEdges(n, randInt(n, n + 4), false, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG18,
};

/** Giải trọn bài THAMQUAN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG18(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
