import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE1, type E1Input, type E1State } from './trace';
import { E1View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Điểm dừng / ô đầu tiên của bảng: ở bậc 0 có đúng một cách (không bước nào).',
  cong: 'Công thức truy hồi: bước cuối dài s thì trước đó ở bậc i − s. Ba cách tính (đệ quy, nhớ hóa, lập bảng) đều dùng đúng dòng này.',
  'in-kq': 'f[n] là đáp án. Lấy mod ở mỗi phép cộng để số không tràn.',
};

export const sim: SimDef<E1Input, E1State, undefined> = {
  ...coreE1,
  lessonCode: 'E1',
  View: E1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
