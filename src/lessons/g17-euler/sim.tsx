import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG17, LIMIT_M, LIMIT_N, SPEC, type G17Input, type G17State } from './trace';
import { G17View, presetPosG17 } from './View';

export const lineNotes: Record<string, string> = {
  bac: 'Đếm đỉnh bậc lẻ. Hơn 2 đỉnh lẻ thì không có đường Euler; có 2 thì phải xuất phát ở một trong hai.',
  goc: 'Ngăn xếp giữ hành trình đang đi; path sẽ nhận các đỉnh theo thứ tự ngược.',
  di: 'Còn phố chưa đi từ u: đi luôn, đánh dấu phố đã dùng.',
  lui: 'u hết phố: u là điểm cuối của phần còn lại, ghi vào path và lùi một bước.',
  thieu: 'Không đi hết m phố: có phố nằm ở phần không nối với điểm xuất phát.',
  in: 'Đảo path để được hành trình theo đúng chiều đi.',
};

export const sim: SimDef<G17Input, G17State, GraphAux> = {
  ...coreG17,
  lessonCode: 'G17',
  View: G17View,
  Editor: makeGraphEditor<G17Input>({ ...SPEC, editN: LIMIT_N, editM: LIMIT_M }, presetPosG17),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
