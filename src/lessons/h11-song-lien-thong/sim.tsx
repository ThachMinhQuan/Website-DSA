import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH11, SPEC, type H11Input, type H11State } from './trace';
import { H11View, presetPosH11 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Gốc của cây DFS mới; num = low = thứ tự thăm.',
  le: 'Máy không có dây nào: tự nó là một cụm một máy.',
  cay: 'Cạnh tới đỉnh chưa thăm: đi xuống, gán num/low và đẩy đỉnh vào vs.',
  nguoc: 'Cạnh tới đỉnh đã thăm (không phải cạnh vừa đi xuống): low[u] lấy min với num[v].',
  'cap-nhat': 'Con u xong: cha p cũng với tới được những gì cây con u với tới, low[p] = min(low[p], low[u]).',
  tach: 'Cây con u không vòng lên trên p được: bỏ p là cây con u rời ra, nên cây con u cùng p tạo một cụm.',
  khoi: 'Lấy các đỉnh khỏi vs cho tới u; mỗi đỉnh (và p) thuộc thêm một cụm. p ở lại vs vì còn thuộc cụm phía trên.',
  in: 'In số cụm, cụm lớn nhất, và số cụm chứa từng máy (≥ 2 là đỉnh khớp).',
};

export const sim: SimDef<H11Input, H11State, GraphAux> = {
  ...coreH11,
  lessonCode: 'H11',
  View: H11View,
  Editor: makeGraphEditor<H11Input>(SPEC, presetPosH11),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
