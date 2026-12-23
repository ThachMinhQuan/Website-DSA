import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H15',
  slug: 'h15-edmonds-karp',
  title: 'Luồng cực đại: Ford-Fulkerson, Edmonds-Karp',
  level: 3,
  time: 'O(n · m²)',
  space: 'O(n + m)',
  prereq: ['G3'],
  problemFile: 'TIEPNUOC',
  examples: [
    { input: '6 9\n1 2 10\n1 3 8\n2 3 2\n2 4 5\n3 5 10\n4 3 7\n4 6 7\n5 4 3\n5 6 6\n', output: '13\n' },
    { input: '6 7\n1 2 1\n1 4 1\n2 3 1\n2 5 1\n4 3 1\n3 6 1\n5 6 1\n', output: '2\n' },
  ],
  maxTest: 'n = 200, m = 2000: ba lớp 1 → A → B → n, giữa A và B dày ống: rất nhiều đường tăng',
};
