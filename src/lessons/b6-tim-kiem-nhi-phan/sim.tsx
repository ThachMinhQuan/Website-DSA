// Định nghĩa mô phỏng của bài: tách riêng để trang chủ có thể tải mô phỏng mà không tải lời giảng.
import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB6, type B6Input, type B6State } from './trace';
import { B6View } from './View';

export const lineNotes: Record<string, string> = {
  'tt-duyet': 'Duyệt từ trái sang phải, mỗi phần tử xem đúng một lần.',
  'tt-so-sanh': 'Gặp phần tử đầu tiên ≥ x thì trả về ngay: các phần tử phía sau không cần xét.',
  'tt-khong-thay': 'Không phần tử nào ≥ x: trả về n, nghĩa là "sau phần tử cuối".',
  'khoi-tao': 'Khoảng nửa mở [lo, hi) là vùng chưa xét. hi = n chứ không phải n − 1, để có chỗ cho đáp án "không có".',
  'vong-lap': 'Còn ít nhất một phần tử chưa xét thì lặp tiếp. Khi lo = hi, lo chính là đáp án.',
  giua: 'Viết lo + (hi − lo) / 2 thay cho (lo + hi) / 2 để không tràn số khi lo, hi lớn. Luôn có lo ≤ mid < hi.',
  'so-sanh': 'Đây là phép so sánh duy nhất trong mỗi vòng. Dấu < cho cận dưới.',
  'lo-tang': 'a[mid] < x nên mid và mọi phần tử bên trái đều không phải đáp án: bỏ luôn mid.',
  'hi-giam': 'a[mid] ≥ x nên mid có thể là đáp án: giữ mid lại bằng cách gán hi = mid, không trừ 1.',
  'tra-ve': 'Lúc này lo = hi. Theo bất biến, bên trái lo đều < x, từ lo trở đi đều ≥ x.',
  'ub-khoi-tao': 'Cận trên dùng đúng khung của cận dưới, chỉ khác phép so sánh.',
  'ub-vong-lap': 'Lặp đến khi vùng chưa xét rỗng.',
  'ub-giua': 'Lấy phần tử giữa, như cận dưới.',
  'ub-so-sanh': 'Dấu ≤ cho cận trên: phần tử bằng x cũng bị bỏ sang trái.',
  'ub-lo-tang': 'a[mid] ≤ x nên mid không phải phần tử đầu tiên > x.',
  'ub-hi-giam': 'a[mid] > x: mid có thể là đáp án, giữ lại.',
  'ub-tra-ve': 'Vị trí đầu tiên có a[i] > x, hoặc n nếu không có.',
  'main-lb': 'Vị trí đầu tiên ≥ x. Cộng 1 khi in vì đề đánh số từ 1.',
  'main-dem': 'Các phần tử bằng x nằm liền nhau trong đoạn [cận dưới, cận trên), nên số lượng là hiệu hai vị trí.',
};

export const sim: SimDef<B6Input, B6State, undefined> = {
  ...coreB6,
  lessonCode: 'B6',
  View: B6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};
