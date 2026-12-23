import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE17, type E17Input, type E17State } from './trace';
import { E17View } from './View';

export const lineNotes: Record<string, string> = {
  topo: 'Đỉnh ra khỏi hàng đợi khi mọi cạnh vào đã được xét, nên dist và cnt của nó không còn thay đổi.',
  'tot-hon': 'Đường qua u dài hơn mọi đường đã biết tới v: thay dist, và số đường dài nhất tới v bằng đúng số đường tới u.',
  bang: 'Đường qua u dài bằng: các đường cũ vẫn đạt, cộng thêm các đường đi qua u.',
  'xet-canh': 'Bỏ cạnh u → v khỏi bậc vào của v. Bậc vào về 0 thì v sẵn sàng.',
  'in-kq': 'In dist[n] và cnt[n], hoặc −1 nếu không có đường.',
};

export const sim: SimDef<E17Input, E17State, undefined> = {
  ...coreE17,
  lessonCode: 'E17',
  View: E17View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
