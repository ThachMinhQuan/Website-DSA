import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE22, type E22Input, type E22State } from './trace';
import { E22View } from './View';

export const lineNotes: Record<string, string> = {
  'bo-dau': 'Chỉ số ở đầu deque là cũ nhất. Nếu nó < i − k thì đã ra khỏi cửa sổ, bỏ đi. Cửa sổ chỉ trượt sang phải nên bỏ rồi không bao giờ cần lại.',
  tinh: 'Deque giữ dp giảm dần nên phần tử đầu là max của cửa sổ.',
  'bo-cuoi': 'Ô j cũ hơn i mà dp[j] ≤ dp[i]: từ giờ mọi cửa sổ chứa j đều chứa i, và i không tệ hơn. j vô dụng, bỏ.',
  them: 'Ô i vào cuối deque. Sau bước bỏ cuối, deque vẫn giảm dần.',
  'in-kq': 'Phải dừng ở ô n: in dp[n].',
};

export const sim: SimDef<E22Input, E22State, undefined> = {
  ...coreE22,
  lessonCode: 'E22',
  View: E22View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
