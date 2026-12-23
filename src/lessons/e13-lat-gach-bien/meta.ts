import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E13',
  slug: 'e13-lat-gach-bien',
  title: 'Lát gạch theo đường biên',
  level: 3,
  time: 'O(m \\cdot n \\cdot 2^m)',
  space: 'O(2^m)',
  prereq: ['E12'],
  problemFile: 'LATGACH',
  examples: [
    { input: '2 3\n...\n...\n', output: '3\n' },
    { input: '3 3\n...\n.#.\n...\n', output: '2\n' },
  ],
  maxTest: 'm = 10, n = 300',
};
