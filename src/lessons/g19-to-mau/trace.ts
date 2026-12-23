// G19: tô tham lam lấy cận trên, rồi quay lui thử k = 1, 2, ... màu; in sắc số và cách tô nhỏ nhất theo từ điển.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, randomEdges, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G19Input = GraphInput;

export interface G19State {
  n: number;
  edges: GEdge[];
  greedy: number[]; // 0 = chưa tô
  color: number[]; // cách tô đang thử ở bước 2, 0 = chưa tô
  ub: number;
  k: number; // 0 khi còn ở bước 1
  phase: 1 | 2;
  calls: number;
  hidden: number;
}

export const SPEC: GraphSpec = { directed: false, weighted: false, maxN: 13, maxM: 78 };
export const LIMIT_N = 8;
export const LIMIT_M = 28;
const STEP_CAP = 1500;

function* run(input: G19Input, record: boolean): Generator<Step<G19State>, string, void> {
  const { n, edges } = input;
  const adj = new Array<number>(n).fill(0);
  for (const e of edges) {
    adj[e.u - 1] |= 1 << (e.v - 1);
    adj[e.v - 1] |= 1 << (e.u - 1);
  }
  const greedy = new Array<number>(n).fill(0);
  let color = new Array<number>(n).fill(0);
  let used: number[] = [];
  let ub = 0;
  let k = 0;
  let phase: 1 | 2 = 1;
  let calls = 0;
  let shown = 0;
  let hidden = 0;
  let askedGreedy = false;
  let askedBack = false;
  const want = () => {
    if (!record) return false;
    if (shown < STEP_CAP) {
      shown++;
      return true;
    }
    hidden++;
    return false;
  };
  const nbs = (v: number) => [...Array(n).keys()].filter((u) => (adj[v] >> u) & 1);
  const mk = (anchor: string, message: string, cur: { v?: number; bad?: number[] }, extra: Partial<Step<G19State>> = {}): Step<G19State> => {
    const marks: Mark[] = [];
    const cols = phase === 1 ? greedy : color;
    for (let x = 0; x < n; x++) {
      if (x === cur.v) marks.push({ target: `node:${x + 1}`, role: 'dang-xet' });
      else if (cur.bad?.includes(x)) marks.push({ target: `node:${x + 1}`, role: 'loai' });
      else if (cols[x]) marks.push({ target: `node:${x + 1}`, role: 'da-chot' });
    }
    edges.forEach((e, i) => {
      const a = e.u - 1;
      const b = e.v - 1;
      if (cur.v === undefined) return;
      if ((a === cur.v && cur.bad?.includes(b)) || (b === cur.v && cur.bad?.includes(a))) marks.push({ target: `edge:${i}`, role: 'loai' });
      else if ((a === cur.v && cols[b]) || (b === cur.v && cols[a])) marks.push({ target: `edge:${i}`, role: 'so-sanh' });
    });
    if (cur.v !== undefined) marks.push({ target: `cell:${phase},${cur.v + 1}`, role: 'dang-xet' });
    return {
      anchor,
      state: { n, edges, greedy: [...greedy], color: [...color], ub, k, phase, calls, hidden },
      marks,
      vars: { k: phase === 2 ? String(k) : '–', ub: ub ? String(ub) : '–', 'màu': cols.map((c) => c || '·').join(' ') },
      counters: { visit: calls },
      message,
      ...extra,
    };
  };

  // Bước 1: tham lam
  for (let v = 0; v < n; v++) {
    const before = nbs(v).filter((u) => u < v);
    let ban = 0;
    for (const u of before) ban |= 1 << greedy[u];
    let c = 1;
    while ((ban >> c) & 1) c++;
    if (want()) {
      const bannedList = [...new Set(before.map((u) => greedy[u]))].sort((a, b) => a - b);
      let extra: Partial<Step<G19State>> = {};
      if (!askedGreedy && before.length > 0) {
        askedGreedy = true;
        extra = {
          ask: {
            prompt: `Đỉnh ${v + 1}: các láng giềng đã tô dùng màu {${bannedList.join(', ')}}. Tham lam chọn màu nào?`,
            ...choices(
              String(c),
              [...new Set([Math.max(...bannedList) + 1, bannedList[0], c + 1])]
                .filter((x) => x !== c)
                .slice(0, 2)
                .map(String),
            ),
            explain: 'Tham lam lấy màu nhỏ nhất chưa bị láng giềng nào đã tô dùng.',
          },
        };
      }
      greedy[v] = c;
      ub = Math.max(ub, c);
      yield mk(
        'tham-lam',
        before.length
          ? `Tham lam: láng giềng đứng trước của ${v + 1} dùng màu {${bannedList.join(', ')}}, nên ${v + 1} lấy màu ${c}.`
          : `Tham lam: ${v + 1} chưa có láng giềng nào được tô, lấy màu 1.`,
        { v },
        extra,
      );
    } else {
      greedy[v] = c;
      ub = Math.max(ub, c);
    }
  }

  // Bước 2: quay lui
  function* paint(v: number, top: number): Generator<Step<G19State>, boolean, void> {
    calls++;
    if (v === n) {
      if (want()) yield mk('xong', `Tô xong cả ${n} đỉnh chỉ với ${k} màu!`, {});
      return true;
    }
    const lim = Math.min(k, top + 1);
    for (let c = 1; c <= lim; c++) {
      if (used[c] & adj[v]) {
        if (want()) {
          const bad = nbs(v).filter((u) => (used[c] >> u) & 1);
          yield mk('trung', `Màu ${c} cho ${v + 1}: trùng với láng giềng ${bad.map((u) => u + 1).join(', ')}.`, { v, bad });
        }
        continue;
      }
      color[v] = c;
      used[c] |= 1 << v;
      if (want()) yield mk('to', `Tô ${v + 1} màu ${c}${c === top + 1 ? ' (màu mới)' : ''}.${c === lim && lim < k ? ` Không thử màu lớn hơn ${lim}: đổi tên màu thì cũng như màu ${lim}.` : ''}`, { v });
      if (yield* paint(v + 1, Math.max(top, c))) return true;
      used[c] ^= 1 << v;
      color[v] = 0;
      if (want()) yield mk('xoa', `Gỡ màu ${c} khỏi ${v + 1} để thử màu khác.`, { v });
    }
    let extra: Partial<Step<G19State>> = {};
    if (record && !askedBack && shown < STEP_CAP) {
      askedBack = true;
      extra = {
        ask: {
          prompt: `Không màu nào trong 1..${lim} hợp với ${v + 1}. Làm gì tiếp?`,
          ...choices(v > 0 ? `lùi về ${v}, đổi màu của nó` : `kết luận ${k} màu là không đủ`, [`tô ${v + 1} màu ${k + 1}`, `bỏ qua ${v + 1}, tô tiếp ${v + 2}`]),
          explain: `Số màu đang bị giới hạn là ${k}. Đỉnh nào cũng phải được tô, nên chỉ còn cách quay lui sửa lựa chọn ở đỉnh trước.`,
        },
      };
    }
    if (want()) yield mk('het', `${v + 1} hết màu để thử: lùi lại.`, { v }, extra);
    return false;
  }

  phase = 2;
  for (k = 1; k < ub; k++) {
    used = new Array<number>(k + 1).fill(0);
    color = new Array<number>(n).fill(0);
    if (want()) yield mk('thu-k', `Tham lam dùng ${ub} màu. Thử xem ${k} màu có đủ không.`, {});
    const ok = yield* paint(0, 0);
    if (ok) {
      if (want()) yield mk('thu-k', `${k} màu là đủ, và mọi số nhỏ hơn đã thất bại: sắc số là ${k}.`, {});
      break;
    }
    if (want()) yield mk('thu-k', `Thử hết mà không tô được bằng ${k} màu.`, {});
  }
  if (k === ub) {
    color = [...greedy];
    if (record) yield mk('dung-tham-lam', ub === 1 ? 'Chỉ cần 1 màu: không có cặp nào kề nhau.' : `Mọi k < ${ub} đều thất bại: cách tô tham lam đã tối ưu.`, {});
  }
  if (record) yield mk('in', `Sắc số ${k}, cách tô ${color.join(' ')}. Đã gọi quay lui ${calls} lần.${hidden ? ` (Ẩn ${hidden} bước giữa cho gọn.)` : ''}`, {});
  return `${k}\n${color.join(' ')}`;
}

