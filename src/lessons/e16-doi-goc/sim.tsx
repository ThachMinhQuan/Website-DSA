import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE16, type E16Input, type E16State } from './trace';
import { E16View } from './View';

export const lineNotes: Record<string, string> = {
  len: 'Lượt lên (con trước cha): sz cộng dồn; mọi đỉnh trong cây con v cách p xa hơn cách v đúng 1, nên cộng sub[v] + sz[v].',
  goc: 'Với gốc 1, "cây con" chính là cả cây nên đáp án có ngay.',
  xuong: 'Lượt xuống (cha trước con): biết đáp án của p, dời gốc sang con v chỉ làm sz[v] đỉnh gần thêm 1 và n − sz[v] đỉnh xa thêm 1.',
  'in-kq': 'In đáp án của mọi đỉnh.',
};

export const sim: SimDef<E16Input, E16State, undefined> = {
  ...coreE16,
  lessonCode: 'E16',
  View: E16View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
