// L6: tìm đỉnh dãy tăng rồi giảm bằng câu hỏi, với trình chấm giả lập trả lời từ dãy bị giấu.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, SimCore, Step } from '../../engine/types';

export interface L6Input {
  n: number;
  a: number[]; // a[0] bỏ trống, đánh số từ 1
}

export interface L6State {
  a: number[];
  known: number[]; // các vị trí đã hỏi
  lo: number;
  hi: number;
  mid: number;
  log: string[];
  limit: number;
  answer: number;
  phase: 'hoi' | 'so-sanh' | 'thu-hep' | 'ket-luan' | 'none';
}

export const LIMIT = 16;

export function parseL6(text: string): ParseResult<L6Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (!tok.length) return { ok: false, error: 'Dòng 1 cần số n.' };
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const n = v[0];
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (v.length !== 1 + n) return { ok: false, error: `Cần ${n} độ cao, đang có ${v.length - 1} số.` };
  const a = [0, ...v.slice(1)];
  const bad = a.findIndex((x, i) => i > 0 && (x < 1 || x > 1e9));
  if (bad > 0) return { ok: false, error: `a_${bad} = ${a[bad]}: đề cho 1 ≤ a_i ≤ 10^9.` };
  let i = 1;
  while (i < n && a[i] < a[i + 1]) i++;
  const p = i;
  while (i < n && a[i] > a[i + 1]) i++;
  if (i < n) return { ok: false, error: `Dãy không "tăng ngặt rồi giảm ngặt": lỗi ở vị trí ${i} và ${i + 1} (${a[i]}, ${a[i + 1]}), sau đỉnh tại ${p}.` };
  return { ok: true, value: { n, a } };
}

const ceilLog2 = (n: number) => (n <= 1 ? 0 : Math.ceil(Math.log2(n) - 1e-12));

function* run(input: L6Input, record: boolean): Generator<Step<L6State>, string, void> {
  const { n, a } = input;
  const known = new Set<number>();
  const log: string[] = [];
  const limit = 2 * ceilLog2(n);
  const counters = { visit: 0, compare: 0 };
  let lo = 1;
  let hi = n;
  let mid = 0;
  let asked = false;
  const mk = (anchor: string, message: string, vars: Record<string, string | number>, extra: Partial<Step<L6State>> = {}): Step<L6State> => ({
    anchor,
    state: { a, known: [...known], lo, hi, mid, log: [...log], limit, answer: anchor === 'ket-luan' ? lo : 0, phase: anchor as L6State['phase'] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });
  const ask = (i: number) => {
    log.push(`? ${i}`);
    known.add(i);
    counters.visit++;
    return a[i];
  };
  while (lo < hi) {
    mid = Math.floor((lo + hi) / 2);
    const x = ask(mid);
    const y = ask(mid + 1);
    if (record) yield mk('hoi', `Đỉnh nằm trong [${lo}, ${hi}]. Hỏi "? ${mid}" và "? ${mid + 1}": trình chấm trả lời ${x} và ${y}.`, { lo, hi, mid, 'a[mid]': x, 'a[mid+1]': y, 'số câu hỏi': log.length });
    counters.compare++;
    const right = x < y;
    if (record) {
      let extra: Partial<Step<L6State>> = {};
      if (!asked) {
        asked = true;
        extra = {
          ask: {
            prompt: `a[${mid}] = ${x}, a[${mid + 1}] = ${y}. Đỉnh nằm ở đâu?`,
            ...choices(right ? `Bên phải ${mid}: lo = ${mid + 1}` : `Tại ${mid} hoặc bên trái: hi = ${mid}`, [right ? `Tại ${mid} hoặc bên trái: hi = ${mid}` : `Bên phải ${mid}: lo = ${mid + 1}`, 'Chưa biết, phải hỏi thêm vị trí khác']),
            explain: right
              ? `Đang đi lên từ ${mid} sang ${mid + 1}: ${mid} còn ở sườn tăng, đỉnh phải ở bên phải.`
              : `Đi từ ${mid} sang ${mid + 1} là đi xuống: ${mid + 1} đã ở sườn giảm, đỉnh ở ${mid} hoặc bên trái.`,
          },
        };
      }
      yield mk('so-sanh', right ? `${x} < ${y}: đang lên dốc, đỉnh ở bên phải ${mid}.` : `${x} > ${y}: đang xuống dốc, đỉnh ở ${mid} hoặc bên trái.`, { lo, hi, mid, 'a[mid]': x, 'a[mid+1]': y, 'số câu hỏi': log.length }, extra);
    }
    if (right) lo = mid + 1;
    else hi = mid;
    if (record) yield mk('thu-hep', `Đoạn còn lại [${lo}, ${hi}], ${hi - lo + 1} vị trí: mỗi vòng bỏ được khoảng một nửa.`, { lo, hi, 'số câu hỏi': log.length });
  }
  mid = 0;
  log.push(`! ${lo}`);
  if (record) yield mk('ket-luan', `Đoạn chỉ còn một vị trí: in "! ${lo}". Đã dùng ${log.length - 1} câu hỏi, giới hạn ${limit}.`, { 'đỉnh': lo, 'số câu hỏi': log.length - 1, 'giới hạn': limit });
  return log.join('\n');
}

export function* traceL6(input: L6Input): Generator<Step<L6State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    const q = res.split('\n').length - 1;
    yield {
      anchor: 'ket-luan',
      state: { a: [], known: [], lo: 0, hi: 0, mid: 0, log: [], limit: 0, answer: 0, phase: 'none' },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Đã hỏi ${q} câu và in ${res.split('\n').pop()}.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsL6: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '9\n2 5 8 13 21 17 9 4 1' },
  { label: 'Núi 16 bậc', kind: 'thuong', text: '16\n3 6 10 15 19 22 30 41 52 50 44 37 25 14 8 2' },
  { label: 'Đỉnh ở đầu', kind: 'bien', text: '4\n9 7 4 2' },
  { label: 'Đỉnh ở cuối', kind: 'bien', text: '6\n1 2 4 8 16 32' },
  { label: 'Một vị trí: không cần hỏi', kind: 'xau-nhat', text: '1\n7' },
];

export const coreL6: SimCore<L6Input, L6State> = {
  inputHelp: 'Dòng 1: n (1 ≤ n ≤ 2·10^5). Dòng 2: n độ cao (1 ≤ a_i ≤ 10^9) tăng ngặt rồi giảm ngặt. Hình được vẽ khi n ≤ 16.',
  parse: parseL6,
  presets: presetsL6,
  random: () => {
    const n = randInt(5, 16);
    const p = randInt(1, n);
    const a = new Array<number>(n + 1).fill(0);
    a[p] = 100 + randInt(0, 20); // tối đa 15 bước xuống, mỗi bước ≤ 6: vẫn ≥ 10
    for (let i = p - 1; i >= 1; i--) a[i] = a[i + 1] - randInt(1, 6);
    for (let i = p + 1; i <= n; i++) a[i] = a[i - 1] - randInt(1, 6);
    return `${n}\n${a.slice(1).join(' ')}`;
  },
  trace: traceL6,
};

/** Giải trọn bài DINHNUI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseL6(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
