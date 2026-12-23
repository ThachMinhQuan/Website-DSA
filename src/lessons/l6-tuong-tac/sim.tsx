import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreL6, type L6Input, type L6State } from './trace';
import { L6View } from './View';

export const lineNotes: Record<string, string> = {
  hoi: 'Gửi câu hỏi. Ở bài tương tác thật phải đẩy dữ liệu đi ngay (endl, fflush, flush=True), nếu không trình chấm chờ mãi và bài bị quá giờ.',
  'so-sanh': 'a_mid < a_mid+1: mid ở sườn đi lên, đỉnh ở bên phải.',
  'thu-hep': 'Ngược lại mid+1 ở sườn đi xuống, đỉnh là mid hoặc ở bên trái. Mỗi vòng đoạn còn một nửa.',
  'ket-luan': 'Khi lo = hi, in câu trả lời theo đúng định dạng "! p" rồi kết thúc. Không in thêm gì khác.',
};

export const sim: SimDef<L6Input, L6State, undefined> = {
  ...coreL6,
  lessonCode: 'L6',
  View: L6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
