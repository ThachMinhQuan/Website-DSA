import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC10, type C10Input, type C10State } from './trace';
import { C10View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Đoạn một phần tử: đoạn con không rỗng duy nhất là chính nó, kể cả khi số âm.',
  chia: 'Giải độc lập hai nửa. Mỗi nửa trả về tổng lớn nhất của các đoạn nằm hẳn trong nửa đó.',
  'trai-giua': 'Đoạn vắt qua giữa phải chứa a[m]: cộng dồn từ m lùi sang trái, giữ tổng lớn nhất.',
  'phai-giua': 'Và phải chứa a[m + 1]: cộng dồn từ m + 1 sang phải. Hai phần chọn độc lập nên cộng lại.',
  gop: 'Ba trường hợp phủ hết mọi đoạn con của [l, r]: lấy max.',
  'in-kq': 'In đáp án của cả mảng.',
};

export const sim: SimDef<C10Input, C10State, undefined> = {
  ...coreC10,
  lessonCode: 'C10',
  View: C10View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
