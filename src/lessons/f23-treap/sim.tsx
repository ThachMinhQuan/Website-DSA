import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF23, type F23Input, type F23State } from './trace';
import { F23View } from './View';

export const lineNotes: Record<string, string> = {
  'tach-phai': 'Khoá nhỏ hơn x: nút cùng cây con trái thuộc phần trái; chỉ còn phải tách cây con phải.',
  'tach-trai': 'Khoá không nhỏ hơn x: nút cùng cây con phải thuộc phần phải; tách tiếp cây con trái.',
  'ghep-a': 'Gốc trái có ưu tiên lớn hơn: nó làm gốc, phần còn lại ghép vào bên phải nó.',
  'ghep-b': 'Gốc phải có ưu tiên lớn hơn hoặc bằng: nó làm gốc, phần còn lại ghép vào bên trái nó.',
  'chen-tach': 'Tách cây theo x: phần khoá < x và phần khoá ≥ x.',
  'chen-ghep': 'Ghép trái + nút mới + phải; phép ghép tự đặt nút mới đúng tầng theo ưu tiên.',
  'xoa-tach': 'Tách thêm lần nữa theo x + 1: phần giữa chứa đúng các khoá bằng x.',
  'xoa-bo': 'Bỏ một nút khoá x: thay gốc phần giữa bằng phép ghép hai con của nó.',
  'xoa-ghep': 'Ghép ba phần lại thành một cây.',
  thieu: 'Cây có ít hơn k nút: không có phần tử nhỏ thứ k.',
  'di-trai': 'k không vượt cỡ cây con trái: đáp án nằm bên trái.',
  'di-phai': 'Bỏ qua cây con trái và nút hiện tại, giảm k rồi sang phải.',
  'thu-k': 'Đúng ls + 1 phần tử nhỏ hơn hoặc bằng nút này: nó là nhỏ thứ k.',
};

export const sim: SimDef<F23Input, F23State, undefined> = {
  ...coreF23,
  lessonCode: 'F23',
  View: F23View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
