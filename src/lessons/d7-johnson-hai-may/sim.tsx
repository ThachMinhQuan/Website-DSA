import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreD7, type D7Input, type D7State } from './trace';
import { D7View } from './View';

export const lineNotes: Record<string, string> = {
  'chia-nhom': 'Việc a ≤ b (máy 2 lâu hơn) nên làm sớm để máy 2 có việc ngay; việc a > b để cuối.',
  'sap-xep': 'Nhóm đầu: a tăng dần, để máy 2 bắt đầu sớm. Nhóm sau: b giảm dần, để máy 2 kết thúc nhanh.',
  'may-1': 'Máy 1 không bao giờ phải chờ: các việc nối nhau liền.',
  'may-2': 'Máy 2 bắt đầu khi cả hai điều kiện xong: việc này đã qua máy 1 và việc trước đã rời máy 2.',
  'in-kq': 't2 sau việc cuối là thời điểm mọi việc xong (makespan).',
};

export const sim: SimDef<D7Input, D7State, undefined> = {
  ...coreD7,
  lessonCode: 'D7',
  View: D7View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
