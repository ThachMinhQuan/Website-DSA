import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA3, type A3Input, type A3State } from './trace';
import { A3View } from './View';

export const lineNotes: Record<string, string> = {
  chan: 'Xử lý số 2 riêng. Sau đó n lẻ nên mọi ước đều lẻ: chỉ thử d lẻ, nhanh gấp đôi.',
  vong: 'C++ viết d * d <= n thay cho d <= sqrt(n): không dùng số thực nên không lo sai số làm tròn, d * d tới 10^12 vẫn vừa long long. Python dùng math.isqrt(n), căn nguyên chính xác.',
  chia: 'Phép kiểm tra chính. Chạy nhiều nhất khoảng √n / 2 lần.',
  'tim-thay': 'Ước đầu tiên tìm thấy là ước nhỏ nhất (lớn hơn 1), và luôn là số nguyên tố.',
  'nguyen-to': 'Không có ước nào ≤ √n thì cũng không có ước nào trong (√n, n): n nguyên tố.',
  main: 'n nguyên tố khi và chỉ khi ước nhỏ nhất lớn hơn 1 chính là n.',
};

export const sim: SimDef<A3Input, A3State, undefined> = {
  ...coreA3,
  lessonCode: 'A3',
  View: A3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
