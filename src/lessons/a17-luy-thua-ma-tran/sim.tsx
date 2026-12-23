import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA17, type A17Input, type A17State } from './trace';
import { A17View } from './View';

export const lineNotes: Record<string, string> = {
  'nhan-o': 'Mỗi ô tốn k phép nhân, cả ma trận k² ô: O(k³) một phép nhân ma trận. Mỗi tích < 10^18 nên lấy dư sau từng phép cộng là đủ.',
  'don-vi': 'Ma trận đơn vị I (1 trên đường chéo) đóng vai trò số 1.',
  vong: 'Giống hệt lũy thừa nhanh bài A9: duyệt các bit của số mũ từ thấp lên cao.',
  'nhan-res': 'Bit bằng 1: nhân base vào kết quả. Phép nhân ma trận không giao hoán, nhưng các lũy thừa của cùng T thì giao hoán với nhau.',
  'binh-phuong': 'base đi qua T, T², T⁴, T⁸, …',
  'dung-ma-tran': 'Hàng 0 tính giá trị mới, các hàng dưới dời giá trị cũ xuống: vector trạng thái tiến một bước.',
  'tra-loi': 'Nhân hàng 0 của T^(n−k+1) với vector trạng thái ban đầu (a[k−1], …, a[0]).',
};

export const sim: SimDef<A17Input, A17State, undefined> = {
  ...coreA17,
  lessonCode: 'A17',
  View: A17View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
