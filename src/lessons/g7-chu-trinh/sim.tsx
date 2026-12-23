import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG7, SPEC, type G7Input, type G7State } from './trace';
import { G7View, presetPosG7 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Đỉnh còn trắng: bắt đầu một lượt DFS mới, tô xám vì nó đang nằm trên đường đi.',
  xong: 'Hết cạnh: tô đen. Từ đây trở đi, đỉnh này không thể nằm trên vòng nào đi qua đường hiện tại.',
  xet: 'Lấy cạnh kế tiếp của u. Nếu v đã đen thì bỏ qua: v không quay lại được đường đi.',
  vao: 'v còn trắng: nhớ cha của v rồi đi xuống, v thành xám.',
  nguoc: 'v đang xám: v là tổ tiên của u trên đường đi, cạnh u → v khép vòng.',
  'khong-vong': 'Không có cạnh ngược nào: đồ thị không có vòng (là DAG).',
  'truy-vet': 'Từ u lùi theo cha tới khi gặp v; các đỉnh ghi được là vòng theo chiều ngược.',
  'in-vong': 'Đảo lại để vòng đi đúng chiều cạnh: v → … → u → v.',
};

export const sim: SimDef<G7Input, G7State, GraphAux> = {
  ...coreG7,
  lessonCode: 'G7',
  View: G7View,
  Editor: makeGraphEditor<G7Input>(SPEC, presetPosG7),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
