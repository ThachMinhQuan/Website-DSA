import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK11, type K11Input, type K11State } from './trace';
import { K11View } from './View';

export const lineNotes: Record<string, string> = {
  bao: 'Cặp xa nhất luôn gồm hai đỉnh bao lồi. Dựng bao bằng chuỗi đơn điệu (K7), bỏ điểm thẳng hàng để bao lồi ngặt.',
  xoay: 'Cùng đáy là cạnh h[i]h[i+1], tam giác với h[j+1] lớn hơn nghĩa là h[j+1] xa cạnh hơn: đẩy j. Khi cạnh xoay, điểm đối chỉ tiến, không lùi.',
  doi: 'h[j] là điểm xa cạnh nhất: đường song song qua h[j] cùng với cạnh kẹp sát bao. Cặp xa nhất nằm trong các cặp đối như vậy.',
  in: 'In bình phương khoảng cách lớn nhất.',
};

export const sim: SimDef<K11Input, K11State, undefined> = {
  ...coreK11,
  lessonCode: 'K11',
  View: K11View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
