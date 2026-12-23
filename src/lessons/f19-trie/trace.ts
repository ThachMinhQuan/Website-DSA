// F19: Trie với đếm đi qua (pass) và đếm kết thúc (end). Thêm từ, đếm theo tiền tố, đếm đúng từ.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F19Op {
  t: number;
  s: string;
}

export interface F19Input {
  ops: F19Op[];
}

export interface F19State {
  /** con của từng nút: danh sách [chữ, nút con] theo thứ tự chữ cái */
  kids: [string, number][][];
  pass: number[];
  end: number[];
  ops: F19Op[];
  cur: number;
  /** số chữ của từ hiện tại đã xử lý */
  pos: number;
  path: number[];
  out: number[];
}

export const LIMIT_LEN = 40;
export const LIMIT_Q = 10;

const DUMMY = { anchor: '', state: null as unknown as F19State, marks: [], vars: {}, counters: {}, message: '' } as Step<F19State>;

function* run(input: F19Input, record: boolean): Generator<Step<F19State>, string, void> {
  const { ops } = input;
  const nxt: Map<string, number>[] = [new Map()];
  const pass = [0];
  const end = [0];
  const out: number[] = [];
  let cur = -1;
  let pos = 0;
  let path: number[] = [];
  let asked = false;
  const counters = { visit: 0, assign: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F19State>> = {}): Step<F19State> =>
    record
      ? {
          anchor,
          state: { kids: nxt.map((m) => [...m.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1))), pass: [...pass], end: [...end], ops, cur, pos, path: [...path], out: [...out] },
          marks,
          vars,
          counters: { ...counters },
          message,
          ...extra,
        }
      : DUMMY;
  for (cur = 0; cur < ops.length; cur++) {
    const { t, s } = ops[cur];
    let u = 0;
    path = [0];
    pos = 0;
    if (t === 1) {
      for (const ch of s) {
        let v = nxt[u].get(ch);
        const fresh = v === undefined;
        if (v === undefined) {
          v = nxt.length;
          nxt[u].set(ch, v);
          nxt.push(new Map());
          pass.push(0);
          end.push(0);
        }
        u = v;
        pass[u]++;
        counters.visit++;
        counters.assign++;
        pos++;
        path.push(u);
        if (record)
          yield mk(
            fresh ? 'tao' : 'qua',
            fresh ? `Thêm "${s}": chưa có cạnh '${ch}', tạo nút mới cho tiền tố "${s.slice(0, pos)}"; số từ đi qua = 1.` : `Thêm "${s}": đã có cạnh '${ch}', đi xuống tiền tố "${s.slice(0, pos)}"; số từ đi qua tăng lên ${pass[u]}.`,
            [{ target: `v:${u}`, role: fresh ? 'ket-qua' : 'dang-xet' }],
            { 'tiền tố': s.slice(0, pos), 'đi qua': pass[u] },
          );
      }
      end[u]++;
      if (record) yield mk('ket-thuc', `Hết từ "${s}": đánh dấu kết thúc tại nút này, số từ kết thúc = ${end[u]}.`, [{ target: `v:${u}`, role: 'ket-qua' }], { 'từ': s, 'kết thúc': end[u] });
    } else {
      for (const ch of s) {
        u = nxt[u].get(ch) ?? 0;
        counters.visit++;
        pos++;
        if (!u) {
          if (record) yield mk('di', `${t === 2 ? 'Tiền tố' : 'Từ'} "${s}": không có cạnh '${ch}' sau "${s.slice(0, pos - 1)}", dừng.`, [], { 'đã đi': s.slice(0, pos - 1) });
          break;
        }
        path.push(u);
        if (record) yield mk('di', `${t === 2 ? 'Tiền tố' : 'Từ'} "${s}": đi theo cạnh '${ch}' tới "${s.slice(0, pos)}".`, [{ target: `v:${u}`, role: 'so-sanh' }], { 'đã đi': s.slice(0, pos) });
      }
      const res = u ? (t === 2 ? pass[u] : end[u]) : 0;
      out.push(res);
      if (record) {
        let extra: Partial<Step<F19State>> = {};
        if (!asked && u && t === 2) {
          asked = true;
          const wrong = [...new Set([String(end[u]), String(pass[u] + 1), String(nxt[u].size)])].filter((w) => w !== String(res));
          extra = {
            ask: {
              prompt: `Đã tới nút của tiền tố "${s}". Có bao nhiêu từ bắt đầu bằng "${s}"?`,
              ...choices(String(res), wrong.slice(0, 2)),
              explain: `Mỗi từ có tiền tố "${s}" đều đi qua nút này đúng một lần khi được thêm, nên đáp án là số "đi qua" = ${pass[u]}, không phải số kết thúc (${end[u]}).`,
            },
          };
        }
        yield mk(
          t === 2 ? 'tien-to' : 'dung-tu',
          !u ? `Không có nút cho "${s}": in 0.` : t === 2 ? `Số từ có tiền tố "${s}" = số đi qua nút = ${res}.` : `Số lần từ "${s}" được thêm = số kết thúc tại nút = ${res}.`,
          u ? [{ target: `v:${u}`, role: 'ket-qua' }] : [],
          { 'đáp án': res },
          extra,
        );
      }
    }
  }
  path = [];
  return out.join('\n');
}

