import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreD8, type D8Input, type D8State } from './trace';
import { D8View } from './View';

export const lineNotes: Record<string, string> = {
  'khoi-tao': 'Mỗi ký tự là một cây một nút. Heap nhỏ nhất cho phép lấy hai cây nhẹ nhất trong O(log n).',
  'lay-hai': 'Hai cây nhẹ nhất sẽ nằm sâu nhất trong cây cuối cùng: chúng nhận mã dài nhất.',
  ghep: 'Cây mới có trọng số bằng tổng. Mọi ký tự bên dưới dài thêm 1 bit, nên tổng độ dài tăng đúng bằng trọng số này.',
  'in-kq': 'Tổng các lần ghép = Σ tần suất · độ dài mã.',
};

export const sim: SimDef<D8Input, D8State, undefined> = {
  ...coreD8,
  lessonCode: 'D8',
  View: D8View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
