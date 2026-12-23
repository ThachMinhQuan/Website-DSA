// G17: Hierholzer không đệ quy. Đi theo cạnh chưa dùng; hết cạnh thì lùi và ghi đỉnh vào đường (ngược).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { parseGraph, type GraphInput, type GraphPreset, type GraphSpec } from '../_do-thi/kit';

export type G17Input = GraphInput;

export interface G17State {
  n: number;
  edges: GEdge[];
  deg: number[];
  stack: number[];
  path: number[];
  used: boolean[];
  done: boolean;
}

export const SPEC: GraphSpec = { directed: false, weighted: false, maxN: 100000, maxM: 100000, minM: 1 };
export const LIMIT_N = 12;
export const LIMIT_M = 20;

const DUMMY = { anchor: '', state: null as unknown as G17State, marks: [], vars: {}, counters: {}, message: '' } as Step<G17State>;

function* run(input: G17Input, record: boolean): Generator<Step<G17State>, string, void> {
  const { n, edges } = input;
  const m = edges.length;
  const adj: [number, number][][] = Array.from({ length: n + 1 }, () => []);
  edges.forEach((e, k) => {
    adj[e.u].push([e.v, k]);
    adj[e.v].push([e.u, k]);
  });
  const deg = adj.map((a) => a.length);
  const used = new Array<boolean>(m).fill(false);
  const ptr = new Array<number>(n + 1).fill(0);
  let st: number[] = [];
  const path: number[] = [];
  let done = false;
  let askedBack = false;
  const counters = { visit: 0, assign: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; e?: number; oddHot?: number[] }, vars: Record<string, string | number>, extra: Partial<Step<G17State>> = {}): Step<G17State> => {
    if (!record) return DUMMY;
    const marks: Mark[] = [];
    const onStack = new Set(st);
    const odd = new Set(cur.oddHot ?? []);
    const top = st[st.length - 1];
    for (let x = 1; x <= n; x++) {
      if (odd.has(x)) marks.push({ target: `node:${x}`, role: 'ket-qua' });
      else if (x === (cur.u ?? top)) marks.push({ target: `node:${x}`, role: 'dang-xet' });
      else if (onStack.has(x)) marks.push({ target: `node:${x}`, role: 'so-sanh' });
      else if (path.includes(x)) marks.push({ target: `node:${x}`, role: 'da-chot' });
    }
    used.forEach((u, k) => {
      if (k === cur.e) marks.push({ target: `edge:${k}`, role: 'dang-xet' });
      else if (u) marks.push({ target: `edge:${k}`, role: done ? 'ket-qua' : 'da-chot' });
    });
    return { anchor, state: { n, edges, deg, stack: [...st], path: [...path], used: [...used], done }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  let odd = 0;
  let start = 0;
  const oddList: number[] = [];
  for (let u = n; u >= 1; u--) {
    if (adj[u].length % 2 === 1) {
      odd++;
      start = u;
      oddList.unshift(u);
    }
  }
  if (odd > 2) {
    if (record) yield mk('bac', `Có ${odd} đỉnh bậc lẻ (${oddList.join(', ')}): mỗi đỉnh lẻ phải là điểm đầu hoặc cuối, mà chỉ có 2 đầu mút. Không có đường Euler, in NO.`, { oddHot: oddList }, { 'bậc lẻ': odd });
    return 'NO';
  }
  if (!start) for (let u = n; u >= 1; u--) if (adj[u].length) start = u;
  if (record) {
    const ask = {
      prompt: odd === 2 ? `Hai đỉnh bậc lẻ là ${oddList.join(' và ')}. Phải xuất phát ở đâu?` : 'Mọi đỉnh đều bậc chẵn. Xuất phát ở đâu?',
      ...(odd === 2
        ? choices(`ở một đỉnh lẻ (chọn ${start})`, ['ở đỉnh bậc lớn nhất', 'đỉnh nào cũng được', 'ở đỉnh 1'])
        : choices('đỉnh nào có cạnh cũng được: đường đi sẽ là một chu trình', ['phải ở đỉnh bậc lẻ', 'ở đỉnh bậc nhỏ nhất', 'không có đường Euler'])),
      explain:
        odd === 2
          ? 'Đi qua một đỉnh ở giữa đường dùng 2 cạnh (vào và ra), nên đỉnh giữa luôn bậc chẵn. Hai đỉnh lẻ phải là hai đầu mút.'
          : 'Mọi đỉnh chẵn: đường Euler (nếu có) khép kín, bắt đầu ở đâu cũng quay về đó.',
    };
    yield mk('bac', `Đếm bậc: ${odd} đỉnh bậc lẻ${odd ? ` (${oddList.join(', ')})` : ''}. Xuất phát ở ${start}.`, { oddHot: oddList }, { 'bậc lẻ': odd, 'xuất phát': start }, { ask });
  }
  st = [start];
  if (record) yield mk('goc', `Đẩy ${start} vào ngăn xếp và bắt đầu đi.`, { u: start }, { u: start });
  while (st.length) {
    const u = st[st.length - 1];
    while (ptr[u] < adj[u].length && used[adj[u][ptr[u]][1]]) ptr[u]++;
    if (ptr[u] === adj[u].length) {
      path.push(u);
      st.pop();
      counters.assign++;
      let extra: Partial<Step<G17State>> = {};
      const usedCnt = used.filter(Boolean).length;
      if (record && !askedBack && st.length && usedCnt < m) {
        askedBack = true;
        extra = {
          ask: {
            prompt: `${u} hết phố chưa đi, nhưng vẫn còn ${m - usedCnt} phố chưa đi ở chỗ khác. Thất bại rồi sao?`,
            ...choices(`không: ghi ${u} vào cuối hành trình rồi lùi về ${st[st.length - 1]}, đi tiếp phần còn lại`, ['có: phải bắt đầu lại từ đỉnh khác', 'có: in NO']),
            explain: `Đỉnh bị kẹt chính là điểm kết thúc (đường được ghi ngược). Lùi lại tới đỉnh còn cạnh, đi một vòng nhánh rồi nó sẽ được chèn vào giữa hành trình.`,
          },
        };
      }
      if (record) yield mk('lui', `${u} không còn phố chưa đi: ghi ${u} vào đường (đang ghi ngược: ${path.join(' ')}), lùi lại${st.length ? ` về ${st[st.length - 1]}` : ''}.`, { u }, { u, 'độ dài đường': path.length }, extra);
    } else {
      const [v, id] = adj[u][ptr[u]];
      used[id] = true;
      st.push(v);
      counters.visit++;
      if (record) yield mk('di', `Đi phố ${u} – ${v} (chưa dùng), đánh dấu đã đi, tới ${v}.`, { u: v, e: id }, { u, v });
    }
  }
  if (path.length !== m + 1) {
    if (record) yield mk('thieu', `Ngăn xếp rỗng mà mới đi ${path.length - 1}/${m} phố: phần còn lại nằm ở chỗ không nối với ${start}. In NO.`, {}, { 'đã đi': path.length - 1 });
    return 'NO';
  }
  path.reverse();
  done = true;
  if (record) yield mk('in', `Đảo đường lại: ${path.join(' → ')}. Đi đủ ${m} phố.`, {}, { 'độ dài đường': path.length });
  return `YES\n${path.join(' ')}`;
}

export const parseG17 = (text: string): ParseResult<G17Input> => parseGraph(text, SPEC);

export function* traceG17(input: G17Input): Generator<Step<G17State>, string, void> {
  if (input.n > LIMIT_N || input.edges.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, edges: [], deg: [], stack: [], path: [], used: [], done: false }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsG17: GraphPreset[] = [
  {
    label: 'Ví dụ trong đề',
    kind: 'thuong',
    text: '5 6\n1 2\n2 3\n3 1\n3 4\n4 5\n5 3',
    pos: { 1: { x: 90, y: 90 }, 2: { x: 90, y: 310 }, 3: { x: 320, y: 200 }, 4: { x: 550, y: 90 }, 5: { x: 550, y: 310 } },
  },
  {
    label: 'Hai đỉnh lẻ',
    kind: 'thuong',
    text: '4 4\n1 2\n2 3\n3 4\n4 2',
    pos: { 1: { x: 80, y: 200 }, 2: { x: 260, y: 200 }, 3: { x: 470, y: 80 }, 4: { x: 470, y: 320 } },
  },
  {
    label: 'Bốn đỉnh lẻ',
    kind: 'bien',
    text: '4 3\n1 2\n1 3\n1 4',
    pos: { 1: { x: 320, y: 200 }, 2: { x: 140, y: 90 }, 3: { x: 500, y: 90 }, 4: { x: 320, y: 360 } },
  },
  {
    label: 'Phố rời nhau',
    kind: 'bien',
    text: '6 6\n1 2\n2 3\n3 1\n4 5\n5 6\n6 4',
    pos: { 1: { x: 80, y: 120 }, 2: { x: 220, y: 60 }, 3: { x: 200, y: 280 }, 4: { x: 420, y: 120 }, 5: { x: 570, y: 80 }, 6: { x: 540, y: 300 } },
  },
  {
    label: 'Nhiều vòng nhánh',
    kind: 'xau-nhat',
    text: '7 9\n1 2\n2 3\n3 1\n2 4\n4 5\n5 2\n3 6\n6 7\n7 3',
    pos: { 1: { x: 320, y: 60 }, 2: { x: 220, y: 200 }, 3: { x: 420, y: 200 }, 4: { x: 70, y: 180 }, 5: { x: 140, y: 350 }, 6: { x: 570, y: 180 }, 7: { x: 500, y: 350 } },
  },
];

export const coreG17: SimCore<G17Input, G17State> = {
  inputHelp: 'Dòng đầu n m (n, m ≤ 10^5, m ≥ 1). m dòng sau, mỗi dòng một con phố u v (hai chiều, không khuyên, không lặp). Hình được vẽ khi n ≤ 12 và m ≤ 20; có thể sửa đồ thị bằng hình.',
  parse: parseG17,
  presets: presetsG17,
  random: () => {
    // một chuỗi đi ngẫu nhiên: luôn có đường Euler, đôi khi thêm một cạnh làm hỏng
    const n = randInt(4, 7);
    const seen = new Set<string>();
    const es: [number, number][] = [];
    let u = randInt(1, n);
    for (let t = 0; t < 40 && es.length < n + 2; t++) {
      const v = randInt(1, n);
      const key = `${Math.min(u, v)},${Math.max(u, v)}`;
      if (v === u || seen.has(key)) continue;
      seen.add(key);
      es.push([u, v]);
      u = v;
    }
    return `${n} ${es.length}\n${es.map(([a, b]) => `${a} ${b}`).join('\n')}`;
  },
  trace: traceG17,
};

/** Giải trọn bài PHATBAO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseG17(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
