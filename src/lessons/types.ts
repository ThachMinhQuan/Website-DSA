import type { ComponentType } from 'react';
import type { Level } from '../data/catalog';
import type { AnySimDef } from '../components/sim-types';

export interface Example {
  input: string;
  output: string;
}

/** Thông tin thuần dữ liệu của bài: dùng được cả trên web lẫn trong scripts/verify.ts. */
export interface LessonMeta {
  code: string;
  slug: string;
  title: string;
  level: Level;
  time: string; // độ phức tạp thời gian (KaTeX)
  space: string; // độ phức tạp bộ nhớ (KaTeX)
  prereq: string[];
  problemFile: string; // tên tệp đề, ví dụ TIMKIEM
  examples: Example[];
  /** Kết quả có thể không duy nhất: kiểm bằng check.py thay vì so khớp. */
  needsChecker?: boolean;
  /** Mô tả bộ dữ liệu lớn nhất dùng để đo thời gian. */
  maxTest: string;
}

export interface QuizQ {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface LessonDef {
  meta: LessonMeta;
  sim: AnySimDef;
  quiz: QuizQ[];
  Content: ComponentType;
}
