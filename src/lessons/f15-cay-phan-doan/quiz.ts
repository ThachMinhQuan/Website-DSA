import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Cây phân đoạn trên n = 8 phần tử. Đoạn hỏi [2, 7] được ghép từ những nút nào (ghi theo đoạn chúng quản lý)?',
    options: ['[2,2], [3,4], [5,6], [7,7]', '[1,4], [5,8]', '[2,3], [4,5], [6,7]', '[2,7]'],
    answer: 0,
    explain: 'Gốc [1,8] chia thành [1,4] và [5,8]. Bên trái: [1,2] giao một phần nên lấy [2,2]; [3,4] nằm trọn. Bên phải: [5,6] nằm trọn; [7,8] giao một phần nên lấy [7,7].',
  },
  {
    q: 'Vì sao một truy vấn tổng đoạn chỉ thăm O(log n) nút?',
    options: [
      'Vì cây có n nút',
      'Vì ở mỗi tầng có không quá 2 nút giao một phần với đoạn hỏi, nên mỗi tầng thăm không quá 4 nút',
      'Vì mỗi truy vấn chỉ đi theo một đường từ gốc xuống lá',
      'Vì các nút ngoài đoạn được bỏ qua mà không thăm',
    ],
    answer: 1,
    explain: 'Nút giao một phần phải chứa đầu mút u hoặc v ở bên trong, nên mỗi tầng có không quá 2 nút như vậy. Chỉ chúng mới sinh con, nên tầng dưới có không quá 4 nút được thăm.',
  },
  {
    q: 'Gán a[pos] = val cần tính lại những nút nào?',
    options: ['Mọi nút của cây', 'Chỉ lá của pos', 'Các nút trên đường từ gốc xuống lá của pos', 'Các nút ở cùng tầng với lá của pos'],
    answer: 2,
    explain: 'Chỉ những nút có đoạn chứa pos mới có tổng thay đổi. Chúng nằm đúng trên một đường gốc-lá, gồm khoảng log2(n) + 1 nút.',
  },
  {
    q: 'Nếu đề không có thao tác gán, chỉ hỏi tổng đoạn, nên dùng gì?',
    options: ['Cây phân đoạn', 'Mảng cộng dồn: O(n) chuẩn bị, O(1) mỗi truy vấn', 'Duyệt trực tiếp', 'Cây Fenwick hai chiều'],
    answer: 1,
    explain: 'Không có cập nhật thì tổng tiền tố là đủ, đơn giản và nhanh hơn. Cây phân đoạn chỉ cần khi truy vấn xen kẽ với cập nhật.',
  },
];
