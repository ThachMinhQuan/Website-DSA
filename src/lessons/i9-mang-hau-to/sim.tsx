import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI9, type I9Input, type I9State } from './trace';
import { I9View } from './View';

export const lineNotes: Record<string, string> = {
  'sap-xep': 'Khoá của hậu tố i là (hạng k ký tự đầu, hạng k ký tự tiếp theo). Sắp theo cặp này chính là sắp theo 2k ký tự đầu.',
  hang: 'Đi theo thứ tự vừa sắp, cặp khác cặp trước thì hạng tăng. Hạng mới là hạng của 2k ký tự đầu; khi đủ n hạng khác nhau thì dừng.',
  lcp: 'Kasai: duyệt hậu tố theo vị trí trong xâu. LCP với hậu tố đứng trước chỉ giảm tối đa 1 so với lần trước, nên so tiếp từ h thay vì từ 0.',
  in: 'In mảng hậu tố (từ 1), số xâu con khác nhau n(n+1)/2 − tổng LCP, rồi mảng LCP.',
};

export const sim: SimDef<I9Input, I9State, undefined> = {
  ...coreI9,
  lessonCode: 'I9',
  View: I9View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
