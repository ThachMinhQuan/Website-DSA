import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK1, type K1Input, type K1State } from './trace';
import { K1View } from './View';

export const lineNotes: Record<string, string> = {
  vec: 'Vectơ AB = B − A: hiệu toạ độ điểm cuối trừ điểm đầu. Mọi phép tính sau chỉ dùng hai vectơ này.',
  dot: 'Tích vô hướng u·v = ux·vx + uy·vy = |u|·|v|·cos(góc). Mỗi tích tới 4·10^18: cần long long.',
  cross: 'Tích có hướng u×v = ux·vy − uy·vx = |u|·|v|·sin(góc có hướng). Trị tuyệt đối là diện tích hình bình hành.',
  goc: 'Dấu của u·v cho loại góc: dương nhọn, 0 vuông, âm tù. Không cần căn, không cần arccos, không sai số.',
  in: 'In ba giá trị của bộ đang xét.',
};

export const sim: SimDef<K1Input, K1State, undefined> = {
  ...coreK1,
  lessonCode: 'K1',
  View: K1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
