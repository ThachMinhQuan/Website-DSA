import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE13, type E13Input, type E13State } from './trace';
import { E13View } from './View';

export const lineNotes: Record<string, string> = {
  chan: 'Ô cấm không được bị phủ. Nếu biên nói nó đã bị phủ thì loại; nếu không, đi tiếp với bit hàng này bằng 0.',
  'da-phu': 'Ô đã bị một viên gạch ngang từ cột trái phủ: không đặt gì thêm. Bit hàng này giờ nói về ô cột bên phải, ô đó chưa bị phủ.',
  ngang: 'Đặt gạch ngang: phủ ô này và ô bên phải. Bit hàng này bằng 1 để nhớ rằng ô cột sau đã bị phủ.',
  doc: 'Đặt gạch dọc: phủ ô này và ô ngay dưới (cùng cột). Bit hàng dưới bằng 1 để khi xét ô đó sẽ biết nó đã bị phủ.',
  'in-kq': 'Sau ô cuối cùng, chỉ biên toàn 0 hợp lệ: không viên gạch nào thò ra ngoài bảng.',
};

export const sim: SimDef<E13Input, E13State, undefined> = {
  ...coreE13,
  lessonCode: 'E13',
  View: E13View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
