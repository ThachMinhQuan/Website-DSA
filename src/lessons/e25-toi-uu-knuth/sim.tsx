import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE25, type E25Input, type E25State } from './trace';
import { E25View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Khúc giữa hai điểm liền nhau không cần cắt: dp = 0. Đặt opt(i, i+1) = i + 1 để làm cận cho các đoạn dài 2.',
  thu: 'Thử cắt khúc (i, j) trước tiên tại điểm k, trong khoảng Knuth [opt(i, j−1), opt(i+1, j)].',
  ghi: 'Cộng chiều dài khúc (lần cắt đầu tiên luôn tốn đúng chừng đó), lưu opt.',
  'in-kq': 'Cả thanh là khúc (0, m+1).',
};

export const sim: SimDef<E25Input, E25State, undefined> = {
  ...coreE25,
  lessonCode: 'E25',
  View: E25View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
