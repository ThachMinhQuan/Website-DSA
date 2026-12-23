import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H14',
  slug: 'h14-hopcroft-karp',
  title: 'Hopcroft-Karp, định lý König',
  level: 4,
  time: 'O(m √(R + C))',
  space: 'O(R + C + m)',
  prereq: ['H13', 'G3'],
  problemFile: 'DONRAC',
  examples: [
    { input: '4 4 7\n1 1\n1 3\n2 1\n3 1\n4 1\n4 2\n4 4\n', output: '3\n2 1 4\n1 1\n' },
    { input: '4 3 5\n1 2\n2 2\n3 2\n4 2\n4 3\n', output: '2\n1 4\n1 2\n' },
  ],
  maxTest: 'R = C = 5·10^4, m = 10^5: nửa bậc thang (đường tăng dài), nửa ngẫu nhiên',
};
