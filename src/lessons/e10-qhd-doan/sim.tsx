import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE10, type E10Input, type E10State } from './trace';
import { E10View } from './View';

export const lineNotes: Record<string, string> = {
  cat: 'Lần gộp cuối của đoạn l..r ghép hai đống (l..k) và (k+1..r). Hai đoạn con ngắn hơn nên đã có trong bảng. Thử mọi k, giữ tổng nhỏ nhất.',
  cong: 'Lần gộp cuối luôn tốn tổng số đá của cả đoạn, không phụ thuộc k, nên cộng một lần sau vòng k (dùng mảng cộng dồn).',
  'in-kq': 'dp[1][n] là chi phí nhỏ nhất gộp cả hàng thành một đống.',
};

export const sim: SimDef<E10Input, E10State, undefined> = {
  ...coreE10,
  lessonCode: 'E10',
  View: E10View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
