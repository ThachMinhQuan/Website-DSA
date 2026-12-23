import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB15, type B15Input, type B15State } from './trace';
import { B15View } from './View';

export const lineNotes: Record<string, string> = {
  dung: 'Phần tử i thuộc khối i / B. Dựng mọi tổng khối: O(n).',
  gan: 'Chỉ khối chứa i bị ảnh hưởng: cộng phần chênh v − a[i] vào tổng khối. O(1).',
  'cung-khoi': 'l và r cùng khối: đoạn ngắn hơn B, cộng thẳng. O(√n).',
  'le-trai': 'Từ l tới hết khối của l: tối đa B − 1 phần tử.',
  khoi: 'Các khối nằm trọn giữa: mỗi khối một phép cộng, tối đa n / B khối.',
  'le-phai': 'Từ đầu khối của r tới r: tối đa B phần tử.',
  'in-kq': 'Mỗi lần hỏi O(B + n / B), nhỏ nhất khi B ≈ √n: O(√n).',
};

export const sim: SimDef<B15Input, B15State, undefined> = {
  ...coreB15,
  lessonCode: 'B15',
  View: B15View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
