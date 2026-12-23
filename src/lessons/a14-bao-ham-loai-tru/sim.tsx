import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA14, type A14Input, type A14State } from './trace';
import { A14View } from './View';

export const lineNotes: Record<string, string> = {
  'vong-mask': 'Duyệt 2^k − 1 tập con khác rỗng bằng mặt nạ bit (bài A12). mask = 0 là tập rỗng, không xét.',
  chon: 'Bit i bật thì a_i thuộc tập S.',
  tran: 'So sánh l / g > N / a_i thay vì tính l / g · a_i > N: phép nhân có thể tràn long long, phép chia thì không.',
  bcnn: 'BCNN(l, a) = l / gcd(l, a) · a (bài A7). Chia trước rồi nhân.',
  dem: 'Số chia hết cho mọi số của S là bội của BCNN(S), có ⌊N / BCNN⌋ số như vậy.',
  cong: 'Tập lẻ phần tử: cộng.',
  tru: 'Tập chẵn phần tử: trừ.',
  'in-kq': 'Kết quả không âm và không vượt N.',
};

export const sim: SimDef<A14Input, A14State, undefined> = {
  ...coreA14,
  lessonCode: 'A14',
  View: A14View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
