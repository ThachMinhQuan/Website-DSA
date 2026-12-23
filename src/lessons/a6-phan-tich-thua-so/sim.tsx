import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA6, type A6Input, type A6State } from './trace';
import { A6View } from './View';

export const lineNotes: Record<string, string> = {
  'vong-i': 'Duyệt mọi i (không dừng ở √N như sàng thường) để gán spf cho cả các số nguyên tố lớn.',
  'la-nt': 'spf[i] = 0 khi đến lượt i nghĩa là không số nguyên tố nhỏ hơn nào chia hết i.',
  'gan-nt': 'Ước nguyên tố nhỏ nhất của số nguyên tố là chính nó.',
  'vong-j': 'Bắt đầu từ i·i như sàng thường; long long để i·i không tràn khi i lớn.',
  gan: 'Chỉ gán khi còn 0: các i được xét tăng dần, nên lần gán đầu tiên là ước nguyên tố nhỏ nhất.',
  'pt-vong': 'Mỗi lần lặp lấy ra một thừa số nguyên tố khác nhau.',
  'pt-tra': 'Không thử chia: tra bảng O(1).',
  'pt-chia': 'Chia hết mức để lấy số mũ. Mỗi phép chia làm x giảm ít nhất một nửa: tổng O(log x).',
  'pt-ghi': 'Ghi thừa số và số mũ. Các p ra theo thứ tự tăng dần.',
  'main-sang': 'Sàng một lần đến số lớn nhất cần phân tích.',
  'main-pt': 'Mỗi số chỉ tốn O(log x).',
};

export const sim: SimDef<A6Input, A6State, undefined> = {
  ...coreA6,
  lessonCode: 'A6',
  View: A6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
