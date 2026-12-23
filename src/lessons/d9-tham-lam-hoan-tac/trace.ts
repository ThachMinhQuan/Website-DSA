// D9: mua bán cổ phiếu, tham lam có hoàn tác. Heap nhỏ nhất chứa "vé mua" và "vé hoàn tác".
// Mô phỏng còn theo dõi các giao dịch (mua ngày i, bán ngày j) để thấy lần bán cũ được dời đi.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface D9Input {
  p: number[];
}

export type D9Mode = 'hoan-tac' | 'ban-ngay';
export interface Ticket {
  price: number;
  day: number;
  kind: 'mua' | 'hoan';
}
export interface Trade {
  buy: number;
  sell: number;
}

export interface D9State {
  p: number[];
  cur: number;
  heap: Ticket[]; // đúng thứ tự mảng heap
  trades: Trade[];
  profit: number;
  best: number | null;
  mode: D9Mode;
}

const DUMMY = { anchor: '', state: null as unknown as D9State, marks: [], vars: {}, counters: {}, message: '' } as Step<D9State>;

export function parseD9(text: string): ParseResult<D9Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, dòng sau n giá.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + n) return { ok: false, error: `Cần đúng ${n} giá, đang có ${tok.length - 1}.` };
  const p = tok.slice(1).map(Number);
  const bad = p.find((x) => x < 1 || x > 1e9);
  if (bad !== undefined) return { ok: false, error: `Giá ${bad}: đề cho 1 ≤ p ≤ 10^9.` };
  return { ok: true, value: { p } };
}

// heap nhỏ nhất theo giá; hòa thì ngày sớm hơn, rồi vé mua trước vé hoàn tác
const lt = (a: Ticket, b: Ticket) => a.price < b.price || (a.price === b.price && (a.day < b.day || (a.day === b.day && a.kind === 'mua' && b.kind === 'hoan')));
function push(h: Ticket[], x: Ticket) {
  h.push(x);
  let i = h.length - 1;
  while (i > 0) {
    const q = (i - 1) >> 1;
    if (!lt(h[i], h[q])) break;
    [h[i], h[q]] = [h[q], h[i]];
    i = q;
  }
}
function pop(h: Ticket[]): Ticket {
  const top = h[0];
  const last = h.pop() as Ticket;
  if (h.length) {
    h[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let m = i;
      if (l < h.length && lt(h[l], h[m])) m = l;
      if (r < h.length && lt(h[r], h[m])) m = r;
      if (m === i) break;
      [h[i], h[m]] = [h[m], h[i]];
      i = m;
    }
  }
  return top;
}

function* trade(input: D9Input, mode: D9Mode, record: boolean): Generator<Step<D9State>, number, void> {
  const p = input.p;
  const n = p.length;
  const heap: Ticket[] = [];
  const trades: Trade[] = [];
  let profit = 0;
  let cur = -1;
  let asked = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<D9State>> = {}): Step<D9State> =>
    record
      ? {
          anchor,
          state: { p, cur, heap: heap.map((t) => ({ ...t })), trades: trades.map((t) => ({ ...t })), profit, best: null, mode },
          marks,
          vars: { 'ngày': cur + 1, 'giá': p[cur] ?? '', 'lợi nhuận': profit },
          counters: {},
          message,
          ...extra,
        }
      : DUMMY;
  for (let i = 0; i < n; i++) {
    cur = i;
    const x = p[i];
    let sold = false;
    if (heap.length && heap[0].price < x) {
      const t = heap[0];
      const extra: Partial<Step<D9State>> = {};
      let msg: string;
      if (record) {
        if (t.kind === 'hoan') {
          if (!asked) {
            asked = true;
            extra.ask = {
              prompt: `Hôm nay giá ${x}. Đỉnh heap là vé hoàn tác giá ${t.price} của ngày ${t.day + 1} (ngày đó đã bán). Lấy vé này nghĩa là gì?`,
              options: [`Không bán ngày ${t.day + 1} nữa, dời lần bán sang hôm nay`, `Mua thêm ở ngày ${t.day + 1}`, 'Bán hai cổ phiếu hôm nay', 'Hủy giao dịch cũ, không bán gì'],
              answer: 0,
              explain: `Lần mua cũ giữ nguyên, chỉ đổi ngày bán: lợi nhuận tăng thêm ${x} − ${t.price} = ${x - t.price}.`,
            };
          }
          msg = `Giá ${x} > ${t.price}: dùng vé hoàn tác của ngày ${t.day + 1}. Lần bán ở ngày ${t.day + 1} được dời sang hôm nay, lời thêm ${x - t.price}.`;
        } else if (trades.some((r) => r.sell === t.day))
          msg = `Giá ${x} > ${t.price} (vé mua ngày ${t.day + 1}): ngày ${t.day + 1} vừa bán vừa mua tức là không làm gì, nên giao dịch bán ở ngày ${t.day + 1} được kéo dài tới hôm nay. Lời thêm ${x - t.price}.`;
        else msg = `Giá ${x} > ${t.price} (vé mua ngày ${t.day + 1}, rẻ nhất): mua ngày ${t.day + 1}, bán hôm nay, lời ${x - t.price}.`;
      } else msg = '';
      profit += x - t.price;
      pop(heap);
      // Dùng vé của ngày j (mua hay hoàn tác đều vậy): nếu ngày j đang là ngày bán của một giao dịch
      // thì ngày j thành "không làm gì", giao dịch đó kéo dài tới hôm nay; ngược lại ngày j là ngày mua mới.
      const tr = trades.find((r) => r.sell === t.day);
      if (tr) tr.sell = i;
      else trades.push({ buy: t.day, sell: i });
      sold = true;
      if (record) yield mk('ban', msg, [{ target: `d:${i}`, role: 'dang-xet' }, { target: `d:${t.day}`, role: 'so-sanh' }], extra);
      if (mode === 'hoan-tac') {
        push(heap, { price: x, day: i, kind: 'hoan' });
        if (record) yield mk('hoan-tac', `Đưa vé hoàn tác giá ${x} vào heap: nếu sau này giá cao hơn ${x}, ta có thể "không bán hôm nay" mà bán vào ngày đó.`, [{ target: `t:hoan:${i}`, role: 'dang-xet' }]);
      }
    }
    if (mode === 'ban-ngay' && sold) continue;
    push(heap, { price: x, day: i, kind: 'mua' });
    if (record)
      yield mk(
        'mua',
        sold ? `Hôm nay cũng có thể là ngày mua cho lần bán sau: thêm vé mua giá ${x}.` : `Ngày ${i + 1}, giá ${x}: không có giá rẻ hơn để bán. Thêm vé mua giá ${x}.`,
        [{ target: `d:${i}`, role: 'dang-xet' }, { target: `t:mua:${i}`, role: 'dang-xet' }],
      );
  }
  cur = -1;
  return profit;
}

