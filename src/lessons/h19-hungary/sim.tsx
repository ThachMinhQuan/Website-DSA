import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH19, type H19Input, type H19State } from './trace';
import { H19View } from './View';

export const lineNotes: Record<string, string> = {
  hang: 'Thêm thợ i: gắn tạm vào cột ảo 0, cây đường luân phiên bắt đầu từ thợ i.',
  xet: 'Từ thợ i0 vừa vào cây, cập nhật minv[j] = chi phí rút gọn nhỏ nhất để kéo việc j vào cây; way[j] nhớ cột đi trước.',
  the: 'Đổi thế vị: thợ trong cây +delta, cột trong cây −delta, cột ngoài cây giảm minv. Mọi rút gọn vẫn ≥ 0, có thêm cạnh chặt.',
  'mo-rong': 'Việc j1 (vừa thành cạnh chặt) vào cây. Còn trống thì dừng; có người giữ thì mở rộng sang người đó.',
  dao: 'Lần ngược theo way, mỗi việc trên đường chuyển cho thợ đứng trước nó: thêm một cặp.',
  in: 'Tổng nhỏ nhất là −v[0]; in việc của từng thợ.',
};

export const sim: SimDef<H19Input, H19State, undefined> = {
  ...coreH19,
  lessonCode: 'H19',
  View: H19View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
