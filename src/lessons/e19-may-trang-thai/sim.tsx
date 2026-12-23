import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE19, type E19Input, type E19State } from './trace';
import { E19View } from './View';

export const lineNotes: Record<string, string> = {
  mua: 'Có hai cạnh đi vào "giữ": giữ tiếp từ hôm qua, hoặc từ "rảnh" mua hôm nay (trừ giá).',
  ban: 'Chỉ một cạnh vào "vừa bán": hôm qua đang giữ, hôm nay bán (cộng giá).',
  nghi: 'Hai cạnh vào "rảnh": hôm qua đã rảnh, hoặc hôm qua vừa bán (hôm nay là ngày nghỉ bắt buộc). Không có cạnh từ "vừa bán" sang "giữ".',
  'in-kq': 'Cuối cùng còn giữ cổ phiếu không bao giờ có lợi, nên lấy max của "rảnh" và "vừa bán".',
};

export const sim: SimDef<E19Input, E19State, undefined> = {
  ...coreE19,
  lessonCode: 'E19',
  View: E19View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
