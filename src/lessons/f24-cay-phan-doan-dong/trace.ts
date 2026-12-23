// F24: cây phân đoạn cấp phát động. Cộng điểm, tổng đoạn = hiệu hai tổng tiền tố.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F24Op {
  t: number;
  a: number;
  b: number;
}

export interface F24Input {
  ops: F24Op[];
}

export interface F24State {
  ch: [number, number][];
  S: number[];
  lo: number[];
  hi: number[];
  M: number;
  ops: F24Op[];
  cur: number;
  out: number[];
  /** các điểm đã cộng: vị trí → tổng */
  pts: [number, number][];
}

export const LIMIT_Q = 8;
export const LIMIT_C = 64;
const MAXC = 1e9;

const DUMMY = { anchor: '', state: null as unknown as F24State, marks: [], vars: {}, counters: {}, message: '' } as Step<F24State>;

function* run(input: F24Input, record: boolean, M: number): Generator<Step<F24State>, string, void> {
  const { ops } = input;
  const ch: [number, number][] = [
    [0, 0],
    [0, 0],
  ];
  const S = [0, 0];
  const LO = [0, 1];
  const HI = [0, M];
  const out: number[] = [];
  const pts = new Map<number, number>();
  let cur = 0;
  let asked = false;
  const counters = { visit: 0, assign: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F24State>> = {}): Step<F24State> =>
    record
      ? {
          anchor,
          state: { ch: ch.map((c) => [c[0], c[1]] as [number, number]), S: [...S], lo: [...LO], hi: [...HI], M, ops, cur, out: [...out], pts: [...pts.entries()].sort((x, y) => x[0] - y[0]) },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;

  function* prefix(r: number, tag: string): Generator<Step<F24State>, number, void> {
    if (r <= 0) return 0;
    let s = 0;
    let u = 1;
    let lo = 1;
    let hi = M;
    const seen: Mark[] = [];
    while (u) {
      counters.visit++;
      seen.push({ target: `v:${u}`, role: 'so-sanh' });
      if (r >= hi) {
        if (record) yield mk('tron', `${tag}: [${lo}, ${hi}] nằm trọn trong [1, ${r}] → cộng ${S[u]}, được ${s + S[u]}.`, [...seen, { target: `v:${u}`, role: 'ket-qua' }], { r, s: s + S[u] });
        return s + S[u];
      }
      const mid = Math.floor((lo + hi) / 2);
      if (r <= mid) {
        u = ch[u][0];
        hi = mid;
      } else {
        const lc = ch[u][0];
        s += S[lc];
        if (record) yield mk('cong-trai', `${tag}: ${r} > ${mid} → cả nửa trái [${lo}, ${mid}] thuộc tiền tố, cộng ${lc ? S[lc] : '0 (nút chưa có)'} (s = ${s}), sang phải.`, lc ? [...seen, { target: `v:${lc}`, role: 'ket-qua' }] : seen, { r, s });
        u = ch[u][1];
        lo = mid + 1;
      }
    }
    if (record) yield mk('het', `${tag}: nút con cần đi tới chưa từng được tạo, tức đoạn [${lo}, ${hi}] chưa có điểm nào: dừng, tổng tiền tố = ${s}.`, seen, { r, s });
    return s;
  }

  for (cur = 0; cur < ops.length; cur++) {
    const { t, a, b } = ops[cur];
    if (t === 2) {
      const pr = yield* prefix(b, `Tiền tố ${b}`);
      const pl = yield* prefix(a - 1, `Tiền tố ${a - 1}`);
      out.push(pr - pl);
      if (record) yield mk('hoi', `Tổng [${a}, ${b}] = ${pr} − ${pl} = ${pr - pl}.`, [], { 'đáp án': pr - pl });
      continue;
    }
    pts.set(a, (pts.get(a) ?? 0) + b);
    let u = 1;
    let lo = 1;
    let hi = M;
    const path: Mark[] = [];
    for (;;) {
      S[u] += b;
      counters.visit++;
      path.push({ target: `v:${u}`, role: 'dang-xet' });
      if (record) {
        let extra: Partial<Step<F24State>> = {};
        if (!asked && S.length === 2) {
          asked = true;
          const depth = Math.log2(M);
          extra = {
            ask: {
              prompt: `Cây mới chỉ có gốc quản [1, ${M}]. Lần cộng điểm đầu tiên này sẽ tạo thêm bao nhiêu nút?`,
              ...choices(String(depth), [String(2 * M - 2), String(M)]),
              explain: `Chỉ tạo các nút trên đường từ gốc tới lá ${a}: đoạn giảm một nửa mỗi tầng, ${M} → 1 sau log₂ ${M} = ${depth} tầng.`,
            },
          };
        }
        yield mk('cong', `Cộng ${b} vào vị trí ${a}: nút [${lo}, ${hi}] chứa ${a}, tổng thành ${S[u]}.`, [...path.slice(0, -1), { target: `v:${u}`, role: 'ket-qua' }], { 'nút': `[${lo}, ${hi}]`, 'tổng': S[u] }, extra);
      }
      if (lo === hi) break;
      const mid = Math.floor((lo + hi) / 2);
      const d = a > mid ? 1 : 0;
      const nlo = d ? mid + 1 : lo;
      const nhi = d ? hi : mid;
      if (!ch[u][d]) {
        const w = S.length;
        S.push(0);
        ch.push([0, 0]);
        LO.push(nlo);
        HI.push(nhi);
        ch[u][d] = w;
        counters.assign++;
        if (record) yield mk('tao', `Nút [${lo}, ${hi}] chưa có con ${d ? 'phải' : 'trái'} [${nlo}, ${nhi}]: tạo nút mới #${w} (tổng 0).`, [...path, { target: `v:${w}`, role: 'ket-qua' }], { 'nút mới': `[${nlo}, ${nhi}]`, 'số nút': S.length - 1 });
      } else if (record) yield mk('xuong', `Con ${d ? 'phải' : 'trái'} [${nlo}, ${nhi}] đã có: đi xuống, không tạo gì.`, path, { 'nút': `[${nlo}, ${nhi}]` });
      u = ch[u][d];
      lo = nlo;
      hi = nhi;
    }
  }
  return out.join('\n');
}

export function parseF24(text: string): ParseResult<F24Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  const q = Number(tok[0]);
  if (!Number.isInteger(q) || q < 1 || q > 50000) return { ok: false, error: `q = ${tok[0]}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length !== 1 + 3 * q) return { ok: false, error: `Cần đúng ${q} thao tác, mỗi thao tác ba số.` };
  const ops: F24Op[] = [];
  for (let k = 0; k < q; k++) {
    const [t, a, b] = tok.slice(1 + 3 * k, 4 + 3 * k).map(Number);
    if (t !== 1 && t !== 2) return { ok: false, error: `Thao tác ${k + 1}: loại ${t} không có (chỉ 1 hoặc 2).` };
    if (!Number.isInteger(a) || a < 1 || a > MAXC) return { ok: false, error: `Thao tác ${k + 1}: vị trí phải trong [1, 10^9].` };
    if (t === 1 && (!Number.isInteger(b) || Math.abs(b) > 1e9)) return { ok: false, error: `Thao tác ${k + 1}: giá trị cộng phải là số nguyên với |x| ≤ 10^9.` };
    if (t === 2 && (!Number.isInteger(b) || b < a || b > MAXC)) return { ok: false, error: `Thao tác ${k + 1}: cần ${a} ≤ r ≤ 10^9.` };
    ops.push({ t, a, b });
  }
  if (!ops.some((o) => o.t === 2)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi loại 2.' };
  return { ok: true, value: { ops } };
}

export function* traceF24(input: F24Input): Generator<Step<F24State>, string, void> {
  const mx = Math.max(...input.ops.map((o) => (o.t === 1 ? o.a : o.b)));
  if (input.ops.length > LIMIT_Q || mx > LIMIT_C) {
    const res = runToEnd(run(input, false, MAXC));
    yield {
      anchor: 'hoi',
      state: { ch: [], S: [], lo: [], hi: [], M: 0, ops: [], cur: 0, out: [], pts: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi q ≤ ${LIMIT_Q} và mọi toạ độ ≤ ${LIMIT_C}. Đã in kết quả.`,
    };
    return res;
  }
  // Miền nhỏ nhất dạng 2^k chứa mọi toạ độ: đáp án không đổi, cây vẽ được.
  let M = 8;
  while (M < mx) M *= 2;
  return yield* run(input, true, M);
}

