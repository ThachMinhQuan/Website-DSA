// D2: xếp phòng. Cuộc họp theo giờ bắt đầu; heap giữ (giờ rảnh, phòng). Phòng rảnh sớm nhất đủ sớm thì dùng lại.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface D2Input {
  s: number[];
  e: number[];
}

export interface Meeting {
  id: number;
  s: number;
  e: number;
  room: number; // -1 nếu chưa xếp
}

export interface D2State {
  meetings: Meeting[];
  /** heap (giờ rảnh, phòng) theo đúng thứ tự mảng heap */
  heap: [number, number][];
  rooms: number;
  cur: number;
  maxRooms: number;
}

const DUMMY = { anchor: '', state: null as unknown as D2State, marks: [], vars: {}, counters: {}, message: '' } as Step<D2State>;

export function parseD2(text: string): ParseResult<D2Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length || tok.some((t) => !/^-?\d+$/.test(t))) return { ok: false, error: 'Dòng đầu n, sau đó n dòng, mỗi dòng hai số s e.' };
  const n = Number(tok[0]);
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (tok.length !== 1 + 2 * n) return { ok: false, error: `Cần đúng ${2 * n} số sau n, đang có ${tok.length - 1}.` };
  const v = tok.slice(1).map(Number);
  const s = v.filter((_, k) => k % 2 === 0);
  const e = v.filter((_, k) => k % 2 === 1);
  for (let i = 0; i < n; i++) {
    if (s[i] < 0 || e[i] > 1e9 || s[i] >= e[i]) return { ok: false, error: `Cuộc họp ${i + 1}: đề cho 0 ≤ s < e ≤ 10^9 (đang là ${s[i]} ${e[i]}).` };
  }
  return { ok: true, value: { s, e } };
}

// heap nhỏ nhất trên cặp (giờ rảnh, phòng)
const less = (a: [number, number], b: [number, number]) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
function heapPush(h: [number, number][], x: [number, number]) {
  h.push(x);
  let i = h.length - 1;
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (!less(h[i], h[p])) break;
    [h[i], h[p]] = [h[p], h[i]];
    i = p;
  }
}
function heapPop(h: [number, number][]): [number, number] {
  const top = h[0];
  const last = h.pop() as [number, number];
  if (h.length) {
    h[0] = last;
    let i = 0;
    for (;;) {
      const l = 2 * i + 1;
      const r = l + 1;
      let m = i;
      if (l < h.length && less(h[l], h[m])) m = l;
      if (r < h.length && less(h[r], h[m])) m = r;
      if (m === i) break;
      [h[i], h[m]] = [h[m], h[i]];
      i = m;
    }
  }
  return top;
}

