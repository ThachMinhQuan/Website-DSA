import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF1, type F1Input, type F1State } from './trace';
import { F1View } from './View';

export const lineNotes: Record<string, string> = {
  go: 'Người trước v và người sau v nối thẳng với nhau. v không bị xoá khỏi mảng, chỉ không còn ai trỏ tới.',
  chen: 'Đặt y vào giữa x và người sau x: hai con trỏ của y, rồi sửa hai người hai bên trỏ về y.',
  'in-kq': 'Đếm số người còn lại bằng biến cnt, không cần duyệt.',
  duyet: 'Đi từ lính canh theo nxt cho tới khi quay lại lính canh.',
};

export const sim: SimDef<F1Input, F1State, undefined> = {
  ...coreF1,
  lessonCode: 'F1',
  View: F1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
