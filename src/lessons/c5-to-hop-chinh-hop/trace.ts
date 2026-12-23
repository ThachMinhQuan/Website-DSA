// C5: một hàm quay lui cho bốn loại cấu hình; khác nhau ở khoảng giá trị [from, to] được thử và điều kiện bỏ qua.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C5Input {
  n: number;
  k: number;
  t: number;
}

export type NodeStatus = 'dang' | 'xong' | 'cut' | 'la';

export interface CNode {
  id: number;
  parent: number;
  v: number;
  status: NodeStatus;
}

export interface C5State {
  n: number;
  k: number;
  t: number;
  a: (number | null)[];
  used: boolean[];
  pos: number;
  range: [number, number] | null;
  nodes: CNode[];
  found: string[];
}

export const TYPE_NAME = ['', 'tổ hợp chập k', 'tổ hợp lặp', 'chỉnh hợp không lặp', 'chỉnh hợp lặp'];

const DUMMY = { anchor: '', state: null as unknown as C5State, marks: [], vars: {}, counters: {}, message: '' } as Step<C5State>;

function comb(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}

export function countConfigs(n: number, k: number, t: number): number {
  if (t === 1) return comb(n, k);
  if (t === 2) return comb(n + k - 1, k);
  if (t === 3) {
    let r = 1;
    for (let i = 0; i < k; i++) r *= n - i;
    return r;
  }
  return n ** k;
}

