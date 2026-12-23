import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH15, SPEC, type H15Input, type H15State } from './trace';
import { H15View, presetPosH15 } from './View';

export const lineNotes: Record<string, string> = {
  bfs: 'Mỗi lượt BFS lại từ đầu trên đồ thị dư hiện tại; pe[v] nhớ cạnh dẫn tới v.',
  tham: 'Chỉ đi qua cạnh dư còn sức chứa > 0, kể cả cạnh ngược (rút bớt nước đã đẩy).',
  'khong-duong': 'BFS không tới được n: không còn đường tăng, luồng hiện tại là cực đại.',
  'nut-chai': 'Lần theo pe từ n về 1, lấy sức chứa dư nhỏ nhất: lượng đẩy được.',
  day: 'Cạnh xuôi bớt f, cạnh ngược thêm f, để lượt sau có thể rút lại nếu cần.',
  in: 'In tổng luồng (long long: tổng có thể vượt int).',
};

export const sim: SimDef<H15Input, H15State, GraphAux> = {
  ...coreH15,
  lessonCode: 'H15',
  View: H15View,
  Editor: makeGraphEditor<H15Input>(SPEC, presetPosH15),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
