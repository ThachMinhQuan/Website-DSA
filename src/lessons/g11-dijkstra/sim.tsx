// Định nghĩa mô phỏng của bài: tách riêng để trang chủ có thể tải mô phỏng mà không tải lời giảng.
import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG11, type G11Input, type G11State } from './trace';
import { G11Editor, G11View, type G11Aux } from './View';

export const lineNotes: Record<string, string> = {
  'khoi-tao': 'Chỉ nguồn s có khoảng cách 0. Các đỉnh khác là vô cùng cho đến khi tìm thấy đường tới chúng.',
  'vong-lap': 'Lặp đến khi heap rỗng.',
  'lay-dinh': 'Lấy cặp (dist, đỉnh) nhỏ nhất. Đây là lựa chọn tham lam của Dijkstra.',
  'bo-qua': 'Một đỉnh có thể có nhiều cặp trong heap (mỗi lần dist giảm lại đẩy thêm một cặp). Chỉ lần lấy ra đầu tiên có giá trị; các lần sau bỏ qua.',
  chot: 'Từ đây dist[u] là khoảng cách ngắn nhất thật, nếu mọi trọng số không âm.',
  'duyet-canh': 'Xét mọi cạnh đi ra từ u.',
  gian: 'Giãn cạnh (relax): đi tới u rồi theo cạnh u → v có ngắn hơn đường tốt nhất đã biết tới v không?',
  'cap-nhat': 'Ghi khoảng cách mới và đẩy cặp mới vào heap. Cặp cũ của v vẫn nằm trong heap, sẽ bị bỏ qua sau.',
  'in-kq': 'Đỉnh còn vô cùng là đỉnh không tới được từ s: in −1.',
};

export const sim: SimDef<G11Input, G11State, G11Aux> = {
  ...coreG11,
  lessonCode: 'G11',
  View: G11View,
  Editor: G11Editor,
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: { key: '', pos: {} },
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
