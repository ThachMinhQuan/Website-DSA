// F1: xếp hàng bằng danh sách liên kết đôi trên mảng (nxt/prv, lính canh 0), so với mảng thường phải dời phần tử.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export type F1Mode = 'lien-ket' | 'mang';

export type F1Op = { t: 1; x: number; y: number } | { t: 2; x: number };

export interface F1Input {
  n: number;
  ops: F1Op[];
}

export interface F1State {
  n: number;
  order: number[];
  /** Người đang được nhấc ra (đã gỡ, chưa chèn). */
  lifted: number;
  nxt: number[];
  prv: number[];
  ops: F1Op[];
  op: number;
  mode: F1Mode;
}

const DUMMY = { anchor: '', state: null as unknown as F1State, marks: [], vars: {}, counters: {}, message: '' } as Step<F1State>;

export function parseF1(text: string): ParseResult<F1Input> {
  const lines = text.trim().split('\n').map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  const head = lines[0].split(/\s+/);
  if (head.length !== 2 || !head.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Dòng đầu cần hai số n q.' };
  const n = Number(head[0]);
  const q = Number(head[1]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (q < 0 || q > 200000) return { ok: false, error: `q = ${q}: đề cho 0 ≤ q ≤ 2·10^5.` };
  if (lines.length - 1 !== q) return { ok: false, error: `Cần đúng ${q} dòng thao tác, đang có ${lines.length - 1}.` };
  const alive = new Uint8Array(n + 1).fill(1);
  alive[0] = 0;
  const ops: F1Op[] = [];
  for (let k = 1; k <= q; k++) {
    const tok = lines[k].split(/\s+/);
    if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: `Dòng ${k + 1}: chỉ gồm số nguyên.` };
    const v = tok.map(Number);
    if (v[0] === 1 && v.length === 3) {
      const [, x, y] = v;
      if (x < 1 || x > n || y < 1 || y > n || x === y) return { ok: false, error: `Dòng ${k + 1}: cần 1 ≤ x, y ≤ n và x ≠ y.` };
      if (!alive[x] || !alive[y]) return { ok: false, error: `Dòng ${k + 1}: người ${!alive[x] ? x : y} đã rời hàng.` };
      ops.push({ t: 1, x, y });
    } else if (v[0] === 2 && v.length === 2) {
      const x = v[1];
      if (x < 1 || x > n) return { ok: false, error: `Dòng ${k + 1}: cần 1 ≤ x ≤ n.` };
      if (!alive[x]) return { ok: false, error: `Dòng ${k + 1}: người ${x} đã rời hàng.` };
      alive[x] = 0;
      ops.push({ t: 2, x });
    } else return { ok: false, error: `Dòng ${k + 1}: thao tác là "1 x y" hoặc "2 x".` };
  }
  return { ok: true, value: { n, ops } };
}

export const opText = (o: F1Op) => (o.t === 1 ? `1 ${o.x} ${o.y}` : `2 ${o.x}`);

function* queue(input: F1Input, mode: F1Mode, record: boolean): Generator<Step<F1State>, string, void> {
  const { n, ops } = input;
  const nxt = new Int32Array(n + 1);
  const prv = new Int32Array(n + 1);
  for (let v = 0; v <= n; v++) {
    nxt[v] = (v + 1) % (n + 1);
    prv[(v + 1) % (n + 1)] = v;
  }
  let cnt = n;
  let op = -1;
  let lifted = 0;
  let moves = 0;
  let asked = false;
  // chỉ dùng để mô phỏng mảng thường (đếm số phần tử phải dời)
  const arr: number[] = record ? Array.from({ length: n }, (_, k) => k + 1) : [];
  const order = () => {
    const out: number[] = [];
    for (let v = nxt[0]; v !== 0; v = nxt[v]) out.push(v);
    return out;
  };
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<F1State>> = {}): Step<F1State> =>
    record
      ? {
          anchor,
          state: { n, order: order(), lifted, nxt: Array.from(nxt), prv: Array.from(prv), ops, op, mode },
          marks,
          vars: { 'thao tác': op >= 0 && op < ops.length ? opText(ops[op]) : '', 'còn trong hàng': cnt },
          counters: mode === 'mang' ? { assign: moves } : {},
          message,
          ...extra,
        }
      : DUMMY;
  const unlink = (v: number) => {
    nxt[prv[v]] = nxt[v];
    prv[nxt[v]] = prv[v];
  };
  const linkAfter = (x: number, y: number) => {
    nxt[y] = nxt[x];
    prv[y] = x;
    prv[nxt[x]] = y;
    nxt[x] = y;
  };
  /** Mảng thường: xoá ở vị trí p dời (len - p - 1) phần tử, chèn ở vị trí p dời (len - p) phần tử. */
  const arrRemove = (v: number) => {
    const p = arr.indexOf(v);
    arr.splice(p, 1);
    return arr.length - p;
  };
  const arrInsertAfter = (x: number, y: number) => {
    const p = arr.indexOf(x) + 1;
    const shifted = arr.length - p;
    arr.splice(p, 0, y);
    return shifted;
  };
  for (op = 0; op < ops.length; op++) {
    const o = ops[op];
    const v = o.t === 1 ? o.y : o.x;
    const before = { p: prv[v], q: nxt[v] };
    unlink(v);
    if (o.t === 2) cnt--;
    if (record) {
      lifted = o.t === 1 ? v : 0;
      const sh = mode === 'mang' ? arrRemove(v) : 0;
      moves += sh;
      const name = (u: number) => (u === 0 ? 'lính canh 0' : `${u}`);
      const msg =
        mode === 'mang'
          ? `Mảng thường: bỏ ${v} khỏi mảng phải dời ${sh} phần tử phía sau lên một ô.`
          : `Gỡ ${v}: nxt[${before.p}] = ${before.q}, prv[${before.q}] = ${before.p}. ${name(before.p)} và ${name(before.q)} nối thẳng với nhau, chỉ đổi 2 con trỏ.`;
      yield mk('go', `${o.t === 1 ? `Chuyển ${v} ra sau ${o.x}. ` : `${v} rời hàng. `}${msg}`, [
        { target: `n:${v}`, role: o.t === 2 ? 'loai' : 'dang-xet' },
        { target: `n:${before.p}`, role: 'so-sanh' },
        { target: `n:${before.q}`, role: 'so-sanh' },
      ]);
    }
    if (o.t === 1) {
      const after = nxt[o.x];
      if (record) {
        const extra: Partial<Step<F1State>> = {};
        if (!asked && mode === 'lien-ket') {
          asked = true;
          extra.ask = {
            prompt: `Chèn ${v} ngay sau ${o.x}. Hiện nxt[${o.x}] = ${after}. Sau khi chèn, nxt[${v}] = ?`,
            ...choices(after, [o.x, v, prv[o.x]].filter((u, k, arr2) => u !== after && arr2.indexOf(u) === k)),
            explain: `${v} đứng giữa ${o.x} và ${after}: nxt[${v}] = ${after}, prv[${v}] = ${o.x}, rồi sửa nxt[${o.x}] và prv[${after}] thành ${v}.`,
          };
        }
        linkAfter(o.x, v);
        lifted = 0;
        const sh = mode === 'mang' ? arrInsertAfter(o.x, v) : 0;
        moves += sh;
        const msg =
          mode === 'mang'
            ? `Mảng thường: chèn ${v} sau ${o.x} phải dời ${sh} phần tử phía sau lùi một ô.`
            : `Chèn ${v} giữa ${o.x} và ${after === 0 ? 'lính canh 0' : after}: nxt[${v}] = ${after}, prv[${v}] = ${o.x}, prv[${after}] = ${v}, nxt[${o.x}] = ${v}. Đổi 4 con trỏ.`;
        yield mk('chen', msg, [
          { target: `n:${v}`, role: 'dang-xet' },
          { target: `n:${o.x}`, role: 'so-sanh' },
          { target: `n:${after}`, role: 'so-sanh' },
        ], extra);
      } else linkAfter(o.x, v);
    }
  }
  op = ops.length;
  const list = order();
  if (record) yield mk('in-kq', `Hết thao tác. Còn ${cnt} người trong hàng.`, []);
  if (record && list.length)
    yield mk(
      'duyet',
      `Đi theo nxt từ lính canh: ${list.join(' → ')} → 0, gặp lại lính canh là dừng.${mode === 'mang' ? ` Mảng thường đã phải dời tổng cộng ${moves} lần.` : ''}`,
      list.map((u) => ({ target: `n:${u}`, role: 'ket-qua' as const })),
    );
  return list.length ? `${cnt}\n${list.join(' ')}` : `${cnt}`;
}

