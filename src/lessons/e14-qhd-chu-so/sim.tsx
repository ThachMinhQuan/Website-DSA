import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE14, type E14Input, type E14State } from './trace';
import { E14View } from './View';

export const lineNotes: Record<string, string> = {
  'tu-do': 'Tiền tố đã nhỏ hơn hẳn tiền tố của N thì chữ số tiếp theo không còn bị giới hạn: thử đủ 0..9.',
  'roi-chan': 'Tiền tố đang bằng đúng tiền tố của N chỉ được chọn chữ số ≤ chữ số của N. Chọn nhỏ hơn thì từ đây trở thành tự do.',
  'bam-chan': 'Chọn đúng chữ số của N: vẫn bám chặn trên. Chỉ có một tiền tố như vậy, nên chỉ cần nhớ số dư của nó.',
  dem: 'Hết chữ số: đếm các số tự do có dư 0, cộng chính N nếu tổng chữ số của nó chia hết cho K.',
  'in-kq': 'Số trong [A, B] = số trong [0, B] trừ số trong [0, A − 1].',
};

export const sim: SimDef<E14Input, E14State, undefined> = {
  ...coreE14,
  lessonCode: 'E14',
  View: E14View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
