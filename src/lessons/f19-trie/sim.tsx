import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF19, type F19Input, type F19State } from './trace';
import { F19View } from './View';

export const lineNotes: Record<string, string> = {
  tao: 'Chưa có cạnh mang chữ này: tạo nút mới, nút đó đại diện cho tiền tố vừa đọc.',
  qua: 'Từ đang thêm có tiền tố của nút này: tăng số từ đi qua.',
  'ket-thuc': 'Đọc hết từ: đánh dấu có thêm một từ kết thúc đúng tại nút này.',
  di: 'Đi theo cạnh mang chữ tiếp theo; thiếu cạnh nghĩa là chưa từ nào có tiền tố này.',
  'tien-to': 'Mọi từ có tiền tố này đều đi qua nút: đáp án là số đi qua.',
  'dung-tu': 'Chỉ đếm những từ dừng đúng tại nút: đáp án là số kết thúc.',
};

export const sim: SimDef<F19Input, F19State, undefined> = {
  ...coreF19,
  lessonCode: 'F19',
  View: F19View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
