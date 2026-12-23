import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreK9, type K9Input, type K9State } from './trace';
import { K9View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Nhóm tối đa 3 điểm: xét mọi cặp rồi sắp theo y cho bước trộn ở trên.',
  chia: 'Đường thẳng đứng qua điểm giữa (theo x) chia đôi tập điểm. Giải mỗi nửa riêng.',
  tron: 'Trộn hai nửa đã sắp theo y (như merge sort) thay vì sắp lại: giữ tổng O(n log n).',
  dai: 'Cặp cắt ngang chỉ có thể tốt hơn best nếu cả hai ở trong dải |x − midx| < d và hiệu y < d. Mỗi điểm chỉ so với hằng số điểm trước nó.',
  in: 'In bình phương khoảng cách nhỏ nhất (số nguyên, không cần căn).',
};

export const sim: SimDef<K9Input, K9State, undefined> = {
  ...coreK9,
  lessonCode: 'K9',
  View: K9View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
