import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE23, type E23Input, type E23State } from './trace';
import { E23View } from './View';

export const lineNotes: Record<string, string> = {
  'bo-dau': 'Các truy vấn x = P[i] chỉ tăng. Nếu tại x đường thứ hai đã thấp hơn đường đầu thì với mọi x lớn hơn cũng vậy (đường thứ hai dốc xuống hơn): bỏ đường đầu.',
  tinh: 'Đường đầu deque là đường thấp nhất tại x. Cộng lại phần không phụ thuộc j: x² + C.',
  'bo-cuoi': 'Đường mới dốc nhất. Đường cuối deque thừa nếu đường mới cắt đường áp cuối sớm hơn đường cuối: khi đó đường cuối không còn đoạn nào nằm thấp nhất.',
  them: 'Đường mới vào cuối deque; hệ số góc trong deque giảm dần, các giao điểm liên tiếp tăng dần.',
  'in-kq': 'dp[n]: chở hết n gói.',
};

export const sim: SimDef<E23Input, E23State, undefined> = {
  ...coreE23,
  lessonCode: 'E23',
  View: E23View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
