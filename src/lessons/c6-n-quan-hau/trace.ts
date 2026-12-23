// C6: quay lui đặt hậu từng hàng; phát cả trạng thái bàn cờ lẫn cây quay lui.
import { runToEnd } from '../../engine/collect';
import { randInt } from '../../engine/text';
import type { Frame, Mark, ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface C6Input {
  n: number;
  board: string[];
}

export type NodeStatus = 'dang' | 'xong' | 'cut' | 'nghiem';

export interface C6Node {
  id: number;
  parent: number;
  r: number; // hàng của hậu vừa đặt (-1 với gốc)
  c: number;
  status: NodeStatus;
}

export interface C6State {
  n: number;
  board: string[];
  queens: number[]; // queens[r] = cột, độ dài = số hậu đang đặt
  tryCell: [number, number] | null;
  attackers: [number, number][];
  nodes: C6Node[];
  current: number;
  count: number;
  firstSol: number[] | null;
}

const SIM_MAX = 6;

export function parseC6(text: string, maxN = SIM_MAX): ParseResult<C6Input> {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (!lines.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  if (!/^\d+$/.test(lines[0])) return { ok: false, error: `Dòng 1: "${lines[0]}" không phải số nguyên dương.` };
  const n = Number(lines[0]);
  if (n < 1 || n > maxN) return { ok: false, error: `Dòng 1: n phải từ 1 đến ${maxN} để cây quay lui còn đọc được, đang là ${n}.` };
  if (lines.length === 1) return { ok: true, value: { n, board: Array.from({ length: n }, () => '.'.repeat(n)) } };
  if (lines.length !== n + 1) return { ok: false, error: `Cần ${n} dòng mô tả bàn cờ sau dòng n (hoặc chỉ nhập n cho bàn trống), đang có ${lines.length - 1} dòng.` };
  const board = lines.slice(1);
  for (let r = 0; r < n; r++) {
    if (board[r].length !== n) return { ok: false, error: `Dòng ${r + 2}: cần đúng ${n} ký tự, đang có ${board[r].length}.` };
    const bad = [...board[r]].findIndex((ch) => ch !== '.' && ch !== '#');
    if (bad >= 0) return { ok: false, error: `Dòng ${r + 2}, ký tự thứ ${bad + 1}: chỉ dùng "." (ô trống) hoặc "#" (ô cấm).` };
  }
  return { ok: true, value: { n, board } };
}

export function* traceC6(input: C6Input): Generator<Step<C6State>, { count: number; first: number[] | null }, void> {
  const { n, board } = input;
  const pos: number[] = [];
  const usedCol = new Array<boolean>(n).fill(false);
  const usedD1 = new Array<boolean>(2 * n - 1).fill(false);
  const usedD2 = new Array<boolean>(2 * n - 1).fill(false);
  let count = 0;
  let firstSol: number[] | null = null;
  let nodes: C6Node[] = [{ id: 0, parent: -1, r: -1, c: -1, status: 'dang' }];
  let current = 0;
  const stack: Frame[] = [];
  let compare = 0;
  let visit = 0;

  const setStatus = (id: number, status: NodeStatus) => {
    nodes = nodes.map((x) => (x.id === id ? { ...x, status } : x));
  };

  const mk = (
    anchor: string,
    message: string,
    o: { tryCell?: [number, number] | null; cellRole?: Mark['role']; attackers?: [number, number][]; r?: number; c?: number; ask?: Step<C6State>['ask']; solved?: boolean } = {},
  ): Step<C6State> => {
    const marks: Mark[] = [];
    pos.forEach((c, r) => marks.push({ target: `q:${r},${c}`, role: o.solved ? 'ket-qua' : 'da-chot' }));
    if (o.tryCell) marks.push({ target: `cell:${o.tryCell[0]},${o.tryCell[1]}`, role: o.cellRole ?? 'dang-xet' });
    for (const [r, c] of o.attackers ?? []) marks.push({ target: `q:${r},${c}`, role: 'so-sanh' });
    return {
      anchor,
      state: { n, board, queens: [...pos], tryCell: o.tryCell ?? null, attackers: o.attackers ?? [], nodes, current, count, firstSol },
      marks,
      vars: {
        r: o.r ?? '–',
        c: o.c ?? '–',
        pos: '[' + Array.from({ length: n }, (_, i) => (i < pos.length ? pos[i] : '-')).join(', ') + ']',
        cnt: count,
      },
      callStack: [...stack],
      counters: { compare, visit },
      message,
      ask: o.ask,
    };
  };

  function* tryRow(r: number): Generator<Step<C6State>, void, void> {
    stack.push({ name: `tryRow(${r})`, detail: r < n ? `tìm cột cho hàng ${r}` : 'đủ n hậu' });
    yield mk('vao', r < n ? `Gọi tryRow(${r}): tìm cột đặt hậu cho hàng ${r}.` : `Gọi tryRow(${n}): mọi hàng 0..${n - 1} đã có hậu.`, { r });
    if (r === n) {
      count++;
      if (!firstSol) firstSol = [...pos];
      setStatus(current, 'nghiem');
      yield mk('dem', `Tìm được cách thứ ${count}: hậu ở các cột ${pos.join(', ')} (theo hàng 0..${n - 1}).${count === 1 ? ' Đây là cách đầu tiên theo thứ tự từ điển.' : ''}`, { r, solved: true });
      stack.pop();
      return;
    }
    for (let c = 0; c < n; c++) {
      yield mk('thu-cot', `Thử ô hàng ${r}, cột ${c}.`, { tryCell: [r, c], r, c });
      if (board[r][c] === '#') {
        yield mk('o-cam', `Ô (${r}, ${c}) là ô cấm, bỏ qua.`, { tryCell: [r, c], cellRole: 'loai', r, c });
        continue;
      }
      compare++;
      const attackers: [number, number][] = [];
      pos.forEach((pc, pr) => {
        if (pc === c || pr - pc === r - c || pr + pc === r + c) attackers.push([pr, pc]);
      });
      const blocked = usedCol[c] || usedD1[r - c + n - 1] || usedD2[r + c];
      const ask =
        r > 0
          ? {
              prompt: `Hậu đang ở ${pos.map((pc, pr) => `(${pr}, ${pc})`).join(', ')}. Có đặt được hậu vào ô (${r}, ${c}) không?`,
              options: ['Đặt được', 'Không, bị một hậu khống chế'],
              answer: blocked ? 1 : 0,
              explain: blocked
                ? `Ô (${r}, ${c}) bị hậu ở ${attackers.map(([a, b]) => `(${a}, ${b})`).join(', ')} khống chế theo cột hoặc đường chéo.`
                : `Không hậu nào cùng cột ${c}, cùng hiệu r − c = ${r - c} hay cùng tổng r + c = ${r + c}.`,
            }
          : undefined;
      if (blocked) {
        const why = attackers
          .map(([a, b]) => (b === c ? `hậu (${a}, ${b}) cùng cột` : a - b === r - c ? `hậu (${a}, ${b}) cùng đường chéo chính (r − c = ${r - c})` : `hậu (${a}, ${b}) cùng đường chéo phụ (r + c = ${r + c})`))
          .join('; ');
        yield mk('bi-khong-che', `Ô (${r}, ${c}) bị khống chế: ${why}. Cắt nhánh này.`, { tryCell: [r, c], cellRole: 'loai', attackers, r, c, ask });
        continue;
      }
      pos.push(c);
      usedCol[c] = usedD1[r - c + n - 1] = usedD2[r + c] = true;
      visit++;
      const id = nodes.length;
      nodes = [...nodes, { id, parent: current, r, c, status: 'dang' }];
      current = id;
      const before = count;
      yield mk('dat', `Đặt hậu vào ô (${r}, ${c}), đánh dấu cột ${c}, chéo chính ${r - c}, chéo phụ ${r + c}.`, { r, c, ask });
      yield mk('goi-de-quy', `Đi xuống hàng ${r + 1}.`, { r, c });
      yield* tryRow(r + 1);
      pos.pop();
      usedCol[c] = usedD1[r - c + n - 1] = usedD2[r + c] = false;
      const st = nodes[id].status === 'nghiem' ? 'nghiem' : count > before ? 'xong' : 'cut';
      setStatus(id, st);
      current = nodes[id].parent;
      yield mk(
        'go-bo',
        count > before
          ? `Quay lui: nhấc hậu khỏi ô (${r}, ${c}) để thử cột tiếp theo của hàng ${r}.`
          : `Quay lui: nhánh có hậu ở (${r}, ${c}) không dẫn tới cách nào, nhấc hậu ra.`,
        { r, c },
      );
    }
    stack.pop();
  }

  yield* tryRow(0);
  setStatus(0, count > 0 ? 'xong' : 'cut');
  current = -1;
  yield mk('in-kq', count > 0 ? `Đã thử hết. Có ${count} cách đặt; cách đầu tiên: cột ${firstSol!.map((c) => c + 1).join(' ')} (đánh số từ 1).` : 'Đã thử hết mọi nhánh: không có cách đặt nào. In 0.');
  return { count, first: firstSol };
}

export const presetsC6: Preset[] = [
  { label: 'Bàn 4 × 4 trống', kind: 'thuong', text: '4\n....\n....\n....\n....' },
  { label: 'Bàn 5 × 5 có ô cấm', kind: 'thuong', text: '5\n..#..\n.....\n#...#\n.....\n..#..' },
  { label: 'Bàn 3 × 3: không có cách', kind: 'bien', text: '3\n...\n...\n...' },
  { label: 'Bàn 1 × 1', kind: 'bien', text: '1\n.' },
  { label: 'Bàn 6 × 6 trống', kind: 'xau-nhat', text: '6\n......\n......\n......\n......\n......\n......' },
];

export function randomC6(): string {
  const n = randInt(4, 6);
  const rows = Array.from({ length: n }, () => Array.from({ length: n }, () => (Math.random() < 0.12 ? '#' : '.')).join(''));
  return `${n}\n${rows.join('\n')}`;
}

export const coreC6: SimCore<C6Input, C6State> = {
  inputHelp: `Dòng 1: n (1 đến ${SIM_MAX}). ${'\n'}n dòng tiếp theo: mỗi dòng n ký tự, "." là ô trống, "#" là ô cấm.${'\n'}Chỉ nhập n nếu muốn bàn cờ trống. Hàng, cột đánh số từ 0 như trong code.`,
  parse: (t) => parseC6(t),
  presets: presetsC6,
  random: randomC6,
  trace: traceC6,
};

/** Giải bài HAU bằng chính generator trên, để đối chiếu với C++. */
export function solve(text: string): string {
  const r = parseC6(text, 12);
  if (!r.ok) throw new Error(r.error);
  const res = runToEnd(traceC6(r.value));
  return `${res.count}\n` + (res.count > 0 ? res.first!.map((c) => c + 1).join(' ') + '\n' : '');
}
