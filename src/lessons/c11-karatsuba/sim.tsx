import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC11, type C11Input, type C11State } from './trace';
import { C11View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Đa thức ngắn: nhân tay O(n²). Code dùng ngưỡng 32 chữ số; mô phỏng dùng ngưỡng 1 để thấy cả cây.',
  chia: 'Tách nửa thấp (k hệ số đầu) và nửa cao. Không cần tính giá trị số, chỉ cắt mảng hệ số.',
  z1: 'Phép nhân con thứ ba: tổng hai nửa nhân tổng hai nửa. Hệ số có thể tới 18, vẫn là đa thức hợp lệ.',
  tru: 'Trừ z0 và z2 còn lại đúng a0·b1 + a1·b0: tiết kiệm một phép nhân con.',
  gop: 'Dịch z1 đi k hàng, z2 đi 2k hàng rồi cộng: phép cộng O(n).',
  nho: 'Hệ số có thể lớn hơn 9: giữ chữ số hàng đơn vị, phần còn lại nhớ sang hàng kế tiếp.',
  'in-kq': 'Bỏ các chữ số 0 ở đầu (trừ khi kết quả là 0) rồi in.',
};

export const sim: SimDef<C11Input, C11State, undefined> = {
  ...coreC11,
  lessonCode: 'C11',
  View: C11View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
