import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK2, type K2Input, type K2State } from './trace';
import { K2View } from './View';

export const lineNotes: Record<string, string> = {
  vec: 'u: hướng đang đi (từ đỉnh trước tới đỉnh này). v: hướng sắp đi (từ đỉnh này tới đỉnh sau).',
  cross: 'Tích có hướng u×v: một phép so sánh dấu thay cho mọi phép tính góc.',
  huong: 'Dương: v bên trái u, rẽ trái. Âm: rẽ phải.',
  thang: 'u×v = 0: ba điểm thẳng hàng. u·v > 0 cùng chiều (đi thẳng), u·v < 0 ngược chiều (quay đầu). u·v không thể bằng 0 vì u, v khác 0 và cùng phương.',
  in: 'In số lần rẽ trái, rẽ phải và xâu hướng.',
};

export const sim: SimDef<K2Input, K2State, undefined> = {
  ...coreK2,
  lessonCode: 'K2',
  View: K2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
