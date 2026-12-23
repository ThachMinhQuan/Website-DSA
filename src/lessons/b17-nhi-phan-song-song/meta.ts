import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B17',
  slug: 'b17-nhi-phan-song-song',
  title: 'Tìm kiếm nhị phân song song',
  level: 4,
  time: 'O((n + m) \\log m \\log n)',
  space: 'O(n + m)',
  prereq: ['B7', 'B10', 'F13'],
  problemFile: 'TUOICAY',
  examples: [
    { input: '5 4\n3 5 4 10 2\n1 3 2\n2 5 3\n1 1 4\n4 5 1\n', output: '3 2 2 -1 2\n' },
    { input: '1 3\n7\n1 1 5\n1 1 1\n1 1 1\n', output: '3\n' },
  ],
  maxTest: 'n = m = 10 000, lượng nước tới 10^9 mỗi ngày',
};
