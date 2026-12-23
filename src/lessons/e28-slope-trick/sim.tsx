import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE28, type E28Input, type E28State } from './trace';
import { E28View } from './View';

export const lineNotes: Record<string, string> = {
  dich: 'f mới(x) = min f(y) với |y − x| ≤ d: nhánh đi xuống dịch trái d, nhánh đi lên dịch phải d. Chỉ cần cộng lười vào cả heap, O(1).',
  trai: 'a nằm trái đáy: giá trị nhỏ nhất tăng (đỉnh trái − a). Đỉnh trái thành điểm gãy bên phải; a vào heap trái hai lần (độ dốc |x − a| đổi 2 tại a).',
  phai: 'a nằm phải đáy: đối xứng với trường hợp trái.',
  giua: 'a nằm trong đáy: đặt camera tại a không tốn thêm. a vào mỗi heap một lần.',
  in: 'Giá trị nhỏ nhất của hàm cuối cùng là chi phí nhỏ nhất.',
};

export const sim: SimDef<E28Input, E28State, undefined> = {
  ...coreE28,
  lessonCode: 'E28',
  View: E28View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
