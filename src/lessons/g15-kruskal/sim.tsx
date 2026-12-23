import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG15, LIMIT_M, LIMIT_N, SPEC, type G15Input, type G15State } from './trace';
import { G15View, presetPosG15 } from './View';

export const lineNotes: Record<string, string> = {
  'sap-xep': 'Sắp cạnh theo chi phí tăng; stable_sort giữ thứ tự đầu vào khi chi phí bằng nhau.',
  xet: 'Tìm gốc nhóm của hai đầu cạnh bằng DSU.',
  loai: 'Cùng gốc: hai làng đã nối với nhau, thêm cạnh này chỉ tạo vòng. Bỏ.',
  chon: 'Khác gốc: cạnh rẻ nhất nối hai nhóm này. Chọn, gộp hai nhóm, cộng chi phí.',
  in: 'Chọn đủ n − 1 cạnh thì in tổng; thiếu nghĩa là đồ thị không liên thông.',
};

export const sim: SimDef<G15Input, G15State, GraphAux> = {
  ...coreG15,
  lessonCode: 'G15',
  View: G15View,
  Editor: makeGraphEditor<G15Input>({ ...SPEC, editN: LIMIT_N, editM: LIMIT_M }, presetPosG15),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
