import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K3',
  slug: 'k3-doan-thang-cat-nhau',
  title: 'Hai đoạn thẳng cắt nhau',
  level: 2,
  time: 'O(1) mỗi cặp',
  space: 'O(1)',
  prereq: ['K2'],
  problemFile: 'GIAOLO',
  examples: [
    { input: '4\n0 0 4 4 0 4 4 0\n0 0 2 2 2 2 5 0\n0 0 4 0 2 1 2 3\n0 0 4 0 2 0 2 3\n', output: 'CAT\nCHAM\nKHONG\nCHAM\n' },
    { input: '3\n0 0 4 0 2 0 6 0\n0 0 2 0 3 0 5 0\n0 0 2 0 2 0 5 0\n', output: 'CHONG\nKHONG\nCHAM\n' },
  ],
  maxTest: 'q = 10^5, toạ độ ±10^9; 20% cặp thẳng hàng, 15% chung đầu mút',
};
