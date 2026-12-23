import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G4',
  slug: 'g4-loang-tren-luoi',
  title: 'Loang trên lưới',
  level: 1,
  time: 'O(r · c)',
  space: 'O(r · c)',
  prereq: ['G3'],
  problemFile: 'VETINH',
  examples: [
    { input: '4 5\n##..#\n#..#.\n..##.\n#...#\n', output: '5 3\n3 5\n' },
    { input: '4 4\n#.#.\n.#.#\n#.#.\n.#.#\n', output: '8 1\n1 8\n' },
  ],
  maxTest: 'lưới 700 × 700, khoảng 55% là đất',
};
