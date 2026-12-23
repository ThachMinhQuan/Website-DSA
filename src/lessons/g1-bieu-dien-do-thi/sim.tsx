import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG1, type G1Input, type G1State } from './trace';
import { G1View } from './View';

export const lineNotes: Record<string, string> = {
  them: 'Cạnh vô hướng được ghi ở cả hai đầu: v vào adj[u] và u vào adj[v].',
  xoa: 'Xoá cũng phải xoá ở cả hai đầu; set xoá theo giá trị trong O(log).',
  in: 'Bậc của u là số phần tử của adj[u]; set đã giữ các đỉnh kề theo thứ tự tăng.',
};

export const sim: SimDef<G1Input, G1State, undefined> = {
  ...coreG1,
  lessonCode: 'G1',
  View: G1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
