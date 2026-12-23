import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA13, type A13Input, type A13State } from './trace';
import { A13View } from './View';

export const lineNotes: Record<string, string> = {
  'p-hang': 'Hàng i chỉ cần hàng i − 1: nếu chỉ hỏi một hàng có thể giữ hai hàng, bộ nhớ O(N).',
  'p-bien': 'C[i][0] = C[i][i] = 1 là điểm dừng của công thức truy hồi.',
  'p-cot': 'Các ô trong 1..i − 1.',
  'p-cong': 'Chỉ có phép cộng nên dùng được với mọi modulo, kể cả modulo không nguyên tố.',
  'f-gt': 'Nhân dồn và lấy dư ngay: fact[i − 1] < p và i ≤ 10^6 nên tích < 10^15, vừa long long.',
  'f-nd': 'p nguyên tố và i! không chia hết cho p (vì N < p): theo Fermat nhỏ, nghịch đảo là (i!)^(p−2).',
  'f-lui': 'Lùi từ N về 0: 1/(i − 1)! = i / i!. Chỉ một phép lũy thừa cho cả bảng.',
  'f-a': 'A(n, k) = n! / (n − k)!: số cách xếp k phần tử có thứ tự.',
  'f-c': 'Lấy dư sau mỗi phép nhân: tích ba số < p sẽ tràn long long.',
  main: 'Đọc hết truy vấn trước để chỉ chuẩn bị đến n lớn nhất.',
};

export const sim: SimDef<A13Input, A13State, undefined> = {
  ...coreA13,
  lessonCode: 'A13',
  View: A13View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
