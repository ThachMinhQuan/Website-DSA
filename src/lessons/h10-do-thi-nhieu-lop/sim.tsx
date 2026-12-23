import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, graphText, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH10, LIMIT_M, LIMIT_N, SPEC, type H10Input, type H10State } from './trace';
import { H10View, presetPosH10 } from './View';

export const lineNotes: Record<string, string> = {
  lay: 'Lấy trạng thái (lớp k, đỉnh u) có chi phí nhỏ nhất.',
  cu: 'Bản cũ trong heap (đã có đường rẻ hơn tới cùng trạng thái): bỏ qua.',
  tra: 'Trả tiền: cạnh (k, u) → (k, v) giá w, ở lại cùng lớp.',
  ve: 'Dùng phiếu: cạnh (k, u) → (k + 1, v) giá 0, sang lớp sau. Chỉ khi còn phiếu (k < K).',
  in: 'Lấy chi phí nhỏ nhất tới n ở mọi lớp (dùng không quá K phiếu).',
};

export const sim: SimDef<H10Input, H10State, GraphAux> = {
  ...coreH10,
  lessonCode: 'H10',
  View: H10View,
  Editor: makeGraphEditor<H10Input>({ ...SPEC, editN: LIMIT_N, editM: LIMIT_M }, presetPosH10, (input, n, edges) => graphText(n, edges, [input.K], true)),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
