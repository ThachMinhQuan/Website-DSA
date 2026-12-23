import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI3, type I3Input, type I3State } from './trace';
import { I3View } from './View';

export const lineNotes: Record<string, string> = {
  'tien-to': 'Mã tiền tố: thêm một ký tự vào cuối = nhân mã cũ với B (dịch sang trái một "chữ số") rồi cộng mã ký tự mới, lấy dư cho M.',
  doan: 'Mã đoạn [l, r): h[r] chứa cả phần đầu h[l] đã bị nhân thêm B^(r−l); trừ phần đó đi là còn đúng mã của đoạn. Cộng M trước khi lấy dư để không âm.',
  so: 'Khác độ dài là khác nhau. Cùng độ dài thì so mã theo cả hai mô-đun; chỉ khi cả hai bằng nhau mới kết luận giống.',
  in: 'In YES hoặc NO cho từng câu hỏi.',
};

export const sim: SimDef<I3Input, I3State, undefined> = {
  ...coreI3,
  lessonCode: 'I3',
  View: I3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
