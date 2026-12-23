import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK8, type K8Input, type K8State } from './trace';
import { K8View } from './View';

export const lineNotes: Record<string, string> = {
  nua: 'Nửa trên [0°, 180°) đứng trước nửa dưới [180°, 360°). Trong mỗi nửa, hai hướng khác nhau luôn cách nhau dưới 180° nên tích có hướng so được.',
  'so-sanh': 'a × b > 0: b nằm bên trái a, tức góc của b lớn hơn: a bị quét trước. Phép so này chỉ đúng khi a, b cùng nửa.',
  gan: 'a × b = 0 và cùng nửa: cùng hướng. Gần gốc hơn bị quét trước; trùng hẳn thì theo chỉ số để thứ tự xác định duy nhất.',
  in: 'In chỉ số theo thứ tự đã sắp.',
};

export const sim: SimDef<K8Input, K8State, undefined> = {
  ...coreK8,
  lessonCode: 'K8',
  View: K8View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
