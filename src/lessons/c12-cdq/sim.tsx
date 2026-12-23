import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC12, type C12Input, type C12State } from './trace';
import { C12View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Một điểm: không có cặp i < j nào bên trong.',
  chia: 'Giải xong hai nửa: các cặp nằm hẳn trong một nửa đã được đếm, và mỗi nửa đã sắp theo a.',
  'cap-nhat': 'Nửa trái cập nhật: điểm có a ≤ a[j] được đưa vào cây Fenwick ở vị trí b. Vì nửa trái sắp theo a, con trỏ i chỉ tiến.',
  hoi: 'Nửa phải hỏi: số điểm trong cây có b ≤ b[j]. Chúng thỏa cả i < j (ở nửa trái), a ≤ a[j], b ≤ b[j].',
  xoa: 'Rút lại đúng những gì đã thêm, O(k log n), thay vì xóa cả cây O(n).',
  tron: 'Trộn hai nửa theo a như sắp xếp trộn. Khi a bằng nhau nửa trái đứng trước, để ở tầng trên điểm trái được đưa vào trước khi điểm phải hỏi.',
  'in-kq': 'In đáp án theo thứ tự ban đầu.',
};

export const sim: SimDef<C12Input, C12State, undefined> = {
  ...coreC12,
  lessonCode: 'C12',
  View: C12View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