export const parseG19 = (text: string): ParseResult<G19Input> => parseGraph(text, SPEC);

export function* traceG19(input: G19Input): Generator<Step<G19State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], greedy: [], color: [], ub: 0, k: 0, phase: 1, calls: 0, hidden: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG19: GraphPreset[] = [
  {
    label: 'Ví dụ 1: tham lam hụt',
    kind: 'thuong',
    text: '6 6\n1 4\n1 6\n3 2\n3 6\n5 2\n5 4',
    pos: { 1: { x: 320, y: 50 }, 4: { x: 520, y: 140 }, 5: { x: 520, y: 290 }, 2: { x: 320, y: 370 }, 3: { x: 120, y: 290 }, 6: { x: 120, y: 140 } },
  },
  {
    label: 'Ví dụ 2',
    kind: 'thuong',
    text: '5 7\n1 2\n2 3\n3 4\n4 5\n5 1\n1 3\n1 4',
    pos: { 1: { x: 320, y: 60 }, 2: { x: 540, y: 170 }, 3: { x: 460, y: 340 }, 4: { x: 180, y: 340 }, 5: { x: 100, y: 170 } },
  },
  { label: 'Không có đường nối', kind: 'bien', text: '4 0' },
  {
    label: 'Vòng lẻ',
    kind: 'bien',
    text: '5 5\n1 2\n2 3\n3 4\n4 5\n5 1',
    pos: { 1: { x: 320, y: 60 }, 2: { x: 540, y: 170 }, 3: { x: 460, y: 340 }, 4: { x: 180, y: 340 }, 5: { x: 100, y: 170 } },
  },
  {
    label: 'Điểm lẻ loi đứng trước khối đầy đủ',
    kind: 'xau-nhat',
    text: '7 6\n4 5\n4 6\n4 7\n5 6\n5 7\n6 7',
    pos: { 1: { x: 80, y: 80 }, 2: { x: 80, y: 200 }, 3: { x: 80, y: 320 }, 4: { x: 330, y: 80 }, 5: { x: 550, y: 80 }, 6: { x: 330, y: 320 }, 7: { x: 550, y: 320 } },
  },
];

export const coreG19: SimCore<G19Input, G19State> = {
  inputHelp: 'Dòng đầu n m (n ≤ 13). m dòng u v: hai trạm u, v ở gần nhau nên phải khác tần số. Hình được vẽ khi n ≤ 8 và m ≤ 28; có thể sửa đồ thị bằng hình.',
  parse: parseG19,
  presets: presetsG19,
  random: () => {
    const n = randInt(4, 7);
    const es = randomEdges(n, randInt(n - 1, Math.min(n * (n - 1) / 2, n + 5)), false, randInt);
    return `${n} ${es.length}\n${es.map(([u, v]) => `${u} ${v}`).join('\n')}`;
  },
  trace: traceG19,
};

/** Giải trọn bài PHATSONG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG19(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
