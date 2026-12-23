import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'L6',
  slug: 'l6-tuong-tac',
  title: 'Bài tương tác và bài nộp kết quả',
  level: 4,
  time: 'O(log n) câu hỏi',
  space: 'O(1)',
  prereq: ['B6', 'B8', 'L4'],
  problemFile: 'DINHNUI',
  examples: [
    { input: '9\n2 5 8 13 21 17 9 4 1\n', output: '? 5\n? 6\n? 3\n? 4\n? 4\n? 5\n! 5\n' },
    { input: '4\n9 7 4 2\n', output: '? 2\n? 3\n? 1\n? 2\n! 1\n' },
  ],
  maxTest: 'n = 2·10^5, đỉnh ngẫu nhiên (đôi khi ở đầu hoặc cuối), 36 câu hỏi',
};
