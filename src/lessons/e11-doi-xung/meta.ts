import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E11',
  slug: 'e11-doi-xung',
  title: 'Xâu con và dãy con đối xứng',
  level: 2,
  time: 'O(n^2)',
  space: 'O(n^2)',
  prereq: ['E10', 'E5'],
  problemFile: 'DOIXUNG',
  examples: [
    { input: 'babad\n', output: 'bab\n3\n' },
    { input: 'character\n', output: 'ara\n5\n' },
  ],
  maxTest: '|s| = 2000',
};
