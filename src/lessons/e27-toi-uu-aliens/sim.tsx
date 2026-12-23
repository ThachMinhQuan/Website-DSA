import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE27, type E27Input, type E27State } from './trace';
import { E27View } from './View';

export const lineNotes: Record<string, string> = {
  qhd: 'QHĐ hai trạng thái (vị trí cuối có mở hay không), mỗi quầy mở bị trừ phí λ. Mang theo số quầy để phá hoà: cùng giá trị thì lấy ít quầy hơn.',
  chat: 'c(λ) giảm khi λ tăng. Tìm λ nhỏ nhất có c(λ) ≤ K: đúng thì thu hi, sai thì đẩy lo.',
  in: 'f(K) = g(λ) + λ·K: trả lại phí cho đúng K quầy (đường thẳng độ dốc λ chạm f tại K).',
};

export const sim: SimDef<E27Input, E27State, undefined> = {
  ...coreE27,
  lessonCode: 'E27',
  View: E27View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
