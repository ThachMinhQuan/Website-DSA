// H14: Hopcroft-Karp (BFS chia lớp + DFS theo lớp bằng ngăn xếp), rồi König dựng phủ đỉnh nhỏ nhất.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { readInts } from '../_cay/kit';

export interface H14Input {
  R: number;
  C: number;
  cells: [number, number][];
}

export interface H14State {
  R: number;
  C: number;
  edges: GEdge[]; // hàng r là đỉnh r, cột c là đỉnh R + c
  dist: number[]; // -1: vô cực
  st: number[];
  matched: number;
  phase: number;
  zl: boolean[];
  zr: boolean[];
}

export const LIMIT_N = 7;
export const LIMIT_M = 20;
const MAXN = 50000;
const MAXM = 100000;

export function parseH14(text: string): ParseResult<H14Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 3) return { ok: false, error: 'Dòng đầu cần ba số R C m.' };
  const [R, C, m] = d;
  if (R < 1 || R > MAXN || C < 1 || C > MAXN) return { ok: false, error: `R = ${R}, C = ${C}: đề cho 1 ≤ R, C ≤ 5·10^4.` };
  if (m < 0 || m > MAXM) return { ok: false, error: `m = ${m}: đề cho 0 ≤ m ≤ 10^5.` };
  if (d.length !== 3 + 2 * m) return { ok: false, error: `Cần đúng ${m} ô (${2 * m} số) sau R C m, đang có ${d.length - 3} số.` };
  const seen = new Set<string>();
  const cells: [number, number][] = [];
  for (let i = 0; i < m; i++) {
    const a = d[3 + 2 * i];
    const b = d[4 + 2 * i];
    if (a < 1 || a > R || b < 1 || b > C) return { ok: false, error: `Ô thứ ${i + 1} (${a} ${b}): hàng trong 1..${R}, cột trong 1..${C}.` };
    const key = `${a},${b}`;
    if (seen.has(key)) return { ok: false, error: `Ô ${a} ${b} bị lặp.` };
    seen.add(key);
    cells.push([a, b]);
  }
  return { ok: true, value: { R, C, cells } };
}

