// H13: Kuhn. Mỗi bạn root tìm đường tăng bằng DFS (ngăn xếp st): việc trống thì nhận, việc có người thì đòi.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';
import { readInts } from '../_cay/kit';

export interface H13Input {
  n: number;
  k: number;
  es: [number, number][];
}

export interface H13State {
  n: number;
  k: number;
  edges: GEdge[]; // bạn u là đỉnh u, việc v là đỉnh n + v
  ml: number[];
  st: number[];
  matched: number;
}

export const LIMIT_N = 7;
export const LIMIT_M = 20;
const MAXN = 1000;
const MAXM = 5000;

export function parseH13(text: string): ParseResult<H13Input> {
  const r = readInts(text);
  if (!r.ok) return r;
  const d = r.nums;
  if (d.length < 3) return { ok: false, error: 'Dòng đầu cần ba số n k m.' };
  const [n, k, m] = d;
  if (n < 1 || n > MAXN || k < 1 || k > MAXN) return { ok: false, error: `n = ${n}, k = ${k}: đề cho 1 ≤ n, k ≤ 1000.` };
  if (m < 0 || m > MAXM) return { ok: false, error: `m = ${m}: đề cho 0 ≤ m ≤ 5000.` };
  if (d.length !== 3 + 2 * m) return { ok: false, error: `Cần đúng ${m} cặp (${2 * m} số) sau n k m, đang có ${d.length - 3} số.` };
  const seen = new Set<string>();
  const es: [number, number][] = [];
  for (let i = 0; i < m; i++) {
    const u = d[3 + 2 * i];
    const v = d[4 + 2 * i];
    if (u < 1 || u > n) return { ok: false, error: `Cặp thứ ${i + 1} (${u} ${v}): bạn phải trong 1..${n}.` };
    if (v < 1 || v > k) return { ok: false, error: `Cặp thứ ${i + 1} (${u} ${v}): việc phải trong 1..${k}.` };
    const key = `${u},${v}`;
    if (seen.has(key)) return { ok: false, error: `Cặp ${u} ${v} bị lặp.` };
    seen.add(key);
    es.push([u, v]);
  }
  return { ok: true, value: { n, k, es } };
}

