import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB9, type B9Input, type B9State } from './trace';
import { B9View } from './View';

export const lineNotes: Record<string, string> = {
  dung: 'Hình (1,1)–(i,j) = ô (i,j) + hình phía trên + hình bên trái − phần chung của hai hình đó (bị cộng hai lần).',
  'truy-van': 'Hình cần tìm = hình lớn − dải phía trên − dải bên trái + góc trên trái (bị trừ hai lần). Hàng 0, cột 0 bằng 0 nên r1 = 1 hoặc c1 = 1 không cần xét riêng.',
  'in-kq': 'Mỗi truy vấn O(1): 4 lần đọc bảng.',
};

export const sim: SimDef<B9Input, B9State, undefined> = {
  ...coreB9,
  lessonCode: 'B9',
  View: B9View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
