import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI1, type I1Input, type I1State } from './trace';
import { I1View } from './View';

export const lineNotes: Record<string, string> = {
  dem: 'Đi hết một từ: j chạy tới dấu cách hoặc hết dòng, mỗi chữ cộng 1 vào ô đếm của nó (s[j] − \'a\' là số thứ tự chữ).',
  tach: 'Xong một từ [i, j): tăng số từ. Dấu cách thừa đã bị bỏ qua ở đầu vòng lặp.',
  'doi-xung': 'Hai con trỏ l (đầu từ) và r (cuối từ) tiến vào giữa; khác nhau một cặp là không đối xứng.',
  'tan-suat': 'Tìm ô đếm lớn nhất; chỉ đổi khi lớn hơn hẳn nên hoà thì giữ chữ nhỏ hơn.',
  in: 'In số từ, số từ đối xứng, chữ nhiều nhất và số lần.',
};

export const sim: SimDef<I1Input, I1State, undefined> = {
  ...coreI1,
  lessonCode: 'I1',
  View: I1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