export const LIMIT = 16;

export function* traceD9(input: D9Input, opts: Record<string, string>): Generator<Step<D9State>, string, void> {
  const mode = (opts.mode as D9Mode) || 'hoan-tac';
  const n = input.p.length;
  const best = mode === 'hoan-tac' ? null : runToEnd(trade(input, 'hoan-tac', false));
  if (n > LIMIT) {
    const res = runToEnd(trade(input, mode, false));
    yield {
      anchor: 'in-kq',
      state: { p: [], cur: -1, heap: [], trades: [], profit: res, best, mode },
      marks: [],
      vars: { n, 'lợi nhuận': res },
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Lợi nhuận: ${res}.${best !== null ? ` Có hoàn tác được ${best}.` : ''}`,
    };
    return String(res);
  }
  let last: D9State | null = null;
  const gen = trade(input, mode, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  const st = last ?? { p: input.p, cur: -1, heap: [], trades: [], profit: 0, best: null, mode };
  const list = st.trades.map((t) => `mua ngày ${t.buy + 1} (${input.p[t.buy]}) → bán ngày ${t.sell + 1} (${input.p[t.sell]})`).join('; ');
  let msg = st.trades.length ? `Giao dịch cuối cùng: ${list}. Lợi nhuận ${res}.` : 'Giá không bao giờ tăng: không giao dịch, lợi nhuận 0.';
  if (best !== null) msg = best === res ? `Lần này bán ngay vẫn được ${res}. Thử bộ "Bán vội".` : `Bán ngay khi có lời chỉ được ${res}, còn có hoàn tác được ${best}. Cách này sai!`;
  yield { anchor: 'in-kq', state: { ...st, cur: -1, best }, marks: [], vars: { 'lợi nhuận': res }, counters: {}, message: msg };
  return String(res);
}

export const presetsD9: Preset[] = [
  { label: '9 ngày', kind: 'thuong', text: '9\n10 5 4 7 9 12 6 2 10', options: { mode: 'hoan-tac' } },
  { label: 'Tăng dần', kind: 'thuong', text: '5\n1 2 3 4 5', options: { mode: 'hoan-tac' } },
  { label: 'Giảm dần', kind: 'bien', text: '4\n9 7 4 1', options: { mode: 'hoan-tac' } },
  { label: 'n = 1', kind: 'bien', text: '1\n5', options: { mode: 'hoan-tac' } },
  { label: 'Bán vội', kind: 'xau-nhat', text: '4\n1 5 10 10', options: { mode: 'ban-ngay' } },
];

export const coreD9: SimCore<D9Input, D9State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 2·10^5), dòng sau n giá (1 ≤ p ≤ 10^9). Hình được vẽ khi n ≤ 16.',
  parse: parseD9,
  presets: presetsD9,
  options: [
    {
      id: 'mode',
      label: 'Sau khi bán',
      choices: [
        { value: 'hoan-tac', label: 'Thêm vé hoàn tác (như code)' },
        { value: 'ban-ngay', label: 'Không hoàn tác' },
      ],
    },
  ],
  random: () => {
    const n = randInt(6, 10);
    return `${n}\n${Array.from({ length: n }, () => randInt(1, 12)).join(' ')}`;
  },
  trace: traceD9,
};

/** Giải trọn bài COPHIEU bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseD9(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(trade(p.value, 'hoan-tac', false))}\n`;
}
