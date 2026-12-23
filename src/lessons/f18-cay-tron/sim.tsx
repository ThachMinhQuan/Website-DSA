import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF18, type F18Input, type F18State } from './trace';
import { F18View } from './View';

export const lineNotes: Record<string, string> = {
  dung: 'Trộn hai dãy đã sắp của hai con thành dãy đã sắp của cha, đúng một bước của sắp xếp trộn.',
  'lay-trai': 'Nút ở biên trái nằm trọn trong đoạn hỏi: đếm số phần tử ≤ k bằng tìm nhị phân (upper_bound).',
  'lay-phai': 'Tương tự ở biên phải. Phép đếm giao hoán nên không cần giữ thứ tự như F17.',
  hoi: 'Cộng số đếm của O(log n) nút phủ đoạn.',
};

export const sim: SimDef<F18Input, F18State, undefined> = {
  ...coreF18,
  lessonCode: 'F18',
  View: F18View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
