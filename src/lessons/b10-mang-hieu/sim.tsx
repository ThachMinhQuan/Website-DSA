import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB10, type B10Input, type B10State } from './trace';
import { B10View } from './View';

export const lineNotes: Record<string, string> = {
  'danh-dau': 'Bốn dấu: +v ở góc trên trái, −v ngay sau mép phải và ngay dưới mép dưới, +v ở góc chéo để bù phần bị trừ hai lần. Mỗi lần cập nhật O(1).',
  'cong-don': 'Cộng dồn hai chiều ngay trên D (công thức bài B9): mỗi ô gom mọi dấu nằm phía trên bên trái nó.',
  'in-kq': 'In hàng 1..n, cột 1..m; hàng n + 1 và cột m + 1 chỉ để chứa dấu.',
};

export const sim: SimDef<B10Input, B10State, undefined> = {
  ...coreB10,
  lessonCode: 'B10',
  View: B10View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
