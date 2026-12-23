import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG9, SPEC, type G9Input, type G9State } from './trace';
import { G9View, presetPosG9 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Gốc của cây DFS mới; num = low = thứ tự thăm.',
  cay: 'Cạnh tới đỉnh chưa thăm là cạnh cây: đi xuống, gán num và low ban đầu.',
  nguoc: 'Cạnh tới đỉnh đã thăm (không phải cạnh vừa đi xuống): cạnh ngược, low[u] lấy min với num[v].',
  'cap-nhat': 'Con u xong: những gì cây con u với tới được thì cha p cũng với tới được, low[p] = min(low[p], low[u]).',
  cau: 'Cây con u không có cạnh ngược nào lên tới p hay cao hơn: cạnh p – u là con đường duy nhất, là cầu.',
  khop: 'Cây con u không vượt lên trên p: bỏ p là cây con u bị tách ra, p là khớp.',
  'goc-khop': 'Gốc không có "phía trên": là khớp khi và chỉ khi có từ 2 con trong cây DFS.',
  in: 'In số đỉnh khớp kèm danh sách, rồi các cầu đã sắp xếp.',
};

export const sim: SimDef<G9Input, G9State, GraphAux> = {
  ...coreG9,
  lessonCode: 'G9',
  View: G9View,
  Editor: makeGraphEditor<G9Input>(SPEC, presetPosG9),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
