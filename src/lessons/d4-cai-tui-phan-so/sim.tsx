import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreD4, type D4Input, type D4State } from './trace';
import { D4View } from './View';

export const lineNotes: Record<string, string> = {
  'sap-xep': 'So v1/w1 với v2/w2 bằng nhân chéo v1·w2 > v2·w1: không chia, không sai số.',
  'lay-het': 'Món vừa túi thì lấy trọn: nó đáng giá nhất trên mỗi đơn vị khối lượng còn lại.',
  'lay-mot-phan': 'Món đầu tiên không vừa: cắt đúng phần còn trống. Giá trị cộng thêm v·cap/w, giữ dạng phân số num/den.',
  'in-kq': 'Rút gọn phân số bằng ƯCLN; mẫu bằng 1 thì in số nguyên.',
};

export const sim: SimDef<D4Input, D4State, undefined> = {
  ...coreD4,
  lessonCode: 'D4',
  View: D4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
