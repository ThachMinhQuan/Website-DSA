import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC1, type C1Input, type C1State } from './trace';
import { C1View } from './View';

export const lineNotes: Record<string, string> = {
  'gt-co-so': 'Điểm dừng: không có nó, hàm gọi mãi tới khi tràn ngăn xếp.',
  'gt-goi': 'Bài toán cỡ n quy về cỡ n − 1. Mỗi lời gọi chờ lời gọi con trả về rồi mới nhân.',
  'fib-co-so': 'fib(0) = 0, fib(1) = 1: hai điểm dừng.',
  'fib-nho': 'Đã tính fib(n) thì trả ngay giá trị đã lưu: mỗi n chỉ tính một lần.',
  'fib-goi': 'Hai lời gọi con. Không nhớ thì cây gọi phình ra cỡ 1,6^n nút; có nhớ chỉ còn khoảng 2n.',
  'in-kq': 'Số lời gọi của fib thường thỏa C(n) = 1 + C(n−1) + C(n−2), bằng 2·F(n+1) − 1.',
};

export const sim: SimDef<C1Input, C1State, undefined> = {
  ...coreC1,
  lessonCode: 'C1',
  View: C1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
