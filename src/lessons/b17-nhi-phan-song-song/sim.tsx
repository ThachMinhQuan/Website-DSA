import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB17, type B17Input, type B17State } from './trace';
import { B17View } from './View';

export const lineNotes: Record<string, string> = {
  'chia-giua': 'Mỗi cây còn khoảng mở được gom vào danh sách của ngày mid. Bước này thay cho "tính mid" trong tìm nhị phân thường.',
  'dat-lai': 'Mỗi vòng quét lại từ đầu nên đặt cấu trúc dữ liệu về rỗng.',
  tuoi: 'Áp dụng ngày t: cộng v vào đoạn [l, r] bằng hai lần cập nhật điểm trên Fenwick của mảng hiệu.',
  dat: 'Đủ nước ở ngày mid: đáp án ≤ mid, hi = mid.',
  'khong-dat': 'Chưa đủ ở ngày mid: đáp án > mid, lo = mid + 1.',
  'in-kq': 'lo = m + 1 nghĩa là không ngày nào đủ: in −1. Tổng ⌈log2(m+1)⌉ vòng, mỗi vòng O((n + m) log n).',
};

export const sim: SimDef<B17Input, B17State, undefined> = {
  ...coreB17,
  lessonCode: 'B17',
  View: B17View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
