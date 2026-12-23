import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C6',
  slug: 'c6-n-quan-hau',
  title: 'N quân hậu',
  level: 2,
  time: 'O(n!)\\text{ trong trường hợp xấu, thực tế nhỏ hơn nhiều nhờ cắt nhánh}',
  space: 'O(n)',
  prereq: ['C1', 'C4'],
  problemFile: 'HAU',
  examples: [
    { input: '4\n....\n....\n....\n....\n', output: '2\n2 4 1 3\n' },
    { input: '4\n.#..\n....\n....\n....\n', output: '1\n3 1 4 2\n' },
    { input: '3\n...\n...\n...\n', output: '0\n' },
  ],
  maxTest: 'n = 12, không có ô cấm',
};
