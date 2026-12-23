import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK5, type K5Input, type K5State } from './trace';
import { K5View } from './View';

export const lineNotes: Record<string, string> = {
  canh: 'x_i·y_(i+1) − x_(i+1)·y_i = OPi × OP(i+1): hai lần diện tích có dấu của tam giác O·Pi·P(i+1). Cộng mọi cạnh, phần ngoài đa giác triệt tiêu.',
  bien: 'Đoạn từ (x1, y1) tới (x2, y2) chứa gcd(|dx|, |dy|) + 1 điểm nguyên kể cả hai đầu. Tính một đầu cho mỗi cạnh để không đếm trùng đỉnh.',
  'dien-tich': 'Tổng có dấu: dương nếu đỉnh đi ngược chiều kim đồng hồ, âm nếu cùng chiều. Lấy trị tuyệt đối được 2S, luôn là số nguyên.',
  pick: 'Pick: S = I + B/2 − 1 với đa giác đơn đỉnh nguyên. Biết S và B thì suy ra I mà không cần duyệt điểm.',
  in: 'S nguyên hoặc lẻ 0,5 (vì 2S nguyên). In bằng số nguyên, không qua double.',
};

export const sim: SimDef<K5Input, K5State, undefined> = {
  ...coreK5,
  lessonCode: 'K5',
  View: K5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
