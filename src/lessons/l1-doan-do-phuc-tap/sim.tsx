import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreL1, type L1Input, type L1State } from './trace';
import { L1View } from './View';

export const lineNotes: Record<string, string> = {
  'ngan-sach': 'Quy ước khoảng 10^8 phép tính đơn giản mỗi giây. T giây cho ngân sách B = T·10^8.',
  thu: 'Thử từ lớp nặng nhất xuống. Kiểm tra x·k ≤ B bằng x ≤ B / k để không tràn số khi n tới 10^18.',
  chon: 'Lớp đầu tiên không vượt B là thuật toán chậm nhất (thường dễ viết nhất) vẫn kịp giờ.',
  in: 'Mỗi truy vấn in đúng một dòng.',
};

export const sim: SimDef<L1Input, L1State, undefined> = {
  ...coreL1,
  lessonCode: 'L1',
  View: L1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
