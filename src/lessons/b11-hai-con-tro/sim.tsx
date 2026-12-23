import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB11, type B11Input, type B11State } from './trace';
import { B11View } from './View';

export const lineNotes: Record<string, string> = {
  'them-phai': 'Mép phải r tiến một bước, đưa a[r] vào cửa sổ.',
  'co-trai': 'Tổng vượt S thì bỏ phần tử đầu và đẩy l lên. l không bao giờ lùi: cả vòng for, l tiến tối đa n lần.',
  'cap-nhat': 'Lúc này [l, r] là đoạn dài nhất kết thúc tại r có tổng ≤ S; mọi đoạn con [x, r] với x ≥ l cũng thỏa.',
  'in-kq': 'O(n): r tiến n lần, l tiến không quá n lần.',
};

export const sim: SimDef<B11Input, B11State, undefined> = {
  ...coreB11,
  lessonCode: 'B11',
  View: B11View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
