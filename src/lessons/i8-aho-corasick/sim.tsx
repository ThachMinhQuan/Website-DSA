import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI8, type I8Input, type I8State } from './trace';
import { I8View } from './View';

export const lineNotes: Record<string, string> = {
  chen: 'Chèn từ khoá vào trie: thiếu cạnh thì tạo nút mới. Các từ khoá chung tiền tố dùng chung đường đi.',
  'lien-ket': 'BFS nên fail của cha đã có. Từ fail(cha) lùi dần cho đến khi có con theo cùng ký tự; con đó là hậu tố thật dài nhất có trong trie.',
  lui: 'Nút hiện tại không có cạnh theo ký tự vừa đọc: lùi theo fail sang hậu tố ngắn hơn, giữ được phần đã khớp dài nhất có thể.',
  di: 'Đi theo cạnh (hoặc ở lại gốc) và đếm một lần dừng ở nút này.',
  don: 'Duyệt BFS ngược (sâu trước): mỗi lần dừng ở u cũng là một lần xuất hiện của fail(u), nên cộng cnt[u] vào cnt[fail(u)].',
  in: 'Số lần xuất hiện của từ khoá là cnt tại nút kết thúc của nó.',
};

export const sim: SimDef<I8Input, I8State, undefined> = {
  ...coreI8,
  lessonCode: 'I8',
  View: I8View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
