import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB1, type B1Input, type B1State } from './trace';
import { B1View } from './View';

export const lineNotes: Record<string, string> = {
  'b-vong': 'Sau lượt i, i + 1 phần tử lớn nhất đã nằm đúng chỗ ở cuối dãy, nên lượt sau duyệt ngắn hơn một ô.',
  'b-so-sanh': 'Chỉ so sánh hai phần tử kề nhau. Dùng > chứ không phải ≥ để hai số bằng nhau không bị đổi chỗ (ổn định).',
  'b-doi': 'Mỗi lần đổi chỗ hai phần tử kề nhau xóa đúng một nghịch thế, nên tổng số lần đổi bằng số nghịch thế.',
  'b-som': 'Một lượt không đổi chỗ lần nào nghĩa là dãy đã sắp: dừng sớm, dãy đã sắp sẵn chỉ tốn O(n).',
  's-vong': 'Phần a[0..i−1] đã chứa i phần tử nhỏ nhất, đúng vị trí cuối cùng.',
  's-tim': 'Luôn duyệt hết phần còn lại, nên số phép so sánh luôn là n(n − 1)/2, kể cả khi dãy đã sắp.',
  's-doi': 'Tối đa n − 1 lần đổi chỗ: ít nhất trong ba cách, có lợi khi đổi chỗ tốn kém.',
  'i-lay': 'Cầm a[i] ra, phần a[0..i−1] đã sắp đúng thứ tự với nhau.',
  'i-dich': 'Dời phần tử lớn hơn key sang phải để chừa chỗ. Mỗi lần dời ứng với một nghịch thế.',
  'i-dat': 'Đặt key vào ô trống. Dãy gần sắp xếp thì ít phải dời: rất nhanh trong thực tế.',
  'in-kq': 'Cả ba cách cho cùng một dãy đã sắp.',
};

export const sim: SimDef<B1Input, B1State, undefined> = {
  ...coreB1,
  lessonCode: 'B1',
  View: B1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
