// F21: DSU không nén, gộp theo kích thước, ngăn xếp lịch sử để hoàn tác lần nối gần nhất.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F21Op {
  t: number;
  u: number;
  v: number;
}

export interface F21Input {
  n: number;
  ops: F21Op[];
}

/** Một ô của ngăn xếp: lần nối a b đã gắn gốc v vào gốc u (v = 0: không đổi gì). */
export interface F21Hist {
  a: number;
  b: number;
  v: number;
  u: number;
}

export interface F21State {
  par: number[];
  sz: number[];
  hist: F21Hist[];
  ops: F21Op[];
  cur: number;
  /** cạnh (con) vừa thêm hoặc vừa gỡ */
  fresh: number;
  removed: number;
  /** ô ngăn xếp đang được chạm tới (-1 nếu không) */
  top: number;
  out: string[];
}

export const LIMIT_N = 12;
export const LIMIT_Q = 14;

const DUMMY = { anchor: '', state: null as unknown as F21State, marks: [], vars: {}, counters: {}, message: '' } as Step<F21State>;

function* run(input: F21Input, record: boolean): Generator<Step<F21State>, string, void> {
  const { n, ops } = input;
  const par = Array.from({ length: n + 1 }, (_, i) => i);
  const sz = new Array<number>(n + 1).fill(1);
  const hist: F21Hist[] = [];
  const out: string[] = [];
  let cur = 0;
  let fresh = 0;
  let removed = 0;
  let top = -1;
  let askedQ = false;
  let askedU = false;
  const counters = { visit: 0, assign: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F21State>> = {}): Step<F21State> =>
    record
      ? { anchor, state: { par: [...par], sz: [...sz], hist: hist.map((h) => ({ ...h })), ops, cur, fresh, removed, top, out: [...out] }, marks, vars, counters: { ...counters }, message, ...extra }
      : DUMMY;
  const climb = (x: number, path: number[]) => {
    path.push(x);
    while (par[x] !== x) {
      x = par[x];
      counters.visit++;
      path.push(x);
    }
    return x;
  };
  for (cur = 0; cur < ops.length; cur++) {
    const { t, u: a, v: b } = ops[cur];
    fresh = 0;
    removed = 0;
    top = -1;
    if (t === 3) {
      const h = hist[hist.length - 1];
      top = hist.length - 1;
      if (record) {
        let extra: Partial<Step<F21State>> = {};
        if (!askedU && h.v) {
          askedU = true;
          const wrong = [...new Set([String(h.u), String(h.a === h.v ? h.b : h.a)])].filter((w) => w !== String(h.v));
          extra = {
            ask: {
              prompt: `Huỷ lần nối ${h.a} ${h.b}. Đỉnh nào sẽ trở lại làm gốc của chính nó?`,
              ...choices(String(h.v), wrong.length ? wrong : [String((h.v % n) + 1)]),
              explain: `Ngăn xếp ghi lại: lần nối đó đã gắn gốc ${h.v} vào gốc ${h.u}. Chỉ cần đặt lại par[${h.v}] = ${h.v} và trừ cỡ của ${h.u}.`,
            },
          };
        }
        yield mk(
          'lay',
          h.v ? `Huỷ: lấy ô trên cùng của ngăn xếp: lần nối ${h.a} ${h.b} đã gắn gốc ${h.v} vào ${h.u}.` : `Huỷ: ô trên cùng ghi lần nối ${h.a} ${h.b} không đổi gì (hai đảo đã cùng nhóm), chỉ cần bỏ ô đó.`,
          h.v ? [{ target: `v:${h.v}`, role: 'dang-xet' }] : [],
          { 'ô trên cùng': h.v ? `${h.v} → ${h.u}` : 'không đổi' },
          extra,
        );
      }
      hist.pop();
      top = -1;
      if (h.v) {
        sz[h.u] -= sz[h.v];
        par[h.v] = h.v;
        counters.assign += 2;
        removed = h.v;
        if (record) yield mk('hoan-tac', `Gỡ cạnh ${h.v} → ${h.u}: par[${h.v}] = ${h.v}, cỡ của ${h.u} giảm còn ${sz[h.u]}. Rừng trở lại đúng như trước lần nối.`, [{ target: `v:${h.v}`, role: 'ket-qua' }], { [`par[${h.v}]`]: h.v, [`sz[${h.u}]`]: sz[h.u] });
      }
      continue;
    }
    const pa: number[] = [];
    const pb: number[] = [];
    let u = climb(a, pa);
    let v = climb(b, pb);
    if (record) {
      const marks: Mark[] = [...pa, ...pb].map((x) => ({ target: `v:${x}`, role: 'so-sanh' }));
      marks.push({ target: `v:${u}`, role: 'dang-xet' }, { target: `v:${v}`, role: 'dang-xet' });
      yield mk('goc', `${t === 1 ? 'Nối' : 'Hỏi'} ${a} ${b}: leo lên gốc (không nén): ${pa.join(' → ')} và ${pb.join(' → ')}.`, marks, { 'gốc a': u, 'gốc b': v });
    }
    if (t === 2) {
      const ans = u === v ? 'YES' : 'NO';
      out.push(ans);
      if (record) {
        let extra: Partial<Step<F21State>> = {};
        if (!askedQ) {
          askedQ = true;
          extra = {
            ask: {
              prompt: `Gốc của ${a} là ${u}, gốc của ${b} là ${v}. In gì?`,
              ...choices(ans, [ans === 'YES' ? 'NO' : 'YES']),
              explain: `Hai đảo cùng nhóm khi và chỉ khi cùng gốc: ${u} ${u === v ? '=' : '≠'} ${v}.`,
            },
          };
        }
        yield mk('hoi', `${u === v ? 'Cùng' : 'Khác'} gốc: in ${ans}.`, [{ target: `v:${u}`, role: 'ket-qua' }, { target: `v:${v}`, role: 'ket-qua' }], { 'đáp án': ans }, extra);
      }
      continue;
    }
    if (u === v) {
      hist.push({ a, b, v: 0, u: 0 });
      top = hist.length - 1;
      if (record) yield mk('trung', `Đã cùng gốc ${u}: không đổi gì, nhưng vẫn đẩy một ô "không đổi" để lệnh huỷ sau này khớp đúng lần nối.`, [{ target: `v:${u}`, role: 'dang-xet' }], { 'đẩy': 'không đổi' });
      continue;
    }
    if (sz[u] < sz[v]) [u, v] = [v, u];
    par[v] = u;
    sz[u] += sz[v];
    counters.assign += 2;
    fresh = v;
    if (record) yield mk('noi', `Cây gốc ${v} (cỡ ${sz[v]}) nhỏ hơn hoặc bằng: gắn ${v} vào ${u}; cỡ của ${u} thành ${sz[u]}.`, [{ target: `v:${v}`, role: 'ket-qua' }, { target: `v:${u}`, role: 'dang-xet' }], { [`par[${v}]`]: u, [`sz[${u}]`]: sz[u] });
    hist.push({ a, b, v, u });
    top = hist.length - 1;
    if (record) yield mk('ghi', `Đẩy vào ngăn xếp ô "${v} → ${u}": đủ để huỷ lần nối này về sau.`, [], { 'đẩy': `${v} → ${u}` });
  }
  fresh = 0;
  top = -1;
  return out.join('\n');
}

