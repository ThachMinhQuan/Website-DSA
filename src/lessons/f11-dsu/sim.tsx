import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF11, type F11Input, type F11State } from './trace';
import { F11View } from './View';

export const lineNotes: Record<string, string> = {
  'len-goc': 'Đi theo par lên tới nút tự trỏ vào mình: đó là đại diện của nhóm.',
  nen: 'Nén đường: cho mọi nút vừa đi qua trỏ thẳng vào gốc, lần sau chỉ tốn một bước.',
  cung: 'Cùng gốc nghĩa là đã cùng nhóm; nối nữa sẽ tạo vòng và đếm nhóm sai.',
  noi: 'Treo gốc cây nhỏ dưới gốc cây lớn: độ sâu tăng chậm, không quá log2 n.',
  hoi: 'Hai đảo cùng nhóm khi và chỉ khi cùng gốc.',
  'in-kq': 'Số nhóm giảm 1 mỗi lần nối thành công; cỡ lớn nhất cập nhật khi nối.',
};

export const sim: SimDef<F11Input, F11State, undefined> = {
  ...coreF11,
  lessonCode: 'F11',
  View: F11View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
