import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA19, type A19Input, type A19State } from './trace';
import { A19View } from './View';

export const lineNotes: Record<string, string> = {
  'g-dinh': 'Tính g[x] theo x tăng dần: mọi nước đi đều làm đống nhỏ đi, nên các ô cần dùng đã có sẵn.',
  'g-ke': 'Đánh dấu Grundy của mọi trạng thái x − s đi tới được. Dùng dấu "seen[v] == x" để khỏi xóa mảng ở mỗi x.',
  'g-mex': 'mex: số tự nhiên nhỏ nhất chưa được đánh dấu. Có tối đa k nước đi nên mex ≤ k, vòng while chạy không quá k + 1 lần.',
  'g-gan': 'g[x] = 0 là thế thua cho người phải đi; g[x] > 0 là thế thắng.',
  xor: 'Định lý Sprague-Grundy: Grundy của tổng nhiều trò chơi độc lập là XOR các Grundy thành phần. Với Nim thường, Grundy của đống a là chính a.',
  'in-kq': 'Người đi trước thắng khi và chỉ khi XOR khác 0.',
};

export const sim: SimDef<A19Input, A19State, undefined> = {
  ...coreA19,
  lessonCode: 'A19',
  View: A19View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
