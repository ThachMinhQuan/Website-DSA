import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE6, type E6Input, type E6State } from './trace';
import { E6View } from './View';

export const lineNotes: Record<string, string> = {
  'co-so': 'Biên của bảng: biến xâu thành xâu rỗng chỉ có cách xóa hết; biến xâu rỗng thành xâu dài j chỉ có cách chèn j ký tự.',
  giong: 'Ký tự cuối giống nhau: để nguyên, bài toán thu về hai tiền tố ngắn hơn, không tốn thêm phép nào.',
  sua: 'Ký tự cuối khác nhau: phép cuối cùng là xóa s[i], chèn t[j] hoặc thay s[i] thành t[j]. Thử cả ba, lấy ít nhất, cộng 1.',
  'in-kq': 'dp[n][m] là số phép ít nhất biến cả s thành cả t.',
};

export const sim: SimDef<E6Input, E6State, undefined> = {
  ...coreE6,
  lessonCode: 'E6',
  View: E6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
