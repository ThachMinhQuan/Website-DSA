import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG6, SPEC, type G6Input, type G6State } from './trace';
import { G6View, presetPosG6 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Nhóm mới chưa ai có đội: người nhỏ nhất vào đội 1 (đổi hai đội của cả nhóm cũng vẫn đúng).',
  lay: 'Lấy người ở đầu hàng đợi; mọi người ghét họ bị ép sang đội còn lại.',
  to: 'Chưa có đội: xếp vào đội ngược với u. Màu này bị ép, không có lựa chọn khác.',
  'xung-dot': 'Hai người ghét nhau cùng đội: không chia được. Ghi lại cạnh để dựng chu trình lẻ.',
  leo: 'u, v cùng tầng BFS: leo đồng thời lên cha, hai đường dài bằng nhau tới khi gặp ở tổ tiên chung.',
  'in-chu-trinh': 'Hai đường bằng nhau cộng thêm cạnh u – v: độ dài 2k + 1, là số lẻ.',
  'in-mau': 'Không có xung đột: cách tô hiện tại là một cách chia hợp lệ.',
};

export const sim: SimDef<G6Input, G6State, GraphAux> = {
  ...coreG6,
  lessonCode: 'G6',
  View: G6View,
  Editor: makeGraphEditor<G6Input>(SPEC, presetPosG6),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
