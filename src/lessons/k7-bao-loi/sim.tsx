import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK7, type K7Input, type K7State } from './trace';
import { K7View } from './View';

export const lineNotes: Record<string, string> = {
  'sap-xep': 'Sắp theo (x, y) và bỏ điểm trùng. Điểm đầu (trái nhất) và điểm cuối (phải nhất) luôn là đỉnh bao, chia bao thành nửa dưới và nửa trên.',
  bo: 'Ba điểm cuối không rẽ trái (tích có hướng ≤ 0): đỉnh giữa nằm trong bao hoặc trên cạnh, bỏ đi. Dấu ≤ bỏ cả điểm thẳng hàng.',
  them: 'Sau khi bỏ hết đỉnh sai hướng, điểm mới luôn được đẩy vào: nó là đỉnh bao tạm thời của phần đã xét.',
  noi: 'Điểm cuối của nửa này là điểm đầu của nửa kia: bỏ để không lặp. Đảo dãy để lượt sau đi từ phải sang trái.',
  in: 'In số đỉnh, các đỉnh theo chiều ngược kim đồng hồ từ điểm trái nhất, rồi diện tích bằng shoelace (K5).',
};

export const sim: SimDef<K7Input, K7State, undefined> = {
  ...coreK7,
  lessonCode: 'K7',
  View: K7View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
