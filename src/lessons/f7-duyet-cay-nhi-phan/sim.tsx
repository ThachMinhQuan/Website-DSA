import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF7, type F7Input, type F7State } from './trace';
import { F7View } from './View';

export const lineNotes: Record<string, string> = {
  truoc: 'Ghi nút ngay khi vừa tới, trước mọi con cháu của nó.',
  giua: 'Ghi nút sau toàn bộ cây con trái, trước cây con phải.',
  sau: 'Ghi nút khi đã xong cả hai cây con: con cháu luôn đứng trước nó.',
  muc: 'Hàng đợi vào trước ra trước: xong hết tầng trên mới tới tầng dưới, mỗi tầng từ trái sang phải.',
  'in-kq': 'Bốn dòng theo thứ tự đề yêu cầu.',
};

export const sim: SimDef<F7Input, F7State, undefined> = {
  ...coreF7,
  lessonCode: 'F7',
  View: F7View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
