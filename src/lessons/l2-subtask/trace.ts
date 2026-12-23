// L2: một đề, ba subtask, ba cách. Khi vẽ (n nhỏ) mô phỏng chạy cả ba cách trên cùng dữ liệu để so sánh;
// solve() thì làm đúng như chương trình nộp: chọn một cách theo dữ liệu. Giá trị ≤ 10^9, đáp án ≤ 2·10^10: number đủ.
import { runToEnd } from '../../engine/collect';
import { choices, randInt } from '../../engine/text';
import type { ParseResult, Preset, Role, SimCore, Step } from '../../engine/types';

export interface L2Input {
  n: number;
  S: number;
  a: number[];
}

export interface L2State {
  a: number[];
  S: number;
  method: 0 | 1 | 2 | 3;
  roles: Role[];
  pointers: { index: number; label: string }[];
  arr: number[]; // mảng đang vẽ (a hoặc a đã sắp)
  cnt: [number, number][];
  ans: (number | null)[]; // kết quả cách 1, 2, 3 (null: chưa chạy hoặc không dùng được)
  skip2: string;
  sub: [boolean, boolean, boolean];
  chosen: number;
  phase: 'phan-loai' | 'cach1' | 'cach2' | 'cach3' | 'in' | 'none';
}

export const LIMIT = 12;

export function parseL2(text: string): ParseResult<L2Input> {
  const tok = text.split(/\s+/).filter(Boolean);
  if (tok.length < 2) return { ok: false, error: 'Dòng 1 cần hai số n và S.' };
  const badTok = tok.findIndex((s) => !/^-?\d+$/.test(s));
  if (badTok >= 0) return { ok: false, error: `"${tok[badTok]}" không phải số nguyên.` };
  const v = tok.map(Number);
  const [n, S] = v;
  if (n < 1 || n > 200000) return { ok: false, error: `n = ${n}: đề cho 1 ≤ n ≤ 2·10^5.` };
  if (Math.abs(S) > 1e9) return { ok: false, error: `S = ${S}: đề cho |S| ≤ 10^9.` };
  if (v.length !== 2 + n) return { ok: false, error: `Cần ${n} số a_i, đang có ${v.length - 2} số.` };
  const a = v.slice(2);
  const big = a.findIndex((x) => Math.abs(x) > 1e9);
  if (big >= 0) return { ok: false, error: `a_${big + 1} = ${a[big]}: đề cho |a_i| ≤ 10^9.` };
  return { ok: true, value: { n, S, a } };
}

function subtasks(inp: L2Input): [boolean, boolean, boolean] {
  const small = inp.S >= 0 && inp.S <= 2000000 && inp.a.every((x) => x >= 0 && x <= 1000000);
  return [inp.n <= 2000, small, true];
}

