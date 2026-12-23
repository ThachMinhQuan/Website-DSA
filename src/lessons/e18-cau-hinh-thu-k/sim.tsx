import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE18, type E18Input, type E18State } from './trace';
import { E18View } from './View';

export const lineNotes: Record<string, string> = {
  dem: 'Xâu tốt dài m bắt đầu bằng 0 (phần sau là xâu tốt dài m − 1) hoặc bằng "10" (phần sau dài m − 2).',
  'ep-0': 'Ngay sau chữ số 1 chỉ có thể là 0: chỉ một nhánh, k không đổi.',
  'chon-0': 'Nhánh 0 đứng trước nhánh 1 theo thứ tự từ điển. k không vượt số xâu của nhánh 0 thì xâu cần tìm nằm trong nó.',
  'chon-1': 'k lớn hơn số xâu nhánh 0: bỏ qua cả nhánh đó, trừ k đi, tìm tiếp trong nhánh 1.',
  'in-kq': 'In số xâu tốt và xâu đã xây (hoặc −1 nếu k vượt số xâu).',
};

export const sim: SimDef<E18Input, E18State, undefined> = {
  ...coreE18,
  lessonCode: 'E18',
  View: E18View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
