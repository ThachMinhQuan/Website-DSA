import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE5, type E5Input, type E5State } from './trace';
import { E5View } from './View';

export const lineNotes: Record<string, string> = {
  khop: 'Hai ký tự cuối giống nhau: chắc chắn có một LCS dùng ký tự này cho cả hai, phần còn lại là LCS của hai tiền tố ngắn hơn.',
  'khong-khop': 'Hai ký tự cuối khác nhau: ít nhất một ký tự không dùng được. Bỏ ký tự cuối của s (ô trên) hoặc của t (ô trái), lấy cái tốt hơn.',
  'truy-vet': 'Đi ngược từ ô (n, m): ô khớp thì lấy ký tự và đi chéo, không thì đi về ô có dp lớn hơn.',
  'in-kq': 'Ký tự lấy được theo thứ tự ngược, đảo lại rồi in.',
};

export const sim: SimDef<E5Input, E5State, undefined> = {
  ...coreE5,
  lessonCode: 'E5',
  View: E5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
