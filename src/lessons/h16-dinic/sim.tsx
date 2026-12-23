import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH16, SPEC, type H16Input, type H16State } from './trace';
import { H16View, presetPosH16 } from './View';

export const lineNotes: Record<string, string> = {
  bfs: 'Đầu pha: BFS từ s trên đồ thị dư để gán lớp.',
  lop: 'Đỉnh chưa có lớp, đi tới qua cạnh còn sức chứa: lớp = lớp cha + 1.',
  het: 'BFS không tới t: không còn đường tăng, luồng đã cực đại.',
  tien: 'Đi theo cạnh còn sức chứa sang đúng lớp kế tiếp; con trỏ it[u] dừng ở cạnh này để lần sau dùng lại.',
  lui: 'Ngõ cụt: gán lớp −1 để không ai vào nữa, lùi một bước và tăng con trỏ của đỉnh trước.',
  day: 'Tới t: đẩy lượng bằng cạnh hẹp nhất; cạnh đó hết sức chứa nên con trỏ sẽ bỏ qua nó. Quay về s tìm tiếp.',
  in: 'In tổng luồng.',
};

export const sim: SimDef<H16Input, H16State, GraphAux> = {
  ...coreH16,
  lessonCode: 'H16',
  View: H16View,
  Editor: makeGraphEditor<H16Input>(SPEC, presetPosH16),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
