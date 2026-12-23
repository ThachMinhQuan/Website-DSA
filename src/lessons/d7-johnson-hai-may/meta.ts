import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'D7',
  slug: 'd7-johnson-hai-may',
  title: 'Lập lịch hai máy (Johnson)',
  level: 2,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['D6'],
  problemFile: 'HAIMAY',
  examples: [
    { input: '5\n3 6\n5 2\n1 2\n6 6\n7 5\n', output: '24\n' },
    { input: '2\n4 1\n1 4\n', output: '6\n' },
  ],
  maxTest: 'n = 2·10^5',
};
