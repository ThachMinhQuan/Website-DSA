import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG18, LIMIT_M, LIMIT_N, SPEC, type G18Input, type G18State } from './trace';
import { G18View, presetPosG18 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Thử lần lượt từng điểm xuất phát, nhỏ trước. Gặp đường đầu tiên là dừng: đó là đường nhỏ nhất theo từ điển.',
  vao: 'Đưa v vào cuối đường đang thử.',
  du: 'Đã thăm đủ n điểm (mask đầy): thành công.',
  nho: 'Trạng thái (mask mới, w) đã từng thất bại: kết quả chỉ phụ thuộc vào hai thứ này nên không cần thử lại.',
  'that-bai': 'Mọi lựa chọn từ v đều hỏng: ghi nhớ (mask, v) là thất bại.',
  lui: 'Quay lui: bỏ v khỏi đường, trở về bước trước để thử láng giềng kế tiếp.',
  in: 'In đường tìm được.',
  khong: 'Mọi điểm xuất phát đều thất bại: không có đường Hamilton.',
};

export const sim: SimDef<G18Input, G18State, GraphAux> = {
  ...coreG18,
  lessonCode: 'G18',
  View: G18View,
  Editor: makeGraphEditor<G18Input>({ ...SPEC, editN: LIMIT_N, editM: LIMIT_M }, presetPosG18),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
