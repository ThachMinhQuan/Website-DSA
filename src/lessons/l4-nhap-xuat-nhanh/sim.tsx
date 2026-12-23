import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreL4, type L4Input, type L4State } from './trace';
import { L4View } from './View';

export const lineNotes: Record<string, string> = {
  'doc-ky-tu': 'Hết bộ đệm mới gọi fread một lần lấy 64 KB. Phần lớn các lần đọc chỉ là lấy buf[pos++], rẻ hơn nhiều so với cin >> x.',
  'bo-trang': 'Bỏ mọi khoảng trắng: dấu cách, tab, \\n và cả \\r (tệp soạn trên Windows có \\r\\n cuối dòng).',
  dau: 'Dấu trừ đứng ngay trước chữ số đầu: ghi nhớ rồi đọc tiếp.',
  'chu-so': 'Ghép chữ số: x = x·10 + (c − \'0\'). Dùng long long nếu số có thể vượt 2·10^9.',
  xong: 'Gặp ký tự không phải chữ số (hoặc hết dữ liệu) thì số đã xong. Ký tự đó bị bỏ, không sao vì nó là khoảng trắng.',
  cong: 'Cộng dồn vào long long và cập nhật số lớn nhất.',
  in: 'In một lần. Tránh endl trong vòng lặp: mỗi endl đẩy bộ đệm ra tệp, rất chậm khi in nhiều dòng.',
};

export const sim: SimDef<L4Input, L4State, undefined> = {
  ...coreL4,
  lessonCode: 'L4',
  View: L4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
