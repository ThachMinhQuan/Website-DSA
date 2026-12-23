import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'L2',
  slug: 'l2-subtask',
  title: 'Lấy điểm từng phần (subtask)',
  level: 2,
  time: 'O(n log n)',
  space: 'O(n)',
  prereq: ['L1', 'B5', 'B11'],
  problemFile: 'GHEPDOI',
  examples: [
    { input: '8 7\n3 4 1 6 4 3 9 -2\n', output: '6\n' },
    { input: '6 10\n5 5 5 5 2 8\n', output: '7\n' },
  ],
  maxTest: 'n = 2·10^5, giá trị ±10^9 (chạy cách 3); 2000 giá trị khác nhau, mỗi giá trị đều có cặp, đáp án khoảng 10^7',
};
