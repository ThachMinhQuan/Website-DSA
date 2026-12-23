import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI6, type I6Input, type I6State } from './trace';
import { I6View } from './View';

export const lineNotes: Record<string, string> = {
  guong: 'Tâm i trong hộp đối xứng [l, r]: soi qua tâm hộp được j = l + r − i. Quanh i giống quanh j trong phạm vi hộp, nên bán kính ít nhất min(p[j], r − i).',
  'mo-rong': 'So thêm từng cặp hai bên tâm, từ bán kính đã biết. Mỗi cặp khớp ở đây nằm ngoài r cũ.',
  hop: 'Đoạn đối xứng quanh i vượt r: dời hộp để các tâm sau chép được nhiều hơn.',
  in: 'In độ dài và vị trí (từ 1) của đoạn đối xứng dài nhất, rồi tổng số đoạn đối xứng. Mỗi tâm góp ⌊(p + 1)/2⌋ đoạn.',
};

export const sim: SimDef<I6Input, I6State, undefined> = {
  ...coreI6,
  lessonCode: 'I6',
  View: I6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
