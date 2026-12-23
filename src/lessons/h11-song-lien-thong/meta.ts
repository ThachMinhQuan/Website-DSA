import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H11',
  slug: 'h11-song-lien-thong',
  title: 'Thành phần song liên thông, cây khối khớp',
  level: 4,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G9'],
  problemFile: 'CUMBEN',
  examples: [
    { input: '8 8\n1 2\n2 3\n3 1\n3 4\n4 5\n5 6\n6 4\n4 7\n', output: '5 3\n1 1 2 3 1 1 1 1\n' },
    { input: '5 6\n1 2\n2 3\n3 4\n4 1\n1 3\n4 5\n', output: '2 4\n1 1 1 2 1\n' },
  ],
  maxTest: 'n = 10^5, m ≈ 10^5: chuỗi dài các vòng nhỏ nối đuôi nhau',
};
