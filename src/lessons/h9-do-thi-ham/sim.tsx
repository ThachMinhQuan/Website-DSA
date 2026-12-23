import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH9, type H9Input, type H9State } from './trace';
import { H9View } from './View';

export const lineNotes: Record<string, string> = {
  di: 'Đánh dấu x "đang trên đường", nhớ vị trí của nó, rồi đi theo cổng f(x).',
  vong: 'Dừng ở x đã thăm. Nếu x đang trên đường thì vừa đi hết một vòng: chu trình là đoạn từ x tới cuối đường.',
  'gan-vong': 'Mọi đỉnh trên chu trình ghé đúng các đỉnh của chu trình: đáp án bằng độ dài chu trình.',
  lui: 'Các đỉnh còn lại trên đường là đuôi: lùi từ cuối lên, ans[x] = ans[f(x)] + 1.',
  in: 'In đáp án của mọi đảo.',
};

export const sim: SimDef<H9Input, H9State, undefined> = {
  ...coreH9,
  lessonCode: 'H9',
  View: H9View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
