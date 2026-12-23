import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE11, type E11Input, type E11State } from './trace';
import { E11View } from './View';

export const lineNotes: Record<string, string> = {
  mot: 'Đoạn một ký tự: vừa là xâu con đối xứng, vừa cho dãy con đối xứng dài 1.',
  'xau-con': 'Xâu con s[l..r] đối xứng khi hai đầu bằng nhau và phần giữa s[l+1..r−1] đối xứng (phần giữa rỗng hoặc một ký tự thì hiển nhiên). Ô phần giữa nằm ở hàng dưới, đã tính.',
  khop: 'Hai đầu bằng nhau: luôn có lợi khi lấy chúng làm cặp ngoài cùng, rồi lấy dãy con tốt nhất của phần giữa.',
  bo: 'Hai đầu khác nhau: chúng không thể cùng là cặp ngoài cùng, nên bỏ một đầu và lấy kết quả tốt hơn.',
  'in-kq': 'In xâu con dài nhất đã ghi lại và f[0][n−1].',
};

export const sim: SimDef<E11Input, E11State, undefined> = {
  ...coreE11,
  lessonCode: 'E11',
  View: E11View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
