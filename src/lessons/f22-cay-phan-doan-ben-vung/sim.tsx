import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF22, type F22Input, type F22State } from './trace';
import { F22View } from './View';

export const lineNotes: Record<string, string> = {
  xay: 'Dựng phiên bản 0 như cây phân đoạn thường, nút lưu tổng đoạn.',
  tron: 'Đoạn của nút nằm trọn trong [1, r]: cộng cả nút và dừng.',
  'cong-trai': 'r vượt điểm giữa: cả nửa trái thuộc tiền tố, cộng tổng của nó rồi sang phải.',
  hoi: 'Tổng [l, r] = tiền tố r − tiền tố (l − 1), cùng một phiên bản.',
  cu: 'Đi trên phiên bản cũ theo vị trí i, ghi lại đường đi; không sửa gì.',
  lech: 'Mọi nút trên đường đi chứa ô i, nên tổng của chúng cùng đổi một lượng delta.',
  sao: 'Tạo nút mới chép hai con của nút cũ, tổng cộng thêm delta.',
  noi: 'Nút mới phía trên trỏ xuống nút mới này thay cho nút cũ; nhánh kia vẫn dùng chung.',
  'ban-moi': 'Phiên bản mới chỉ là một gốc mới.',
};

export const sim: SimDef<F22Input, F22State, undefined> = {
  ...coreF22,
  lessonCode: 'F22',
  View: F22View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
