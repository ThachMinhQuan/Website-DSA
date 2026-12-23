import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G7',
  slug: 'g7-chu-trinh',
  title: 'Phát hiện và truy vết chu trình',
  level: 2,
  time: 'O(n + m log m)',
  space: 'O(n + m)',
  prereq: ['G2'],
  problemFile: 'BETAC',
  examples: [
    { input: '6 7\n1 2\n1 3\n2 4\n3 4\n4 5\n5 6\n6 4\n', output: 'YES\n3\n4 5 6\n' },
    { input: '5 6\n1 2\n1 3\n2 4\n3 4\n4 5\n3 5\n', output: 'NO\n' },
  ],
  maxTest: 'n = m = 2·10^5, không có vòng, có đường đi dài n đỉnh',
};
