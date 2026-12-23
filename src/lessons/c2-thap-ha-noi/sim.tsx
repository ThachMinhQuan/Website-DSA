import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC2, type C2Input, type C2State } from './trace';
import { C2View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Không có đĩa thì không làm gì: điểm dừng.',
  'don-di': 'Bước 1: dời n − 1 đĩa trên cùng sang cọc trung gian (bài toán cùng dạng, nhỏ hơn). Vai trò cọc đích và trung gian đổi chỗ.',
  chuyen: 'Bước 2: đĩa lớn nhất giờ nằm một mình, cọc đích trống: chuyển nó.',
  'don-lai': 'Bước 3: dời n − 1 đĩa từ cọc trung gian chồng lên đĩa lớn ở cọc đích.',
  'in-kq': 'T(n) = 2T(n − 1) + 1, T(0) = 0, nên T(n) = 2^n − 1.',
};

export const sim: SimDef<C2Input, C2State, undefined> = {
  ...coreC2,
  lessonCode: 'C2',
  View: C2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