export function parseF21(text: string): ParseResult<F21Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng đầu cần hai số n, q.' };
  const n = Number(tok[0]);
  const q = Number(tok[1]);
  if (!Number.isInteger(n) || n < 1 || n > 200000) return { ok: false, error: `n = ${tok[0]}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (!Number.isInteger(q) || q < 1 || q > 200000) return { ok: false, error: `q = ${tok[1]}: đề cho 1 ≤ q ≤ 2·10^5.` };
  const ops: F21Op[] = [];
  let p = 2;
  let open = 0;
  for (let k = 1; k <= q; k++) {
    if (p >= tok.length) return { ok: false, error: `Thiếu thao tác: mới đọc được ${k - 1}/${q}.` };
    const t = Number(tok[p++]);
    if (t === 3) {
      if (!open) return { ok: false, error: `Thao tác ${k}: không còn lần nối nào để huỷ.` };
      open--;
      ops.push({ t, u: 0, v: 0 });
      continue;
    }
    if (t !== 1 && t !== 2) return { ok: false, error: `Thao tác ${k}: loại ${tok[p - 1]} không có (chỉ 1, 2, 3).` };
    if (p + 1 >= tok.length) return { ok: false, error: `Thao tác ${k}: thiếu hai số u v.` };
    const u = Number(tok[p++]);
    const v = Number(tok[p++]);
    for (const x of [u, v]) if (!Number.isInteger(x) || x < 1 || x > n) return { ok: false, error: `Thao tác ${k}: số hiệu đảo phải trong [1, ${n}].` };
    if (t === 1) open++;
    ops.push({ t, u, v });
  }
  if (p !== tok.length) return { ok: false, error: `Thừa dữ liệu sau ${q} thao tác.` };
  if (!ops.some((o) => o.t === 2)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { n, ops } };
}

export function* traceF21(input: F21Input): Generator<Step<F21State>, string, void> {
  if (input.n > LIMIT_N || input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'hoi',
      state: { par: [], sz: [], hist: [], ops: [], cur: 0, fresh: 0, removed: 0, top: -1, out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF21: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '5 9\n1 1 2\n1 3 4\n2 1 4\n1 2 3\n2 1 4\n3\n2 1 4\n3\n2 3 4' },
  { label: 'Thử rồi huỷ', kind: 'thuong', text: '6 10\n1 1 2\n1 2 3\n1 4 5\n1 3 5\n2 1 4\n3\n2 1 4\n1 6 4\n2 6 5\n2 6 1' },
  { label: 'Huỷ lần nối không đổi gì', kind: 'bien', text: '3 7\n1 1 2\n1 2 3\n1 1 3\n3\n2 1 3\n3\n2 1 3' },
  { label: 'Huỷ hết về ban đầu', kind: 'bien', text: '4 8\n1 1 2\n1 3 4\n1 1 3\n3\n3\n3\n2 1 2\n2 3 4' },
  { label: 'Chuỗi nối dài', kind: 'xau-nhat', text: '8 11\n1 1 2\n1 3 4\n1 5 6\n1 7 8\n1 1 3\n1 5 7\n1 1 5\n2 2 8\n3\n2 2 8\n2 4 1' },
];

export const coreF21: SimCore<F21Input, F21State> = {
  inputHelp: 'Dòng đầu n q (≤ 2·10^5). Mỗi thao tác: "1 u v" bắc cầu u–v; "2 u v" hỏi u, v có đi được tới nhau (YES/NO); "3" huỷ lần bắc cầu gần nhất chưa bị huỷ. Hình được vẽ khi n ≤ 12 và q ≤ 14.',
  parse: parseF21,
  presets: presetsF21,
  random: () => {
    const n = randInt(4, 7);
    const q = randInt(8, 12);
    const lines: string[] = [];
    let open = 0;
    for (let k = 0; k < q; k++) {
      const r = Math.random();
      if (k === q - 1 || (r >= 0.5 && r < 0.75) || (r >= 0.75 && !open)) lines.push(`2 ${randInt(1, n)} ${randInt(1, n)}`);
      else if (r < 0.5) {
        open++;
        lines.push(`1 ${randInt(1, n)} ${randInt(1, n)}`);
      } else {
        open--;
        lines.push('3');
      }
    }
    return `${n} ${q}\n${lines.join('\n')}`;
  },
  trace: traceF21,
};

/** Giải trọn bài CAUPHAO bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF21(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
