import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Thêm "an", "anh", "anh". Số đi qua và số kết thúc ở nút của "an" là?',
    options: ['đi qua 3, kết thúc 1', 'đi qua 1, kết thúc 1', 'đi qua 3, kết thúc 3', 'đi qua 2, kết thúc 1'],
    answer: 0,
    explain: 'Cả ba từ đều có tiền tố "an" nên đi qua 3 lần; chỉ "an" dừng tại đó.',
  },
  {
    q: 'Trie chứa m từ, tổng độ dài L. Có tối đa bao nhiêu nút (kể cả gốc)?',
    options: ['L + 1', 'm + 1', '26·L', 'L²'],
    answer: 0,
    explain: 'Mỗi chữ cái của mỗi từ tạo nhiều nhất một nút mới. Các từ chung tiền tố còn dùng chung nút nên thường ít hơn.',
  },
  {
    q: 'So với lưu các từ trong set<string>, Trie có lợi gì cho câu hỏi "bao nhiêu từ có tiền tố p"?',
    options: ['Trả lời O(|p|), không phụ thuộc số từ', 'Ít bộ nhớ hơn trong mọi trường hợp', 'Sắp xếp sẵn theo độ dài', 'Không có lợi gì'],
    answer: 0,
    explain: 'Với set cần hai lần lower_bound và đếm khoảng cách (O(số từ) nếu duyệt); Trie đi |p| bước rồi đọc số đi qua.',
  },
  {
    q: 'Muốn hỗ trợ xoá một từ (đã có) khỏi Trie, cần làm gì?',
    options: ['Đi theo từ, giảm số đi qua ở mọi nút trên đường và giảm số kết thúc ở nút cuối', 'Xoá nút cuối', 'Xoá cả nhánh', 'Không thể xoá'],
    answer: 0,
    explain: 'Các con số đếm là đủ; nút có số đi qua bằng 0 coi như không tồn tại.',
  },
];
