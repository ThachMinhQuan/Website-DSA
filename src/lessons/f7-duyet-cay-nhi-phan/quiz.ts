import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Thứ tự trước luôn bắt đầu bằng nút nào?',
    options: ['Gốc', 'Lá trái nhất', 'Lá phải nhất', 'Nút nhỏ nhất'],
    answer: 0,
    explain: 'Gốc được ghi ngay khi vào, trước mọi con cháu. Thứ tự sau thì kết thúc bằng gốc.',
  },
  {
    q: 'Thứ tự giữa của cây tìm kiếm nhị phân cho ra gì?',
    options: ['Các khoá theo thứ tự tăng dần', 'Các khoá theo tầng', 'Gốc trước tiên', 'Thứ tự ngẫu nhiên'],
    answer: 0,
    explain: 'Mọi khoá cây con trái < gốc < mọi khoá cây con phải, và thứ tự giữa ghi đúng trái, gốc, phải.',
  },
  {
    q: 'Duyệt theo mức dùng cấu trúc nào?',
    options: ['Hàng đợi', 'Ngăn xếp', 'Heap', 'Bảng băm'],
    answer: 0,
    explain: 'Vào trước ra trước giữ đúng thứ tự từng tầng. Thay bằng ngăn xếp sẽ thành duyệt theo chiều sâu.',
  },
  {
    q: 'Biết thứ tự trước và thứ tự giữa (các nhãn khác nhau), có dựng lại được cây không?',
    options: ['Được, và duy nhất', 'Không bao giờ', 'Chỉ khi cây đầy đủ', 'Chỉ khi n chẵn'],
    answer: 0,
    explain: 'Phần tử đầu của thứ tự trước là gốc; vị trí của nó trong thứ tự giữa chia cây con trái và phải, rồi đệ quy.',
  },
];
