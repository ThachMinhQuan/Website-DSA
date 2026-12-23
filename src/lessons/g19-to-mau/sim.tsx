import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG19, LIMIT_M, LIMIT_N, SPEC, type G19Input, type G19State } from './trace';
import { G19View, presetPosG19 } from './View';

export const lineNotes: Record<string, string> = {
  'tham-lam': 'Tham lam: đỉnh v lấy màu nhỏ nhất mà các láng giềng đứng trước chưa dùng. Số màu lớn nhất ub là một cận trên.',
  'thu-k': 'Thử k màu, k tăng dần từ 1: k đầu tiên tô được chính là số màu ít nhất.',
  xong: 'Đã tô đủ n đỉnh mà không vi phạm: k màu là đủ.',
  trung: 'Màu c đã có ở một láng giềng của v (phép AND hai tập bit khác 0): không dùng được.',
  to: 'Gán màu c cho v và thêm v vào tập đỉnh mang màu c.',
  xoa: 'Quay lui: gỡ v khỏi màu c để thử màu tiếp theo.',
  het: 'Mọi màu 1..lim đều hỏng: báo thất bại để đỉnh trước đổi màu.',
  'dung-tham-lam': 'Không k nào nhỏ hơn ub được: cách tô tham lam đã tối ưu và cũng nhỏ nhất theo từ điển.',
  in: 'In số màu và màu của từng đỉnh.',
};

export const sim: SimDef<G19Input, G19State, GraphAux> = {
  ...coreG19,
  lessonCode: 'G19',
  View: G19View,
  Editor: makeGraphEditor<G19Input>({ ...SPEC, editN: LIMIT_N, editM: LIMIT_M }, presetPosG19),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
