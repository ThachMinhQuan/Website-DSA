import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreD6, type D6Input, type D6State } from './trace';
import { D6View } from './View';

export const lineNotes: Record<string, string> = {
  'so-sanh': 'Thử cả hai cách ghép hai số: x đứng trước nếu xâu x+y lớn hơn y+x. Hai xâu cùng độ dài nên so từ điển cũng là so số.',
  'toan-0': 'Sau khi sắp, số đứng đầu là "lớn nhất". Nó là 0 thì cả dãy là 0: in một chữ số 0.',
  ghep: 'Nối các xâu theo thứ tự đã sắp.',
  'in-kq': 'Kết quả có thể dài tới 10^6 chữ số: không bao giờ chuyển sang số nguyên.',
};

export const sim: SimDef<D6Input, D6State, undefined> = {
  ...coreD6,
  lessonCode: 'D6',
  View: D6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
