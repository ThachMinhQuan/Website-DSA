import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE26, type E26Input, type E26State } from './trace';
import { E26View } from './View';

export const lineNotes: Record<string, string> = {
  dem: 'Ban đầu F[mask] chỉ đếm các phần tử bằng đúng mask.',
  cong: 'Lan bit b: mask có bit b bật cộng thêm F của mask tắt bit b. Sau B bước, mỗi tập con được cộng đúng một lần (theo đường tắt từng bit một, theo thứ tự bit tăng).',
  ghep: 'a_j AND a_i = 0 nghĩa là a_j chỉ dùng các bit a_i không dùng: a_j là tập con của phần bù.',
  'in-kq': 'Bỏ các cặp i = j (chỉ xảy ra khi a_i = 0) rồi chia 2 vì mỗi cặp được đếm hai lần.',
};

export const sim: SimDef<E26Input, E26State, undefined> = {
  ...coreE26,
  lessonCode: 'E26',
  View: E26View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
