import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG13, SPEC, type G13Input, type G13State } from './trace';
import { G13View, presetPosG13 } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Đỉnh xuất phát có khoảng cách 0; các đỉnh khác chưa tới được (∞).',
  gian: 'Giãn cạnh: đi tới v qua u rẻ hơn đường đang biết thì cập nhật dist[v].',
  'dung-som': 'Hết một vòng mà không cạnh nào giãn được: các vòng sau cũng vậy, dừng sớm.',
  'con-giam': 'Sau n − 1 vòng mà còn giãn được: phía trước v có chu trình âm, dist[v] giảm mãi.',
  lan: 'Mọi đỉnh đi tới được từ một đỉnh −∞ cũng −∞.',
  in: 'In −INF, INF (không tới được) hoặc khoảng cách.',
};

export const sim: SimDef<G13Input, G13State, GraphAux> = {
  ...coreG13,
  lessonCode: 'G13',
  View: G13View,
  Editor: makeGraphEditor<G13Input>({ ...SPEC, editN: 10, editM: 20 }, presetPosG13),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
