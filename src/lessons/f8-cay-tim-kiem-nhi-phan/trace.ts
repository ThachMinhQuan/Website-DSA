// F8: cây tìm kiếm nhị phân, thêm / xoá (ba trường hợp) / hỏi độ sâu, cuối cùng in thứ tự trước.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F8Op {
  t: number;
  x: number;
}

export interface F8Input {
  ops: F8Op[];
}

export interface F8State {
  /** key[u], ch[u][0..1] của các nút đang có (chỉ ghi những nút còn trong cây). */
  key: number[];
  lc: number[];
  rc: number[];
  root: number;
  /** Khoá sắp xếp của mọi khoá từng được thêm: hoành độ cố định cho từng khoá. */
  slots: number[];
  ops: F8Op[];
  /** Chỉ số thao tác đang làm (ops.length khi đã xong). */
  cur: number;
  /** Các nút đã đi qua trong lần đi xuống hiện tại. */
  path: number[];
  out: string[];
}

export const MAX_H = 100;
export const LIMIT_Q = 20;

const DUMMY = { anchor: '', state: null as unknown as F8State, marks: [], vars: {}, counters: {}, message: '' } as Step<F8State>;

function* run(input: F8Input, record: boolean): Generator<Step<F8State>, string, void> {
  const { ops } = input;
  const q = ops.length;
  const key = new Array<number>(q + 1).fill(0);
  const ch: [number, number][] = Array.from({ length: q + 1 }, () => [0, 0]);
  key[0] = -Infinity;
  let cnt = 0;
  const out: string[] = [];
  const slots = record ? [...new Set(ops.filter((o) => o.t === 1).map((o) => o.x))].sort((a, b) => a - b) : [];
  let cur = 0;
  let path: number[] = [];
  let asked = false;
  let askedDel = false;
  const counters = { compare: 0, visit: 0 };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F8State>> = {}): Step<F8State> => {
    if (!record) return DUMMY;
    // chỉ chép những nút còn nối với gốc
    const k2: number[] = [];
    const l2: number[] = [];
    const r2: number[] = [];
    const st = ch[0][1] ? [ch[0][1]] : [];
    while (st.length) {
      const u = st.pop() as number;
      k2[u] = key[u];
      l2[u] = ch[u][0];
      r2[u] = ch[u][1];
      if (ch[u][0]) st.push(ch[u][0]);
      if (ch[u][1]) st.push(ch[u][1]);
    }
    return {
      anchor,
      state: { key: k2, lc: l2, rc: r2, root: ch[0][1], slots, ops, cur, path: [...path], out: [...out] },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  const opName = (o: F8Op) => (o.t === 1 ? `thêm ${o.x}` : o.t === 2 ? `xoá ${o.x}` : `hỏi ${o.x}`);
  for (cur = 0; cur < q; cur++) {
    const { t, x } = ops[cur];
    let p = 0;
    let u = ch[0][1];
    let d = 0;
    path = [];
    while (u && key[u] !== x) {
      counters.compare++;
      counters.visit++;
      path.push(u);
      const go = x > key[u] ? 1 : 0;
      if (record) {
        let extra: Partial<Step<F8State>> = {};
        if (!asked && cur >= 2 && d === 0) {
          asked = true;
          extra = {
            ask: {
              prompt: `Đang ${opName(ops[cur])}, đứng ở nút ${key[u]}. Đi sang đâu?`,
              ...choices(go ? 'Sang phải' : 'Sang trái', [go ? 'Sang trái' : 'Sang phải', 'Dừng tại đây']),
              explain: `${x} ${go ? '>' : '<'} ${key[u]} nên ${x} chỉ có thể nằm trong cây con ${go ? 'phải' : 'trái'}.`,
            },
          };
        }
        const nx = ch[u][go];
        yield mk(
          'di',
          `${opName(ops[cur])}: ${x} ${go ? '>' : '<'} ${key[u]} nên sang ${go ? 'phải' : 'trái'}${nx ? ` tới ${key[nx]}` : ', gặp chỗ trống'}.`,
          [{ target: `v:${u}`, role: 'so-sanh' }],
          { x, 'nút': key[u], d: d + 1 },
          extra,
        );
      }
      p = u;
      u = ch[u][go];
      d++;
    }
    if (u) path.push(u);
    if (t === 1) {
      if (u) {
        if (record) yield mk('di', `thêm ${x}: ${x} đã có trong cây (độ sâu ${d}), bỏ qua.`, [{ target: `v:${u}`, role: 'loai' }], { x, d });
        continue;
      }
      if (d > MAX_H) throw new Error(`CAO:${cur + 1}`);
      key[++cnt] = x;
      ch[p][x > key[p] ? 1 : 0] = cnt;
      path.push(cnt);
      if (record)
        yield mk('them', p ? `Gắn ${x} làm con ${x > key[p] ? 'phải' : 'trái'} của ${key[p]}, ở độ sâu ${d}.` : `Cây đang rỗng: ${x} thành gốc.`, [{ target: `v:${cnt}`, role: 'ket-qua' }], { x, d });
    } else if (t === 2) {
      if (!u) {
        if (record) yield mk('di', `xoá ${x}: đi tới chỗ trống, ${x} không có trong cây, bỏ qua.`, [], { x });
        continue;
      }
      if (ch[u][0] && ch[u][1]) {
        let sp = u;
        let s = ch[u][1];
        path.push(s);
        if (record) {
          let extra: Partial<Step<F8State>> = {};
          const first = !askedDel;
          askedDel = true;
          let s2 = s;
          while (ch[s2][0]) s2 = ch[s2][0];
          let pr = ch[u][0];
          while (ch[pr][1]) pr = ch[pr][1];
          const wrong = [...new Set([String(key[pr]), String(key[ch[u][1]]), String(key[ch[u][0]])])].filter((w) => w !== String(key[s2]));
          if (first)
            extra = {
            ask: {
              prompt: `Nút ${x} có hai con. Khoá nào sẽ lên thay chỗ ${x}?`,
              ...choices(String(key[s2]), wrong.slice(0, 2)),
              explain: `Lấy nút kế tiếp: nhỏ nhất của cây con phải, tức sang phải một bước rồi đi trái hết cỡ, được ${key[s2]}. Mọi khoá bên trái vẫn nhỏ hơn nó, mọi khoá còn lại bên phải vẫn lớn hơn.`,
            },
          };
          yield mk('tim-ke', `xoá ${x}: nút có hai con. Tìm nút kế tiếp: sang phải tới ${key[s]}, rồi đi trái hết cỡ.`, [{ target: `v:${u}`, role: 'dang-xet' }, { target: `v:${s}`, role: 'so-sanh' }], { x, 'kế tiếp?': key[s] }, extra);
        }
        while (ch[s][0]) {
          counters.visit++;
          sp = s;
          s = ch[s][0];
          path.push(s);
          if (record) yield mk('tim-ke', `Còn con trái nên đi tiếp xuống ${key[s]}.`, [{ target: `v:${u}`, role: 'dang-xet' }, { target: `v:${s}`, role: 'so-sanh' }], { x, 'kế tiếp?': key[s] });
        }
        key[u] = key[s];
        if (record) yield mk('thay', `${key[s]} là nhỏ nhất cây con phải. Chép ${key[s]} lên chỗ ${x}; giờ chỉ cần xoá nút ${key[s]} cũ, nút này không có con trái.`, [{ target: `v:${u}`, role: 'ket-qua' }, { target: `v:${s}`, role: 'loai' }], { x, 'kế tiếp': key[s] });
        u = s;
        p = sp;
      }
      const c = ch[u][0] || ch[u][1];
      const kind = c ? `một con (${key[c]}): nối thẳng ${key[c]} lên chỗ của nó` : 'không có con: chỉ cần cắt khỏi cha';
      const removed = key[u];
      ch[p][ch[p][1] === u ? 1 : 0] = c;
      path = path.filter((v) => v !== u);
      if (record) yield mk('xoa', `Bỏ nút ${removed} ${kind}.`, c ? [{ target: `v:${c}`, role: 'ket-qua' }] : p ? [{ target: `v:${p}`, role: 'ket-qua' }] : [], { x });
    } else {
      out.push(String(u ? d : -1));
      if (record) yield mk('do-sau', u ? `Tìm thấy ${x} ở độ sâu ${d}: in ${d}.` : `Không có ${x}: in -1.`, u ? [{ target: `v:${u}`, role: 'ket-qua' }] : [], { x, d: u ? d : -1 });
    }
  }
  path = [];
  const pre: number[] = [];
  const st = ch[0][1] ? [ch[0][1]] : [];
  while (st.length) {
    const u = st.pop() as number;
    pre.push(key[u]);
    if (ch[u][1]) st.push(ch[u][1]);
    if (ch[u][0]) st.push(ch[u][0]);
  }
  out.push(pre.length ? pre.join(' ') : 'EMPTY');
  if (record) yield mk('in-kq', `In thứ tự trước của cây cuối cùng: ${out[out.length - 1]}.`, [], {});
  return out.join('\n');
}

export function parseF8(text: string): ParseResult<F8Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên dương.' };
  const q = Number(tok[0]);
  if (q < 1 || q > 50000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length !== 2 * q + 1) return { ok: false, error: `Cần đúng ${q} thao tác, mỗi thao tác hai số "t x".` };
  const ops: F8Op[] = [];
  for (let k = 0; k < q; k++) {
    const t = Number(tok[1 + 2 * k]);
    const x = Number(tok[2 + 2 * k]);
    if (t < 1 || t > 3) return { ok: false, error: `Thao tác ${k + 1}: loại ${t} không có (chỉ 1, 2, 3).` };
    if (x < 1 || x > 1e9) return { ok: false, error: `Thao tác ${k + 1}: khoá ${x} ngoài [1, 10^9].` };
    ops.push({ t, x });
  }
  try {
    runToEnd(run({ ops }, false));
  } catch (e) {
    const m = /^CAO:(\d+)/.exec((e as Error).message);
    if (m) return { ok: false, error: `Thao tác ${m[1]} làm cây cao hơn ${MAX_H}: đề bảo đảm điều này không xảy ra.` };
    throw e;
  }
  return { ok: true, value: { ops } };
}

