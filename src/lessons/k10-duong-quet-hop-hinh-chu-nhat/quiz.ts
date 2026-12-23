import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao cộng diện tích dải trước khi áp dụng sự kiện tại x?',
    options: ['Dải (x trước, x) thuộc trạng thái phủ cũ, trước khi tấm mới bắt đầu hay kết thúc', 'Thứ tự không quan trọng', 'Để tránh tràn số', 'Vì cây phân đoạn cần như vậy'],
    answer: 0,
    explain: 'Sự kiện tại x chỉ ảnh hưởng phần bên phải x. Áp dụng trước rồi mới cộng sẽ dùng trạng thái mới cho dải bên trái: sai.',
  },
  {
    q: 'Trong cây, nút có cnt > 0 thì len bằng gì?',
    options: ['Toàn bộ độ dài đoạn của nút', 'len của hai con cộng lại', 'cnt nhân độ dài', '0'],
    answer: 0,
    explain: 'cnt > 0 nghĩa là có ít nhất một tấm phủ trọn đoạn của nút, nên mọi điểm trong đoạn đều bị phủ, bất kể con.',
  },
  {
    q: 'Vì sao cây này không cần đẩy nhãn lười xuống con?',
    options: ['Mỗi đoạn +1 luôn có đúng một đoạn −1 khớp, đi qua đúng các nút đó', 'Vì cnt luôn ≤ 1', 'Vì chỉ truy vấn ở gốc và các đoạn không giao nhau', 'Cần đẩy, nếu không sẽ sai'],
    answer: 0,
    explain: 'Lệnh −1 phân rã thành đúng các nút mà lệnh +1 đã tăng, nên cnt không bao giờ âm và không cần biết cnt của nút cha khi ở nút con. Chỉ cần len ở gốc.',
  },
  {
    q: 'Toạ độ tới 10^9. Diện tích có thể lớn tới đâu?',
    options: ['10^18: cần long long', '10^9: int là đủ', '2·10^9', '10^27'],
    answer: 0,
    explain: 'Hình 10^9 × 10^9 có diện tích 10^18 < 9,2·10^18: vừa long long. Tích len × dx cũng phải tính bằng long long.',
  },
];
