import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG5, SPEC, type G5Input, type G5State } from './trace';
import { G5View, presetPosG5 } from './View';

export const lineNotes: Record<string, string> = {
  'mau-moi': 'Đỉnh chưa tô sau khi các thành phần trước đã tô xong: chắc chắn thuộc thành phần mới.',
  lay: 'Lấy một đỉnh trong ngăn xếp; mỗi đỉnh được lấy đúng một lần nên đếm được kích thước.',
  to: 'Đỉnh kề chưa tô: cùng thành phần, tô ngay khi đẩy vào để không bị đẩy hai lần.',
  xong: 'Ngăn xếp rỗng: đã tô hết những đỉnh tới được, thành phần đã đủ.',
  in: 'In số thành phần, kích thước từng thành phần và màu của từng đỉnh.',
};

export const sim: SimDef<G5Input, G5State, GraphAux> = {
  ...coreG5,
  lessonCode: 'G5',
  View: G5View,
  Editor: makeGraphEditor<G5Input>(SPEC, presetPosG5),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
