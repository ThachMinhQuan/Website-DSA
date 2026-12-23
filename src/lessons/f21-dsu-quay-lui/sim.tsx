import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF21, type F21Input, type F21State } from './trace';
import { F21View } from './View';

export const lineNotes: Record<string, string> = {
  lay: 'Ô trên cùng của ngăn xếp ứng với lần nối gần nhất chưa bị huỷ.',
  'hoan-tac': 'Đặt lại đúng một cha và một kích thước: rừng trở lại như trước lần nối.',
  goc: 'Leo theo cha tới gốc. Không nén đường đi, nên cây phải được giữ thấp nhờ gộp theo kích thước.',
  hoi: 'Cùng gốc nghĩa là cùng nhóm.',
  trung: 'Hai đầu đã cùng nhóm: vẫn đẩy ô "không đổi" để mỗi lệnh huỷ khớp đúng một lần nối.',
  noi: 'Gắn gốc cây nhỏ vào gốc cây lớn: chiều cao tăng chỉ khi cỡ ít nhất gấp đôi, nên cao O(log n).',
  ghi: 'Ghi lại gốc vừa bị gắn: đó là tất cả những gì cần để huỷ.',
};

export const sim: SimDef<F21Input, F21State, undefined> = {
  ...coreF21,
  lessonCode: 'F21',
  View: F21View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
