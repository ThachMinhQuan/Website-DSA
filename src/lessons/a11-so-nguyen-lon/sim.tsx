import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA11, type A11Input, type A11State } from './trace';
import { A11View } from './View';

export const lineNotes: Record<string, string> = {
  'cong-vong': 'Đi từ hàng đơn vị (cuối xâu) sang trái. Vẫn lặp khi hai số đã hết chữ số nhưng còn nhớ: 999 + 1 cần thêm một cột.',
  'cong-tinh': 'Chữ số = ký tự − \'0\'. Số đã hết chữ số thì coi như 0.',
  'cong-ghi': 'Ghi s mod 10. Ghi vào cuối xâu (nhanh), nên các chữ số ra theo thứ tự ngược.',
  'cong-nho': 's ≤ 9 + 9 + 1 = 19 nên nhớ chỉ là 0 hoặc 1.',
  'cong-dao': 'Đảo một lần ở cuối: O(n). Chèn vào đầu xâu mỗi bước sẽ tốn O(n²).',
  'so-sanh': 'Số không có 0 thừa ở đầu: nhiều chữ số hơn thì lớn hơn; cùng độ dài thì so như xâu.',
  'main-tru': 'A < B: A − B = −(B − A). Hàm sub luôn nhận số lớn trước.',
  'tru-vong': 'Duyệt hết chữ số của số lớn hơn.',
  'tru-tinh': 'd có thể âm, nhỏ nhất là 0 − 1 − 9 = −10.',
  'tru-muon': 'd < 0: mượn 1 của cột bên trái, cột này được cộng thêm 10.',
  'tru-ghi': 'Ghi d + 10·mượn, luôn trong 0..9.',
  'tru-xoa0': 'Hiệu có thể có 0 ở đầu (1000 − 999 = 0001). Giữ lại ít nhất một chữ số để hiệu bằng 0 vẫn in "0".',
  'nhan-vong': 'Chữ số hàng 10^i của A nhân với chữ số hàng 10^j của B rơi vào hàng 10^(i+j).',
  'nhan-cong': 'Cộng dồn, chưa xử lý nhớ. c[k] ≤ 81·min(n, m) nên vẫn vừa kiểu số nguyên.',
  'nhan-nho': 'Xử lý nhớ một lượt từ hàng thấp lên: giữ c[k] mod 10, đẩy phần thương sang c[k + 1].',
  'nhan-xoa0': 'Tích có tối đa n + m chữ số; bỏ các số 0 ở đầu (còn "0" nếu một thừa số bằng 0).',
  'chia-vong': 'Chia đi từ chữ số cao nhất (đầu xâu), giống chia tay.',
  'chia-ha': 'Hạ chữ số tiếp theo xuống cạnh số dư. r < B ≤ 10^9 nên r·10 + 9 < 10^10: phải dùng long long.',
  'chia-thuong': 'Chữ số thương = r / B, luôn từ 0 đến 9 vì r cũ < B.',
  'chia-du': 'Phần còn lại mang sang bước sau.',
  'chia-xoa0': 'Thương có thể có 0 ở đầu (98765 / 7 bắt đầu bằng 1, nhưng 12 / 7 bắt đầu bằng 0).',
};

export const sim: SimDef<A11Input, A11State, undefined> = {
  ...coreA11,
  lessonCode: 'A11',
  View: A11View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
