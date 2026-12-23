import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE15, type E15Input, type E15State } from './trace';
import { E15View } from './View';

export const lineNotes: Record<string, string> = {
  'khoi-tao': 'Trước khi nhận gì từ con: chọn v thì được w[v], không chọn thì được 0.',
  'cha-chon': 'Cha p được chọn: con v bắt buộc không được chọn, cộng f0[v].',
  'cha-bo': 'Cha p không được chọn: con v chọn hay không tùy ý, cộng phần tốt hơn.',
  'in-kq': 'Gốc chọn hay không, lấy cái lớn hơn.',
};

export const sim: SimDef<E15Input, E15State, undefined> = {
  ...coreE15,
  lessonCode: 'E15',
  View: E15View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