export function parseF19(text: string): ParseResult<F19Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  const q = Number(tok[0]);
  if (!Number.isInteger(q) || q < 1 || q > 100000) return { ok: false, error: `q = ${tok[0]}: đề cho 1 ≤ q ≤ 10^5.` };
  if (tok.length !== 1 + 2 * q) return { ok: false, error: `Cần đúng ${q} thao tác, mỗi thao tác "t xâu".` };
  const ops: F19Op[] = [];
  let total = 0;
  for (let k = 0; k < q; k++) {
    const t = Number(tok[1 + 2 * k]);
    const s = tok[2 + 2 * k];
    if (t !== 1 && t !== 2 && t !== 3) return { ok: false, error: `Thao tác ${k + 1}: loại ${tok[1 + 2 * k]} không có (chỉ 1, 2, 3).` };
    if (!/^[a-z]+$/.test(s)) return { ok: false, error: `Thao tác ${k + 1}: "${s}" chỉ được gồm chữ thường a..z.` };
    total += s.length;
    ops.push({ t, s });
  }
  if (total > 1e6) return { ok: false, error: 'Tổng độ dài các xâu vượt 10^6.' };
  if (!ops.some((o) => o.t !== 1)) return { ok: false, error: 'Đề bảo đảm có ít nhất một câu hỏi (loại 2 hoặc 3).' };
  return { ok: true, value: { ops } };
}

export function* traceF19(input: F19Input): Generator<Step<F19State>, string, void> {
  const total = input.ops.reduce((acc, o) => acc + o.s.length, 0);
  if (total > LIMIT_LEN || input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'tien-to',
      state: { kids: [], pass: [], end: [], ops: [], cur: 0, pos: 0, path: [], out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi q ≤ ${LIMIT_Q} và tổng độ dài ≤ ${LIMIT_LEN}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsF19: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '7\n1 bao\n1 ban\n1 bao\n2 ba\n3 bao\n2 bam\n3 b' },
  { label: 'Họ từ "ca"', kind: 'thuong', text: '8\n1 ca\n1 cau\n1 cay\n1 cam\n1 con\n2 ca\n2 c\n3 ca' },
  { label: 'Từ là tiền tố của từ khác', kind: 'bien', text: '5\n1 an\n1 anh\n3 an\n2 an\n3 a' },
  { label: 'Chưa có từ nào', kind: 'bien', text: '2\n2 a\n3 a' },
  { label: 'Một nhánh dài', kind: 'xau-nhat', text: '4\n1 aaaaaaaa\n1 aaaaaaab\n2 aaaa\n3 aaaaaaab' },
];

export const coreF19: SimCore<F19Input, F19State> = {
  inputHelp: 'Dòng đầu q (≤ 10^5); mỗi dòng sau "t s" với s gồm chữ thường: 1 thêm từ s, 2 đếm số từ có tiền tố s, 3 đếm số lần từ s đã được thêm. Tổng độ dài ≤ 10^6. Hình được vẽ khi q ≤ 10 và tổng độ dài ≤ 40.',
  parse: parseF19,
  presets: presetsF19,
  random: () => {
    const alpha = 'abc';
    const word = () => Array.from({ length: randInt(1, 3) }, () => alpha[randInt(0, 2)]).join('');
    const words = Array.from({ length: randInt(4, 6) }, word);
    const ops = words.map((w) => `1 ${w}`);
    ops.push(`2 ${words[0].slice(0, 1)}`, `3 ${words[randInt(0, words.length - 1)]}`, `2 ${word()}`);
    return `${ops.length}\n${ops.join('\n')}`;
  },
  trace: traceF19,
};

/** Giải trọn bài GOIY bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF19(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
