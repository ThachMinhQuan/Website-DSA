import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE20, type E20Input, type E20State } from './trace';
import { E20View } from './View';

export const lineNotes: Record<string, string> = {
  'nghich-dao': 'Phép chia trong modulo: chia cho k là nhân với k^(MOD − 2) (định lý Fermat nhỏ, MOD nguyên tố), tính bằng lũy thừa nhanh.',
  'cua-so': 'Tổng của k ô E[s+1..s+k] là cửa sổ trượt: dời sang trái một ô thì thêm một ô mới, bỏ một ô cũ, O(1) thay vì O(k).',
  'ky-vong': 'Tung một lần (đếm 1), rồi ở mỗi tổng s + d với xác suất 1/k, còn trung bình E[s + d] lần nữa.',
  'in-kq': 'E[0]: bắt đầu từ tổng 0.',
};

export const sim: SimDef<E20Input, E20State, undefined> = {
  ...coreE20,
  lessonCode: 'E20',
  View: E20View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
