import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC9, type C9Input, type C9State } from './trace';
import { C9View } from './View';

export const lineNotes: Record<string, string> = {
  've-dau': 'Đã thăm đủ n thành phố: cộng cạnh quay về thành phố 1 để được một hành trình hoàn chỉnh.',
  'cap-nhat': 'Kết quả tốt nhất càng nhỏ sớm thì càng nhiều nhánh bị cắt về sau.',
  cat: 'Cận dưới: mọi hành trình hoàn chỉnh từ nút này tốn ít nhất chừng đó. Không nhỏ hơn kết quả đã có thì bỏ cả cây con.',
  di: 'Đi tiếp tới một thành phố chưa thăm. restMin trừ đi minOut[v] vì v không còn là thành phố chưa thăm.',
  'in-kq': 'In chi phí nhỏ nhất.',
};

export const sim: SimDef<C9Input, C9State, undefined> = {
  ...coreC9,
  lessonCode: 'C9',
  View: C9View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
