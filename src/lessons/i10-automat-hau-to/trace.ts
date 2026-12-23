// I10: automat hậu tố. Thêm từng ký tự: tạo trạng thái, nối cạnh dọc chuỗi link, gắn link hoặc tách (clone).
// Sau đó cộng dồn số lần kết thúc theo link (len giảm dần) và trả lời truy vấn bằng cách đi cạnh.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface I10Input {
  s: string;
  qs: string[];
}

export interface Trans {
  from: number;
  to: number;
  c: string;
}

export interface I10State {
  s: string;
  len: number[];
  link: number[];
  /** Xâu dài nhất của mỗi trạng thái. */
  longest: string[];
  clone: boolean[];
  trans: Trans[];
  cnt: number[] | null;
  /** Số ký tự của s đã thêm. */
  added: number;
  cur: number;
  /** Các trạng thái đang tô vàng (chuỗi p, đường truy vấn). */
  path: number[];
  target: number;
  /** Cạnh được tô: khoá "from,c". */
  hot: string[];
  /** Trạng thái có link được tô. */
  hotLink: number;
  qs: string[];
  ans: (number | null)[];
}

export const LIMIT_S = 8;
export const LIMIT_Q = 4;

export function parseI10(text: string): ParseResult<I10Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Cần dòng 1 là s, dòng 2 là số truy vấn q.' };
  const s = tok[0];
  if (s.length > 100000) return { ok: false, error: `s dài ${s.length}: đề cho 1..10^5 ký tự.` };
  if (!/^\d+$/.test(tok[1])) return { ok: false, error: `q = "${tok[1]}" không phải số nguyên dương.` };
  const q = Number(tok[1]);
  if (q < 1 || q > 10000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^4.` };
  if (tok.length !== 2 + q) return { ok: false, error: `Cần ${q} xâu truy vấn, đang có ${tok.length - 2}.` };
  const qs = tok.slice(2);
  for (const [name, w] of [['s', s] as const, ...qs.map((w, k) => [`Truy vấn ${k + 1}`, w] as const)]) {
    const b = w.search(/[^a-z]/);
    if (b >= 0) return { ok: false, error: `${name} có ký tự "${w[b]}": chỉ dùng chữ thường a–z.` };
  }
  const L = qs.reduce((a, w) => a + w.length, 0);
  if (L > 100000) return { ok: false, error: `Tổng độ dài truy vấn ${L}: đề cho ≤ 10^5.` };
  return { ok: true, value: { s, qs } };
}

function* run(input: I10Input, record: boolean): Generator<Step<I10State>, string, void> {
  const { s, qs } = input;
  const len = [0];
  const link = [-1];
  const cnt = [0];
  const first = [-1];
  const isClone = [false];
  const nxt: Map<string, number>[] = [new Map()];
  const counters = { visit: 0, assign: 0 };
  let added = 0;
  const ans: (number | null)[] = new Array<number | null>(qs.length).fill(null);
  let cntShown: number[] | null = null;
  const longest = () => len.map((L, v) => (v === 0 ? '' : s.slice(first[v] - L + 1, first[v] + 1)));
  const transList = (): Trans[] => {
    const out: Trans[] = [];
    nxt.forEach((mp, v) => mp.forEach((to, c) => out.push({ from: v, to, c })));
    return out;
  };
  const mk = (anchor: string, message: string, c: Partial<I10State>, vars: Record<string, string | number>, extra: Partial<Step<I10State>> = {}): Step<I10State> => ({
    anchor,
    state: {
      s,
      len: [...len],
      link: [...link],
      longest: longest(),
      clone: [...isClone],
      trans: transList(),
      cnt: cntShown ? [...cntShown] : null,
      added,
      cur: -1,
      path: [],
      target: -1,
      hot: [],
      hotLink: -1,
      qs,
      ans: [...ans],
      ...c,
    },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  const name = (v: number) => (v === 0 ? 'gốc' : `#${v} ("${s.slice(first[v] - len[v] + 1, first[v] + 1)}")`);
  let last = 0;
  let askedClone = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    const cur = len.length;
    len.push(len[last] + 1);
    link.push(-1);
    cnt.push(1);
    first.push(i);
    isClone.push(false);
    nxt.push(new Map());
    counters.assign++;
    added = i + 1;
    if (record) yield mk('tao', `Thêm '${c}' (ký tự thứ ${i + 1}): tạo trạng thái #${cur} cho "${s.slice(0, i + 1)}", len = ${len[cur]}. Nó chứa các hậu tố mới chỉ kết thúc ở vị trí ${i + 1}.`, { cur }, { 'ký tự': c, cur, len: len[cur] });
    let p = last;
    const walked: number[] = [];
    while (p !== -1 && !nxt[p].has(c)) {
      nxt[p].set(c, cur);
      walked.push(p);
      p = link[p];
    }
    if (record) yield mk('noi', `Đi theo link từ trạng thái cũ cuối cùng: ${walked.map(name).join(', ')} chưa có cạnh '${c}', nối cạnh '${c}' tới #${cur}.${p === -1 ? ' Đã đi quá gốc.' : ` Dừng ở ${name(p)} vì đã có cạnh '${c}'.`}`, { cur, path: walked, hot: walked.map((v) => `${v},${c}`) }, { 'số cạnh mới': walked.length });
    if (p === -1) {
      link[cur] = 0;
      if (record) yield mk('lien-ket', `Không hậu tố nào của "${s.slice(0, i + 1)}" (ngoài chính các xâu của #${cur}) từng xuất hiện: link(#${cur}) = gốc.`, { cur, target: 0, hotLink: cur }, { link: 'gốc' });
    } else {
      const q = nxt[p].get(c)!;
      if (len[p] + 1 === len[q]) {
        link[cur] = q;
        if (record) yield mk('lien-ket', `${name(q)} có len = len(${p === 0 ? 'gốc' : `#${p}`}) + 1 = ${len[q]}: mọi xâu của nó đều là hậu tố đã xuất hiện trước. link(#${cur}) = #${q}.`, { cur, target: q, hotLink: cur }, { q, link: q });
      } else {
        const clone = len.length;
        len.push(len[p] + 1);
        link.push(link[q]);
        cnt.push(0);
        first.push(first[q]);
        isClone.push(true);
        nxt.push(new Map(nxt[q]));
        const moved: number[] = [];
        while (p !== -1 && nxt[p].get(c) === q) {
          nxt[p].set(c, clone);
          moved.push(p);
          p = link[p];
        }
        link[q] = clone;
        link[cur] = clone;
        counters.assign++;
        if (record) {
          let extra: Partial<Step<I10State>> = {};
          if (!askedClone) {
            askedClone = true;
            const right = String(len[clone]);
            extra = {
              ask: {
                prompt: `${name(q)} có len = ${len[q]} nhưng cạnh '${c}' đi tới nó từ trạng thái có len = ${len[clone] - 1}. Trạng thái tách ra (clone) có len bằng bao nhiêu?`,
                ...choices(right, [String(len[q]), String(len[cur]), String(len[clone] - 1)].filter((x, k, a) => x !== right && a.indexOf(x) === k)),
                explain: `Chỉ các xâu dài ≤ ${len[clone]} của ${name(q)} vừa xuất hiện thêm ở vị trí ${i + 1}; các xâu dài hơn thì không. Hai nhóm có endpos khác nhau nên phải tách: bản sao giữ phần ngắn, len = len(p) + 1 = ${len[clone]}.`,
              },
            };
          }
          yield mk(
            'tach',
            `${name(q)} có len ${len[q]} > len(p) + 1 = ${len[clone]}: chỉ các xâu dài ≤ ${len[clone]} của nó có thêm vị trí kết thúc ${i + 1}. Tách bản sao #${clone} (len ${len[clone]}, chép cạnh của #${q}); chuyển cạnh '${c}' của ${moved.map((v) => (v === 0 ? 'gốc' : `#${v}`)).join(', ')} sang #${clone}; link(#${q}) = link(#${cur}) = #${clone}.`,
            { cur, target: clone, path: [q], hot: moved.map((v) => `${v},${c}`), hotLink: q },
            { q, clone, 'len clone': len[clone] },
            extra,
          );
        }
      }
    }
    last = cur;
  }
  const m = len.length;
  const order = Array.from({ length: m }, (_, v) => v).sort((a, b) => len[a] - len[b] || a - b);
  let distinct = 0;
  for (let k = m - 1; k > 0; k--) {
    const v = order[k];
    cnt[link[v]] += cnt[v];
    distinct += len[v] - len[link[v]];
    counters.visit++;
  }
  if (record) {
    cntShown = [...cnt];
    yield mk('dem', `Đi trạng thái theo len giảm dần, cộng số lần kết thúc vào link: mỗi lần xâu dài kết thúc ở đâu thì các hậu tố của nó cũng kết thúc ở đó. Số trạng thái ${m}, số xâu con khác nhau = Σ(len − len(link)) = ${distinct}.`, {}, { 'trạng thái': m, 'khác nhau': distinct });
  }
  for (let k = 0; k < qs.length; k++) {
    let v = 0;
    const path = [0];
    for (const c of qs[k]) {
      const to = nxt[v].get(c);
      if (to === undefined) {
        v = -1;
        break;
      }
      v = to;
      path.push(v);
    }
    ans[k] = v === -1 ? 0 : cnt[v];
    if (record) {
      const extra: Partial<Step<I10State>> =
        k === 0 && v !== -1
          ? {
              ask: {
                prompt: `Đi "${qs[k]}" từ gốc dừng ở ${name(v)}. "${qs[k]}" xuất hiện mấy lần trong s?`,
                ...choices(String(cnt[v]), [1, cnt[v] + 1, qs[k].length, Math.max(0, cnt[v] - 1)].filter((x, q, a) => x !== cnt[v] && a.indexOf(x) === q).slice(0, 3).map(String)),
                explain: `Số lần xuất hiện là số vị trí kết thúc của lớp chứa "${qs[k]}", tức cnt sau khi cộng dồn = ${cnt[v]}.`,
              },
            }
          : {};
      yield mk(
        'tra',
        v === -1 ? `Truy vấn "${qs[k]}": đi từ gốc thì hết cạnh giữa chừng, "${qs[k]}" không phải xâu con: 0 lần.` : `Truy vấn "${qs[k]}": đi theo cạnh dừng ở ${name(v)}, cnt = ${cnt[v]} lần.`,
        { path, target: v === -1 ? -1 : v },
        { 'truy vấn': qs[k], 'số lần': ans[k]! },
        extra,
      );
    }
  }
  if (record) yield mk('in', `In ${m}, ${distinct}, rồi ${qs.length} kết quả truy vấn.`, {}, {});
  return [String(m), String(distinct), ...ans.map(String)].join('\n');
}

