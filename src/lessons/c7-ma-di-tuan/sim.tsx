import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC7, type C7Input, type C7State } from './trace';
import { C7View } from './View';

export const lineNotes: Record<string, string> = {
  dat: 'Ghi số bước vào ô. Số khác 0 nghĩa là ô đã đi, nên mảng board vừa là kết quả vừa là mảng đánh dấu.',
  xong: 'Bước thứ n² nghĩa là mọi ô đã được đi đúng một lần: trả true để mọi lời gọi phía trên dừng ngay.',
  'ung-vien': 'Với mỗi ô kế tiếp còn trống, đếm số lối ra của nó (số ô trống mã tới được từ đó).',
  thu: 'Thử ô có ít lối ra nhất trước. Nếu nhánh đó đi hết bàn thì trả true luôn, không thử ô khác.',
  'quay-lui': 'Mọi hướng đều bế tắc: trả ô về 0 để nhánh khác có thể đi qua nó.',
  'to-mau': 'Lập luận tô màu cho biết không có lời giải mà không cần thử: cắt bỏ cả cây tìm kiếm.',
  'in-kq': 'In bảng n dòng, mỗi dòng n số.',
  'khong-co': 'Chỉ xảy ra với n = 2, 3, 4: đã thử hết cây mà không phủ được bàn.',
};

export const sim: SimDef<C7Input, C7State, undefined> = {
  ...coreC7,
  lessonCode: 'C7',
  View: C7View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
