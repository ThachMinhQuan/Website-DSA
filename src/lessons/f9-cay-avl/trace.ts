// F9: cây AVL, thêm khoá (cân bằng bằng phép xoay) và hỏi độ sâu; cuối cùng in chiều cao và thứ tự trước.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface F9Op {
  t: number;
  x: number;
}

export interface F9Input {
  ops: F9Op[];
}

export interface F9State {
  key: number[];
  lc: number[];
  rc: number[];
  ht: number[];
  root: number;
  /** Mọi khoá từng thêm, đã sắp: hoành độ cố định của từng khoá. */
  slots: number[];
  ops: F9Op[];
  cur: number;
  path: number[];
  out: string[];
}

export const LIMIT_Q = 20;

const DUMMY = { anchor: '', state: null as unknown as F9State, marks: [], vars: {}, counters: {}, message: '' } as Step<F9State>;

function* run(input: F9Input, record: boolean): Generator<Step<F9State>, string, void> {
  const { ops } = input;
  const q = ops.length;
  const key = new Array<number>(q + 1).fill(0);
  const ch: [number, number][] = Array.from({ length: q + 1 }, () => [0, 0]);
  const ht = new Array<number>(q + 1).fill(0);
  let cnt = 0;
  let root = 0;
  const out: string[] = [];
  const slots = record ? [...new Set(ops.filter((o) => o.t === 1).map((o) => o.x))].sort((a, b) => a - b) : [];
  let cur = 0;
  let path: number[] = [];
  let asked = false;
  const counters = { compare: 0, swap: 0 };
  const pull = (u: number) => {
    ht[u] = 1 + Math.max(ht[ch[u][0]], ht[ch[u][1]]);
  };
  const rotate = (u: number, d: number) => {
    const v = ch[u][d];
    ch[u][d] = ch[v][1 - d];
    ch[v][1 - d] = u;
    pull(u);
    pull(v);
    counters.swap++;
    return v;
  };
  const mk = (anchor: string, message: string, marks: Mark[], vars: Record<string, string | number>, extra: Partial<Step<F9State>> = {}): Step<F9State> => {
    if (!record) return DUMMY;
    const k2: number[] = [];
    const l2: number[] = [];
    const r2: number[] = [];
    const h2: number[] = [];
    const st = root ? [root] : [];
    while (st.length) {
      const u = st.pop() as number;
      k2[u] = key[u];
      l2[u] = ch[u][0];
      r2[u] = ch[u][1];
      h2[u] = ht[u];
      if (ch[u][0]) st.push(ch[u][0]);
      if (ch[u][1]) st.push(ch[u][1]);
    }
    return {
      anchor,
      state: { key: k2, lc: l2, rc: r2, ht: h2, root, slots, ops, cur, path: [...path], out: [...out] },
      marks,
      vars,
      counters: { ...counters },
      message,
      ...extra,
    };
  };
  for (cur = 0; cur < q; cur++) {
    const { t, x } = ops[cur];
    path = [];
    let u = root;
    let d = 0;
    while (u && key[u] !== x) {
      counters.compare++;
      path.push(u);
      const go = x > key[u] ? 1 : 0;
      if (record) {
        const nx = ch[u][go];
        yield mk('di', `${t === 1 ? 'thêm' : 'hỏi'} ${x}: ${x} ${go ? '>' : '<'} ${key[u]} nên sang ${go ? 'phải' : 'trái'}${nx ? ` tới ${key[nx]}` : ', gặp chỗ trống'}.`, [{ target: `v:${u}`, role: 'so-sanh' }], { x, 'nút': key[u], d: d + 1 });
      }
      u = ch[u][go];
      d++;
    }
    if (t === 2) {
      out.push(String(u ? d : -1));
      if (record) yield mk('do-sau', u ? `Tìm thấy ${x} ở độ sâu ${d}: in ${d}.` : `Không có ${x}: in -1.`, u ? [{ target: `v:${u}`, role: 'ket-qua' }] : [], { x, d: u ? d : -1 });
      continue;
    }
    if (u) {
      if (record) yield mk('di', `thêm ${x}: ${x} đã có, bỏ qua.`, [{ target: `v:${u}`, role: 'loai' }], { x });
      continue;
    }
    key[++cnt] = x;
    ht[cnt] = 1;
    u = cnt;
    // gắn ngay để hình liền mạch; mã thật gắn ở vòng đi ngược đầu tiên, kết quả như nhau
    const attach = (i: number, v: number) => {
      if (i > 0) ch[path[i - 1]][x > key[path[i - 1]] ? 1 : 0] = v;
      else root = v;
    };
    attach(path.length, u);
    if (record) yield mk('gan', path.length ? `Gắn nút mới ${x} (cao 1) vào ${key[path[path.length - 1]]}. Giờ đi ngược lên gốc.` : `Cây rỗng: ${x} thành gốc.`, [{ target: `v:${cnt}`, role: 'ket-qua' }], { x, d });
    for (let i = path.length - 1; i >= 0; i--) {
      const p = path[i];
      ch[p][x > key[p] ? 1 : 0] = u;
      pull(p);
      const bf = ht[ch[p][0]] - ht[ch[p][1]];
      if (Math.abs(bf) < 2) {
        if (record) yield mk('cao', `Nút ${key[p]}: cao ${ht[p]}, trái cao ${ht[ch[p][0]]}, phải cao ${ht[ch[p][1]]}. Hệ số ${bf > 0 ? '+' : ''}${bf}: vẫn cân bằng.`, [{ target: `v:${p}`, role: 'dang-xet' }], { x, 'nút': key[p], 'hệ số': bf });
        u = p;
        continue;
      }
      const dd = bf > 0 ? 0 : 1;
      const v = ch[p][dd];
      const zig = ht[ch[v][1 - dd]] > ht[ch[v][dd]];
      if (record) {
        let extra: Partial<Step<F9State>> = {};
        if (!asked) {
          asked = true;
          extra = {
            ask: {
              prompt: `Nút ${key[p]} lệch ${bf > 0 ? '+2 (trái cao)' : '−2 (phải cao)'}. Con cao là ${key[v]}, lệch về phía ${ht[ch[v][0]] > ht[ch[v][1]] ? 'trái' : 'phải'}. Cần xoay mấy lần?`,
              ...choices(zig ? 'Hai lần' : 'Một lần', [zig ? 'Một lần' : 'Hai lần', 'Không cần xoay']),
              explain: zig
                ? 'Lệch gấp khúc (con lệch ngược phía với cha): xoay con trước cho thành lệch thẳng, rồi xoay cha.'
                : 'Lệch thẳng (con lệch cùng phía với cha): một lần xoay ở cha kéo con lên là đủ.',
            },
          };
        }
        yield mk(
          'cao',
          `Nút ${key[p]}: trái cao ${ht[ch[p][0]]}, phải cao ${ht[ch[p][1]]}, hệ số ${bf > 0 ? '+' : ''}${bf}: LỆCH. Con cao là ${key[v]}, ${zig ? 'lệch gấp khúc: cần xoay kép' : 'lệch thẳng: xoay đơn'}.`,
          [
            { target: `v:${p}`, role: 'loai' },
            { target: `v:${v}`, role: 'so-sanh' },
          ],
          { x, 'nút': key[p], 'hệ số': bf },
          extra,
        );
      }
      if (zig) {
        const w = rotate(v, 1 - dd);
        ch[p][dd] = w;
        if (record) yield mk('xoay-kep', `Xoay tại ${key[v]}: kéo ${key[w]} lên. Giờ ${key[p]} lệch thẳng về phía ${dd ? 'phải' : 'trái'}.`, [{ target: `v:${w}`, role: 'so-sanh' }, { target: `v:${p}`, role: 'loai' }], { x, 'nút': key[p] });
      }
      const top = rotate(p, dd);
      u = top;
      attach(i, top);
      if (record)
        yield mk('xoay-don', `Xoay tại ${key[p]}: kéo ${key[top]} lên làm gốc cây con, ${key[p]} xuống làm con ${dd ? 'trái' : 'phải'}. Chiều cao cây con trở lại như trước khi thêm.`, [{ target: `v:${top}`, role: 'ket-qua' }], {
          x,
          'gốc mới': key[top],
        });
    }
    root = u;
    path = [];
  }
  path = [];
  out.push(String(ht[root]));
  const pre: number[] = [];
  const st = root ? [root] : [];
  while (st.length) {
    const u = st.pop() as number;
    pre.push(key[u]);
    if (ch[u][1]) st.push(ch[u][1]);
    if (ch[u][0]) st.push(ch[u][0]);
  }
  out.push(pre.length ? pre.join(' ') : 'EMPTY');
  if (record) yield mk('in-kq', `Chiều cao ${ht[root]}, thứ tự trước: ${out[out.length - 1]}.`, [], {});
  return out.join('\n');
}