export function* traceI10(input: I10Input): Generator<Step<I10State>, string, void> {
  if (input.s.length > LIMIT_S || input.qs.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { s: '', len: [], link: [], longest: [], clone: [], trans: [], cnt: null, added: 0, cur: -1, path: [], target: -1, hot: [], hotLink: -1, qs: [], ans: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi |s| ≤ ${LIMIT_S} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsI10: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: 'abbb\n3\nb\nbb\nab' },
  { label: 'Tách liên tiếp', kind: 'thuong', text: 'abcbc\n2\nbc\nc' },
  { label: 'Một ký tự', kind: 'bien', text: 'a\n2\na\nb' },
  { label: 'Không có xâu nào', kind: 'bien', text: 'abab\n2\nba\nbb' },
  { label: 'Toàn chữ a', kind: 'xau-nhat', text: 'aaaaaaaa\n3\na\naaa\naaaaaaaa' },
];

export const coreI10: SimCore<I10Input, I10State> = {
  inputHelp: 'Dòng 1: s (1..10^5 chữ thường). Dòng 2: q (1..10^4). q dòng sau: các xâu truy vấn (tổng ≤ 10^5). Hình được vẽ khi |s| ≤ 8 và q ≤ 4.',
  parse: parseI10,
  presets: presetsI10,
  random: () => {
    const alpha = randInt(0, 1) ? 'ab' : 'abc';
    const pick = () => alpha[randInt(0, alpha.length - 1)];
    const s = Array.from({ length: randInt(4, 8) }, pick).join('');
    const q = randInt(1, 3);
    const lines = Array.from({ length: q }, () => {
      const a = randInt(0, s.length - 1);
      return randInt(0, 2) ? s.slice(a, a + randInt(1, 3)) : Array.from({ length: randInt(1, 3) }, pick).join('');
    });
    return `${s}\n${q}\n${lines.join('\n')}`;
  },
  trace: traceI10,
};

/** Giải trọn bài TRACUU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseI10(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