export const presetsF24: Preset[] = [
  { label: 'Ví dụ (thu nhỏ)', kind: 'thuong', text: '6\n1 16 5\n1 7 3\n2 1 10\n1 9 -2\n2 8 16\n2 1 16' },
  { label: 'Các điểm gần nhau', kind: 'thuong', text: '6\n1 3 4\n1 4 1\n1 5 6\n2 4 5\n1 4 2\n2 1 8' },
  { label: 'Hỏi vùng chưa có điểm', kind: 'bien', text: '3\n1 2 9\n2 5 8\n2 3 8' },
  { label: 'Cộng nhiều lần một chỗ', kind: 'bien', text: '4\n1 6 1\n1 6 1\n1 6 -5\n2 6 6' },
  { label: 'Điểm rải xa nhau', kind: 'xau-nhat', text: '7\n1 1 1\n1 64 2\n1 33 4\n1 20 8\n1 50 16\n2 1 64\n2 21 49' },
];

export const coreF24: SimCore<F24Input, F24State> = {
  inputHelp: 'Dòng đầu q (≤ 5·10^4). Mỗi thao tác 3 số: "1 p x" cộng x vào vị trí p; "2 l r" in tổng các giá trị ở vị trí l..r. 1 ≤ p, l ≤ r ≤ 10^9, |x| ≤ 10^9. Hình được vẽ khi q ≤ 8 và toạ độ ≤ 64 (khi đó hình dùng miền [1, M] nhỏ nhất dạng 2^k thay cho [1, 10^9]).',
  parse: parseF24,
  presets: presetsF24,
  random: () => {
    const hi = randInt(0, 1) ? 16 : 32;
    const q = randInt(5, 8);
    const lines: string[] = [];
    for (let k = 0; k < q; k++) {
      if (k === q - 1 || (k > 1 && randInt(0, 2) === 0)) {
        const l = randInt(1, hi);
        lines.push(`2 ${l} ${randInt(l, hi)}`);
      } else lines.push(`1 ${randInt(1, hi)} ${randInt(-5, 9)}`);
    }
    return `${q}\n${lines.join('\n')}`;
  },
  trace: traceF24,
};

/** Giải trọn bài CAMBIEN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF24(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false, MAXC))}\n`;
}
