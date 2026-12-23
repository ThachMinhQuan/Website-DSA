import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK10, type K10Input, type K10State } from './trace';
import { K10View } from './View';

export const lineNotes: Record<string, string> = {
  'su-kien': 'Mỗi tấm sinh hai sự kiện: cạnh trái (+1) và cạnh phải (−1) trên đoạn y [y1, y2). Sắp theo x để đường quét gặp lần lượt.',
  quet: 'Giữa hai sự kiện, tập điểm bị phủ trên đường quét không đổi. Cộng len[gốc] × (x − x trước) trước khi áp dụng sự kiện mới.',
  'cap-nhat': 'Cộng/trừ 1 trên đoạn y. Nút phủ trọn (cnt > 0) thì len = độ dài nút; không thì len = tổng hai con. Không cần đẩy lười vì +1 và −1 luôn đi theo cặp trên cùng đoạn.',
  in: 'In tổng diện tích (long long: tới 10^18).',
};

export const sim: SimDef<K10Input, K10State, undefined> = {
  ...coreK10,
  lessonCode: 'K10',
  View: K10View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
