import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE21, type E21Input, type E21State } from './trace';
import { E21View } from './View';

export const lineNotes: Record<string, string> = {
  'truy-van': 'Hỏi max dp của các phần tử đã xử lý có hạng nhỏ hơn (giá trị nhỏ hơn hẳn). Chúng đều đứng trước i vì ta duyệt i từ trái sang. O(log n).',
  tinh: 'Công thức QHĐ: nối a[i] vào sau dãy tốt nhất kết thúc bằng giá trị nhỏ hơn, hoặc bắt đầu dãy mới (best = 0).',
  'cap-nhat': 'Đưa dp[i] vào cây tại hạng của a[i], để các phần tử phía sau hỏi được. O(log n).',
  'in-kq': 'Dãy tốt nhất có thể kết thúc ở bất kỳ vị trí nào: in max mọi dp.',
};

export const sim: SimDef<E21Input, E21State, undefined> = {
  ...coreE21,
  lessonCode: 'E21',
  View: E21View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
