import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC13, type C13Input, type C13State } from './trace';
import { C13View } from './View';

export const lineNotes: Record<string, string> = {
  'khoi-tao': 'Hoán vị ngẫu nhiên: không có hai hậu cùng cột, chỉ còn xung đột chéo. Điểm xuất phát tốt hơn đặt bừa.',
  xong: 'Không hậu nào bị tấn công: đây là một lời giải. Tìm kiếm cục bộ chỉ dừng khi gặp lời giải hoặc hết kiên nhẫn.',
  'lam-lai': 'Quá nhiều bước mà chưa xong thì có thể đang quanh quẩn ở cực tiểu địa phương: làm lại từ đầu.',
  'chon-hau': 'Chỉ chọn trong các hậu đang bị tấn công; chọn ngẫu nhiên để không lặp lại một vòng cố định.',
  'doi-cho': 'Nhấc hậu lên, đếm số hậu tấn công từng ô trong hàng, đặt vào ô ít nhất. Hòa thì chọn ngẫu nhiên (cho phép đi ngang).',
  'in-kq': 'In cột của hậu ở hàng 1..n.',
};

export const sim: SimDef<C13Input, C13State, undefined> = {
  ...coreC13,
  lessonCode: 'C13',
  View: C13View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