function* run(input: H14Input, record: boolean): Generator<Step<H14State>, string, void> {
  const { R, C, cells } = input;
  const adj: [number, number][][] = Array.from({ length: R + 1 }, () => []);
  cells.forEach(([a, b], id) => adj[a].push([b, id]));
  const edges: GEdge[] = cells.map(([a, b]) => ({ u: a, v: R + b, w: 1 }));
  const INF = Infinity;
  const ml = new Array<number>(R + 1).fill(0);
  const mr = new Array<number>(C + 1).fill(0);
  const mlEdge = new Array<number>(R + 1).fill(-1);
  const dist = new Array<number>(R + 1).fill(INF);
  const it = new Array<number>(R + 1).fill(0);
  const via = new Array<number>(R + 1).fill(-1);
  const zl = new Array<boolean>(R + 1).fill(false);
  const zr = new Array<boolean>(C + 1).fill(false);
  let st: number[] = [];
  let matched = 0;
  let phase = 0;
  let cover: Set<number> | null = null;
  let askedBfs = false;
  let askedCover = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number; hot?: number[] }, vars: Record<string, string | number>, extra: Partial<Step<H14State>> = {}): Step<H14State> => {
    const marks: Mark[] = [];
    const onSt = new Set(st);
    const hot = new Set(cur.hot ?? []);
    for (let x = 1; x <= R + C; x++) {
      const t = `node:${x}`;
      const inZ = x <= R ? zl[x] : zr[x - R];
      if (hot.has(x) || cover?.has(x)) marks.push({ target: t, role: 'ket-qua' });
      else if (x === cur.u) marks.push({ target: t, role: 'dang-xet' });
      else if (x === cur.v) marks.push({ target: t, role: 'so-sanh' });
      else if (onSt.has(x) || inZ) marks.push({ target: t, role: 'so-sanh' });
      else if (x <= R ? ml[x] : mr[x - R]) marks.push({ target: t, role: 'da-chot' });
    }
    const pathE = new Set<number>();
    for (let i = 1; i < st.length; i++) pathE.add(via[st[i]]);
    const mE = new Set(mlEdge);
    cells.forEach((_, id) => {
      if (id === cur.e) marks.push({ target: `edge:${id}`, role: 'dang-xet' });
      else if (pathE.has(id)) marks.push({ target: `edge:${id}`, role: 'so-sanh' });
      else if (mE.has(id)) marks.push({ target: `edge:${id}`, role: 'ket-qua' });
    });
    return {
      anchor,
      state: { R, C, edges, dist: dist.map((x) => (x === INF ? -1 : x)), st: [...st], matched, phase, zl: [...zl], zr: [...zr] },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  while (true) {
    phase++;
    const q: number[] = [];
    const free: number[] = [];
    for (let u = 1; u <= R; u++) {
      if (!ml[u]) {
        dist[u] = 0;
        q.push(u);
        free.push(u);
      } else dist[u] = INF;
    }
    if (record) yield mk('lop', `Pha ${phase}: ${free.length ? `các hàng chưa ghép (${free.join(', ')}) ở lớp 0` : 'mọi hàng đã ghép'}; BFS chia lớp theo đường luân phiên.`, { hot: [] }, { pha: phase, 'số cặp': matched });
    let found = false;
    for (let h = 0; h < q.length; h++) {
      const u = q[h];
      for (const [v, id] of adj[u]) {
        const w = mr[v];
        counters.compare++;
        if (!w) found = true;
        else if (dist[w] === INF) {
          dist[w] = dist[u] + 1;
          q.push(w);
          counters.visit++;
          if (record) {
            let extra: Partial<Step<H14State>> = {};
            if (!askedBfs) {
              askedBfs = true;
              extra = {
                ask: {
                  prompt: `Hàng ${u} ở lớp ${dist[u]}. Cột ${v} đang ghép với hàng ${w}. Hàng ${w} ở lớp mấy?`,
                  ...choices(String(dist[w]), [String(dist[u]), String(dist[u] + 2), '0'].filter((x, i, a) => x !== String(dist[w]) && a.indexOf(x) === i)),
                  explain: `Đi H${u} → C${v} (cạnh thường) rồi C${v} → H${w} (cạnh ghép): sang lớp kế tiếp, ${dist[u]} + 1 = ${dist[w]}.`,
                },
              };
            }
            yield mk('bfs', `H${u} (lớp ${dist[u]}) → C${v} → H${w} theo cạnh ghép: H${w} ở lớp ${dist[w]}.`, { u, v: R + v, e: id }, { u: `H${u}`, v: `C${v}`, 'lớp': dist[w] }, extra);
          }
        }
      }
    }
    if (!found) break;
    it.fill(0);
    for (let root = 1; root <= R; root++) {
      if (ml[root]) continue;
      st = [root];
      while (st.length) {
        const u = st[st.length - 1];
        if (it[u] === adj[u].length) {
          dist[u] = INF;
          st.pop();
          if (record) yield mk('that-bai', `H${u} hết cạnh đi tiếp: đánh dấu lớp vô cực để pha này không ghé lại.`, { u }, { u: `H${u}` });
          continue;
        }
        const [v, id] = adj[u][it[u]++];
        const w = mr[v];
        counters.compare++;
        if (!w) {
          const flips: string[] = [];
          let cur = v;
          let curE = id;
          for (let i = st.length - 1; i >= 0; i--) {
            const x = st[i];
            const prev = ml[x];
            const prevE = mlEdge[x];
            ml[x] = cur;
            mlEdge[x] = curE;
            mr[cur] = x;
            flips.push(`H${x}–C${cur}`);
            cur = prev;
            curE = prevE;
          }
          matched++;
          if (record) {
            const hot = st.flatMap((x) => [x, R + ml[x]]);
            st = [];
            yield mk('tang', `C${v} còn trống: đường tăng. Ghép lại ${flips.join(', ')}. Có ${matched} cặp.`, { hot }, { 'số cặp': matched });
          }
          break;
        }
        if (dist[w] === dist[u] + 1) {
          via[w] = id;
          st.push(w);
          if (record) yield mk('doi', `H${u} → C${v}: cột đang ghép với H${w} ở lớp ${dist[w]} = lớp ${dist[u]} + 1, đi tiếp xuống H${w}.`, { u: w, v: R + v, e: id }, { u: `H${u}`, v: `C${v}`, w: `H${w}` });
        } else if (record) {
          yield mk('doi', `H${u} → C${v}: H${w} ở lớp ${dist[w] === INF ? '∞' : dist[w]}, không phải lớp ${dist[u] + 1}: bỏ qua.`, { u, v: R + v, e: id }, { u: `H${u}`, v: `C${v}`, w: `H${w}` });
        }
      }
      st = [];
    }
  }
  const q: number[] = [];
  for (let u = 1; u <= R; u++) {
    if (!ml[u]) {
      zl[u] = true;
      q.push(u);
    }
  }
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    for (const [v, id] of adj[u]) {
      if (zr[v]) continue;
      zr[v] = true;
      const w = mr[v];
      if (w && !zl[w]) {
        zl[w] = true;
        q.push(w);
      }
      if (record) yield mk('konig', `Không còn đường tăng (${matched} cặp). König: từ H${u} tới C${v}${w ? `, rồi theo cạnh ghép tới H${w}` : ''}; C${v} vào Z.`, { u, v: R + v, e: id }, { u: `H${u}`, v: `C${v}` });
    }
  }
  const rows: number[] = [];
  const cols: number[] = [];
  for (let u = 1; u <= R; u++) if (!zl[u]) rows.push(u);
  for (let v = 1; v <= C; v++) if (zr[v]) cols.push(v);
  if (record) {
    const zRows = [];
    for (let u = 1; u <= R; u++) if (zl[u]) zRows.push(u);
    const right = `hàng {${rows.join(', ')}}, cột {${cols.join(', ')}}`;
    let extra: Partial<Step<H14State>> = {};
    if (!askedCover) {
      askedCover = true;
      const notCols: number[] = [];
      for (let v = 1; v <= C; v++) if (!zr[v]) notCols.push(v);
      extra = {
        ask: {
          prompt: `Z gồm hàng {${zRows.join(', ')}} và cột {${cols.join(', ')}}. Phủ nhỏ nhất (các lượt quét) là?`,
          ...choices(right, [`hàng {${zRows.join(', ')}}, cột {${notCols.join(', ')}}`, `hàng {${zRows.join(', ')}}, cột {${cols.join(', ')}}`].filter((x, i, a) => x !== right && a.indexOf(x) === i)),
          explain: 'Lấy hàng NGOÀI Z và cột TRONG Z. Mỗi cạnh ghép có đúng một đầu được chọn, nên tổng bằng số cặp ghép.',
        },
      };
    }
    cover = new Set([...rows, ...cols.map((c) => R + c)]);
    yield mk('phu', `Phủ: ${right}, tổng ${rows.length + cols.length} lượt = số cặp ghép ${matched}.`, {}, { 'số lượt': rows.length + cols.length }, extra);
    yield mk('in', `In ${matched}, rồi danh sách hàng và cột cần quét.`, {}, { 'số lượt': matched });
  }
  return `${matched}\n${[rows.length, ...rows].join(' ')}\n${[cols.length, ...cols].join(' ')}`;
}

