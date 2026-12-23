import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF4, type F4Input, type F4State } from './trace';
import { F4View } from './View';

export const lineNotes: Record<string, string> = {
  day: 'Đủ K phần tử: không còn ô trống.',
  rong: 'sz = 0: không có gì để lấy.',
  'them-sau': 'Ô ngay sau phần tử cuối là (head + sz) mod K.',
  'them-truoc': 'Lùi head một ô (vòng về K − 1 nếu đang ở 0) rồi ghi vào.',
  'lay-truoc': 'Đọc ô head, rồi tiến head một ô. Không cần xoá giá trị cũ: ô đó coi như trống.',
  'lay-sau': 'Phần tử cuối ở ô (head + sz − 1) mod K; chỉ cần giảm sz.',
  'in-kq': 'Dòng cuối là số phần tử còn lại.',
};

export const sim: SimDef<F4Input, F4State, undefined> = {
  ...coreF4,
  lessonCode: 'F4',
  View: F4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
