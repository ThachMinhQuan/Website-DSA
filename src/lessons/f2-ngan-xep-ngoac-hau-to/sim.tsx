import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF2, type F2Input, type F2State } from './trace';
import { F2View } from './View';

export const lineNotes: Record<string, string> = {
  mo: 'Ngoặc mở chưa biết sẽ đóng ở đâu: cất lên đỉnh ngăn xếp.',
  loi: 'Ngoặc đóng phải đóng ngoặc mở GẦN NHẤT chưa đóng, tức đỉnh ngăn xếp. Rỗng hoặc khác loại là sai ngay tại đây.',
  khop: 'Khớp: ngoặc mở ở đỉnh đã được đóng, lấy ra. Ngoặc mở bên dưới lộ ra làm đỉnh mới.',
  het: 'Còn ngoặc mở chưa đóng: thiếu ngoặc đóng ở cuối.',
  'in-kq': 'Mọi ngoặc mở đều đã được đóng đúng loại, đúng thứ tự.',
};

export const sim: SimDef<F2Input, F2State, undefined> = {
  ...coreF2,
  lessonCode: 'F2',
  View: F2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
