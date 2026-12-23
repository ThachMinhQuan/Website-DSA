import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đồ thị hàm (mỗi đỉnh đúng một cạnh ra) có hình dạng thế nào?',
    options: ['Mỗi thành phần có đúng một chu trình, các cây treo vào và hướng về chu trình', 'Luôn là một cây', 'Không có chu trình', 'Một chu trình duy nhất qua mọi đỉnh'],
    answer: 0,
    explain: 'Đi mãi từ một đỉnh phải lặp lại (hữu hạn đỉnh), nên rơi vào chu trình. Mỗi thành phần chỉ có một chu trình vì mỗi đỉnh chỉ có một cạnh ra.',
  },
  {
    q: 'Khi đang đi mà gặp đỉnh x có state = 1 (đang trên đường), kết luận gì?',
    options: ['Đoạn đường từ x tới cuối là một chu trình mới', 'x đã có đáp án', 'Có lỗi trong dữ liệu', 'x là đỉnh xuất phát'],
    answer: 0,
    explain: 'Ta đi từ x rồi quay lại x qua các đỉnh trên đường: đó là chu trình.',
  },
  {
    q: 'Vì sao tổng thời gian là O(n) dù đi từ mọi đỉnh?',
    options: ['Mỗi đỉnh chỉ được đưa vào đường một lần; đỉnh đã xử lý thì dừng ngay', 'Vì chu trình ngắn', 'Vì dùng đệ quy', 'Không phải O(n) mà O(n²)'],
    answer: 0,
    explain: 'state chuyển 0 → 1 → 2 đúng một lần cho mỗi đỉnh.',
  },
  {
    q: 'Muốn biết "sau đúng k bước từ x tới đâu" với k tới 10^18, dùng gì?',
    options: ['Nhảy nhị phân: up[j][x] = đỉnh sau 2^j bước', 'Mô phỏng k bước', 'BFS', 'Không làm được'],
    answer: 0,
    explain: 'Giống bảng up ở H2: up[j][x] = up[j−1][up[j−1][x]], tách k thành tổng lũy thừa 2. Hoặc tách đuôi + k mod độ dài chu trình.',
  },
];
