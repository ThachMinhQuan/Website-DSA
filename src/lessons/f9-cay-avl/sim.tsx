import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF9, type F9Input, type F9State } from './trace';
import { F9View } from './View';

export const lineNotes: Record<string, string> = {
  di: 'Đi xuống như cây tìm kiếm nhị phân thường, nhớ lại đường đi để lát nữa đi ngược lên.',
  gan: 'Nút mới là lá, cao 1. Chỉ các nút trên đường vừa đi mới có thể đổi chiều cao.',
  cao: 'Cập nhật chiều cao từ hai con, rồi xét hệ số cân bằng: lệch 2 thì phải xoay.',
  'xoay-kep': 'Lệch gấp khúc: xoay ở con trước để đưa về lệch thẳng.',
  'xoay-don': 'Xoay ở nút lệch: con cao lên làm gốc, thứ tự giữa không đổi, chiều cao giảm 1.',
  'do-sau': 'Độ sâu là số bước đi xuống từ gốc, đếm trong vòng tìm.',
  'in-kq': 'Chiều cao cây rồi thứ tự trước (hoặc EMPTY).',
};

export const sim: SimDef<F9Input, F9State, undefined> = {
  ...coreF9,
  lessonCode: 'F9',
  View: F9View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
