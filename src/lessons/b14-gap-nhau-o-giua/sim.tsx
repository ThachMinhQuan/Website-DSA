import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB14, type B14Input, type B14State } from './trace';
import { B14View } from './View';

export const lineNotes: Record<string, string> = {
  sinh: 'Nhân đôi: các tổng cũ giữ nguyên (không lấy x) và thêm bản sao cộng x (có lấy x). Sau k phần tử có 2^k tổng.',
  'sap-xep': 'Sắp xếp để ghép bằng hai con trỏ (hoặc tìm nhị phân).',
  'lui-j': 'A[i] tăng dần nên ngưỡng S − A[i] giảm dần: j chỉ lùi, tổng cộng không quá |B| lần.',
  ghep: 'B[0..j−1] đều ≤ S − A[i]: ghép A[i] với mỗi tổng đó là một tập con hợp lệ của cả dãy.',
  'in-kq': 'O(2^(n/2) · n): sinh và sắp xếp hai danh sách 2^(n/2) phần tử.',
};

export const sim: SimDef<B14Input, B14State, undefined> = {
  ...coreB14,
  lessonCode: 'B14',
  View: B14View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
