import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C13',
  slug: 'c13-tim-kiem-cuc-bo',
  title: 'Ngẫu nhiên hóa, leo đồi, tôi luyện mô phỏng',
  level: 4,
  time: 'O(n) \\text{ mỗi bước, số bước đo thực nghiệm}',
  space: 'O(n)',
  prereq: ['C6'],
  problemFile: 'HAUNGAU',
  examples: [
    { input: '8\n', output: '6 1 5 2 8 3 7 4\n' },
    { input: '3\n', output: '-1\n' },
  ],
  maxTest: 'n = 2000',
};
