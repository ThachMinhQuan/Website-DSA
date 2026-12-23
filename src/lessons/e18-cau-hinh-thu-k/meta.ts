import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E18',
  slug: 'e18-cau-hinh-thu-k',
  title: 'Đếm cấu hình, tìm cấu hình thứ k',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['E1'],
  problemFile: 'THUK',
  examples: [
    { input: '4 5\n', output: '8\n0101\n' },
    { input: '3 9\n', output: '5\n-1\n' },
  ],
  maxTest: 'n = 85, k ≈ 10^17',
};
