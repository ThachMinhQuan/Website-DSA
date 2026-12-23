import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB3, type B3Input, type B3State } from './trace';
import { B3View } from './View';

export const lineNotes: Record<string, string> = {
  'chon-chot': 'Lấy giá trị (không phải vị trí) của phần tử giữa đoạn. Chốt ở giữa tránh ca xấu với dãy đã sắp hoặc sắp ngược.',
  'tien-i': 'i dừng ở phần tử đầu tiên ≥ p. Luôn dừng được vì còn chốt hoặc phần tử đã đổi sang trước đó.',
  'lui-j': 'j dừng ở phần tử đầu tiên ≤ p tính từ phải.',
  doi: 'a[i] ≥ p ở bên trái và a[j] ≤ p ở bên phải: đổi chỗ để mỗi phần tử về đúng phía. Phần tử bằng p cũng đổi, nhờ vậy dãy toàn số bằng nhau vẫn chia đôi đều.',
  'chia-xong': 'Kết thúc: a[l..j] ≤ p, a[i..r] ≥ p. Hai phần được sắp độc lập.',
  'qs-dung': 'Đoạn rỗng hoặc 1 phần tử: không cần làm gì.',
  'qs-de-quy': 'Sắp hai phần. Chốt tốt chia đôi đoạn, độ sâu khoảng log n; chốt tồi chỉ bớt 1 phần tử, độ sâu n.',
  'k-thu-hep': 'Chỉ đi vào phần chứa k, bỏ phần kia: trung bình n + n/2 + n/4 + … ≈ 2n phép so sánh.',
  'k-giua': 'Ô k nằm giữa j và i nghĩa là a[k] bằng chốt và đã đúng vị trí.',
  'k-tra-ve': 'Vùng còn một ô: đó là đáp án.',
  'in-kq': 'Hàm kth nhận bản sao của mảng nên mảng gốc vẫn dùng được để sắp.',
};

export const sim: SimDef<B3Input, B3State, undefined> = {
  ...coreB3,
  lessonCode: 'B3',
  View: B3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
