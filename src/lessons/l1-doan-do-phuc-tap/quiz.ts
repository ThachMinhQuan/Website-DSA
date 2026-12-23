import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đề cho n ≤ 2000, giới hạn 1 giây. Thuật toán nào là lựa chọn an toàn?',
    options: ['O(n²): khoảng 4·10^6 phép tính', 'O(n³): khoảng 8·10^9 phép tính', 'O(2^n)', 'Chỉ O(n) mới kịp'],
    answer: 0,
    explain: 'n² = 4·10^6 rất thoải mái. n³ = 8·10^9 gấp 80 lần ngân sách. O(n log n) cũng kịp nhưng không bắt buộc.',
  },
  {
    q: 'Đề cho n ≤ 20. Điều này gợi ý gì?',
    options: ['Có thể duyệt mọi tập con (2^n ≈ 10^6), thường kèm n nhân thêm', 'Phải dùng O(n log n)', 'Cần thuật toán O(1)', 'Đề sai, n quá nhỏ'],
    answer: 0,
    explain: 'Ràng buộc nhỏ bất thường là gợi ý: 2^20·20 ≈ 2·10^7 vẫn kịp, nên lời giải là vét cạn tập con hoặc QHĐ bitmask.',
  },
  {
    q: 'Đề cho n ≤ 10^18. Lời giải thường có dạng nào?',
    options: ['O(log n) hoặc O(√n): công thức, chặt nhị phân, lũy thừa nhanh', 'O(n) với vòng for đơn giản', 'O(n log n) sau khi sắp xếp', 'Không giải được trong 1 giây'],
    answer: 0,
    explain: 'Ngay cả một vòng lặp tới n cũng cần 10^18 bước. Chỉ những thuật toán không duyệt từng giá trị mới kịp.',
  },
  {
    q: 'Vì sao con số 10^8 phép tính mỗi giây chỉ là ước lượng?',
    options: ['Hằng số ẩn trong O(·), truy cập bộ nhớ và ngôn ngữ (Python chậm hơn C++ nhiều lần) đều ảnh hưởng', 'Vì máy chấm luôn chạy nhanh hơn 10^8', 'Vì O(·) đã tính chính xác số phép tính', 'Vì giới hạn thời gian không quan trọng'],
    answer: 0,
    explain: 'O(n²) với vòng lặp đơn giản có thể chạy 5·10^8 bước/giây trong C++, nhưng chỉ khoảng 10^7 trong Python. Gần ngưỡng thì nên thử bộ lớn nhất.',
  },
];
