import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG12, SPEC, type G12Input, type G12State } from './trace';
import { G12View, presetPosG12 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Đỉnh xuất phát có khoảng cách 0, là phần tử duy nhất của deque.',
  lay: 'Lấy đỉnh ở đầu deque: nó có khoảng cách nhỏ nhất trong deque.',
  gian: 'Đi qua cạnh u – v rẻ hơn đường cũ: cập nhật dist[v].',
  dau: 'Cạnh phí 0: dist[v] = dist[u], cùng mức nhỏ nhất, đẩy vào đầu để lấy ra ngay.',
  cuoi: 'Cạnh phí 1: dist[v] = dist[u] + 1, mức sau, đẩy vào cuối như BFS thường.',
  in: 'In khoảng cách; đỉnh không tới được in −1.',
};

export const sim: SimDef<G12Input, G12State, GraphAux> = {
  ...coreG12,
  lessonCode: 'G12',
  View: G12View,
  Editor: makeGraphEditor<G12Input>(SPEC, presetPosG12),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
