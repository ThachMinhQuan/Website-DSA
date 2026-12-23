import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH3, type H3Input, type H3State } from './trace';
import { H3View } from './View';

export const lineNotes: Record<string, string> = {
  vao: 'Lần đầu tới v: ghi v vào dãy Euler, nhớ vị trí first[v].',
  quay: 'Đi hết một cây con thì quay về cha: ghi cha thêm một lần. Dãy dài đúng 2n − 1.',
  bang: 'Khối 2^k ô = hai khối 2^(k−1) ô liền nhau: lấy đỉnh nông hơn trong hai đáp án.',
  hoi: 'LCA nằm trong đoạn giữa lần gặp đầu của u và v, và là đỉnh nông nhất ở đó.',
  lay: 'Hai khối dài 2^k (k = ⌊log₂ độ dài⌋) phủ kín đoạn, chồng nhau cũng không sao vì lấy min: O(1).',
  in: 'Đi từ u lên LCA rồi xuống v: dist[u] + dist[v] − 2·dist[LCA].',
};

export const sim: SimDef<H3Input, H3State, undefined> = {
  ...coreH3,
  lessonCode: 'H3',
  View: H3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
