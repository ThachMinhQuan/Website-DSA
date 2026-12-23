import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB7, type B7Input, type B7State } from './trace';
import { B7View } from './View';

export const lineNotes: Record<string, string> = {
  'dem-khuc': 'Hàm kiểm tra: với L cố định, đếm khúc là việc dễ, O(n). Khó là chọn L; việc đó để tìm nhị phân lo.',
  vong: 'Bất biến: mọi L < lo đã biết là đạt, mọi L > hi đã biết là không đạt. Dừng khi khoảng chưa biết rỗng.',
  giua: 'lo + (hi − lo)/2 tránh tràn khi lo + hi vượt giới hạn kiểu số (ở đây hi ≤ 10^9 nên an toàn, nhưng nên giữ thói quen).',
  'kiem-tra': 'Đơn điệu: L tăng thì số khúc không tăng. Nhờ vậy một lần kiểm tra loại được nửa khoảng.',
  dat: 'mid đạt: ghi nhận, và đáp án tốt hơn (nếu có) nằm bên phải.',
  'khong-dat': 'mid không đạt: mọi L lớn hơn cũng không đạt.',
  'in-kq': 'Nếu ngay L = 1 cũng không đủ thì ans giữ giá trị 0.',
};

export const sim: SimDef<B7Input, B7State, undefined> = {
  ...coreB7,
  lessonCode: 'B7',
  View: B7View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
