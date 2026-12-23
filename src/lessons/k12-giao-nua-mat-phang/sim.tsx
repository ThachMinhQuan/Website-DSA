import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK12, type K12Input, type K12State } from './trace';
import { K12View } from './View';

export const lineNotes: Record<string, string> = {
  'sap-xep': 'Sắp theo góc hướng (nửa trên trước, rồi tích có hướng). Cùng hướng thì đường chặt hơn đứng trước, các đường sau cùng hướng bị bỏ.',
  'bo-cuoi': 'Đỉnh giao của hai đường cuối không nằm hẳn bên trái đường mới: đường cuối không còn góp cạnh nào, bỏ khỏi cuối deque.',
  'bo-dau': 'Đường mới quay gần hết vòng nên có thể cắt cả đỉnh ở đầu deque: bỏ đường đầu tương tự.',
  them: 'Đường mới chắc chắn góp một cạnh: thêm vào cuối deque.',
  don: 'Duyệt xong, đường đầu và đường cuối cũng có thể cắt nhau sai chỗ: dọn hai đầu cho tới khi đỉnh nối vòng hợp lệ.',
  in: 'Còn ít hơn 3 đường thì miền có diện tích 0. Ngược lại mỗi đường trong deque là một cạnh, in theo chiều ngược kim đồng hồ.',
};

export const sim: SimDef<K12Input, K12State, undefined> = {
  ...coreK12,
  lessonCode: 'K12',
  View: K12View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
