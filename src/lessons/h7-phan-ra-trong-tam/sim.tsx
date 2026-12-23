import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH7, type H7Input, type H7State } from './trace';
import { H7View } from './View';

export const lineNotes: Record<string, string> = {
  tam: 'Trọng tâm của thành phần: gỡ nó thì mọi mảnh ≤ một nửa. Nhờ vậy mỗi đỉnh chỉ qua O(log n) tầng.',
  dem: 'Đỉnh ở độ sâu d trong mảnh này ghép với các đỉnh ở độ sâu K − d trong các mảnh trước (hoặc chính trọng tâm khi d = K).',
  them: 'Chỉ thêm mảnh vào cnt sau khi đếm xong mảnh đó: hai đỉnh cùng mảnh không có đường đi qua trọng tâm.',
  go: 'Gỡ trọng tâm; mỗi mảnh còn lại là một thành phần mới, xử lý ở tầng sau.',
  in: 'In tổng số cặp.',
};

export const sim: SimDef<H7Input, H7State, undefined> = {
  ...coreH7,
  lessonCode: 'H7',
  View: H7View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
