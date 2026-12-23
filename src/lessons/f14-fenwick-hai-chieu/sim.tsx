import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF14, type F14Input, type F14State } from './trace';
import { F14View } from './View';

export const lineNotes: Record<string, string> = {
  cong: 'Vòng ngoài đi các hàng bit chứa hàng x, vòng trong đi các cột bit chứa cột y: O(log n · log m) ô.',
  tong: 'Tổng tiền tố (1,1)..(x,y) ghép từ các mảnh hình chữ nhật không chồng nhau, mỗi mảnh là một ô bit.',
  hoi: 'Bao hàm loại trừ: hình lớn trừ phần trên, trừ phần trái, cộng lại góc bị trừ hai lần.',
};

export const sim: SimDef<F14Input, F14State, undefined> = {
  ...coreF14,
  lessonCode: 'F14',
  View: F14View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
