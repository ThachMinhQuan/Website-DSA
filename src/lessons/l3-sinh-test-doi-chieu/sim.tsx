import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreL3, type L3Input, type L3State } from './trace';
import { L3View } from './View';

export const lineNotes: Record<string, string> = {
  sinh: 'Sinh một bộ test nhỏ: n ngẫu nhiên trong [1, nmax], mỗi phần tử trong [lo, hi]. Bộ sinh có seed nên chạy lại ra đúng dãy test cũ.',
  trau: 'Trâu: cách chậm nhưng hiển nhiên đúng, ở đây là xét mọi đoạn.',
  nhanh: 'Lời giải cần kiểm tra. Lỗi cố ý: best = 0 lúc đầu, nên không bao giờ trả về số âm.',
  'so-sanh': 'So hai kết quả. Khác nhau thì dừng ngay: đó là bộ test nhỏ nhất (theo thứ tự sinh) làm lộ lỗi.',
  in: 'In lượt, bộ test và hai kết quả để tự kiểm tra bằng tay.',
};

export const sim: SimDef<L3Input, L3State, undefined> = {
  ...coreL3,
  lessonCode: 'L3',
  View: L3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
