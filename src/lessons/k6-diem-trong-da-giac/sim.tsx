import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK6, type K6Input, type K6State } from './trace';
import { K6View } from './View';

export const lineNotes: Record<string, string> = {
  bien: 'Kiểm tra biên trước: thẳng hàng với cạnh (tích có hướng = 0) và nằm trong hình chữ nhật bao của cạnh.',
  cat: 'Cạnh vắt qua đường ngang theo quy tắc nửa mở (một đầu > qy, đầu kia ≤ qy). Giao điểm bên phải Q khi dấu tích có hướng khớp với chiều cạnh. Không chia, không sai số.',
  dem: 'Mỗi lần tia cắt biên là một lần đổi trong ↔ ngoài. Xa vô cùng là ngoài, nên số lần cắt lẻ thì Q ở trong.',
  in: 'In vị trí của điểm hỏi.',
};

export const sim: SimDef<K6Input, K6State, undefined> = {
  ...coreK6,
  lessonCode: 'K6',
  View: K6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
