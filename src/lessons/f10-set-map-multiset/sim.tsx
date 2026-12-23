import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF10, type F10Input, type F10State } from './trace';
import { F10View } from './View';

export const lineNotes: Record<string, string> = {
  them: 'cnt[x] tự tạo khoá x với giá trị 0 nếu chưa có, rồi tăng lên. Khoá mới tự vào đúng chỗ trong thứ tự.',
  tim: 'find trả về iterator tới khoá x, hoặc end() nếu không có; không tạo khoá mới.',
  bot: 'Bớt đúng một thùng, qua iterator: không phải tìm lại.',
  xoa: 'Hết thùng thì erase khoá, nếu không lower_bound sẽ trả về khối lượng đã hết hàng.',
  'can-duoi': 'lower_bound(x): khoá nhỏ nhất ≥ x, O(log n). end() nghĩa là không có.',
  dem: 'Đếm bằng find, không dùng cnt[x]: cnt[x] sẽ tạo thêm khoá rỗng.',
  'in-kq': 'size() là số khoá khác nhau; tổng số thùng giữ riêng trong biến total.',
};

export const sim: SimDef<F10Input, F10State, undefined> = {
  ...coreF10,
  lessonCode: 'F10',
  View: F10View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