function* run(input: H13Input, record: boolean): Generator<Step<H13State>, string, void> {
  const { n, k, es } = input;
  const adj: [number, number][][] = Array.from({ length: n + 1 }, () => []);
  es.forEach(([u, v], id) => adj[u].push([v, id]));
  const edges: GEdge[] = es.map(([u, v]) => ({ u, v: n + v, w: 1 }));
  const ml = new Array<number>(n + 1).fill(0);
  const mr = new Array<number>(k + 1).fill(0);
  const mlEdge = new Array<number>(n + 1).fill(-1);
  const seen = new Array<number>(k + 1).fill(0);
  const it = new Array<number>(n + 1).fill(0);
  const via = new Array<number>(n + 1).fill(-1); // cạnh dẫn từ bạn dưới tới việc đang giữ bởi bạn này
  let st: number[] = [];
  let matched = 0;
  let askedDoi = false;
  let askedDao = false;
  const counters = { visit: 0, compare: 0 };
  const mk = (anchor: string, message: string, cur: { u?: number; v?: number; e?: number; hot?: number[] }, vars: Record<string, string | number>, extra: Partial<Step<H13State>> = {}): Step<H13State> => {
    const marks: Mark[] = [];
    const onSt = new Set(st);
    const hot = new Set(cur.hot ?? []);
    const top = st[st.length - 1];
    for (let x = 1; x <= n; x++) {
      const t = `node:${x}`;
      if (hot.has(x)) marks.push({ target: t, role: 'ket-qua' });
      else if (x === (cur.u ?? top)) marks.push({ target: t, role: 'dang-xet' });
      else if (onSt.has(x)) marks.push({ target: t, role: 'so-sanh' });
      else if (ml[x]) marks.push({ target: t, role: 'da-chot' });
    }
    for (let v = 1; v <= k; v++) {
      const t = `node:${n + v}`;
      if (hot.has(n + v)) marks.push({ target: t, role: 'ket-qua' });
      else if (v === cur.v) marks.push({ target: t, role: 'dang-xet' });
      else if (st.length && seen[v] === st[0]) marks.push({ target: t, role: 'so-sanh' });
      else if (mr[v]) marks.push({ target: t, role: 'da-chot' });
    }
    const pathE = new Set<number>();
    for (let i = 1; i < st.length; i++) pathE.add(via[st[i]]);
    es.forEach((_, id) => {
      if (id === cur.e) marks.push({ target: `edge:${id}`, role: 'dang-xet' });
      else if (pathE.has(id)) marks.push({ target: `edge:${id}`, role: 'so-sanh' });
      else if (mlEdge.includes(id)) marks.push({ target: `edge:${id}`, role: 'ket-qua' });
    });
    return { anchor, state: { n, k, edges, ml: [...ml], st: [...st], matched }, marks, vars, counters: { ...counters }, message, ...extra };
  };
  for (let root = 1; root <= n; root++) {
    it[root] = 0;
    st = [root];
    let found = false;
    if (record) yield mk('thu', `Lượt của bạn ${root}: tìm một việc cho ${root}, được phép bắt người khác đổi việc.`, { u: root }, { root, 'số cặp': matched });
    while (st.length && !found) {
      const u = st[st.length - 1];
      if (it[u] === adj[u].length) {
        st.pop();
        if (record) yield mk('that-bai', st.length ? `Bạn ${u} hết lựa chọn: không đổi được, quay lại bạn ${st[st.length - 1]}.` : `Bạn ${root} hết lựa chọn: lượt này không ghép thêm được.`, { u }, { u });
        continue;
      }
      const [v, id] = adj[u][it[u]++];
      counters.compare++;
      if (seen[v] === root) {
        if (record) yield mk('xet', `Bạn ${u} xét việc ${v}: đã xét trong lượt này, bỏ qua.`, { u, v, e: id }, { u, v });
        continue;
      }
      seen[v] = root;
      counters.visit++;
      if (record) yield mk('xet', `Bạn ${u} xét việc ${v}: chưa xét trong lượt này, đánh dấu.`, { u, v, e: id }, { u, v });
      if (mr[v] === 0) {
        if (record) yield mk('tu-do', `Việc ${v} còn trống: tìm được đường tăng dài ${2 * st.length - 1} cạnh.`, { u, v, e: id }, { u, v });
        const flips: string[] = [];
        let cur = v;
        let curE = id;
        for (let i = st.length - 1; i >= 0; i--) {
          const w = st[i];
          const prev = ml[w];
          const prevE = mlEdge[w];
          ml[w] = cur;
          mlEdge[w] = curE;
          mr[cur] = w;
          flips.push(`${w} → việc ${cur}`);
          cur = prev;
          curE = prevE;
        }
        matched++;
        if (record) {
          let extra: Partial<Step<H13State>> = {};
          if (!askedDao) {
            askedDao = true;
            extra = {
              ask: {
                prompt: `Đảo đường tăng ${st.length} bạn. Số cặp ghép sau khi đảo là?`,
                ...choices(String(matched), [String(matched - 1), String(matched - 1 + st.length), String(matched + 1)].filter((x, i, a) => x !== String(matched) && a.indexOf(x) === i)),
                explain: `Mỗi bạn trên đường đổi sang việc mới, chỉ có thêm việc ${v} được dùng: số cặp tăng đúng 1, thành ${matched}.`,
              },
            };
          }
          const hot = [...st, ...st.map((w) => n + ml[w])];
          yield mk('dao', `Đảo đường: ${flips.join(', ')}. Có ${matched} cặp.`, { hot }, { 'số cặp': matched }, extra);
        }
        found = true;
      } else {
        const w = mr[v];
        it[w] = 0;
        via[w] = id;
        if (record) {
          let extra: Partial<Step<H13State>> = {};
          if (!askedDoi) {
            askedDoi = true;
            extra = {
              ask: {
                prompt: `Việc ${v} đang do bạn ${w} giữ. Kuhn làm gì tiếp?`,
                ...choices(`thử cho ${w} tìm việc khác; được thì ${u} lấy việc ${v}`, [`bỏ qua việc ${v}`, `giành việc ${v}, ${w} mất việc`]),
                explain: `Giành luôn sẽ không tăng số cặp. Kuhn cho ${w} đi tìm việc khác (đệ quy); chỉ khi ${w} tìm được thì cả dây mới đổi.`,
              },
            };
          }
          st.push(w);
          yield mk('doi', `Việc ${v} đang thuộc bạn ${w}: đòi, bắt ${w} đi tìm việc khác.`, { u: w, v, e: id }, { u, v, 'người giữ': w }, extra);
        } else st.push(w);
      }
    }
  }
  st = [];
  if (record) yield mk('in', `Ghép được ${matched} cặp.`, {}, { 'số cặp': matched });
  return `${matched}\n${ml.slice(1).join(' ')}`;
}

export function* traceH13(input: H13Input): Generator<Step<H13State>, string, void> {
  if (input.n > LIMIT_N || input.k > LIMIT_N || input.es.length > LIMIT_M) {
    const res = runToEnd(run(input, false));
    yield { anchor: 'in', state: { n: 0, k: 0, edges: [], ml: [], st: [], matched: 0 }, marks: [], vars: {}, counters: {}, message: `Hình được vẽ khi n, k ≤ ${LIMIT_N} và m ≤ ${LIMIT_M}. Đã in kết quả.` };
    return res;
  }
  return yield* run(input, true);
}

export const presetsH13: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '4 4 7\n1 1\n1 2\n2 1\n3 2\n3 3\n4 3\n4 4' },
  { label: 'Phải đổi cả dây', kind: 'thuong', text: '3 3 5\n1 1\n2 1\n2 2\n3 2\n3 3' },
  { label: 'Thừa người', kind: 'bien', text: '4 2 5\n1 1\n2 1\n3 1\n3 2\n4 2' },
  { label: 'Không ai làm được', kind: 'bien', text: '2 2 0' },
  { label: 'Chuỗi quay lui', kind: 'xau-nhat', text: '5 5 9\n1 1\n2 1\n2 2\n3 2\n3 3\n4 3\n4 4\n5 4\n5 5' },
];

export const coreH13: SimCore<H13Input, H13State> = {
  inputHelp: 'Dòng đầu n k m (n, k ≤ 1000, m ≤ 5000). m dòng sau, mỗi dòng u v: bạn u làm được việc v (không lặp). Hình được vẽ khi n, k ≤ 7 và m ≤ 20.',
  parse: parseH13,
  presets: presetsH13,
  random: () => {
    const n = randInt(3, 6);
    const k = randInt(3, 6);
    const set = new Set<string>();
    const want = randInt(n, Math.min(16, n * k));
    while (set.size < want) set.add(`${randInt(1, n)} ${randInt(1, k)}`);
    return `${n} ${k} ${set.size}\n${[...set].join('\n')}`;
  },
  trace: traceH13,
};

/** Giải trọn bài GHEPVIEC bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseH13(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
