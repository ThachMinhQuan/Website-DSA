import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE12, type E12Input, type E12State } from './trace';
import { E12View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Mới ở thành phố xuất phát, tập đã đi chỉ có nó, quãng đường 0.',
  chuyen: 'Tới j là bước cuối của đường đi tập mask. Ngay trước đó ta đã đi tập mask bỏ j và đứng ở một i nào đó; thử mọi i.',
  ve: 'Đã đi đủ n thành phố, đứng ở j: cộng đoạn về thành phố xuất phát và chọn j tốt nhất.',
  'truy-vet': 'Đi ngược: ở (mask, j), tìm i cho đúng giá trị dp[mask][j], ghi j rồi lùi về (mask bỏ j, i).',
  'in-kq': 'In độ dài và hành trình (đảo lại thứ tự đã truy vết).',
};

export const sim: SimDef<E12Input, E12State, undefined> = {
  ...coreE12,
  lessonCode: 'E12',
  View: E12View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
