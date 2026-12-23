import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH8, type H8Input, type H8State } from './trace';
import { H8View } from './View';

export const lineNotes: Record<string, string> = {
  sx: 'Sắp đỉnh khoá theo tin (thứ tự DFS).',
  lca: 'Mọi chỗ rẽ nhánh giữa các đỉnh khoá đều là LCA của một cặp kề nhau theo tin: thêm k − 1 LCA đó.',
  cha: 'Sau khi sắp lại theo tin, cha trên cây ảo của mỗi đỉnh là LCA của nó với đỉnh đứng liền trước.',
  dem: 'Cạnh ảo có c đỉnh khoá phía dưới: c · (k − c) cặp đi qua nó, mỗi cặp cộng độ dài cạnh.',
  in: 'In tổng; dọn các mảng chỉ trên đỉnh của cây ảo để câu sau dùng lại, tốn O(k).',
};

export const sim: SimDef<H8Input, H8State, undefined> = {
  ...coreH8,
  lessonCode: 'H8',
  View: H8View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