function* run(input: L2Input, record: boolean): Generator<Step<L2State>, string, void> {
  const { n, S, a } = input;
  const sub = subtasks(input);
  const chosen = sub[0] ? 1 : sub[1] ? 2 : 3;
  const counters = { compare: 0 };
  const ans: (number | null)[] = [null, null, null];
  let skip2 = '';
  let roles: Role[] = [];
  let pointers: { index: number; label: string }[] = [];
  let arr = a;
  let cnt: [number, number][] = [];
  const mk = (anchor: string, method: 0 | 1 | 2 | 3, message: string, vars: Record<string, string | number>, extra: Partial<Step<L2State>> = {}): Step<L2State> => ({
    anchor,
    state: { a, S, method, roles: [...roles], pointers: [...pointers], arr, cnt: [...cnt], ans: [...ans], skip2, sub, chosen, phase: anchor as L2State['phase'] },
    marks: [],
    vars,
    counters: { ...counters },
    message,
    ...extra,
  });

  // chương trình nộp: chỉ chạy một cách
  const c1 = () => {
    let r = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (a[i] + a[j] === S) r++;
    return r;
  };
  const c2 = () => {
    const c = new Map<number, number>();
    let r = 0;
    for (const x of a) {
      r += c.get(S - x) ?? 0;
      c.set(x, (c.get(x) ?? 0) + 1);
    }
    return r;
  };
  const c3 = () => {
    const b = [...a].sort((x, y) => x - y);
    let r = 0;
    let l = 0;
    let h = n - 1;
    while (l < h) {
      const s = b[l] + b[h];
      if (s < S) l++;
      else if (s > S) h--;
      else if (b[l] === b[h]) {
        const m = h - l + 1;
        r += (m * (m - 1)) / 2;
        break;
      } else {
        let cl = 1;
        let cr = 1;
        while (b[l + cl] === b[l]) cl++;
        while (b[h - cr] === b[h]) cr++;
        r += cl * cr;
        l += cl;
        h -= cr;
      }
    }
    return r;
  };
  if (!record) return String(chosen === 1 ? c1() : chosen === 2 ? c2() : c3());

  // ---- bản vẽ: chạy cả ba cách ----
  const subText = sub.map((ok, k) => (ok ? String(k + 1) : '')).filter(Boolean);
  const right = subText.length === 3 ? 'Cả 1, 2 và 3' : `Subtask ${subText.join(' và ')}`;
  const wrongs = ['Chỉ subtask 3', 'Cả 1, 2 và 3', 'Subtask 1 và 3', 'Chỉ subtask 1'].filter((w) => w !== right).slice(0, 2);
  const why2 = !sub[1] ? (a.some((x) => x < 0) ? `có a_i âm (${a.find((x) => x < 0)})` : a.some((x) => x > 1000000) ? 'có a_i > 10^6' : `S = ${S} nằm ngoài [0, 2·10^6]`) : '';
  roles = a.map(() => 'chua-xet');
  yield mk(
    'phan-loai',
    0,
    `n = ${n} ≤ 2000: thuộc subtask 1. ${sub[1] ? 'Mọi a_i trong [0, 10^6], S ≤ 2·10^6: thuộc subtask 2.' : `Không thuộc subtask 2 vì ${why2}.`} Subtask 3 nhận mọi dữ liệu. Chương trình nộp sẽ gọi cách ${chosen}; mô phỏng chạy cả ba cách để so.`,
    { n, S, 'cách được gọi': chosen },
    {
      ask: {
        prompt: `n = ${n}, S = ${S}, a = [${a.join(', ')}]. Dữ liệu này thoả ràng buộc của những subtask nào?`,
        ...choices(right, wrongs),
        explain: `Subtask 1 cần n ≤ 2000; subtask 2 cần 0 ≤ a_i ≤ 10^6 và 0 ≤ S ≤ 2·10^6; subtask 3 không giới hạn thêm. ${sub[1] ? 'Dữ liệu thoả cả ba.' : `Dữ liệu ${why2} nên không thuộc subtask 2.`}`,
      },
    },
  );

  // Cách 1
  let r1 = 0;
  for (let i = 0; i < n; i++) {
    const hit: number[] = [];
    for (let j = i + 1; j < n; j++) {
      counters.compare++;
      if (a[i] + a[j] === S) hit.push(j);
    }
    r1 += hit.length;
    ans[0] = r1;
    roles = a.map((_, k) => (k === i ? 'dang-xet' : hit.includes(k) ? 'da-chot' : k < i ? 'loai' : 'chua-xet'));
    pointers = [{ index: i, label: 'i' }];
    yield mk('cach1', 1, `Cách 1, i = ${i + 1} (a = ${a[i]}): cần a_j = ${S - a[i]} với j > i. ${hit.length ? `Gặp ở vị trí ${hit.map((j) => j + 1).join(', ')}, cộng ${hit.length}.` : 'Không có.'} Tổng = ${r1}.`, { i: i + 1, 'a_i': a[i], 'cần': S - a[i], 'cách 1': r1 });
  }

  // Cách 2
  if (!sub[1]) {
    skip2 = why2;
    roles = a.map((x) => (x < 0 || x > 1000000 ? 'ket-qua' : 'chua-xet'));
    pointers = [];
    yield mk('cach2', 2, `Cách 2 không dùng được: ${why2}, không làm chỉ số cho mảng đếm cnt[0..10^6]. Cách này chỉ ăn điểm subtask 2.`, { 'cách 2': 'không dùng' });
  } else {
    const c = new Map<number, number>();
    let r2 = 0;
    for (let i = 0; i < n; i++) {
      const x = a[i];
      const got = c.get(S - x) ?? 0;
      counters.compare++;
      r2 += got;
      c.set(x, (c.get(x) ?? 0) + 1);
      ans[1] = r2;
      cnt = [...c.entries()].sort((p, q) => p[0] - q[0]);
      roles = a.map((_, k) => (k === i ? 'dang-xet' : k < i ? (a[k] === S - x ? 'da-chot' : 'loai') : 'chua-xet'));
      pointers = [{ index: i, label: 'i' }];
      yield mk('cach2', 2, `Cách 2, x = ${x}: đã gặp ${S - x} đúng ${got} lần trước đó, cộng ${got}. Tăng cnt[${x}]. Tổng = ${r2}.`, { i: i + 1, x, 'cần': S - x, 'cnt[cần]': got, 'cách 2': r2 });
    }
  }

  // Cách 3
  const b = [...a].sort((x, y) => x - y);
  arr = b;
  cnt = [];
  let r3 = 0;
  ans[2] = 0;
  let l = 0;
  let h = n - 1;
  const paint = (extra: Record<number, Role> = {}) => b.map((_, k): Role => extra[k] ?? (k < l || k > h ? 'loai' : 'chua-xet'));
  roles = paint();
  pointers = n > 1 ? [{ index: l, label: 'l' }, { index: h, label: 'r' }] : [];
  yield mk('cach3', 3, `Cách 3: sắp xếp được [${b.join(', ')}]. Đặt l ở đầu, r ở cuối.`, { l: l + 1, r: h + 1, 'cách 3': 0 });
  while (l < h) {
    const s = b[l] + b[h];
    counters.compare++;
    if (s < S) {
      roles = paint({ [l]: 'dang-xet', [h]: 'dang-xet' });
      yield mk('cach3', 3, `b[l] + b[r] = ${b[l]} + ${b[h]} = ${s} < ${S}: b[l] quá nhỏ, kể cả ghép với số lớn nhất. Tăng l.`, { l: l + 1, r: h + 1, 'tổng': s, 'cách 3': r3 });
      l++;
    } else if (s > S) {
      roles = paint({ [l]: 'dang-xet', [h]: 'dang-xet' });
      yield mk('cach3', 3, `${b[l]} + ${b[h]} = ${s} > ${S}: b[r] quá lớn. Giảm r.`, { l: l + 1, r: h + 1, 'tổng': s, 'cách 3': r3 });
      h--;
    } else if (b[l] === b[h]) {
      const m = h - l + 1;
      r3 += (m * (m - 1)) / 2;
      ans[2] = r3;
      const mark: Record<number, Role> = {};
      for (let k = l; k <= h; k++) mark[k] = 'da-chot';
      roles = paint(mark);
      yield mk('cach3', 3, `${b[l]} + ${b[h]} = ${S} và cả đoạn [l, r] cùng bằng ${b[l]}: chọn 2 trong ${m} phần tử, cộng ${(m * (m - 1)) / 2}. Dừng.`, { l: l + 1, r: h + 1, 'tổng': s, 'cách 3': r3 });
      break;
    } else {
      let cl = 1;
      let cr = 1;
      while (b[l + cl] === b[l]) cl++;
      while (b[h - cr] === b[h]) cr++;
      r3 += cl * cr;
      ans[2] = r3;
      const mark: Record<number, Role> = {};
      for (let k = l; k < l + cl; k++) mark[k] = 'da-chot';
      for (let k = h - cr + 1; k <= h; k++) mark[k] = 'da-chot';
      roles = paint(mark);
      yield mk('cach3', 3, `${b[l]} + ${b[h]} = ${S}: có ${cl} số ${b[l]} và ${cr} số ${b[h]}, ghép được ${cl}·${cr} = ${cl * cr} cặp. Bỏ qua cả hai nhóm.`, { l: l + 1, r: h + 1, 'tổng': s, 'cách 3': r3 });
      l += cl;
      h -= cr;
    }
    pointers = l < n && h >= 0 ? [{ index: l, label: 'l' }, { index: h, label: 'r' }] : [];
  }
  roles = b.map(() => 'chua-xet');
  pointers = [];
  const res = chosen === 1 ? ans[0] : chosen === 2 ? ans[1] : ans[2];
  yield mk('in', 3, `Các cách dùng được đều ra ${res}. Chương trình nộp gọi cách ${chosen} và in ${res}.`, { 'đáp án': res ?? 0 });
  return String(res);
}

