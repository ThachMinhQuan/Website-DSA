import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG2, SPEC, type G2Input, type G2State } from './trace';
import { G2View, presetPosG2 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Đỉnh chưa thăm sau khi các cây trước đã xong: bắt đầu một cây DFS mới.',
  ra: 'Hết cạnh để đi: đỉnh hoàn tất, ghi thời điểm ra rồi quay lui về đỉnh dưới nó trong ngăn xếp.',
  cay: 'v chưa thăm: đi sâu xuống v; cạnh u → v là cạnh của cây DFS.',
  nguoc: 'v đã vào nhưng chưa ra: v là tổ tiên của u, cạnh quay ngược lên tạo chu trình.',
  xuoi: 'v đã xong và vào sau u: v là hậu duệ của u, tới được bằng đường khác trong cây.',
  cheo: 'v đã xong và vào trước u: v thuộc một nhánh hoặc cây khác đã duyệt xong.',
  in: 'In tin, tout của từng đỉnh và số cạnh mỗi loại.',
};

export const sim: SimDef<G2Input, G2State, GraphAux> = {
  ...coreG2,
  lessonCode: 'G2',
  View: G2View,
  Editor: makeGraphEditor<G2Input>(SPEC, presetPosG2),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
