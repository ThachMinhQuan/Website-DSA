import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG3, SPEC, type G3Input, type G3State } from './trace';
import { G3View, presetPosG3 } from './View';

export const lineNotes: Record<string, string> = {
  'khoi-tao': 'Nguồn có khoảng cách 0 và đúng một cách (đứng yên). Đỉnh khác −1 nghĩa là chưa chạm tới.',
  lay: 'Hàng đợi vào trước ra trước: các đỉnh lớp d luôn được lấy hết trước các đỉnh lớp d + 1.',
  moi: 'Lần đầu chạm tới v: đó chính là khoảng cách ngắn nhất; số cách tạm bằng số cách tới u.',
  'them-cach': 'v cùng lớp kế tiếp của u: thêm các đường ngắn nhất đi qua u.',
  in: 'In khoảng cách và số đường ngắn nhất của từng đỉnh.',
};

export const sim: SimDef<G3Input, G3State, GraphAux> = {
  ...coreG3,
  lessonCode: 'G3',
  View: G3View,
  Editor: makeGraphEditor<G3Input>(SPEC, presetPosG3),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
