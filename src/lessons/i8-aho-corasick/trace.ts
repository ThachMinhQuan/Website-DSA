// I8: trie các từ khoá, liên kết lùi theo BFS, đi văn bản (thiếu cạnh thì lùi), rồi cộng dồn cnt theo BFS ngược.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface I8Input {
  words: string[];
  t: string;
}

export interface I8State {
  /** Xâu ứng với từng nút (nút 0 là gốc, xâu rỗng). */
  str: string[];
  parent: number[];
  /** −1: chưa tính. */
  fail: number[];
  cnt: number[];
  isEnd: boolean[];
  words: string[];
  t: string;
  /** Số ký tự của T đã đọc. */
  ti: number;
  cur: number;
  /** Các nút đang tô (đường chèn, chuỗi lùi). */
  path: number[];
  /** Nút đích đang tô (fail vừa tìm, nút cộng vào). */
  target: number;
  /** Nút có liên kết lùi được tô đậm. */
  hot: number;
  ans: (number | null)[];
  phase: 'chen' | 'lien-ket' | 'lui' | 'di' | 'don' | 'in';
}

export const LIMIT_L = 16;
export const LIMIT_T = 20;
export const LIMIT_K = 6;

export function parseI8(text: string): ParseResult<I8Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length || !/^\d+$/.test(tok[0])) return { ok: false, error: 'Dòng 1 phải là số từ khoá k (số nguyên dương).' };
  const k = Number(tok[0]);
  if (k < 1) return { ok: false, error: 'k phải ≥ 1.' };
  if (tok.length !== k + 2) return { ok: false, error: `Cần ${k} từ khoá rồi một dòng văn bản (tức ${k + 1} xâu sau k), đang có ${tok.length - 1}.` };
  const words = tok.slice(1, 1 + k);
  const t = tok[1 + k];
  for (const [name, s] of [...words.map((w, q) => [`Từ khoá ${q + 1}`, w] as const), ['Văn bản', t] as const]) {
    const b = s.search(/[^a-z]/);
    if (b >= 0) return { ok: false, error: `${name} có ký tự "${s[b]}": chỉ dùng chữ thường a–z.` };
  }
  const L = words.reduce((a, w) => a + w.length, 0);
  if (L > 100000) return { ok: false, error: `Tổng độ dài từ khoá là ${L}: đề cho ≤ 10^5.` };
  if (t.length > 100000) return { ok: false, error: `Văn bản dài ${t.length}: đề cho ≤ 10^5.` };
  return { ok: true, value: { words, t } };
}

