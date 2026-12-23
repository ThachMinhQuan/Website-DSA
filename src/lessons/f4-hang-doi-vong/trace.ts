// F4: hàng đợi hai đầu trên mảng vòng K ô (head, sz).
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F4Op {
  t: number;
  x: number;
}

export interface F4Input {
  K: number;
  ops: F4Op[];
}

export interface F4State {
  K: number;
  buf: number[];
  head: number;
  sz: number;
  ops: F4Op[];
  op: number;
  out: string[];
}

const DUMMY = { anchor: '', state: null as unknown as F4State, marks: [], vars: {}, counters: {}, message: '' } as Step<F4State>;

export function parseF4(text: string): ParseResult<F4Input> {
  const lines = text.trim().split('\n').map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  const head = lines[0].split(/\s+/);
  if (head.length !== 2 || !head.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Dòng đầu cần hai số K q.' };
  const K = Number(head[0]);
  const q = Number(head[1]);
  if (K < 1 || K > 200000) return { ok: false, error: `K = ${K}: đề cho 1 ≤ K ≤ 2·10^5.` };
  if (q < 1 || q > 200000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 2·10^5.` };
  if (lines.length - 1 !== q) return { ok: false, error: `Cần đúng ${q} dòng thao tác, đang có ${lines.length - 1}.` };
  const ops: F4Op[] = [];
  for (let k = 1; k <= q; k++) {
    const tok = lines[k].split(/\s+/);
    if (!tok.every((t) => /^-?\d+$/.test(t))) return { ok: false, error: `Dòng ${k + 1}: chỉ gồm số nguyên.` };
    const t = Number(tok[0]);
    if ((t === 1 || t === 2) && tok.length === 2) {
      const x = Number(tok[1]);
      if (Math.abs(x) > 1e9) return { ok: false, error: `Dòng ${k + 1}: |x| ≤ 10^9.` };
      ops.push({ t, x });
    } else if ((t === 3 || t === 4) && tok.length === 1) ops.push({ t, x: 0 });
    else return { ok: false, error: `Dòng ${k + 1}: thao tác là "1 x", "2 x", "3" hoặc "4".` };
  }
  return { ok: true, value: { K, ops } };
}

export const opText = (o: F4Op) => (o.t <= 2 ? `${o.t} ${o.x}` : `${o.t}`);
const mod = (a: number, K: number) => ((a % K) + K) % K;

function* ring(input: F4Input, record: boolean): Generator<Step<F4State>, string, void> {
  const { K, ops } = input;
  const buf = new Array<number>(K).fill(0);
  let head = 0;
  let sz = 0;
  let op = -1;
  const out: string[] = [];
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<F4State>> = {}): Step<F4State> =>
    record
      ? {
          anchor,
          state: { K, buf: [...buf], head, sz, ops, op, out: [...out] },
          marks,
          vars: { 'thao tác': op >= 0 && op < ops.length ? opText(ops[op]) : '', head, sz, 'cuối': sz ? mod(head + sz - 1, K) : '' },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (op = 0; op < ops.length; op++) {
    const { t, x } = ops[op];
    if (t <= 2 && sz === K) {
      out.push('FULL');
      if (record) yield mk('day', `Thêm ${x} nhưng đã đủ ${K} phần tử: in FULL, không đổi gì.`, []);
      continue;
    }
    if (t >= 3 && sz === 0) {
      out.push('EMPTY');
      if (record) yield mk('rong', 'Lấy ra khi hàng rỗng: in EMPTY.', []);
      continue;
    }
    if (t === 1) {
      const cell = mod(head + sz, K);
      let extra: Partial<Step<F4State>> = {};
      if (record && !asked && head + sz >= K) {
        asked = true;
        extra = {
          ask: {
            prompt: `K = ${K}, head = ${head}, sz = ${sz}. Thêm vào cuối thì ghi vào ô nào?`,
            ...choices(cell, [head + sz, mod(head + sz - 1, K), mod(head - 1, K)].filter((v, k, arr) => v !== cell && arr.indexOf(v) === k)),
            explain: `(head + sz) mod K = (${head} + ${sz}) mod ${K} = ${cell}: đi quá cuối mảng thì quay về đầu.`,
          },
        };
      }
      buf[cell] = x;
      sz++;
      if (record) yield mk('them-sau', `Thêm ${x} vào cuối: ô (head + sz) mod K = (${head} + ${sz - 1}) mod ${K} = ${cell}. sz = ${sz}.`, [{ target: `b:${cell}`, role: 'dang-xet' }], extra);
    } else if (t === 2) {
      head = mod(head - 1, K);
      buf[head] = x;
      sz++;
      if (record) yield mk('them-truoc', `Thêm ${x} vào đầu: lùi head một ô, (head − 1) mod ${K} = ${head}${head === K - 1 ? ' (từ ô 0 quay về ô cuối mảng)' : ''}. sz = ${sz}.`, [{ target: `b:${head}`, role: 'dang-xet' }]);
    } else if (t === 3) {
      const cell = head;
      out.push(String(buf[cell]));
      head = mod(head + 1, K);
      sz--;
      if (record) yield mk('lay-truoc', `Lấy đầu: in buf[${cell}] = ${buf[cell]}, head tiến tới ${head}. sz = ${sz}.`, [{ target: `b:${cell}`, role: 'loai' }]);
    } else {
      const cell = mod(head + sz - 1, K);
      out.push(String(buf[cell]));
      sz--;
      if (record) yield mk('lay-sau', `Lấy cuối: in buf[(head + sz − 1) mod K] = buf[${cell}] = ${buf[cell]}. Chỉ giảm sz = ${sz}, head giữ nguyên.`, [{ target: `b:${cell}`, role: 'loai' }]);
    }
  }
  op = ops.length;
  out.push(String(sz));
  if (record) yield mk('in-kq', `Hết thao tác: in số phần tử còn lại, ${sz}.`, []);
  return out.join('\n');
}

export const LIMIT_K = 12;
export const LIMIT_Q = 24;

export function* traceF4(input: F4Input): Generator<Step<F4State>, string, void> {
  if (input.K > LIMIT_K || input.ops.length > LIMIT_Q) {
    const res = runToEnd(ring(input, false));
    const lines = res.split('\n');
    yield {
      anchor: 'in-kq',
      state: { K: 0, buf: [], head: 0, sz: 0, ops: [], op: -1, out: [] },
      marks: [],
      vars: { 'còn lại': lines[lines.length - 1] },
      counters: {},
      message: `Hình được vẽ khi K ≤ ${LIMIT_K} và q ≤ ${LIMIT_Q}. In ${lines.length} dòng, còn lại ${lines[lines.length - 1]} phần tử.`,
    };
    return res;
  }
  return yield* ring(input, true);
}

export const presetsF4: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '3 7\n1 5\n1 6\n2 4\n1 9\n3\n4\n3' },
  { label: 'Quay vòng', kind: 'thuong', text: '4 9\n1 1\n1 2\n1 3\n3\n3\n1 4\n1 5\n1 6\n3' },
  { label: 'Rỗng ngay', kind: 'bien', text: '2 3\n3\n4\n1 7' },
  { label: 'K = 1', kind: 'bien', text: '1 5\n2 8\n1 9\n4\n2 3\n3' },
  { label: 'Thêm đầu liên tục', kind: 'xau-nhat', text: '5 8\n2 1\n2 2\n2 3\n1 9\n4\n4\n2 4\n2 5' },
];

export const coreF4: SimCore<F4Input, F4State> = {
  inputHelp: 'Dòng đầu K q; mỗi dòng sau: "1 x" thêm cuối, "2 x" thêm đầu, "3" lấy đầu, "4" lấy cuối. Hình được vẽ khi K ≤ 12 và q ≤ 24.',
  parse: parseF4,
  presets: presetsF4,
  random: () => {
    const K = randInt(3, 6);
    const q = randInt(8, 14);
    const ops = Array.from({ length: q }, () => {
      const t = [1, 1, 2, 3, 3, 4][randInt(0, 5)];
      return t <= 2 ? `${t} ${randInt(1, 99)}` : `${t}`;
    });
    return `${K} ${q}\n${ops.join('\n')}`;
  },
  trace: traceF4,
};

/** Giải trọn bài HANGVONG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF4(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(ring(p.value, false))}\n`;
}
