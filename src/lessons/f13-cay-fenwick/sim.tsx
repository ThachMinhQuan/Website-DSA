import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF13, type F13Input, type F13State } from './trace';
import { F13View } from './View';

export const lineNotes: Record<string, string> = {
  dung: 'Đi i từ 1 lên: bit[i] đã đủ tổng của đoạn mình, đẩy sang ô cha i + lowbit(i) (đoạn của cha chứa đoạn của i).',
  cong: 'Các ô có đoạn chứa vị trí u là u, u + lowbit(u), ... Mỗi bước lowbit ít nhất gấp đôi: O(log n) ô.',
  tong: 'Tổng 1..i ghép từ các đoạn nối nhau: (i − lowbit(i), i], rồi tiếp từ i − lowbit(i). Mỗi bước tắt một bit 1.',
  hoi: 'Tổng đoạn [l, r] = prefix(r) − prefix(l − 1), như mảng cộng dồn.',
};

export const sim: SimDef<F13Input, F13State, undefined> = {
  ...coreF13,
  lessonCode: 'F13',
  View: F13View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
