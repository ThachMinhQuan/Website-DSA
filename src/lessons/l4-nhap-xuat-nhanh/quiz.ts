import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đã viết ios_base::sync_with_stdio(false). Dòng nào sau đó gây lỗi khó thấy?',
    options: ['Trộn scanf/printf với cin/cout trong cùng chương trình', 'cin.tie(nullptr)', 'Dùng long long', 'Đọc bằng cin >> n'],
    answer: 0,
    explain: 'Tắt đồng bộ thì cin/cout và scanf/printf dùng hai bộ đệm riêng: thứ tự đọc, ghi có thể bị đảo. Chọn một kiểu và dùng nhất quán.',
  },
  {
    q: 'In 10^6 dòng bằng cout << x << endl chậm vì sao?',
    options: ['endl đẩy bộ đệm ra ngoài sau mỗi dòng: 10^6 lần ghi tệp', 'endl in hai ký tự', 'cout chậm hơn printf trong mọi trường hợp', 'Vì x là long long'],
    answer: 0,
    explain: "Dùng '\\n' thay endl: dữ liệu gom trong bộ đệm và chỉ ghi ra khi đầy hoặc chương trình kết thúc.",
  },
  {
    q: 'Đề yêu cầu đọc từ BAI.INP, ghi ra BAI.OUT. Em đọc từ bàn phím, in ra màn hình. Kết quả chấm thường là gì?',
    options: ['0 điểm: trình chấm không thấy tệp kết quả', 'Đủ điểm vì trình chấm tự chuyển hướng', 'Bị trừ một nửa', 'Báo lỗi biên dịch'],
    answer: 0,
    explain: 'Nhiều kỳ thi (Themis, thi tỉnh) chấm qua tệp. Đoạn if (fopen(...)) { freopen(...) } chạy đúng cả khi có tệp và khi trình chấm dùng stdin.',
  },
  {
    q: 'Hàm đọc tự viết gặp tệp Windows có "\\r\\n" cuối dòng. Điều gì xảy ra nếu chỉ coi " " và "\\n" là khoảng trắng?',
    options: ['Gặp \\r ở chỗ cần bỏ qua (như dòng trống), vòng bỏ trắng dừng sớm và hàm trả về 0 sai', 'Không ảnh hưởng gì', 'Chương trình chạy nhanh hơn', 'Trình biên dịch báo lỗi'],
    answer: 0,
    explain: '\\r ngay sau một số thì vô hại (nó chỉ kết thúc số), nhưng \\r gặp lúc đang bỏ khoảng trắng thì không phải dấu "-", không phải chữ số: hàm trả về 0. Bỏ qua mọi ký tự có mã ≤ 32 là an toàn nhất.',
  },
];
