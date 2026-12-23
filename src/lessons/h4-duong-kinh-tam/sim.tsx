import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH4, type H4Input, type H4State } from './trace';
import { H4View } from './View';

export const lineNotes: Record<string, string> = {
  xa1: 'BFS thăm theo khoảng cách tăng dần: đỉnh thăm cuối là đỉnh xa nhất. Đỉnh xa nhất từ bất kỳ đâu luôn là một đầu đường kính.',
  xa2: 'Từ một đầu đường kính, đỉnh xa nhất là đầu kia; dist[b] là đường kính.',
  duong: 'Lần theo par từ b về a để có đường kính.',
  tam: 'Tâm nằm ở giữa đường kính: D chẵn có một tâm, D lẻ có hai tâm kề nhau.',
  sz: 'Duyệt ngược thứ tự BFS: con luôn được xử lý trước cha, cộng cỡ cây con lên cha.',
  trong: 'Gỡ v: các mảnh là các cây con của v và phần phía trên (n − sz[v] đỉnh). Trọng tâm khi mảnh lớn nhất ≤ n/2.',
  in: 'In đường kính, các tâm, các trọng tâm (tăng dần).',
};

export const sim: SimDef<H4Input, H4State, undefined> = {
  ...coreH4,
  lessonCode: 'H4',
  View: H4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
