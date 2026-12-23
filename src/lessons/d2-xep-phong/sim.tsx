import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreD2, type D2Input, type D2State } from './trace';
import { D2View } from './View';

export const lineNotes: Record<string, string> = {
  'sap-xep': 'Sắp theo giờ bắt đầu: xét cuộc họp theo thời gian như một đường quét.',
  'dung-lai': 'Chỉ cần xem phòng rảnh sớm nhất (đỉnh heap): nếu nó còn bận thì mọi phòng đều bận.',
  'dat-phong': 'Ghi giờ rảnh mới của phòng vừa dùng (hoặc phòng mới mở) vào heap.',
  'in-kq': 'Heap không bao giờ nhỏ đi: mỗi phần tử là một phòng đã mở.',
};

export const sim: SimDef<D2Input, D2State, undefined> = {
  ...coreD2,
  lessonCode: 'D2',
  View: D2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
