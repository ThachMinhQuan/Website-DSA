import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA2, type A2Input, type A2State } from './trace';
import { A2View } from './View';

export const lineNotes: Record<string, string> = {
  'h-khoi-tao': 'Chưa đọc chữ số nào thì giá trị là 0.',
  'h-vong': 'Đọc từ trái sang phải, tức từ hàng cao nhất xuống hàng đơn vị.',
  'h-chu-so': 'Đổi ký tự ra giá trị: 0-9 giữ nguyên, A = 10, …, Z = 35.',
  'h-nhan-cong': 'Sơ đồ Horner: nhân b dịch mọi chữ số đã đọc lên một hàng, cộng d đặt chữ số mới vào hàng đơn vị. Không cần tính lũy thừa.',
  'h-tra-ve': 'x là giá trị thật của số, không phụ thuộc cơ số dùng để viết nó.',
  'd-so-0': 'Trường hợp riêng: với x = 0 vòng while không chạy, nếu không xử lý sẽ in ra xâu rỗng.',
  'd-khoi-tao': 'res chứa các chữ số theo thứ tự lấy được, tức từ hàng đơn vị lên.',
  'd-vong': 'Còn x > 0 thì còn chữ số khác 0 ở các hàng cao hơn.',
  'd-lay-du': 'x mod b là chữ số hàng đơn vị của x khi viết ở cơ số b.',
  'd-chia': 'Chia nguyên cho b bỏ đi hàng đơn vị, các hàng còn lại dịch xuống một bậc.',
  'd-dao': 'Chữ số lấy ra trước là hàng thấp, nhưng khi viết phải đặt hàng cao bên trái: đảo ngược xâu.',
  'd-tra-ve': 'Số chữ số là ⌊log_b x⌋ + 1, nên vòng lặp chạy O(log x) lần.',
  'main-h': 'Bước 1: đưa về giá trị.',
  'main-d': 'Bước 2: viết giá trị ở cơ số mới.',
};

export const sim: SimDef<A2Input, A2State, undefined> = {
  ...coreA2,
  lessonCode: 'A2',
  View: A2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
