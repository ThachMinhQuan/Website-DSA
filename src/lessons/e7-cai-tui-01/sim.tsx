// Định nghĩa mô phỏng của bài: tách riêng để trang chủ có thể tải mô phỏng mà không tải lời giảng.
import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE7, type E7Input, type E7State } from './trace';
import { E7View } from './View';

export const lineNotes: Record<string, string> = {
  '1d-khoi-tao': 'f[j] ứng với hàng dp đang xét. Lúc đầu là hàng 0: toàn 0.',
  '1d-vat': 'Mỗi lượt vật i biến mảng f từ hàng i − 1 thành hàng i, ghi đè tại chỗ.',
  '1d-duyet-nguoc': 'Duyệt j giảm dần. Khi tính f[j], ô f[j − w[i]] bên trái chưa bị ghi đè trong lượt này, nên vẫn là giá trị hàng i − 1. Dừng ở j = w[i] vì j nhỏ hơn thì không chứa nổi vật i.',
  '1d-cap-nhat': 'Bên phải dấu = là giá trị cũ (hàng i − 1); bên trái là giá trị mới (hàng i).',
  '1d-tra-ve': 'f[W] chính là dp[n][W].',
  'khoi-tao': 'Hàng 0 (chưa có vật nào) toàn 0 là cơ sở quy hoạch động. Cấp phát (n + 1) × (W + 1) ô kiểu long long.',
  vat: 'Điền bảng theo hàng tăng dần: hàng i chỉ cần hàng i − 1 đã xong.',
  'suc-chua': 'Mỗi ô của hàng i ứng với một sức chứa j.',
  'khong-chon': 'Phương án 1: không lấy vật i. Giá trị tốt nhất là dp[i − 1][j].',
  'thu-chon': 'Phương án 2: lấy vật i, nếu j đủ chỗ. Phần còn lại j − w[i] dùng tốt nhất các vật trước: dp[i − 1][j − w[i]].',
  chon: 'Ghi nhận phương án tốt hơn.',
  'truy-vet': 'Bắt đầu từ ô đáp án (n, W) và đi ngược lên hàng 0.',
  'tv-so-sanh': 'Nếu ô khác ô ngay trên thì chắc chắn đã chọn vật i.',
  'tv-chon': 'Ghi vật i, trừ khối lượng của nó khỏi sức chứa còn lại.',
  'in-kq': 'In giá trị lớn nhất (tính lại bằng bản một chiều) và danh sách vật theo thứ tự tăng.',
};

export const sim: SimDef<E7Input, E7State, undefined> = {
  ...coreE7,
  lessonCode: 'E7',
  View: E7View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
