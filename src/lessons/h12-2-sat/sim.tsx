import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH12, type H12Input, type H12State } from './trace';
import { H12View } from './View';

export const lineNotes: Record<string, string> = {
  canh: 'Mệnh đề a ∨ b: nếu a sai thì b phải đúng (¬a → b), nếu b sai thì a phải đúng (¬b → a).',
  goc: 'Literal chưa thăm: bắt đầu DFS của Tarjan, num = low = thứ tự thăm.',
  cay: 'Cạnh tới literal chưa thăm: đi xuống, đẩy vào cả ngăn xếp DFS và stk.',
  nguoc: 'Cạnh tới literal còn trong stk: cùng nhóm đang dựng, low[u] lấy min với num[v].',
  'cap-nhat': 'Con hết cạnh: cha lấy min low.',
  tach: 'low = num: lấy khỏi stk mọi literal tới u, chúng là một thành phần liên thông mạnh.',
  'mau-thuan': 'x và ¬x cùng thành phần: x kéo theo ¬x và ¬x kéo theo x, không chọn được.',
  gan: 'Chọn literal có số thành phần nhỏ hơn (nằm sau trong thứ tự tô pô) là đúng.',
  in: 'In YES và cách chọn ca của từng đội.',
};

export const sim: SimDef<H12Input, H12State, undefined> = {
  ...coreH12,
  lessonCode: 'H12',
  View: H12View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
