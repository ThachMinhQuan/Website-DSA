import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao chèn # giữa các ký tự?',
    options: ['Để đoạn đối xứng độ dài chẵn cũng có một tâm là ô của xâu, chỉ cần một vòng lặp', 'Để xâu dài gấp đôi cho dễ đếm', 'Để tránh tràn số', 'Vì Manacher chỉ chạy được với #'],
    answer: 0,
    explain: '"abba" có tâm nằm giữa hai chữ b; sau khi chèn, tâm đó là ô # ở giữa. Không cần hai mảng d1, d2 riêng.',
  },
  {
    q: 'Trên t = #a#b#a#, bán kính p tại ô chữ b (ô 3) bằng bao nhiêu, và tương ứng đoạn nào của s?',
    options: ['3, đoạn "aba"', '1, đoạn "b"', '7, cả xâu t', '2, đoạn "ab"'],
    answer: 0,
    explain: 't[0..6] đối xứng quanh ô 3, bán kính 3. Bán kính trong t bằng độ dài đoạn tương ứng trong s.',
  },
  {
    q: 'Tâm i trong hộp, ảnh gương j có p[j] = 2, còn r − i = 5. p[i] bằng bao nhiêu?',
    options: ['Đúng 2, không cần so thêm', 'Ít nhất 5', 'Đúng 5', 'Phải so lại từ 0'],
    answer: 0,
    explain: 'Đoạn đối xứng quanh j dừng bên trong hộp (do một cặp lệch trong hộp); cặp lệch đó được soi sang quanh i, nên quanh i cũng dừng đúng ở bán kính 2. Vòng while sẽ thử một lần và thất bại.',
  },
  {
    q: 'Một tâm có bán kính p (trên t). Tâm này góp bao nhiêu đoạn đối xứng của s?',
    options: ['⌊(p + 1)/2⌋', 'p', '2p + 1', 'p/2'],
    answer: 0,
    explain: 'Các đoạn cùng tâm có độ dài p, p − 2, p − 4, … xuống tới 1 hoặc 2: có ⌊(p + 1)/2⌋ đoạn (tâm # với p = 0 góp 0).',
  },
];
