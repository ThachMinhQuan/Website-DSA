import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F1',
  slug: 'f1-mang-dong-danh-sach-lien-ket',
  title: 'Mảng động, danh sách liên kết',
  level: 1,
  time: 'O(n + q)',
  space: 'O(n)',
  prereq: [],
  problemFile: 'XEPHANG',
  examples: [
    { input: '5 3\n1 2 5\n2 3\n1 5 1\n', output: '4\n2 5 1 4\n' },
    { input: '2 2\n2 1\n2 2\n', output: '0\n' },
  ],
  maxTest: 'n = q = 2·10^5',
};