export const LIMIT_N = 10;
export const LIMIT_Q = 15;

export function* traceF1(input: F1Input, opts: Record<string, string> = {}): Generator<Step<F1State>, string, void> {
  const mode = (opts.mode as F1Mode) ?? 'lien-ket';
  if (input.n > LIMIT_N || input.ops.length > LIMIT_Q) {
    const res = runToEnd(queue(input, mode, false));
    const [cnt] = res.split('\n');
    yield {
      anchor: 'in-kq',
      state: { n: 0, order: [], lifted: 0, nxt: [], prv: [], ops: [], op: -1, mode },
      marks: [],
      vars: { 'còn trong hàng': cnt },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT_N} và q ≤ ${LIMIT_Q}. Còn ${cnt} người.`,
    };
    return res;
  }
  return yield* queue(input, mode, true);
}

const modeOpt = (mode: F1Mode) => ({ mode });

export const presetsF1: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '5 3\n1 2 5\n2 3\n1 5 1', options: modeOpt('lien-ket') },
  { label: 'Đảo hàng', kind: 'thuong', text: '5 4\n1 5 4\n1 4 3\n1 3 2\n1 2 1', options: modeOpt('lien-ket') },
  { label: 'Ai cũng rời hàng', kind: 'bien', text: '2 2\n2 1\n2 2', options: modeOpt('lien-ket') },
  { label: 'Không thao tác', kind: 'bien', text: '3 0', options: modeOpt('lien-ket') },
  { label: 'Mảng thường phải dời', kind: 'xau-nhat', text: '8 5\n1 8 1\n1 1 2\n1 2 3\n2 4\n1 3 5', options: modeOpt('mang') },
];

export const coreF1: SimCore<F1Input, F1State> = {
  inputHelp: 'Dòng đầu n q; mỗi dòng sau là "1 x y" (y chuyển ra ngay sau x) hoặc "2 x" (x rời hàng). Hình được vẽ khi n ≤ 10 và q ≤ 15.',
  parse: parseF1,
  presets: presetsF1,
  options: [
    {
      id: 'mode',
      label: 'Cài hàng bằng',
      choices: [
        { value: 'lien-ket', label: 'Danh sách liên kết' },
        { value: 'mang', label: 'Mảng thường' },
      ],
    },
  ],
  random: () => {
    const n = randInt(5, 9);
    const alive = Array.from({ length: n }, (_, k) => k + 1);
    const ops: string[] = [];
    const q = randInt(3, 7);
    for (let k = 0; k < q && alive.length >= 2; k++) {
      if (Math.random() < 0.25) {
        const v = alive.splice(randInt(0, alive.length - 1), 1)[0];
        ops.push(`2 ${v}`);
      } else {
        const x = alive[randInt(0, alive.length - 1)];
        let y = x;
        while (y === x) y = alive[randInt(0, alive.length - 1)];
        ops.push(`1 ${x} ${y}`);
      }
    }
    return `${n} ${ops.length}\n${ops.join('\n')}`;
  },
  trace: traceF1,
};

/** Giải trọn bài XEPHANG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF1(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(queue(p.value, 'lien-ket', false))}\n`;
}
