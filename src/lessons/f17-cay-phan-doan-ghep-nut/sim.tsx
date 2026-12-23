import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF17, type F17Input, type F17State } from './trace';
import { F17View } from './View';

export const lineNotes: Record<string, string> = {
  ghep: 'Đoạn tốt nhất: nằm gọn bên trái, gọn bên phải, hoặc vắt qua chỗ nối (hậu tố trái + tiền tố phải).',
  dung: 'Dựng từ các nút cao số xuống nút 1: khi tới nút k thì hai con 2k, 2k + 1 đã xong.',
  gan: 'Lá của ngày i là size + i − 1; một ngày đơn lẻ có cả bốn số bằng chính nó.',
  len: 'Chỉ các tổ tiên của lá bị đổi: đi lên k /= 2 và ghép lại.',
  'lay-trai': 'Biên trái là con phải của cha (chỉ số lẻ): cha phủ lố sang trái, nên lấy riêng nút này vào L rồi bước sang phải.',
  'lay-phai': 'Biên phải (mở) lẻ: nút ngay trước nó là con trái phủ lố sang phải của cha, lấy vào đầu R.',
  hoi: 'L nằm bên trái R: ghép theo đúng thứ tự, lấy số "tốt nhất".',
};

export const sim: SimDef<F17Input, F17State, undefined> = {
  ...coreF17,
  lessonCode: 'F17',
  View: F17View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
