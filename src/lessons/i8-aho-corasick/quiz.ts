import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trie có các nút "c", "co", "con", "o", "on". fail("con") là nút nào?',
    options: ['"on"', '"o"', 'gốc', '"co"'],
    answer: 0,
    explain: 'Hậu tố thật của "con": "on", "n". "on" có trong trie và dài nhất.',
  },
  {
    q: 'Vì sao dựng liên kết lùi theo BFS (theo tầng)?',
    options: ['fail của một nút luôn nông hơn nó, và cần fail của cha trước khi tính cho con', 'Để tiết kiệm bộ nhớ', 'DFS cho kết quả sai thứ tự chữ cái', 'BFS nhanh hơn DFS'],
    answer: 0,
    explain: 'fail(v) có độ sâu nhỏ hơn v; công thức dùng fail(cha) và fail của các nút nông hơn, BFS bảo đảm chúng đã có.',
  },
  {
    q: 'Khi đi văn bản, dừng ở nút u chỉ cộng cnt[u]. Vì sao vẫn đếm đúng từ khoá là hậu tố của xâu(u)?',
    options: ['Cuối cùng cộng dồn cnt từ u sang fail(u), fail(fail(u)), … theo BFS ngược', 'Vì từ khoá hậu tố không được đếm', 'Vì mỗi ký tự chỉ khớp một từ khoá', 'Vì trie đã chứa mọi hậu tố'],
    answer: 0,
    explain: 'Các từ khoá kết thúc tại vị trí đó chính là các nút trên chuỗi fail của u. Cộng dồn một lượt O(số nút) thay vì đi chuỗi fail ở mỗi ký tự.',
  },
  {
    q: 'Tìm 1000 từ khoá trong văn bản dài 10^5 bằng KMP từng từ khoá tốn bao nhiêu? Aho-Corasick thì sao?',
    options: ['KMP: 1000·10^5 = 10^8 bước; Aho-Corasick: một lượt O(L + |T|)', 'Như nhau', 'KMP nhanh hơn', 'Aho-Corasick tốn O(L·|T|)'],
    answer: 0,
    explain: 'KMP phải đi văn bản một lần cho mỗi từ khoá. Aho-Corasick gộp mọi từ khoá vào một automat, đi văn bản đúng một lần.',
  },
];