export function* traceF8(input: F8Input): Generator<Step<F8State>, string, void> {
  if (input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in-kq',
      state: { key: [], lc: [], rc: [], root: 0, slots: [], ops: [], cur: 0, path: [], out: [] },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi q ≤ ${LIMIT_Q}. Đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

const toText = (ops: [number, number][]) => `${ops.length}\n${ops.map(([t, x]) => `${t} ${x}`).join('\n')}`;

export const presetsF8: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '9\n1 5\n1 3\n1 8\n1 7\n1 9\n3 7\n2 5\n3 7\n3 4' },
  {
    label: 'Đủ ba kiểu xoá',
    kind: 'thuong',
    text: toText([
      [1, 50],
      [1, 30],
      [1, 70],
      [1, 20],
      [1, 40],
      [1, 60],
      [1, 80],
      [1, 65],
      [2, 20],
      [2, 60],
      [2, 50],
      [3, 65],
    ]),
  },
  { label: 'Xoá hết, cây rỗng', kind: 'bien', text: '4\n1 7\n2 7\n3 7\n2 7' },
  { label: 'Thêm trùng, xoá thiếu', kind: 'bien', text: '5\n1 4\n1 4\n2 9\n1 2\n3 2' },
  { label: 'Khoá tăng dần: thành dây', kind: 'xau-nhat', text: toText([1, 2, 3, 4, 5, 6, 7].map((x) => [1, x] as [number, number]).concat([[3, 7]])) },
];

export const coreF8: SimCore<F8Input, F8State> = {
  inputHelp: 'Dòng đầu q (1 ≤ q ≤ 5·10^4); mỗi dòng sau "t x": 1 thêm x, 2 xoá x, 3 hỏi độ sâu của x. 1 ≤ x ≤ 10^9. Hình được vẽ khi q ≤ 20.',
  parse: parseF8,
  presets: presetsF8,
  random: () => {
    const n = randInt(6, 9);
    const keys = new Set<number>();
    while (keys.size < n) keys.add(randInt(1, 60));
    const arr = [...keys];
    const ops: [number, number][] = arr.map((x) => [1, x]);
    for (let k = 0; k < 5; k++) {
      const x = arr[randInt(0, arr.length - 1)];
      ops.push([randInt(2, 3), x]);
    }
    return toText(ops);
  },
  trace: traceF8,
};

/** Giải trọn bài BST bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF8(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
