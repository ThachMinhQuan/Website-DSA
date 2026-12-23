import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH17, SPEC, type H17Input, type H17State } from './trace';
import { H17View, presetPosH17 } from './View';

export const lineNotes: Record<string, string> = {
  bfs: 'Một pha Dinic (H16): BFS gán lớp trên đồ thị dư.',
  day: 'Đẩy theo một đường trong đồ thị phân lớp; mô phỏng gộp cả bước tìm đường vào đây.',
  het: 'Hết đường tăng: luồng cực đại bằng chi phí lát cắt nhỏ nhất.',
  phia: 'BFS trên đồ thị dư từ 1: những thành phố còn tới được là phía S của lát cắt.',
  cat: 'Tuyến đi từ S ra ngoài S: chắc chắn đã đầy; đóng nó. Tổng các tuyến này bằng luồng cực đại.',
  in: 'In chi phí và danh sách tuyến đóng theo thứ tự nhập.',
};

export const sim: SimDef<H17Input, H17State, GraphAux> = {
  ...coreH17,
  lessonCode: 'H17',
  View: H17View,
  Editor: makeGraphEditor<H17Input>(SPEC, presetPosH17),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
