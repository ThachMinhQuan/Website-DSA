import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG10, SPEC, type G10Input, type G10State } from './trace';
import { G10View, presetPosG10 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Đỉnh chưa thăm: gốc DFS mới. Vào cả ngăn xếp DFS (st) lẫn ngăn xếp Tarjan (stk).',
  xet: 'Lấy cạnh kế của u. Đỉnh v đã thăm mà không còn trong stk thì thuộc thành phần đã xong: bỏ qua.',
  cay: 'v chưa thăm: đi xuống, v vào cả st và stk.',
  nguoc: 'v còn trong stk: v cùng nhóm đang dựng, u với tới được v. low[u] lấy min với num[v].',
  'cap-nhat': 'u xong: cha của u với tới được mọi thứ u với tới, low[cha] = min(low[cha], low[u]).',
  'goc-tp': 'low[u] = num[u]: không ai trong cây con của u nhảy được lên trên u, u là gốc một thành phần.',
  tach: 'Lấy khỏi stk từng đỉnh tới u: tất cả cùng thành phần với u.',
  co: 'Cạnh nối hai thành phần khác nhau là cạnh của đồ thị co (một DAG). Thành phần có cạnh vào thì không phải nguồn.',
  in: 'In số thành phần, nhãn của từng đỉnh, số thành phần nguồn.',
};

export const sim: SimDef<G10Input, G10State, GraphAux> = {
  ...coreG10,
  lessonCode: 'G10',
  View: G10View,
  Editor: makeGraphEditor<G10Input>(SPEC, presetPosG10),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