export function* traceH14(input: H14Input): Generator<Step<H14State>, string, void> {
  if (input.R > LIMIT_N || input.C > LIMIT_N || input.cells.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { R: 0, C: 0, edges: [], dist: [], st: [], matched: 0, phase: 0, zl: [], zr: [] }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi R, C ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH14: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '4 4 7\n1 1\n1 3\n2 1\n3 1\n4 1\n4 2\n4 4' },
  { label: 'Ghép trọn', kind: 'thuong', text: '4 4 7\n1 1\n1 2\n2 2\n3 2\n3 3\n4 3\n4 4' },
  { label: 'Một cột đầy rác', kind: 'thuong', text: '4 3 5\n1 2\n2 2\n3 2\n4 2\n4 3' },
  { label: 'Đường chéo', kind: 'bien', text: '3 3 3\n1 1\n2 2\n3 3' },
  { label: 'Không có rác', kind: 'bien', text: '2 2 0' },
  { label: 'Bậc thang', kind: 'xau-nhat', text: '5 5 9\n1 2\n1 1\n2 3\n2 2\n3 4\n3 3\n4 5\n4 4\n5 5' },
];

export const coreH14: SimCore<H14Input, H14State> = {
  inputHelp: 'Dòng đầu R C m (R, C ≤ 5·10^4, m ≤ 10^5). m dòng sau, mỗi dòng r c: ô (r, c) có rác (không lặp). Hình được vẽ khi R, C ≤ 7 và m ≤ 20.',
  parse: parseH14,
  presets: presetsH14,
  random: () => {
    const R = randInt(3, 6);
    const C = randInt(3, 6);
    const set = new Set<string>();
    const want = randInt(R, Math.min(14, R * C));
    while (set.size < want) set.add(`${randInt(1, R)} ${randInt(1, C)}`);
    return `${R} ${C} ${set.size}\n${[...set].join('\n')}`;
  },
  trace: traceH14,
};

/** Giải trọn bài DONRAC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH14(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
