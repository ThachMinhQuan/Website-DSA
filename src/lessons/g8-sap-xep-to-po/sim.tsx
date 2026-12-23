import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG8, SPEC, type G8Input, type G8State } from './trace';
import { G8View, presetPosG8 } from './View';

export const lineNotes: Record<string, string> = {
  nguon: 'Môn không có điều kiện tiên quyết (bậc vào 0) học được ngay: cho vào heap.',
  lay: 'Trong các môn học được, lấy môn số nhỏ nhất. Đây là lựa chọn tham lam cho thứ tự từ điển nhỏ nhất.',
  giam: 'Học xong u thì v bớt một môn phải chờ: xoá cạnh u → v.',
  them: 'Bậc vào của v về 0: mọi môn tiên quyết đã học, v vào heap. Mỗi đỉnh vào đúng một lần.',
  'co-vong': 'Heap rỗng mà chưa học hết: các môn còn lại đều chờ nhau, đồ thị có vòng.',
  in: 'Thứ tự lấy ra khỏi heap là một thứ tự tô pô.',
};

export const sim: SimDef<G8Input, G8State, GraphAux> = {
  ...coreG8,
  lessonCode: 'G8',
  View: G8View,
  Editor: makeGraphEditor<G8Input>(SPEC, presetPosG8),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
