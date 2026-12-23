import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF24, type F24Input, type F24State } from './trace';
import { F24View } from './View';

export const lineNotes: Record<string, string> = {
  cong: 'Nút trên đường đi chứa vị trí p: tổng của nó tăng đúng x. Không cần tính lại từ hai con.',
  tao: 'Con cần đi tới chưa có: tạo nút mới tổng 0, đây là chỗ duy nhất cây lớn lên.',
  xuong: 'Đi xuống con chứa p.',
  tron: 'Đoạn của nút nằm trọn trong [1, r]: cộng cả nút và dừng.',
  'cong-trai': 'r vượt điểm giữa: cả nửa trái thuộc tiền tố; nếu con trái chưa có thì S[0] = 0.',
  het: 'Gặp con chưa có: đoạn đó không có điểm nào, phần còn lại đóng góp 0.',
  hoi: 'Tổng [l, r] = tiền tố r − tiền tố (l − 1).',
};

export const sim: SimDef<F24Input, F24State, undefined> = {
  ...coreF24,
  lessonCode: 'F24',
  View: F24View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
