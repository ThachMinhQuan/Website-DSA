import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG4, type G4Input, type G4State } from './trace';
import { G4View } from './View';

export const lineNotes: Record<string, string> = {
  'vung-moi': 'Gặp ô đất chưa thuộc đảo nào: một đảo mới, bắt đầu loang từ đây.',
  lay: 'Lấy ô ở đầu hàng đợi và xét các ô hàng xóm (4 hoặc 8 ô).',
  loang: 'Hàng xóm là đất và chưa đánh dấu: cùng đảo, đánh dấu ngay khi đưa vào hàng đợi.',
  'dien-tich': 'Mỗi ô của đảo vào hàng đợi đúng một lần, nên số ô đã đưa vào chính là diện tích.',
  in: 'In kết quả cho cách nối 4 hướng rồi 8 hướng.',
};

export const sim: SimDef<G4Input, G4State, undefined> = {
  ...coreG4,
  lessonCode: 'G4',
  View: G4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
