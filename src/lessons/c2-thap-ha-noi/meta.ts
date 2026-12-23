import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C2',
  slug: 'c2-thap-ha-noi',
  title: 'Tháp Hà Nội',
  level: 1,
  time: 'O(2^n)',
  space: 'O(n)',
  prereq: ['C1'],
  problemFile: 'HANOI',
  examples: [
    { input: '3\n', output: '7\n1 3\n1 2\n3 2\n1 3\n2 1\n2 3\n1 3\n' },
    { input: '2\n', output: '3\n1 2\n1 3\n2 3\n' },
  ],
  maxTest: 'n = 18 (262 143 bước)',
};
