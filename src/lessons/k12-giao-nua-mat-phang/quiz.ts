import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao phải thêm 4 cạnh bản đồ vào tập nửa mặt phẳng?',
    options: ['Để miền giao luôn bị chặn, thuật toán chỉ xử lý được miền là đa giác lồi', 'Để tăng tốc sắp xếp', 'Vì mọi đường đều cắt bản đồ', 'Để tránh chia cho 0 khi sắp theo góc'],
    answer: 0,
    explain: 'Giao các nửa mặt phẳng có thể là miền không bị chặn (một dải, một góc). Thêm hộp lớn biến nó thành đa giác lồi, và deque luôn khép được vòng.',
  },
  {
    q: 'Hai đường cùng hướng thì giữ đường nào?',
    options: ['Đường chặt hơn: điểm trên nó nằm bên trái đường kia', 'Đường có chỉ số nhỏ hơn', 'Đường dài hơn', 'Giữ cả hai'],
    answer: 0,
    explain: 'Hai nửa mặt phẳng cùng hướng lồng nhau, giao là nửa mặt phẳng nhỏ hơn. Đường còn lại không bao giờ góp cạnh.',
  },
  {
    q: 'Đường mới làm đỉnh cuối deque (giao của hai đường cuối) nằm bên phải nó. Kết luận nào đúng?',
    options: ['Đường cuối deque không còn góp cạnh nào, bỏ nó', 'Đường mới thừa, bỏ đường mới', 'Miền rỗng', 'Phải sắp xếp lại'],
    answer: 0,
    explain: 'Đoạn còn lại của đường cuối nằm sau đỉnh đó, mà phần này bị đường mới cắt mất (các đường được duyệt theo góc tăng). Bỏ và thử tiếp với đỉnh mới.',
  },
  {
    q: 'Vì sao sau khi duyệt hết còn phải "dọn" hai đầu deque?',
    options: ['Đường đầu có thể cắt mất đỉnh cuối (và ngược lại) khi nối vòng', 'Để in theo chiều kim đồng hồ', 'Để xoá đường cùng hướng', 'Không cần, đó chỉ là tối ưu'],
    answer: 0,
    explain: 'Trong lúc duyệt, đường đầu chưa từng được dùng để kiểm tra các đỉnh cuối. Khi khép vòng, phải kiểm tra lại cặp đầu–cuối giống hệt lúc thêm đường.',
  },
];
