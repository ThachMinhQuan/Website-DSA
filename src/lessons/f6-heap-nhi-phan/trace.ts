// F6: min-heap nhị phân tự cài trên mảng (gốc ở ô 1): thêm + vun lên, lấy + vun xuống.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F6Op {
  t: number;
  x: number;
}

export interface F6Input {
  ops: F6Op[];
}

export interface F6State {
  heap: number[];
  sz: number;
  /** Số nút lớn nhất trong cả quá trình (để cố định khung cây). */
  cap: number;
  ops: F6Op[];
  op: number;
  out: string[];
}

const DUMMY = { anchor: '', state: null as unknown as F6State, marks: [], vars: {}, counters: {}, message: '' } as Step<F6State>;

export function parseF6(text: string): ParseResult<F6Input> {
  const lines = text.trim().split('\n').map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  if (!/^\d+$/.test(lines[0])) return { ok: false, error: 'Dòng đầu là số thao tác q.' };
  const q = Number(lines[0]);
  if (q < 1 || q > 100000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 10^5.` };
  if (lines.length - 1 !== q) return { ok: false, error: `Cần đúng ${q} dòng thao tác, đang có ${lines.length - 1}.` };
  const ops: F6Op[] = [];
  for (let k = 1; k <= q; k++) {
    const tok = lines[k].split(/\s+/);
    if (!tok.every((t) => /^-?\d+$/.test(t))) return { ok: false, error: `Dòng ${k + 1}: chỉ gồm số nguyên.` };
    const t = Number(tok[0]);
    if (t === 1 && tok.length === 2) {
      const x = Number(tok[1]);
      if (Math.abs(x) > 1e9) return { ok: false, error: `Dòng ${k + 1}: |x| ≤ 10^9.` };
      ops.push({ t, x });
    } else if ((t === 2 || t === 3) && tok.length === 1) ops.push({ t, x: 0 });
    else return { ok: false, error: `Dòng ${k + 1}: thao tác là "1 x", "2" hoặc "3".` };
  }
  return { ok: true, value: { ops } };
}

export const opText = (o: F6Op) => (o.t === 1 ? `1 ${o.x}` : `${o.t}`);

function* pq(input: F6Input, cap: number, record: boolean): Generator<Step<F6State>, string, void> {
  const { ops } = input;
  const heap = new Array<number>(ops.length + 2).fill(0);
  let sz = 0;
  let op = -1;
  const out: string[] = [];
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<F6State>> = {}): Step<F6State> =>
    record
      ? {
          anchor,
          state: { heap: heap.slice(0, sz + 1), sz, cap, ops, op, out: [...out] },
          marks,
          vars: { 'thao tác': op >= 0 && op < ops.length ? opText(ops[op]) : '', sz, 'gốc': sz ? heap[1] : '' },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (op = 0; op < ops.length; op++) {
    const { t, x } = ops[op];
    if (t === 1) {
      heap[++sz] = x;
      let i = sz;
      if (record) yield mk('them', `Thêm ${x}: đặt vào ô cuối, ô ${sz}${sz > 1 ? ` (con của ô ${sz >> 1})` : ' (gốc)'}.`, [{ target: `h:${sz}`, role: 'dang-xet' }]);
      while (true) {
        const p = i >> 1;
        const go = i > 1 && heap[p] > heap[i];
        if (record && i > 1) {
          yield mk(
            'vun-len',
            go ? `Cha ô ${p} = ${heap[p]} > ${heap[i]}: đổi chỗ, ${heap[i]} lên ô ${p}.` : `Cha ô ${p} = ${heap[p]} ≤ ${heap[i]}: đúng thứ tự, dừng vun lên.`,
            [{ target: `h:${i}`, role: 'dang-xet' }, { target: `h:${p}`, role: 'so-sanh' }],
          );
        }
        if (!go) break;
        [heap[p], heap[i]] = [heap[i], heap[p]];
        i = p;
      }
    } else if (sz === 0) {
      out.push('EMPTY');
      if (record) yield mk('rong', 'Heap rỗng: in EMPTY.', []);
    } else if (t === 3) {
      out.push(String(heap[1]));
      if (record) yield mk('xem', `Phần tử nhỏ nhất luôn ở gốc: in ${heap[1]}, không đổi heap.`, [{ target: 'h:1', role: 'ket-qua' }]);
    } else {
      const top = heap[1];
      out.push(String(top));
      heap[1] = heap[sz--];
      let extra: Partial<Step<F6State>> = {};
      if (record && !asked && sz >= 3) {
        asked = true;
        const c = heap[3] < heap[2] ? 3 : 2;
        extra = {
          ask: {
            prompt: `Gốc giờ là ${heap[1]}, hai con là ${heap[2]} (ô 2) và ${heap[3]} (ô 3). Vun xuống: so gốc với con nào?`,
            ...choices(`ô ${c}`, [`ô ${5 - c}`, 'không cần so']),
            explain: `Chọn con nhỏ hơn (${heap[c]}). Đổi với con lớn hơn thì con nhỏ hơn thành con của một số lớn hơn nó, sai thứ tự.`,
          },
        };
      }
      if (record) yield mk('lay', `In và lấy gốc ${top}. Đưa phần tử cuối (${heap[1]}) lên gốc, sz = ${sz}. Gốc có thể đang lớn hơn con: vun xuống.`, [{ target: 'h:1', role: 'dang-xet' }]);
      let i = 1;
      while (true) {
        let c = 2 * i;
        if (c > sz) break;
        if (c + 1 <= sz && heap[c + 1] < heap[c]) c++;
        if (record)
          yield mk(
            'chon-con',
            c + 1 <= sz || c === 2 * i + 1 ? `Con nhỏ hơn của ô ${i} là ô ${c} = ${heap[c]}.` : `Ô ${i} chỉ có một con: ô ${c} = ${heap[c]}.`,
            [{ target: `h:${i}`, role: 'dang-xet' }, { target: `h:${c}`, role: 'so-sanh' }],
            i === 1 ? extra : {},
          );
        if (heap[i] <= heap[c]) {
          if (record) yield mk('vun-xuong', `${heap[i]} ≤ ${heap[c]}: đúng thứ tự, dừng vun xuống.`, [{ target: `h:${i}`, role: 'da-chot' }]);
          break;
        }
        [heap[i], heap[c]] = [heap[c], heap[i]];
        if (record) yield mk('vun-xuong', `${heap[c]} > ${heap[i]}: đổi chỗ, ${heap[c]} xuống ô ${c}.`, [{ target: `h:${c}`, role: 'dang-xet' }, { target: `h:${i}`, role: 'so-sanh' }]);
        i = c;
      }
    }
  }
  op = ops.length;
  out.push(String(sz));
  if (record) yield mk('in-kq', `Hết thao tác: in số phần tử còn lại, ${sz}.`, []);
  return out.join('\n');
}

export const LIMIT_Q = 18;

export function* traceF6(input: F6Input): Generator<Step<F6State>, string, void> {
  if (input.ops.length > LIMIT_Q) {
    const res = runToEnd(pq(input, 0, false));
    const lines = res.split('\n');
    yield {
      anchor: 'in-kq',
      state: { heap: [], sz: 0, cap: 0, ops: [], op: -1, out: [] },
      marks: [],
      vars: { 'còn lại': lines[lines.length - 1] },
      counters: {},
      message: `Hình được vẽ khi q ≤ ${LIMIT_Q}. In ${lines.length} dòng, còn lại ${lines[lines.length - 1]} phần tử.`,
    };
    return res;
  }
  // cỡ heap lớn nhất, để khung cây không đổi giữa các bước
  let cap = 0;
  let sz = 0;
  for (const o of input.ops) {
    if (o.t === 1) sz++;
    else if (o.t === 2 && sz > 0) sz--;
    cap = Math.max(cap, sz);
  }
  return yield* pq(input, Math.max(1, cap), true);
}

export const presetsF6: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '8\n1 5\n1 3\n1 8\n3\n2\n1 1\n2\n2' },
  { label: 'Thêm giảm dần', kind: 'thuong', text: '9\n1 9\n1 7\n1 6\n1 4\n1 3\n1 2\n2\n2\n3' },
  { label: 'Lấy khi rỗng', kind: 'bien', text: '4\n2\n1 4\n2\n3' },
  { label: 'Giá trị trùng', kind: 'bien', text: '6\n1 2\n1 2\n1 1\n2\n2\n2' },
  { label: 'Vun xuống sâu', kind: 'xau-nhat', text: '12\n1 1\n1 2\n1 3\n1 4\n1 5\n1 6\n1 7\n1 8\n1 9\n2\n2\n2' },
];

export const coreF6: SimCore<F6Input, F6State> = {
  inputHelp: 'Dòng đầu q (1 ≤ q ≤ 10^5); mỗi dòng sau: "1 x" thêm x, "2" lấy ra số nhỏ nhất, "3" xem số nhỏ nhất. Hình được vẽ khi q ≤ 18.',
  parse: parseF6,
  presets: presetsF6,
  random: () => {
    const q = randInt(8, 14);
    const ops = Array.from({ length: q }, (_, k) => {
      const t = k < 3 ? 1 : [1, 1, 1, 2, 2, 3][randInt(0, 5)];
      return t === 1 ? `1 ${randInt(1, 30)}` : `${t}`;
    });
    return `${q}\n${ops.join('\n')}`;
  },
  trace: traceF6,
};

/** Giải trọn bài UUTIEN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF6(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(pq(p.value, 0, false))}\n`;
}