export function* traceL2(input: L2Input): Generator<Step<L2State>, string, void> {
  if (input.n > LIMIT) {
    const res = runToEnd(run(input, false));
    yield {
      anchor: 'in',
      state: { a: [], S: 0, method: 0, roles: [], pointers: [], arr: [], cnt: [], ans: [null, null, null], skip2: '', sub: subtasks(input), chosen: 0, phase: 'none' },
      marks: [],
      vars: {},
      counters: {},
      message: `Hình được vẽ khi n ≤ ${LIMIT}. Chương trình chọn cách ${subtasks(input)[0] ? 1 : subtasks(input)[1] ? 2 : 3} và đã in kết quả.`,
    };
    return res;
  }
  return yield* run(input, true);
}

export const presetsL2: Preset[] = [
  { label: 'Ví dụ trong đề', kind: 'thuong', text: '8 7\n3 4 1 6 4 3 9 -2' },
  { label: 'Thuộc cả ba subtask', kind: 'thuong', text: '9 10\n2 8 5 3 7 5 1 9 8' },
  { label: 'Mọi số bằng nhau', kind: 'bien', text: '6 10\n5 5 5 5 5 5' },
  { label: 'Không có cặp nào', kind: 'bien', text: '5 100\n1 2 3 4 5' },
  { label: 'Nhiều nhóm lặp, có số âm', kind: 'xau-nhat', text: '12 0\n-3 3 -3 3 0 0 0 -1 1 1 -1 2' },
];

export const coreL2: SimCore<L2Input, L2State> = {
  inputHelp: 'Dòng 1: n S (1 ≤ n ≤ 2·10^5, |S| ≤ 10^9). Dòng 2: n số a_i (|a_i| ≤ 10^9). Hình được vẽ khi n ≤ 12.',
  parse: parseL2,
  presets: presetsL2,
  random: () => {
    const n = randInt(5, 10);
    const neg = Math.random() < 0.5;
    const pool = Array.from({ length: randInt(2, 5) }, () => randInt(neg ? -4 : 0, 9));
    const a = Array.from({ length: n }, () => pool[randInt(0, pool.length - 1)]);
    const S = a[randInt(0, n - 1)] + a[randInt(0, n - 1)];
    return `${n} ${S}\n${a.join(' ')}`;
  },
  trace: traceL2,
};

/** Giải trọn bài GHEPDOI bằng chính generator ở trên (record = false). */
export function solve(text: string): string {
  const p = parseL2(text);
  if (!p.ok) throw new Error(p.error);
  return `${runToEnd(run(p.value, false))}\n`;
}
