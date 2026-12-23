import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC8, type C8Input, type C8State } from './trace';
import { C8View } from './View';

export const lineNotes: Record<string, string> = {
  'mau-thuan': 'Kiểm tra ngay khi đọc đề: số cho sẵn đã có trong hàng, cột hoặc khối thì đề vô nghiệm.',
  'chon-o': 'm là tập số còn điền được (bit bật). Giữ ô có ít bit nhất: cây con của nó nhỏ nhất.',
  xong: 'Quét không thấy ô trống nào: bảng đã đầy, mọi số đều được kiểm khi điền nên bảng hợp lệ.',
  dat: 'Điền v và bật bit v ở hàng, cột, khối bằng phép XOR.',
  go: 'Gỡ v: XOR lần nữa tắt bit v, trả trạng thái về như trước khi điền.',
  'quay-lui': 'Ô đã thử hết số (hoặc không có số nào): trả false để ô điền trước đó đổi số.',
  'in-kq': 'In bảng n dòng, mỗi dòng n số.',
  'khong-co': 'Đề mâu thuẫn hoặc đã thử hết cây mà không điền được.',
};

export const sim: SimDef<C8Input, C8State, undefined> = {
  ...coreC8,
  lessonCode: 'C8',
  View: C8View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
