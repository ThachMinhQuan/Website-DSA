import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG16, LIMIT_M, LIMIT_N, SPEC, type G16Input, type G16State } from './trace';
import { G16View, presetPosG16 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Cây bắt đầu từ làng 1 với chi phí 0.',
  lay: 'Lấy cặp (chi phí, làng) nhỏ nhất: cạnh rẻ nhất đang nối cây với một làng bên ngoài.',
  'bo-qua': 'Làng đã ở trong cây: cặp này là bản cũ, bỏ qua.',
  them: 'Đưa làng vào cây, cộng chi phí cạnh nối nó.',
  'cap-nhat': 'Láng giềng ngoài cây có cạnh tới u rẻ hơn ứng viên cũ: đổi ứng viên, nhớ cha, đẩy vào heap.',
  in: 'Thiếu làng thì in −1; đủ thì in tổng và cha của từng làng 2..n.',
};

export const sim: SimDef<G16Input, G16State, GraphAux> = {
  ...coreG16,
  lessonCode: 'G16',
  View: G16View,
  Editor: makeGraphEditor<G16Input>({ ...SPEC, editN: LIMIT_N, editM: LIMIT_M }, presetPosG16),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
