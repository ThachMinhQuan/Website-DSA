import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH1, type H1Input, type H1State } from './trace';
import { H1View } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Gốc 1 nhận số thứ tự đầu tiên.',
  vao: 'Lần đầu vào v: tin[v] = số thứ tự tiếp theo. Thứ tự này chính là vị trí của v trên mảng.',
  ra: 'Đã đi hết các con của u: tout[u] = số lớn nhất đã dùng. Mọi đỉnh trong cây con u có số trong [tin[u], tout[u]].',
  dat: 'Điểm của người v đặt vào ô tin[v] của cây Fenwick.',
  cong: 'Cộng cho một người = cộng vào một ô của mảng: O(log n).',
  hoi: 'Tổng cây con v = tổng đoạn [tin[v], tout[v]] = pre(tout) − pre(tin − 1): O(log n).',
};

export const sim: SimDef<H1Input, H1State, undefined> = {
  ...coreH1,
  lessonCode: 'H1',
  View: H1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
