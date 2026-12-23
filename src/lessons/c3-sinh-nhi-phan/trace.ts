// C3: cây lựa chọn 0/1. Mỗi tầng chọn một bit; nhánh 1 bị cắt khi bit trước là 1 (trừ khi tắt ràng buộc).
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C3Input {
  n: number;
}

export type NodeStatus = 'dang' | 'xong' | 'cut' | 'la';

export interface BNode {
  id: number;
  parent: number;
  bit: string;
  status: NodeStatus;
}

export interface C3State {
  n: number;
  cur: (string | null)[];
  pos: number;
  nodes: BNode[];
  found: string[];
  strict: boolean;
}

const DUMMY = { anchor: '', state: null as unknown as C3State, marks: [], vars: {}, counters: {}, message: '' } as Step<C3State>;

export function parseC3(text: string): ParseResult<C3Input> {
  const t = text.trim();
  if (!/^\d+$/.test(t)) return { ok: false, error: 'Nhập một số nguyên n (1 ≤ n ≤ 20).' };
  const n = Number(t);
  if (n < 1 || n > 20) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 20.` };
  return { ok: true, value: { n } };
}

function* genBits(n: number, strict: boolean, record: boolean): Generator<Step<C3State>, string[], void> {
  const cur: (string | null)[] = new Array(n).fill(null);
  const nodes: BNode[] = [{ id: 0, parent: -1, bit: '', status: 'dang' }];
  const found: string[] = [];
  let pos = 0;
  let visit = 0;
  let askedCut = false;
  const mk = (anchor: string, message: string, marks: Mark[], extra: Partial<Step<C3State>> = {}): Step<C3State> =>
    record
      ? {
          anchor,
          state: { n, cur: [...cur], pos, nodes: nodes.map((x) => ({ ...x })), found: [...found], strict },
          marks,
          vars: { pos, 'dãy hiện tại': cur.map((c) => c ?? '_').join(''), 'đã in': found.length },
          counters: { visit },
          message,
          ...extra,
        }
      : DUMMY;
  const addNode = (parent: number, bit: string, status: NodeStatus = 'dang') => {
    const id = nodes.length;
    if (record) nodes.push({ id, parent, bit, status });
    else nodes.length++;
    return id;
  };

  const gen = function* (p: number, node: number): Generator<Step<C3State>, void, void> {
    pos = p;
    visit++;
    if (p === n) {
      const s = cur.join('');
      found.push(s);
      if (record) {
        nodes[node].status = 'la';
        yield mk('in-day', `Đủ ${n} bit: in dãy ${s} (dãy thứ ${found.length}).`, [{ target: `node:${node}`, role: 'ket-qua' }]);
      }
      return;
    }
    cur[p] = '0';
    const c0 = addNode(node, '0');
    if (record) yield mk('chon-0', `Vị trí ${p}: thử bit 0 trước (để ra thứ tự từ điển), đi xuống tầng ${p + 1}.`, [{ target: `node:${c0}`, role: 'dang-xet' }]);
    yield* gen(p + 1, c0);
    if (record) nodes[c0].status = nodes[c0].status === 'la' ? 'la' : 'xong';
    pos = p;
    if (strict && p > 0 && cur[p - 1] === '1') {
      cur[p] = null;
      if (record) {
        const cut = addNode(node, '1', 'cut');
        yield mk(
          'cat',
          `Vị trí ${p}: bit trước là 1, chọn 1 nữa sẽ thành "11". Cắt nhánh này, quay lui.`,
          [{ target: `node:${cut}`, role: 'loai' }],
          !askedCut
            ? ((askedCut = true),
              {
                ask: {
                  prompt: `Dãy đang là ${cur.slice(0, p).join('')}_. Có được đặt bit 1 vào vị trí ${p} không?`,
                  options: ['Không, sẽ có hai số 1 liền nhau', 'Có'],
                  answer: 0,
                  explain: 'Bit ngay trước là 1. Cắt sớm ở đây bỏ được cả cây con bên dưới, không cần sinh rồi mới lọc.',
                },
              })
            : {},
        );
      }
      return;
    }
    cur[p] = '1';
    const c1 = addNode(node, '1');
    if (record) yield mk('chon-1', `Vị trí ${p}: quay lui, giờ thử bit 1.`, [{ target: `node:${c1}`, role: 'dang-xet' }]);
    yield* gen(p + 1, c1);
    if (record) nodes[c1].status = nodes[c1].status === 'la' ? 'la' : 'xong';
    cur[p] = null;
    pos = p;
  };

  yield* gen(0, 0);
  if (record) {
    nodes[0].status = 'xong';
    pos = -1;
    yield mk('in-kq', `Xong: ${found.length} dãy, cây có ${nodes.length} nút.${strict ? ` Không cắt nhánh thì phải sinh ${2 ** n} dãy rồi lọc.` : ''}`, []);
  }
  return found;
}

const LIMIT = { strict: 6, all: 4 };

export function* traceC3(input: C3Input, opts: Record<string, string>): Generator<Step<C3State>, string, void> {
  const strict = opts.mode !== 'all';
  const lim = strict ? LIMIT.strict : LIMIT.all;
  if (input.n > lim) {
    const res = runToEnd(genBits(input.n, strict, false));
    yield {
      anchor: 'in-kq',
      state: { n: input.n, cur: [], pos: -1, nodes: [], found: res.slice(0, 50), strict },
      marks: [],
      vars: { 'số dãy': res.length },
      counters: {},
      message: `Cây lựa chọn được vẽ tới n = ${lim}. Với n = ${input.n} có ${res.length} dãy.`,
    };
    return [String(res.length), ...res].join('\n');
  }
  const res = yield* genBits(input.n, strict, true);
  return [String(res.length), ...res].join('\n');
}

export const presetsC3: Preset[] = [
  { label: 'n = 3', kind: 'thuong', text: '3', options: { mode: 'strict' } },
  { label: 'n = 4', kind: 'thuong', text: '4', options: { mode: 'strict' } },
  { label: 'n = 3, mọi dãy (tập con)', kind: 'thuong', text: '3', options: { mode: 'all' } },
  { label: 'n = 1', kind: 'bien', text: '1', options: { mode: 'strict' } },
  { label: 'n = 6: nhiều nhánh bị cắt', kind: 'xau-nhat', text: '6', options: { mode: 'strict' } },
];

export const coreC3: SimCore<C3Input, C3State> = {
  inputHelp: 'Một số n (1 ≤ n ≤ 20). Cây được vẽ tới n = 6 (có ràng buộc) hoặc n = 4 (mọi dãy).',
  parse: parseC3,
  presets: presetsC3,
  options: [
    {
      id: 'mode',
      label: 'Ràng buộc',
      choices: [
        { value: 'strict', label: 'Không có "11" (như code)' },
        { value: 'all', label: 'Mọi dãy (sinh tập con)' },
      ],
    },
  ],
  random: () => String(randInt(2, 5)),
  trace: traceC3,
};

/** Giải trọn bài NHIPHAN bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const res = runToEnd(genBits(Number(text.trim()), true, false));
  return [String(res.length), ...res].join('\n') + '\n';
}
