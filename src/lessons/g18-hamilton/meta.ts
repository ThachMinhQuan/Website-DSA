import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G18',
  slug: 'g18-hamilton',
  title: 'Đường đi, chu trình Hamilton',
  level: 2,
  time: 'O(2ⁿ · n²)',
  space: 'O(2ⁿ · n)',
  prereq: ['E12', 'G17'],
  problemFile: 'THAMQUAN',
  examples: [
    { input: '6 8\n1 2\n1 3\n2 3\n2 4\n3 5\n4 5\n4 6\n5 6\n', output: 'YES\n1 2 3 5 4 6\n' },
    { input: '5 4\n1 2\n1 3\n1 4\n1 5\n', output: 'NO\n' },
  ],
  maxTest: 'n = 16: đồ thị đầy đủ 15 điểm và một điểm lẻ loi (không có đường, phải xét gần hết trạng thái)',
};