export function parseC5(text: string): ParseResult<C5Input> {
  const p = text.trim().split(/\s+/);
  if (p.length !== 3 || !p.every((x) => /^\d+$/.test(x))) return { ok: false, error: 'Nhập ba số nguyên n k t.' };
  const [n, k, t] = p.map(Number);
  if (n < 1 || n > 10) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 10.` };
  if (k < 1 || k > n) return { ok: false, error: `k = ${k}: cần 1 ≤ k ≤ n.` };
  if (t < 1 || t > 4) return { ok: false, error: 't phải là 1 (tổ hợp), 2 (tổ hợp lặp), 3 (chỉnh hợp) hoặc 4 (chỉnh hợp lặp).' };
  const c = countConfigs(n, k, t);
  if (c > 100000) return { ok: false, error: `Có ${c} cấu hình, đề bảo đảm không quá 100 000.` };
  return { ok: true, value: { n, k, t } };
}

function* genC(input: C5Input, record: boolean): Generator<Step<C5State>, string[], void> {
  const { n, k, t } = input;
  const a: (number | null)[] = new Array(k).fill(null);
  const used = new Array<boolean>(n + 1).fill(false);
  const nodes: CNode[] = [{ id: 0, parent: -1, v: 0, status: 'dang' }];
  const found: string[] = [];
  let pos = 0;
  let range: [number, number] | null = null;
  let visit = 0;
  let askedRange = false;
  let askedSkip = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<C5State>> = {}): Step<C5State> =>
    record
      ? {
          anchor,
          state: { n, k, t, a: [...a], used: [...used], pos, range, nodes: nodes.map((x) => ({ ...x })), found: [...found] },
          marks,
          vars: { pos, 'đang có': a.map((x) => x ?? '_').join(' '), 'đã in': found.length },
          counters: { visit },
          message,
          ...extra,
        }
      : DUMMY;
  const add = (parent: number, v: number, status: NodeStatus) => {
    const id = nodes.length;
    nodes.push({ id, parent, v, status });
    return id;
  };

  const gen = function* (p: number, node: number): Generator<Step<C5State>, void, void> {
    pos = p;
    visit++;
    if (p === k) {
      const s = (a as number[]).join(' ');
      found.push(s);
      if (record) {
        nodes[node].status = 'la';
        yield mk('in-day', `Đủ ${k} phần tử: in ${s}.`, [{ target: `node:${node}`, role: 'ket-qua' }]);
      }
      return;
    }
    const from = t <= 2 && p > 0 ? (a[p - 1] as number) + (t === 1 ? 1 : 0) : 1;
    const to = t === 1 ? n - (k - p - 1) : n;
    range = [from, to];
    if (record) {
      const why =
        t === 1
          ? p > 0
            ? `lớn hơn hẳn ${a[p - 1]}, và chừa chỗ cho ${k - p - 1} số lớn hơn phía sau`
            : `chừa chỗ cho ${k - p - 1} số lớn hơn phía sau`
          : t === 2
            ? p > 0
              ? `không nhỏ hơn ${a[p - 1]}`
              : 'tùy ý'
            : t === 3
              ? 'mọi số, trừ số đã dùng'
              : 'mọi số';
      yield mk(
        'bat-dau',
        from > to ? `Vị trí ${p}: khoảng [${from}, ${to}] rỗng, không có lựa chọn.` : `Vị trí ${p}: thử v từ ${from} tới ${to} (${why}).`,
        [],
        !askedRange && t <= 2 && p > 0
          ? ((askedRange = true),
            {
              ask: {
                prompt: `${TYPE_NAME[t]}, phần tử trước là ${a[p - 1]}. Vị trí ${p} bắt đầu thử từ số nào?`,
                options: [String(from), String(t === 1 ? from - 1 : from + 1), '1'].filter((x, q, arr) => arr.indexOf(x) === q),
                answer: 0,
                explain: t === 1 ? 'Tổ hợp viết tăng ngặt nên phần tử sau phải lớn hơn hẳn phần tử trước.' : 'Tổ hợp lặp viết không giảm: được bằng phần tử trước.',
              },
            })
          : {},
      );
    }
    for (let v = from; v <= to; v++) {
      if (t === 3 && used[v]) {
        if (record) {
          const c = add(node, v, 'cut');
          yield mk(
            'bo-qua',
            `${v} đã dùng ở vị trí trước: bỏ qua.`,
            [{ target: `node:${c}`, role: 'loai' }],
            !askedSkip
              ? ((askedSkip = true),
                { ask: { prompt: `Đang có ${a.slice(0, p).join(' ')}. Có được chọn ${v} cho vị trí ${p} không?`, options: ['Không, đã dùng rồi', 'Có'], answer: 0, explain: 'Chỉnh hợp không lặp: mỗi số dùng tối đa một lần.' } })
              : {},
          );
        }
        continue;
      }
      a[p] = v;
      used[v] = true;
      const c = record ? add(node, v, 'dang') : -1;
      if (record) yield mk('chon', `Chọn a[${p}] = ${v}, đi xuống vị trí ${p + 1}.`, [{ target: `node:${c}`, role: 'dang-xet' }]);
      yield* gen(p + 1, c);
      pos = p;
      used[v] = false;
      if (record) {
        if (nodes[c].status === 'dang') nodes[c].status = 'xong';
        a[p] = null;
        yield mk('tra-lai', `Quay lui: bỏ ${v} khỏi vị trí ${p}${t === 3 ? `, đánh dấu ${v} chưa dùng` : ''}.`, [{ target: `node:${c}`, role: 'da-chot' }]);
      }
      a[p] = null;
    }
    range = null;
  };

  yield* gen(0, 0);
  if (record) {
    nodes[0].status = 'xong';
    pos = -1;
    yield mk('in-kq', `Xong: ${found.length} cấu hình ${TYPE_NAME[t]} (n = ${n}, k = ${k}).`, []);
  }
  return found;
}

const SIM_LEAVES = 30;

export function* traceC5(input: C5Input): Generator<Step<C5State>, string, void> {
  const c = countConfigs(input.n, input.k, input.t);
  if (c > SIM_LEAVES) {
    const res = runToEnd(genC(input, false));
    yield {
      anchor: 'in-kq',
      state: { ...input, a: [], used: [], pos: -1, range: null, nodes: [], found: res.slice(0, 40) },
      marks: [],
      vars: { 'số cấu hình': res.length },
      counters: {},
      message: `Có ${res.length} cấu hình, mô phỏng vẽ cây khi không quá ${SIM_LEAVES}. Hãy giảm n hoặc k.`,
    };
    return [String(res.length), ...res].join('\n');
  }
  const res = yield* genC(input, true);
  return [String(res.length), ...res].join('\n');
}

export const presetsC5: Preset[] = [
  { label: 'Tổ hợp chập 2 của 4', kind: 'thuong', text: '4 2 1' },
  { label: 'Chỉnh hợp chập 2 của 3', kind: 'thuong', text: '3 2 3' },
  { label: 'Tổ hợp lặp chập 2 của 3', kind: 'thuong', text: '3 2 2' },
  { label: 'k = n: chỉ một tổ hợp', kind: 'bien', text: '4 4 1' },
  { label: 'Chỉnh hợp lặp 3^3', kind: 'xau-nhat', text: '3 3 4' },
];

export const coreC5: SimCore<C5Input, C5State> = {
  inputHelp: 'Một dòng n k t (1 ≤ k ≤ n ≤ 10). t = 1 tổ hợp, 2 tổ hợp lặp, 3 chỉnh hợp không lặp, 4 chỉnh hợp lặp. Cây được vẽ khi có không quá 30 cấu hình.',
  parse: parseC5,
  presets: presetsC5,
  random: () => {
    for (;;) {
      const n = randInt(3, 5);
      const k = randInt(2, 3);
      const t = randInt(1, 4);
      if (k <= n && countConfigs(n, k, t) <= SIM_LEAVES) return `${n} ${k} ${t}`;
    }
  },
  trace: traceC5,
};

/** Giải trọn bài TOHOP bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const [n, k, t] = text.trim().split(/\s+/).map(Number);
  const res = runToEnd(genC({ n, k, t }, false));
  return [String(res.length), ...res].join('\n') + '\n';
}
