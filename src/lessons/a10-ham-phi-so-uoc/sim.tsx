import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA10, type A10Input, type A10State } from './trace';
import { A10View } from './View';

export const lineNotes: Record<string, string> = {
  'tim-uoc': 'Thử 2 rồi các số lẻ, dừng khi d·d > x. So sánh với x (phần còn lại, nhỏ dần) chứ không với n: dừng sớm hơn nhiều.',
  chia: 'Chia hết mức để lấy số mũ e. Sau đó x không còn ước d, nên mọi d tìm được tiếp theo đều nguyên tố.',
  'con-lai': 'Phần còn lại > 1 không có ước ≤ √x nên là số nguyên tố, và chỉ có tối đa một thừa số như thế.',
  'cong-thuc': 'phi bắt đầu từ n; cnt và sum bắt đầu từ 1 (phần tử trung hòa của phép nhân).',
  'f-phi': 'Chia trước rồi nhân để không tràn số: phi / p luôn nguyên vì p vẫn là ước của phi.',
  'f-dem': 'Số mũ của p trong một ước được chọn từ 0 đến e: e + 1 cách.',
  'f-tong': 'Tổng 1 + p + … + p^e. Python dùng công thức (p^(e+1) − 1)/(p − 1); C++ cộng dần để tránh tràn khi tính p^(e+1).',
  'in-kq': 'In ba số trên một dòng.',
};

export const sim: SimDef<A10Input, A10State, undefined> = {
  ...coreA10,
  lessonCode: 'A10',
  View: A10View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
