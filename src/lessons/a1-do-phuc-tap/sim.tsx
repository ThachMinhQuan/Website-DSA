import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA1, type A1Input, type A1State } from './trace';
import { A1View } from './View';

export const lineNotes: Record<string, string> = {
  'n-khoi-tao': 'Biến đếm cần long long: số cặp có thể tới n(n − 1)/2 ≈ 2·10^10.',
  'n-vong-i': 'Vòng ngoài chạy n lần.',
  'n-vong-j': 'Vòng trong chạy n − 1 − i lần. Cộng lại: (n − 1) + (n − 2) + … + 0 = n(n − 1)/2.',
  'n-so-sanh': 'Phép kiểm tra được đếm. Nó chạy n(n − 1)/2 lần, nên thời gian là O(n²).',
  'n-dem': 'Chỉ chạy khi cặp thỏa mãn, không làm thay đổi cấp độ phức tạp.',
  'n-tra-ve': 'Trả về số cặp đếm được.',
  'f-khoi-tao': 'Mảng đếm kích thước V + 1 = 10^6 + 1: tốn O(V) bộ nhớ và O(V) để khởi tạo.',
  'f-vong': 'Chỉ một vòng lặp: thân vòng chạy đúng n lần.',
  'f-can': 'Giá trị cần ghép: cố định a[j] thì phần tử kia bị xác định duy nhất.',
  'f-tra': 'Kiểm tra need nằm trong mảng, tránh đọc ngoài mảng khi S − a[j] < 0 hoặc > V.',
  'f-cong': 'Mọi phần tử bằng need ở bên trái đều ghép được với a[j]: cộng cả nhóm trong một phép tính.',
  'f-them': 'Thêm a[j] sau khi tra, để không ghép a[j] với chính nó.',
  'f-tra-ve': 'Tổng thời gian O(n + V): một lượt qua dãy cộng với khởi tạo mảng đếm.',
  main: 'Bài thi dùng bản nhanh. Bản ngây thơ giữ lại để đối chiếu và đo thời gian.',
};

export const sim: SimDef<A1Input, A1State, undefined> = {
  ...coreA1,
  lessonCode: 'A1',
  View: A1View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