export function parseF9(text: string): ParseResult<F9Input> {
  const tok = text.trim().split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Chưa có dữ liệu.' };
  if (!tok.every((t) => /^\d+$/.test(t))) return { ok: false, error: 'Chỉ nhập số nguyên dương.' };
  const q = Number(tok[0]);
  if (q < 1 || q > 50000) return { ok: false, error: `q = ${q}: đề cho 1 ≤ q ≤ 5·10^4.` };
  if (tok.length !== 2 * q + 1) return { ok: false, error: `Cần đúng ${q} thao tác, mỗi thao tác hai số "t x".` };
  const ops: F9Op[] = [];
  for (let k = 0; k < q; k++) {
    const t = Number(tok[1 + 2 * k]);
    const x = Number(tok[2 + 2 * k]);
    if (t < 1 || t > 2) return { ok: false, error: `Thao tác ${k + 1}: loại ${t} không có (chỉ 1 hoặc 2).` };
    if (x < 1 || x > 1e9) return { ok: false, error: `Thao tác ${k + 1}: khoá ${x} ngoài [1, 10^9].` };
    ops.push({ t, x });
  }
  return { ok: true, value: { ops } };
}

export function* traceF9(input: F9Input): Generator<Step<F9State>, string, void> {
  if (input.ops.length > LIMIT_Q) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in-kq',
      state: { key: [], lc: [], rc: [], ht: [], root: 0, slots: [], ops: [], cur: 0, path: [], out: [] },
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

export const presetsF9: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '7\n1 1\n1 2\n1 3\n2 1\n1 5\n1 4\n2 5' },
  { label: 'Lệch gấp khúc', kind: 'thuong', text: '4\n1 30\n1 10\n1 20\n2 30' },
  { label: 'Một nút', kind: 'bien', text: '2\n1 5\n2 5' },
  { label: 'Chỉ hỏi, cây rỗng', kind: 'bien', text: '2\n2 3\n2 4' },
  { label: 'Thêm tăng dần 1..10', kind: 'xau-nhat', text: toText(Array.from({ length: 10 }, (_, k) => [1, k + 1] as [number, number]).concat([[2, 10]])) },
];

export const coreF9: SimCore<F9Input, F9State> = {
  inputHelp: 'Dòng đầu q (1 ≤ q ≤ 5·10^4); mỗi dòng sau "t x": 1 thêm x, 2 hỏi độ sâu của x. 1 ≤ x ≤ 10^9. Hình được vẽ khi q ≤ 20.',
  parse: parseF9,
  presets: presetsF9,
  random: () => {
    const ops: [number, number][] = [];
    const n = randInt(7, 11);
    let x = randInt(1, 30);
    const used = new Set<number>();
    while (ops.length < n) {
      x = randInt(0, 2) ? x + randInt(1, 4) : randInt(1, 60);
      if (used.has(x)) continue;
      used.add(x);
      ops.push([1, x]);
    }
    const arr = [...used];
    ops.push([2, arr[randInt(0, arr.length - 1)]], [2, randInt(1, 60)]);
    return toText(ops);
  },
  trace: traceF9,
};

/** Giải trọn bài AVL bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseF9(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
