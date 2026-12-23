import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI5, type I5Input, type I5State } from './trace';
import { I5View } from './View';

export const lineNotes: Record<string, string> = {
  'dung-lai': 'i trong hộp [l, r): s[i..r−1] là bản sao của s[i−l..r−l−1], nên z[i] ít nhất bằng z[i−l], nhưng không vượt quá r − i (ngoài hộp chưa biết gì).',
  'mo-rong': 'So tiếp từ độ dài đã biết. Mỗi lần khớp ở đây đều đi qua r cũ, nên tổng số lần khớp trong cả thuật toán ≤ n.',
  hop: 'Đoạn khớp mới kéo dài qua r: dời hộp sang [i, i + z[i]) để các i sau chép được nhiều hơn.',
  in: 'In mảng z và tổng z[1..n−1] (long long).',
};

export const sim: SimDef<I5Input, I5State, undefined> = {
  ...coreI5,
  lessonCode: 'I5',
  View: I5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
