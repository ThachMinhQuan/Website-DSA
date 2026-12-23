import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE4, type E4Input, type E4State } from './trace';
import { E4View } from './View';

export const lineNotes: Record<string, string> = {
  tim: 'tails tăng ngặt nên tìm nhị phân được: k = số đuôi nhỏ hơn x. Dãy tăng dài nhất kết thúc bằng x dài đúng k + 1.',
  them: 'x lớn hơn mọi đuôi: tìm được dãy dài hơn mọi dãy trước, độ dài tăng 1.',
  thay: 'Đã có dãy dài k + 1, nhưng giờ có một dãy cùng độ dài kết thúc bằng x nhỏ hơn: giữ đuôi nhỏ hơn.',
  'in-kq': 'Độ dài mảng tails là độ dài dãy con tăng dài nhất.',
};

export const sim: SimDef<E4Input, E4State, undefined> = {
  ...coreE4,
  lessonCode: 'E4',
  View: E4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
