import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE2, type E2Input, type E2State } from './trace';
import { E2View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Ô xuất phát: tổng chính là giá trị của nó.',
  tinh: 'Mọi đường tới (i, j) đi qua ô trên hoặc ô trái ngay trước đó. Chọn ô có dp lớn hơn rồi cộng a[i][j].',
  'truy-vet': 'Đi ngược: ô trước đó là ô trên hay ô trái, tùy ô nào có dp lớn hơn. Ghi lại bước rồi đảo xâu.',
  'in-kq': 'Dòng 1 là dp ô cuối, dòng 2 là đường đi (D: xuống, R: phải).',
};

export const sim: SimDef<E2Input, E2State, undefined> = {
  ...coreE2,
  lessonCode: 'E2',
  View: E2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
