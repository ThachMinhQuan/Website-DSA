import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE3, type E3Input, type E3State } from './trace';
import { E3View } from './View';

export const lineNotes: Record<string, string> = {
  'bat-dau-lai': 'Đoạn kết thúc ở i − 1 có tổng âm: nối thêm chỉ làm hại. Đoạn tốt nhất kết thúc ở i bắt đầu ngay tại i.',
  'noi-tiep': 'cur mới = max(cur cũ, 0) + a[i]: tổng lớn nhất của đoạn kết thúc đúng tại i.',
  'cap-nhat': 'Đáp án là max của cur qua mọi vị trí kết thúc. Lưu cả vị trí đầu, cuối để in.',
  'in-kq': 'In tổng và đoạn (đánh số từ 1).',
};

export const sim: SimDef<E3Input, E3State, undefined> = {
  ...coreE3,
  lessonCode: 'E3',
  View: E3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