function* run(input: I8Input, record: boolean): Generator<Step<I8State>, string, void> {
  const { words, t } = input;
  const k = words.length;
  const ch: Map<string, number>[] = [new Map()];
  const str = [''];
  const parent = [-1];
  const endNode: number[] = [];
  const counters = { visit: 0, compare: 0 };
  let fail: number[] = [];
  let cnt: number[] = [];
  const ans: (number | null)[] = new Array<number | null>(k).fill(null);
  const isEnd = (): boolean[] => str.map((_, u) => endNode.includes(u));
  const mk = (anchor: I8State['phase'], message: string, c: Partial<I8State>, vars: Record<string, string | number>, extra: Partial<Step<I8State>> = {}): Step<I8State> => ({
    anchor,
    state: {
      str: [...str],
      parent: [...parent],
      fail: fail.length ? [...fail] : str.map(() => -1),
      cnt: cnt.length ? [...cnt] : str.map(() => 0),
      isEnd: isEnd(),
      words,
      t,
      ti: 0,
      cur: -1,
      path: [],
      target: -1,
      hot: -1,
      ans: [...ans],
      phase: anchor,
      ...c,
    },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  const q = (u: number) => (u === 0 ? 'gốc' : `"${str[u]}"`);

  // Pha 1: chèn
  for (let p = 0; p < k; p++) {
    let u = 0;
    const path = [0];
    let made = 0;
    for (const c of words[p]) {
      let v = ch[u].get(c);
      if (v === undefined) {
        v = ch.length;
        ch[u].set(c, v);
        ch.push(new Map());
        str.push(str[u] + c);
        parent.push(u);
        made++;
      }
      u = v;
      path.push(u);
    }
    endNode.push(u);
    if (record) yield mk('chen', `Chèn từ khoá ${p + 1} "${words[p]}": ${made ? `tạo thêm ${made} nút` : 'đường đi đã có sẵn, chỉ đánh dấu nút cuối'}. Nút ${q(u)} là điểm kết thúc của từ khoá này.`, { path, target: u }, { 'từ khoá': words[p], 'số nút': str.length });
  }

  // Pha 2: liên kết lùi theo BFS
  const m = str.length;
  fail = new Array<number>(m).fill(record ? -1 : 0);
  fail[0] = 0;
  cnt = new Array<number>(m).fill(0);
  const order: number[] = [];
  const queue = [0];
  let asked = false;
  for (let h = 0; h < queue.length; h++) {
    const u = queue[h];
    order.push(u);
    const kids = [...ch[u].entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
    for (const [c, v] of kids) {
      let f = 0;
      const walk: number[] = [];
      if (u !== 0) {
        f = fail[u];
        walk.push(f);
        while (f !== 0 && !ch[f].has(c)) {
          f = fail[f];
          walk.push(f);
        }
        fail[v] = ch[f].get(c) ?? 0;
      } else fail[v] = 0;
      counters.visit++;
      if (record) {
        let extra: Partial<Step<I8State>> = {};
        if (!asked && fail[v] !== 0 && str[v].length >= 2) {
          asked = true;
          const sufs = Array.from({ length: str[v].length }, (_, d) => str[v].slice(d + 1)).map((x) => (x === '' ? 'gốc' : `"${x}"`));
          const right = q(fail[v]);
          extra = {
            ask: {
              prompt: `Liên kết lùi của nút "${str[v]}" chỉ tới nút nào? (hậu tố thật dài nhất của "${str[v]}" có trong trie)`,
              ...choices(right, [...sufs, `"${str[v].slice(0, -1)}"`].filter((x, i, a) => x !== right && a.indexOf(x) === i).slice(0, 3)),
              explain: `Các hậu tố thật từ dài đến ngắn: ${sufs.join(', ')}. Cái dài nhất có trong trie là ${right}.`,
            },
          };
        }
        const how =
          u === 0
            ? 'Con của gốc: hậu tố thật duy nhất là xâu rỗng, lùi về gốc.'
            : `Đi từ fail(${q(u)}) = ${q(walk[0])}${walk.length > 1 ? `, lùi tiếp ${walk.slice(1).map(q).join(' → ')}` : ''}, tìm con theo '${c}': ${fail[v] ? `có, được ${q(fail[v])}` : 'không có, về gốc'}.`;
        yield mk('lien-ket', `fail(${q(v)}) = ${q(fail[v])}. ${how}`, { path: walk, target: fail[v], hot: v, cur: v }, { 'nút': str[v], fail: str[fail[v]] || 'gốc' }, extra);
      }
      queue.push(v);
    }
  }

  // Pha 3: đi văn bản
  let cur = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    const walk: number[] = [];
    while (cur !== 0 && !ch[cur].has(c)) {
      counters.compare++;
      walk.push(cur);
      cur = fail[cur];
    }
    if (record && walk.length) yield mk('lui', `Đọc '${c}' (T[${i}]): ${walk.map(q).join(', ')} không có con '${c}', lùi theo liên kết đến ${q(cur)}.`, { ti: i, cur, path: walk, hot: walk[walk.length - 1] }, { 'ký tự': c, 'lùi': walk.length });
    cur = ch[cur].get(c) ?? 0;
    cnt[cur]++;
    counters.visit++;
    if (record) yield mk('di', `Đọc '${c}': ${cur ? `đi xuống nút ${q(cur)}` : 'gốc cũng không có con này, ở lại gốc'}. cnt[${q(cur)}] = ${cnt[cur]}.`, { ti: i + 1, cur }, { 'ký tự': c, 'nút': str[cur] || 'gốc', cnt: cnt[cur] });
  }

  // Pha 4: cộng dồn theo BFS ngược
  for (let h = m - 1; h > 0; h--) {
    const u = order[h];
    if (record && cnt[u] > 0)
      yield mk('don', `Mỗi lần dừng ở ${q(u)} cũng là một lần ${q(fail[u])} xuất hiện (là hậu tố). cnt[${q(fail[u])}] += ${cnt[u]} → ${cnt[fail[u]] + cnt[u]}.`, { cur: u, target: fail[u], hot: u }, { 'nút': str[u], 'cộng': cnt[u] });
    cnt[fail[u]] += cnt[u];
  }
  for (let p = 0; p < k; p++) ans[p] = cnt[endNode[p]];
  if (record) yield mk('in', `Số lần xuất hiện của từng từ khoá là cnt ở nút kết thúc của nó: ${ans.join(', ')}.`, {}, {});
  return ans.join('\n');
}

export function* traceI8(input: I8Input): Generator<Step<I8State>, string, void> {
  const L = input.words.reduce((a, w) => a + w.length, 0);
  if (L > LIMIT_L || input.t.length > LIMIT_T || input.words.length > LIMIT_K) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { str: [], parent: [], fail: [], cnt: [], isEnd: [], words: [], t: '', ti: 0, cur: -1, path: [], target: -1, hot: -1, ans: [], phase: 'in' },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi tổng độ dài từ khoá ≤ ${LIMIT_L}, văn bản ≤ ${LIMIT_T} ký tự và k ≤ ${LIMIT_K}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI8: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '4\ncon\non\ncua\nnc\nconconcua' },
  { label: 'Từ khoá lồng nhau', kind: 'thuong', text: '3\na\naa\naab\naaab' },
  { label: 'Một từ khoá', kind: 'bien', text: '1\nab\nababab' },
  { label: 'Không xuất hiện', kind: 'bien', text: '2\nxyz\nzz\nabc' },
  { label: 'Lùi nhiều', kind: 'xau-nhat', text: '3\naaab\naab\nb\naaaaaab' },
];

export const coreI8: SimCore<I8Input, I8State> = {
  inputHelp: 'Dòng 1: k. k dòng sau: các từ khoá. Dòng cuối: văn bản T. Chữ thường; tổng độ dài từ khoá ≤ 10^5, |T| ≤ 10^5. Hình được vẽ khi tổng độ dài từ khoá ≤ 16, |T| ≤ 20, k ≤ 6.',
  parse: parseI8,
  presets: presetsI8,
  random: () => {
    const alpha = 'ab';
    const pick = () => alpha[randInt(0, 1)];
    const t = Array.from({ length: randInt(8, 14) }, pick).join('');
    const k = randInt(2, 4);
    const words: string[] = [];
    let L = 0;
    for (let q = 0; q < k && L < 12; q++) {
      const a = randInt(0, t.length - 3);
      const w = randInt(0, 2) ? t.slice(a, a + randInt(1, 3)) : Array.from({ length: randInt(1, 3) }, pick).join('');
      words.push(w);
      L += w.length;
    }
    return `${words.length}\n${words.join('\n')}\n${t}`;
  },
  trace: traceI8,
};

/** Giải trọn bài TUKHOA bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI8(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
