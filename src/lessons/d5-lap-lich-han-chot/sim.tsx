import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreD5, type D5Input, type D5State } from './trace';
import { D5View } from './View';

export const lineNotes: Record<string, string> = {
  'sap-xep': 'Theo hạn tăng dần: khi xét việc có hạn d, mọi việc đã chọn đều có hạn ≤ d.',
  chon: 'Luôn tạm nhận việc mới; nếu thừa thì dòng sau sẽ sửa lại.',
  'bo-kem': 'Trước hạn d chỉ làm được d việc. Thừa một việc thì bỏ việc thưởng ít nhất (đỉnh heap), có thể chính là việc vừa thêm.',
  'in-kq': 'Các việc còn lại trong heap làm kịp hạn nếu xếp theo hạn tăng dần; cộng thưởng của chúng.',
};

export const sim: SimDef<D5Input, D5State, undefined> = {
  ...coreD5,
  lessonCode: 'D5',
  View: D5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
