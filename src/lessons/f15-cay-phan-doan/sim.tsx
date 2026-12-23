// Định nghĩa mô phỏng của bài: tách riêng để trang chủ có thể tải mô phỏng mà không tải lời giảng.
import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF15, type F15Input, type F15State } from './trace';
import { F15View } from './View';

export const lineNotes: Record<string, string> = {
  'build-vao': 'Nút node quản lý đoạn [l, r]. Gốc là nút 1 quản lý [1, n]; nút k có hai con 2k và 2k + 1.',
  'build-la': 'Lá: đoạn chỉ có một phần tử nên tổng chính là phần tử đó.',
  'build-chia': 'Chia đôi đoạn và xây hai con trước.',
  'build-gop': 'Tổng của nút bằng tổng hai con. Phép gộp này là chỗ duy nhất cần đổi nếu muốn cây giữ min, max hay ƯCLN.',
  'up-vao': 'Mọi nút được thăm khi cập nhật đều chứa vị trí pos.',
  'up-la': 'Tới lá của pos: ghi giá trị mới.',
  'up-chia': 'pos chỉ nằm ở một trong hai nửa: đi xuống đúng một con.',
  'up-gop': 'Sau khi con thay đổi, tính lại tổng của nút hiện tại.',
  'q-vao': 'Hàm trả về tổng các phần tử thuộc cả [l, r] lẫn [u, v].',
  'q-ngoai': 'Hai đoạn không giao nhau: đóng góp 0.',
  'q-phu-du': 'Đoạn của nút nằm trọn trong đoạn hỏi: dùng luôn tổng đã tính sẵn, không xuống tiếp.',
  'q-chia': 'Giao một phần: hỏi cả hai con.',
  'q-gop': 'Cộng hai phần lại.',
  'main-build': 'Xây cây một lần, O(n).',
  'main-update': 'Truy vấn loại 1: gán a[i] = v.',
  'main-query': 'Truy vấn loại 2: in tổng a[l..r].',
};

export const sim: SimDef<F15Input, F15State, undefined> = {
  ...coreF15,
  lessonCode: 'F15',
  View: F15View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
