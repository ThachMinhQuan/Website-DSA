import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H12',
  slug: 'h12-2-sat',
  title: '2-SAT',
  level: 4,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G10'],
  problemFile: 'CHONCA',
  examples: [
    { input: '3 4\n1 2\n-1 3\n-2 -3\n2 3\n', output: 'YES\n1 0 1\n' },
    { input: '2 4\n1 2\n1 -2\n-1 2\n-1 -2\n', output: 'NO\n' },
  ],
  maxTest: 'n = 5·10^4, m = 10^5, có nghiệm (đồ thị kéo theo 10^5 đỉnh, 2·10^5 cạnh)',
};
