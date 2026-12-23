import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB13, type B13Input, type B13State } from './trace';
import { B13View } from './View';

export const lineNotes: Record<string, string> = {
  bam: 'Hàm băm x mod M đưa khóa tới 10^9 về một trong M ô. Hai khóa khác nhau có thể vào cùng ô: va chạm.',
  tim: 'Dò tuần tự chuỗi của ô đó. Nếu khóa phân bố đều, mỗi chuỗi dài trung bình q / M ≈ 1.',
  them: 'Chưa có thì nối vào cuối chuỗi; đã có thì bỏ qua (tập hợp không chứa khóa trùng).',
  xoa: 'Chép phần tử cuối đè lên chỗ cần xóa rồi pop_back: O(1), thứ tự trong chuỗi không quan trọng.',
  hoi: 'In 1 nếu tìm thấy, 0 nếu không.',
};

export const sim: SimDef<B13Input, B13State, undefined> = {
  ...coreB13,
  lessonCode: 'B13',
  View: B13View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
