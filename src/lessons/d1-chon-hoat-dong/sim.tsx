import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreD1, type D1Input, type D1State } from './trace';
import { D1View } from './View';

export const lineNotes: Record<string, string> = {
  'sap-xep': 'Cặp {kết thúc, bắt đầu} nên sort theo giờ kết thúc. Đây là bước quyết định của cả thuật toán.',
  bo: 'Chỉ cần so với hoạt động vừa chọn: nó kết thúc muộn nhất trong các hoạt động đã chọn.',
  chon: 'Chọn hoạt động kết thúc sớm nhất còn lại: chừa nhiều thời gian nhất cho phần sau.',
  'in-kq': 'In số hoạt động đã chọn.',
};

export const sim: SimDef<D1Input, D1State, undefined> = {
  ...coreD1,
  lessonCode: 'D1',
  View: D1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
