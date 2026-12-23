import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Cạnh nào KHÔNG có trong sơ đồ vì luật nghỉ một ngày?',
    options: ['vừa bán → giữ', 'rảnh → giữ', 'giữ → vừa bán', 'vừa bán → rảnh'],
    answer: 0,
    explain: 'Hôm qua vừa bán thì hôm nay chưa được mua.',
  },
  {
    q: 'Giá 1 2 3 0 2. Lãi lớn nhất?',
    options: ['3', '4', '2', '5'],
    answer: 0,
    explain: 'Mua 1 bán 2, nghỉ (giá 3), mua 0 bán 2: 1 + 2 = 3. Mua 1 bán 3 rồi phải nghỉ ngày giá 0, chỉ được 2.',
  },
  {
    q: 'Bỏ luật nghỉ (bán xong mua ngay được) thì sơ đồ đổi thế nào?',
    options: ['Gộp "vừa bán" vào "rảnh", còn hai trạng thái', 'Thêm trạng thái thứ tư', 'Không đổi', 'Bỏ trạng thái giữ'],
    answer: 0,
    explain: 'Khi không còn ràng buộc sau khi bán, vừa bán và rảnh có tương lai như nhau.',
  },
  {
    q: 'Thêm phí f mỗi lần bán thì sửa cạnh nào?',
    options: ['bán: vừa bán = giữ + giá − f', 'mua', 'nghỉ', 'chờ'],
    answer: 0,
    explain: 'Phí gắn với giao dịch, đặt ở cạnh bán (hoặc cạnh mua) đều được, miễn mỗi giao dịch trả một lần.',
  },
];
