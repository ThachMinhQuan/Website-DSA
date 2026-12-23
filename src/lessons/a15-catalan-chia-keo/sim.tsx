import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA15, type A15Input, type A15State } from './trace';
import { A15View } from './View';

export const lineNotes: Record<string, string> = {
  'c-goc': 'Dãy rỗng: một cách. Đây là điểm dừng của công thức truy hồi.',
  'c-vong-m': 'Tính cat[m] từ mọi cat nhỏ hơn: O(m) mỗi giá trị, O(N²) cả bảng.',
  'c-vong-i': 'i là số cặp nằm trong cặp ngoặc đầu tiên.',
  'c-cong': 'A và B chọn độc lập: nhân số cách (quy tắc nhân), các i khác nhau cho dãy khác nhau (quy tắc cộng).',
  'k-mot-em': 'Một em nhận hết: đúng một cách với mọi số kẹo.',
  'k-vong-j': 'Thêm từng em một.',
  'k-khong-keo': 'Không còn kẹo: mọi em nhận 0, một cách.',
  'k-cong': 'Giống tam giác Pascal (bài A13): mỗi ô là tổng ô trên và ô trái.',
  catalan: 'C(2n, n) / (n + 1). Nghịch đảo của n + 1 lấy sẵn từ bảng: fact[n] · inv[n + 1].',
  keo: 'Xếp n ngôi sao và k − 1 vạch: chọn vị trí k − 1 vạch trong n + k − 1 chỗ.',
  main: 'Bảng giai thừa cần đến 2n + 1 cho Catalan và n + k − 1 cho chia kẹo.',
};

export const sim: SimDef<A15Input, A15State, undefined> = {
  ...coreA15,
  lessonCode: 'A15',
  View: A15View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
