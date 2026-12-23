import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB8, type B8Input, type B8State } from './trace';
import { B8View } from './View';

export const lineNotes: Record<string, string> = {
  ham: 'Mỗi lần tính f tốn O(n). Tổng của các hàm lồi |x − p_i| (nhân hệ số dương) vẫn lồi.',
  vong: 'Dừng khi còn ít hơn 4 vị trí: m1, m2 lúc đó có thể trùng nhau hoặc trùng biên, chia ba không còn bớt được gì.',
  'chia-ba': 'Hai điểm chia khoảng thành ba phần gần bằng nhau. Mỗi vòng bỏ khoảng một phần ba.',
  'bo-phai': 'f(m1) ≤ f(m2): vì hàm lồi, từ m2 trở đi f ≥ f(m2) ≥ f(m1), nên bỏ [m2, hi] không mất giá trị nhỏ nhất.',
  'bo-trai': 'f(m1) > f(m2): đoạn [lo, m1] toàn giá trị ≥ f(m1) > f(m2), bỏ được.',
  'duyet-cuoi': 'Còn tối đa 3 vị trí: tính hết.',
  'in-kq': 'Khoảng 2·log_{3/2}(10^9) ≈ 104 lần tính f với tọa độ tới 10^9.',
};

export const sim: SimDef<B8Input, B8State, undefined> = {
  ...coreB8,
  lessonCode: 'B8',
  View: B8View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
