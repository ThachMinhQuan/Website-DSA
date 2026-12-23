import type { SimDef } from '../../components/sim-types';
import { EMPTY_AUX, graphText, makeGraphEditor, type GraphAux } from '../_do-thi/kit';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreG14, LIMIT_M, LIMIT_N, SPEC, type G14Input, type G14State } from './trace';
import { G14View, presetPosG14 } from './View';

export const lineNotes: Record<string, string> = {
  'khoi-tao': 'Từ một điểm tới chính nó tốn 0.',
  canh: 'Bảng ban đầu: chỉ đi thẳng một cạnh. Có nhiều cạnh cùng cặp thì lấy cạnh rẻ nhất.',
  'trung-gian': 'Vòng ngoài cùng phải là k: sau mỗi k, bảng đúng cho các đường chỉ đi qua trung gian 1..k.',
  gian: 'Đi qua k rẻ hơn thì cập nhật. Bỏ qua khi d[i][k] hoặc d[k][j] là ∞.',
  'tra-loi': 'Bảng xong thì mỗi truy vấn chỉ là đọc một ô: O(1).',
};

const toText = (input: G14Input, n: number, edges: G14Input['edges']) => {
  const qs = input.queries.map(([u, v]) => `${Math.min(u, n)} ${Math.min(v, n)}`);
  return `${graphText(n, edges, [], true)}\n${qs.length}\n${qs.join('\n')}`;
};

export const sim: SimDef<G14Input, G14State, GraphAux> = {
  ...coreG14,
  lessonCode: 'G14',
  View: G14View,
  Editor: makeGraphEditor<G14Input>({ ...SPEC, editN: LIMIT_N, editM: LIMIT_M }, presetPosG14, toText),
  editorLabel: 'Sửa đồ thị bằng hình',
  initialAux: EMPTY_AUX,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
