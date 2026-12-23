import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF20, type F20Input, type F20State } from './trace';
import { F20View } from './View';

export const lineNotes: Record<string, string> = {
  tao: 'Chưa có nhánh mang bit này: tạo nút mới.',
  xuong: 'Đi xuống theo bit của số đang thêm.',
  rong: 'Kho chưa có số nào: không có y để XOR, in -1.',
  nguoc: 'Có nhánh bit ngược với x: đi theo, bit này của XOR bằng 1.',
  cung: 'Không có nhánh ngược: buộc đi nhánh cùng bit, bit này của XOR bằng 0.',
  hoi: 'Đi hết 30 bit: res chính là x XOR (số ở lá vừa tới), và là lớn nhất.',
};

export const sim: SimDef<F20Input, F20State, undefined> = {
  ...coreF20,
  lessonCode: 'F20',
  View: F20View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
