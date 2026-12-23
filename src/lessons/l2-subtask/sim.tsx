import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreL2, type L2Input, type L2State } from './trace';
import { L2View } from './View';

export const lineNotes: Record<string, string> = {
  'phan-loai': 'Đọc dữ liệu rồi chọn cách: n nhỏ thì vét cạn chắc chắn đúng; giá trị nhỏ không âm thì mảng đếm; còn lại dùng cách tổng quát.',
  cach1: 'Xét mọi cặp i < j: dễ viết, gần như không thể sai, nhưng O(n²) chỉ kịp khi n ≤ vài nghìn.',
  cach2: 'Duyệt từ trái sang, cnt[v] là số lần đã gặp v. Phần tử x ghép được với mọi S − x đứng trước nó.',
  cach3: 'Mảng đã sắp: tổng nhỏ thì tăng l, lớn thì giảm r. Bằng S thì nhân số lượng hai nhóm giá trị bằng nhau.',
  in: 'In số cặp, cần long long vì có thể tới khoảng 2·10^10.',
};

export const sim: SimDef<L2Input, L2State, undefined> = {
  ...coreL2,
  lessonCode: 'L2',
  View: L2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
