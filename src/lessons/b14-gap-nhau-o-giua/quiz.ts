import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'n = 40. Duyệt hết tập con và gặp nhau ở giữa lần lượt tốn khoảng bao nhiêu?',
    options: ['2^40 ≈ 1,1·10^12 so với 2 · 2^20 ≈ 2·10^6 (nhân thêm log để sắp xếp)', 'Như nhau', '2^40 so với 2^39', '40! so với 20!'],
    answer: 0,
    explain: 'Mỗi nửa 20 phần tử có 2^20 ≈ 10^6 tổng. Chia đôi số mũ chứ không chỉ chia đôi số lượng.',
  },
  {
    q: 'Nửa trái {3, 5}, nửa phải {6, 2}, S = 10. A = 0 3 5 8, B (đã sắp) = 0 2 6 8. Với A[i] = 3, ghép được với bao nhiêu tổng của B?',
    options: ['3 (0, 2, 6)', '2', '4', '1'],
    answer: 0,
    explain: 'Cần B ≤ 10 − 3 = 7: các tổng 0, 2, 6.',
  },
  {
    q: 'Nếu đề hỏi "có tập con tổng đúng bằng S không" thì ghép thế nào?',
    options: ['Với mỗi A[i], tìm nhị phân S − A[i] trong B đã sắp (hoặc tra bảng băm B13)', 'Vẫn hai con trỏ đếm ≤ S', 'Không dùng được chia đôi', 'Cộng A và B rồi sắp xếp'],
    answer: 0,
    explain: 'Tập con của cả dãy = (một tập con trái) ∪ (một tập con phải); tổng bằng S khi B chứa S − A[i].',
  },
  {
    q: 'Vì sao không dùng quy hoạch động cái túi cho bài CHIADOI?',
    options: ['S và a_i tới 10^9 · 36: bảng dp theo tổng quá lớn', 'Vì quy hoạch động sai với bài này', 'Vì n quá lớn', 'Vì có số âm'],
    answer: 0,
    explain: 'QHĐ cái túi tốn O(n · S). Với S ~ 10^10 là không thể. Gặp nhau ở giữa hợp khi n nhỏ (≤ 40) nhưng giá trị lớn.',
  },
];
