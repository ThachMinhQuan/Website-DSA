import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB5, type B5Input, type B5State } from './trace';
import { B5View } from './View';

export const lineNotes: Record<string, string> = {
  dem: 'Đếm vào ô d + 1 (lệch một ô) để sau khi cộng dồn, cnt[d] là số phần tử có chữ số nhỏ hơn d.',
  'cong-don': 'Mảng cộng dồn (bài B9): cnt[d] thành vị trí đầu tiên của nhóm chữ số d trong mảng kết quả.',
  dat: 'Duyệt từ trái sang phải, mỗi phần tử vào ô trống tiếp theo của nhóm nó. Các phần tử cùng chữ số giữ nguyên thứ tự cũ: ổn định.',
  luot: 'Cơ số 1000: số dưới 10^9 có 3 "chữ số" (hàng đơn vị, nghìn, triệu), nên 3 lượt.',
  'doi-mang': 'Kết quả lượt này là đầu vào lượt sau. Đổi hai vector bằng swap tốn O(1).',
  'in-kq': 'Không có phép so sánh giữa hai phần tử nào: không bị giới hạn Ω(n log n) của sắp xếp so sánh.',
};

export const sim: SimDef<B5Input, B5State, undefined> = {
  ...coreB5,
  lessonCode: 'B5',
  View: B5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
