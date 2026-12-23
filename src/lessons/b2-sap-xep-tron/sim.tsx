import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB2, type B2Input, type B2State } from './trace';
import { B2View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Đoạn 0 hoặc 1 phần tử đã sắp sẵn: điểm dừng của đệ quy.',
  chia: 'Nghịch thế của cả đoạn = nghịch thế trong nửa trái + trong nửa phải + các cặp có một phần tử ở mỗi nửa (đếm khi trộn).',
  'lay-trai': 'Dùng ≤: bằng nhau thì lấy bên trái trước. Giữ sắp xếp ổn định và không đếm cặp bằng nhau.',
  'lay-phai': 'a[j] nhỏ hơn a[i], mà a[i..m) đã sắp tăng nên a[j] nhỏ hơn cả m − i phần tử đó: m − i nghịch thế.',
  'het-phai': 'Nửa phải đã hết: phần còn lại của nửa trái lớn hơn mọi phần tử đã lấy, chép nguyên.',
  'het-trai': 'Nửa trái đã hết: chép nốt nửa phải.',
  'chep-lai': 'Chép tmp về a để lời gọi cha thấy đoạn này đã sắp.',
  'in-kq': 'Số nghịch thế tới n(n − 1)/2 ≈ 2·10^10 khi n = 2·10^5: phải dùng long long.',
};

export const sim: SimDef<B2Input, B2State, undefined> = {
  ...coreB2,
  lessonCode: 'B2',
  View: B2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
