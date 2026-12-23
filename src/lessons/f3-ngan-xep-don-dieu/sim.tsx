import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF3, type F3Input, type F3State } from './trace';
import { F3View } from './View';

export const lineNotes: Record<string, string> = {
  lay: 'Cột đỉnh bị chặn bên phải bởi cột i (thấp hơn hoặc bằng) và bên trái bởi cột ngay dưới nó trong ngăn xếp (thấp hơn). Đó là hình chữ nhật rộng nhất cao bằng cột đỉnh.',
  day: 'Sau khi lấy ra, mọi cột trong ngăn xếp đều thấp hơn h[i]: đẩy i vào, ngăn xếp vẫn tăng dần.',
  'in-kq': 'Mỗi cột từng được lấy ra đúng một lần, nên mọi chiều cao "ứng viên" đều đã được thử.',
};

export const sim: SimDef<F3Input, F3State, undefined> = {
  ...coreF3,
  lessonCode: 'F3',
  View: F3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
