import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK3, type K3Input, type K3State } from './trace';
import { K3View } from './View';

export const lineNotes: Record<string, string> = {
  ccw: 'Bốn phép xét hướng: A, B so với đường CD và C, D so với đường AB. Chỉ giữ dấu (−1, 0, 1).',
  cat: 'Hai cặp đều trái dấu: mỗi đoạn chia đôi hai đầu của đoạn kia, nên cắt nhau tại điểm trong. Nhân hai dấu (không nhân hai tích lớn) nên không tràn.',
  'thang-hang': 'A, B đều trên đường CD: bốn điểm thẳng hàng. Sắp đầu mút theo (x, y), giao hai khoảng: lo < hi chồng, lo = hi chạm, lo > hi rời.',
  cham: 'Không cắt hẳn và không cùng đường: chỉ còn khả năng một đầu mút nằm trên đoạn kia (ccw = 0 và nằm trong hình chữ nhật bao).',
  in: 'In loại của cặp đoạn.',
};

export const sim: SimDef<K3Input, K3State, undefined> = {
  ...coreK3,
  lessonCode: 'K3',
  View: K3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
