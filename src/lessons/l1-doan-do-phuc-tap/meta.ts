import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'L1',
  slug: 'l1-doan-do-phuc-tap',
  title: 'Đọc ràng buộc để đoán độ phức tạp',
  level: 1,
  time: 'O(q)',
  space: 'O(1)',
  prereq: ['A1'],
  problemFile: 'KIPGIO',
  examples: [
    { input: '4\n12 1\n100000 1\n1000000000 2\n450 1\n', output: '2^n\nn*sqrt(n)\nsqrt(n)\nn^3\n' },
    { input: '3\n10000 1\n10001 1\n1 1\n', output: 'n^2\nn*sqrt(n)\nn!\n' },
  ],
  maxTest: 'q = 10^5; phần lớn n nằm sát ngưỡng của một lớp (n² ≈ B, n! ≈ B, ...), có cả n = 10^18',
};
