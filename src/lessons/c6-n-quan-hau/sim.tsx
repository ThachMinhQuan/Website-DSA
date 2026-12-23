// Định nghĩa mô phỏng của bài: tách riêng để trang chủ có thể tải mô phỏng mà không tải lời giảng.
import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC6, type C6Input, type C6State } from './trace';
import { C6View } from './View';

export const lineNotes: Record<string, string> = {
  vao: 'Mỗi lời gọi tryRow(r) lo đúng một việc: chọn cột cho hàng r. Lúc này các hàng 0..r−1 đã có hậu hợp lệ.',
  'du-n-hau': 'Điểm dừng của đệ quy: đã đặt đủ n hậu ở n hàng.',
  dem: 'Đếm thêm một cách. Cách gặp đầu tiên là nhỏ nhất theo thứ tự từ điển vì các cột được thử tăng dần.',
  'thu-cot': 'Thử lần lượt các cột từ trái sang phải.',
  'o-cam': 'Ô cấm thì bỏ qua ngay.',
  'bi-khong-che': 'Kiểm tra trong O(1) bằng ba mảng đánh dấu: cột, đường chéo chính (r − c), đường chéo phụ (r + c). Hàng thì không cần kiểm tra vì mỗi hàng chỉ đặt một hậu.',
  dat: 'Đặt hậu và đánh dấu cột cùng hai đường chéo của nó là đang bị chiếm.',
  'goi-de-quy': 'Đi sâu xuống hàng tiếp theo.',
  'go-bo': 'Quay lui: gỡ ba dấu để trạng thái trở lại như trước khi đặt hậu, rồi thử cột kế tiếp.',
  'in-kq': 'In số cách, và cách đầu tiên nếu có (đổi cột sang đánh số từ 1).',
};

export const sim: SimDef<C6Input, C6State, undefined> = {
  ...coreC6,
  lessonCode: 'C6',
  View: C6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
