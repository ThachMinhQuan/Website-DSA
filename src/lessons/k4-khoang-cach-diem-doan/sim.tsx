import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK4, type K4Input, type K4State } from './trace';
import { K4View } from './View';

export const lineNotes: Record<string, string> = {
  vec: 'u = AB, w = AP và L = |AB|². Mọi đại lượng sau đều là số nguyên.',
  chieu: 'AP·AB = t·|AB|² với t là vị trí hình chiếu (0 ở A, 1 ở B). So AP·AB với 0 và L thay vì chia ra t.',
  duong: 'Khoảng cách tới đường = |AB × AP| / |AB| (diện tích hình bình hành chia đáy). Bình phương lên: cr²/L, giữ dạng phân số.',
  doan: 'Hình chiếu ngoài đoạn thì điểm gần nhất là đầu mút phía đó; trong đoạn thì là chính hình chiếu.',
  in: 'In vị trí hình chiếu và hai bình phương khoảng cách.',
};

export const sim: SimDef<K4Input, K4State, undefined> = {
  ...coreK4,
  lessonCode: 'K4',
  View: K4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
