import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI7, type I7Input, type I7State } from './trace';
import { I7View } from './View';

export const lineNotes: Record<string, string> = {
  bang: 'Ký tự thứ k đọc từ i và từ j bằng nhau: chưa phân thắng thua, so ký tự kế tiếp.',
  loai: 'Bên có ký tự lớn hơn thua. Mọi vị trí từ nó đến nó + k cũng thua (so với vị trí tương ứng bên kia), nên nhảy qua cả k + 1 vị trí. Nhảy trùng ứng viên kia thì j tiến thêm 1.',
  in: 'Một ứng viên đã vượt n, hoặc đã so đủ n ký tự (xâu có chu kỳ): ứng viên nhỏ hơn là đáp án.',
};

export const sim: SimDef<I7Input, I7State, undefined> = {
  ...coreI7,
  lessonCode: 'I7',
  View: I7View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
