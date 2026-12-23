import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F24',
  slug: 'f24-cay-phan-doan-dong',
  title: 'Cây phân đoạn cấp phát động, hai chiều *',
  level: 4,
  time: 'O(q log C), C = 10^9',
  space: 'O(q log C)',
  prereq: ['F15', 'F14'],
  problemFile: 'CAMBIEN',
  examples: [
    { input: '6\n1 1000000000 5\n1 7 3\n2 1 10\n1 500000000 -2\n2 8 1000000000\n2 1 1000000000\n', output: '3\n3\n6\n' },
    { input: '3\n1 2 9\n2 5 8\n2 3 8\n', output: '0\n0\n' },
  ],
  maxTest: 'q = 5·10^4, toạ độ ngẫu nhiên tới 10^9',
};
