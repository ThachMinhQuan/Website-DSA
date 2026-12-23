import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E17',
  slug: 'e17-qhd-dag',
  title: 'Quy hoạch động trên đồ thị có hướng không chu trình',
  level: 2,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G8', 'E1'],
  problemFile: 'DAG',
  examples: [
    { input: '5 6\n1 2 2\n1 3 3\n2 4 3\n3 4 2\n4 5 1\n2 5 2\n', output: '6 2\n' },
    { input: '4 2\n1 2 3\n3 4 1\n', output: '-1\n' },
  ],
  maxTest: 'n = 2·10^5, m = 4·10^5',
};
