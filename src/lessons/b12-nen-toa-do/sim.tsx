import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB12, type B12Input, type B12State } from './trace';
import { B12View } from './View';

export const lineNotes: Record<string, string> = {
  gom: 'Gom mọi tọa độ sẽ dùng tới. Đoạn [l, r] được coi là nửa khoảng [l, r + 1) nên gom l và r + 1.',
  'sap-xep': 'Sắp xếp các mốc: O(n log n).',
  'khu-trung': 'unique dồn các giá trị khác nhau lên đầu (mảng phải đã sắp xếp), erase cắt phần thừa. Còn k ≤ 2n mốc.',
  'tra-chi-so': 'Tọa độ thật → chỉ số: tìm nhị phân lower_bound trong vals, O(log k).',
  'danh-dau': 'Mảng hiệu (bài B10) trên chỉ số thay vì trên trục thật.',
  'cong-don': 'Giữa hai mốc liên tiếp không có đầu đoạn nào, nên số phủ không đổi trên cả nửa khoảng [vals[t], vals[t + 1]).',
  'in-kq': 'Tổng O(n log n), bộ nhớ O(n), không phụ thuộc tọa độ lớn tới đâu.',
};

export const sim: SimDef<B12Input, B12State, undefined> = {
  ...coreB12,
  lessonCode: 'B12',
  View: B12View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
