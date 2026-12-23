import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF8, type F8Input, type F8State } from './trace';
import { F8View } from './View';

export const lineNotes: Record<string, string> = {
  di: 'So x với khoá nút đang đứng: nhỏ hơn sang trái, lớn hơn sang phải. Dừng khi gặp x hoặc chỗ trống.',
  them: 'Chỗ trống vừa gặp chính là chỗ duy nhất x được phép nằm: gắn nút mới vào cha p.',
  'tim-ke': 'Nút kế tiếp: sang phải một bước rồi đi trái hết cỡ. Nút này không có con trái.',
  thay: 'Chép khoá kế tiếp lên nút cần xoá; bài toán chuyển thành xoá nút kế tiếp (có nhiều nhất một con).',
  xoa: 'Nút còn nhiều nhất một con: nối con đó (hoặc 0) thẳng vào cha. Nút giả 0 giúp gốc không phải xét riêng.',
  'do-sau': 'Độ sâu là số bước đi xuống từ gốc, đếm ngay trong vòng tìm.',
  'in-kq': 'Thứ tự trước của cây cuối cùng, hoặc EMPTY.',
};

export const sim: SimDef<F8Input, F8State, undefined> = {
  ...coreF8,
  lessonCode: 'F8',
  View: F8View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