function* rooms(input: D2Input, record: boolean): Generator<Step<D2State>, number, void> {
  const n = input.s.length;
  const meetings: Meeting[] = Array.from({ length: n }, (_, i) => ({ id: i, s: input.s[i], e: input.e[i], room: -1 }));
  meetings.sort((a, b) => a.s - b.s || a.e - b.e);
  const heap: [number, number][] = [];
  let roomCount = 0;
  let asked = false;
  let cur = -1;
  let ops = 0;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<D2State>> = {}): Step<D2State> =>
    record
      ? {
          anchor,
          state: { meetings: meetings.map((m) => ({ ...m })), heap: heap.map((x) => [x[0], x[1]] as [number, number]), rooms: roomCount, cur, maxRooms: roomCount },
          marks,
          vars: { 'số phòng': roomCount, 'heap (giờ rảnh)': heap.length ? [...heap].sort((a, b) => a[0] - b[0]).map((x) => x[0]).join(' ') : '∅' },
          counters: { compare: ops },
          message,
          ...extra,
        }
      : DUMMY;
  if (record) yield mk('sap-xep', 'Sắp các cuộc họp theo giờ bắt đầu, rồi xét lần lượt như một đường quét đi từ trái sang phải.', []);
  for (let k = 0; k < n; k++) {
    const m = meetings[k];
    cur = k;
    ops++;
    const top = heap.length ? heap[0] : null;
    if (top && top[0] <= m.s) {
      heapPop(heap);
      m.room = top[1];
      heapPush(heap, [m.e, m.room]);
      if (record) {
        const extra: Partial<Step<D2State>> = {};
        if (!asked) {
          asked = true;
          extra.ask = {
            prompt: `Phòng rảnh sớm nhất (phòng ${top[1] + 1}) rảnh lúc ${top[0]}. Cuộc họp [${m.s}, ${m.e}) bắt đầu lúc ${m.s}. Làm gì?`,
            options: [`Dùng lại phòng ${top[1] + 1}`, 'Mở phòng mới', 'Tìm phòng rảnh muộn nhất để dùng'],
            answer: 0,
            explain: `${top[0]} ≤ ${m.s}: phòng đó đã trống. Dùng lại không bao giờ thiệt, vì mở phòng mới chỉ làm tăng số phòng.`,
          };
        }
        yield mk('dung-lai', `[${m.s}, ${m.e}): phòng ${m.room + 1} rảnh từ ${top[0]} ≤ ${m.s}, dùng lại phòng này; giờ rảnh mới của nó là ${m.e}.`, [{ target: `m:${m.id}`, role: 'ket-qua' }, { target: `h:${m.room}`, role: 'dang-xet' }], extra);
      }
    } else {
      m.room = roomCount++;
      heapPush(heap, [m.e, m.room]);
      if (record)
        yield mk(
          'dat-phong',
          top ? `[${m.s}, ${m.e}): phòng rảnh sớm nhất còn bận tới ${top[0]} > ${m.s}, nên mọi phòng đều bận. Mở phòng mới (phòng ${m.room + 1}).` : `[${m.s}, ${m.e}): chưa có phòng nào, mở phòng 1.`,
          [{ target: `m:${m.id}`, role: 'dang-xet' }, { target: `h:${m.room}`, role: 'dang-xet' }],
        );
    }
  }
  return roomCount;
}

const LIMIT = 16;

export function* traceD2(input: D2Input): Generator<Step<D2State>, string, void> {
  const n = input.s.length;
  if (n > LIMIT) {
    const res = runToEnd(rooms(input, false));
    yield { anchor: 'in-kq', state: { meetings: [], heap: [], rooms: res, cur: -1, maxRooms: res }, marks: [], vars: { n, 'số phòng': res }, counters: {}, message: `Hình được vẽ tới n = ${LIMIT}. Với n = ${n} cần ${res} phòng.` };
    return String(res);
  }
  let last: D2State | null = null;
  const gen = rooms(input, true);
  let it = gen.next();
  while (!it.done) {
    last = it.value.state;
    yield it.value;
    it = gen.next();
  }
  const res = it.value;
  yield {
    anchor: 'in-kq',
    state: { ...(last as D2State), cur: -1 },
    marks: [],
    vars: { 'số phòng': res },
    counters: {},
    message: `Mỗi phòng đã mở vẫn nằm trong heap: in ${res}. Đây cũng là số cuộc họp chồng nhau nhiều nhất tại một thời điểm.`,
  };
  return String(res);
}

export const presetsD2: Preset[] = [
  { label: '6 cuộc họp', kind: 'thuong', text: '6\n0 3\n1 4\n2 6\n3 5\n4 8\n6 9' },
  { label: 'Nối tiếp nhau', kind: 'bien', text: '3\n1 2\n2 3\n3 4' },
  { label: 'n = 1', kind: 'bien', text: '1\n5 7' },
  { label: 'Dùng lại nhiều lần', kind: 'thuong', text: '8\n0 2\n0 4\n2 5\n3 6\n4 7\n5 9\n6 8\n8 10' },
  { label: 'Tất cả chồng nhau', kind: 'xau-nhat', text: '5\n0 10\n1 9\n2 8\n3 7\n4 6' },
];

export const coreD2: SimCore<D2Input, D2State> = {
  inputHelp: 'Dòng đầu n (1 ≤ n ≤ 2·10^5), sau đó n dòng s e (0 ≤ s < e ≤ 10^9): cuộc họp chiếm [s, e). Hình được vẽ khi n ≤ 16.',
  parse: parseD2,
  presets: presetsD2,
  random: () => {
    const n = randInt(6, 10);
    return `${n}\n${Array.from({ length: n }, () => {
      const s = randInt(0, 14);
      return `${s} ${s + randInt(1, 6)}`;
    }).join('\n')}`;
  },
  trace: traceD2,
};

/** Giải trọn bài XEPPHONG bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseD2(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(rooms(p.value, false))}\n`;
}
