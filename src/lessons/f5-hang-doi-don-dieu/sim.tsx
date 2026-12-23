import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF5, type F5Input, type F5State } from './trace';
import { F5View } from './View';

export const lineNotes: Record<string, string> = {
  'bo-min': 'Phần tử cũ hơn mà ≥ a[i] không bao giờ là min nữa: mọi cửa sổ sau chứa nó cũng chứa a[i], nhỏ hơn hoặc bằng và sống lâu hơn.',
  'bo-max': 'Tương tự cho max: bỏ các phần tử cũ ≤ a[i].',
  'het-han': 'Cửa sổ trượt một ô nên mỗi lần chỉ có tối đa một chỉ số hết hạn ở mỗi deque, và nó nằm ở đầu (cũ nhất).',
  ghi: 'Đầu deque min là min cửa sổ, đầu deque max là max cửa sổ.',
  'in-kq': 'Dòng 1 là các min, dòng 2 là các max.',
};

export const sim: SimDef<F5Input, F5State, undefined> = {
  ...coreF5,
  lessonCode: 'F5',
  View: F5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
