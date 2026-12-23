import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI2, type I2Input, type I2State } from './trace';
import { I2View } from './View';

export const lineNotes: Record<string, string> = {
  dat: 'Đặt mẫu ở vị trí i: P[0] thẳng hàng với T[i]. Chỉ xét i + m ≤ n để mẫu không thò ra ngoài chuỗi.',
  so: 'So từ trái sang: còn khớp thì tăng j. Gặp ký tự lệch đầu tiên là dừng ngay, không so phần còn lại.',
  khop: 'j chạy hết m ký tự nghĩa là T[i..i+m−1] = P: ghi vị trí i + 1 (đánh số từ 1).',
  in: 'In số lần xuất hiện; có ít nhất một lần thì in thêm dòng vị trí, tăng dần.',
};

export const sim: SimDef<I2Input, I2State, undefined> = {
  ...coreI2,
  lessonCode: 'I2',
  View: I2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
