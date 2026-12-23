import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF6, type F6Input, type F6State } from './trace';
import { F6View } from './View';

export const lineNotes: Record<string, string> = {
  them: 'Ô cuối giữ cây luôn đầy đủ (lấp từ trái sang phải từng tầng).',
  'vun-len': 'Phần tử mới nhỏ hơn cha thì đổi chỗ, lặp lại tới gốc hoặc tới khi cha nhỏ hơn hoặc bằng.',
  rong: 'Không có gì để lấy hay xem.',
  xem: 'Gốc là nhỏ nhất: O(1).',
  lay: 'Lấy gốc ra; để cây vẫn đầy đủ, chuyển phần tử ở ô cuối lên gốc.',
  'chon-con': 'Chọn con nhỏ hơn: chỉ nó mới được làm cha của con còn lại.',
  'vun-xuong': 'Nếu lớn hơn con nhỏ hơn thì đổi chỗ và đi xuống tiếp.',
  'in-kq': 'Dòng cuối là số phần tử còn lại.',
};

export const sim: SimDef<F6Input, F6State, undefined> = {
  ...coreF6,
  lessonCode: 'F6',
  View: F6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
