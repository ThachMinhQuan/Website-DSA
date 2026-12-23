import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Ba con số đệ quy" file={meta.problemFile}>
          <p>
            Cho số nguyên <M>{'n'}</M>. In ra ba dòng:
          </p>
          <ul className="list-disc pl-6">
            <li>
              <M>{'n! \\bmod (10^9 + 7)'}</M>;
            </li>
            <li>
              số Fibonacci <M>{'F(n)'}</M>, với <M>{'F(0) = 0,\\ F(1) = 1,\\ F(n) = F(n-1) + F(n-2)'}</M>;
            </li>
            <li>số lời gọi hàm nếu tính F(n) bằng hàm đệ quy thường (không nhớ), tính cả lời gọi đầu tiên.</li>
          </ul>
          <p>
            <b>Ràng buộc:</b> <M>{'0 \\le n \\le 70'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Đệ quy</b> là hàm tự gọi chính nó với bài toán nhỏ hơn. Mỗi hàm đệ quy cần hai phần: <b>điểm dừng</b> (bài toán đủ nhỏ để trả lời ngay) và <b>bước quy về</b> (bài cỡ n dùng kết
            quả bài nhỏ hơn).
          </p>
          <MB>{'n! = \\begin{cases} 1 & n = 0 \\\\ n \\cdot (n-1)! & n > 0 \\end{cases} \\qquad F(n) = \\begin{cases} n & n \\le 1 \\\\ F(n-1) + F(n-2) & n \\ge 2 \\end{cases}'}</MB>
          <p>
            Khi một hàm gọi hàm khác, máy đẩy một <b>khung</b> (biến cục bộ, chỗ quay lại) lên <b>ngăn xếp lời gọi</b>. Hàm con trả về thì khung bị lấy ra và hàm cha chạy tiếp.
          </p>
          <p>
            Với Fibonacci, mỗi lời gọi sinh hai lời gọi con, và cùng một F(k) bị tính lại ở nhiều nhánh: cây gọi có tới <M>{'2F(n+1) - 1'}</M> nút, với n = 70 là khoảng <M>{'6 \\cdot 10^{14}'}</M>.
            Cách sửa: <b>nhớ</b> kết quả đã tính, mỗi F(k) chỉ tính một lần. Dòng thứ ba của đề được tính bằng công thức thay vì chạy thật.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Bên trái là ngăn xếp lời gọi (khung trên cùng đang chạy), bên phải là cây gọi. Chọn "fib đệ quy thường" để thấy các nhánh lặp lại (chấm mờ), rồi so với "fib có nhớ": các nút viền gạch
          lấy ngay giá trị đã lưu.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">fact(4): các lời gọi đi xuống tới điểm dừng, rồi giá trị được nhân dần khi trả về.</p>
        <HandTrace def={sim} input="4" opts={{ mode: 'gt' }} anchors={['gt-goi', 'gt-co-so']} cols={['n', 'độ sâu', 'số lời gọi']} caption="Các bước của fact(4)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đúng (quy nạp):</b> fact(0) = 1 = 0!. Giả sử fact(n − 1) trả về (n − 1)! mod p, thì fact(n) trả về n · (n − 1)! mod p = n! mod p. Lập luận tương tự cho fib: hai điểm dừng đúng, bước
            quy về đúng công thức. Mỗi lời gọi giảm n nên chắc chắn chạm điểm dừng.
          </p>
          <p>
            <b>Số lời gọi:</b> gọi C(n) là số lời gọi của fib thường. C(0) = C(1) = 1 và C(n) = 1 + C(n − 1) + C(n − 2). Đặt D(n) = C(n) + 1 thì D(n) = D(n − 1) + D(n − 2), D(0) = D(1) = 2, tức D(n) =
            2F(n + 1). Vậy C(n) = 2F(n + 1) − 1.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            fact: <M>{'O(n)'}</M> lời gọi, ngăn xếp sâu <M>{'O(n)'}</M>. fib có nhớ: <M>{'O(n)'}</M>. fib thường: <M>{'O(\\varphi^n)'}</M> với <M>{'\\varphi \\approx 1{,}618'}</M>, n = 45 đã cần khoảng
            3,7 tỉ lời gọi.
          </p>
          <ul>
            <li>C++: F(71) ≈ 3,1·10^14 vừa long long; tính n! phải lấy mod sau mỗi phép nhân.</li>
            <li>Python: mặc định chỉ cho đệ quy sâu khoảng 1000 tầng (sys.setrecursionlimit để tăng); n ≤ 70 thì không sao.</li>
          </ul>
          <Timing />
        </div>
      </Sec>

      <Sec id="cai-dat">
        <CodePanel
          files={[
            { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
            { id: 'py', label: 'Python', lang: 'python', src: py },
          ]}
          lineNotes={lineNotes}
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Khi viết hàm đệ quy, hãy tự hỏi đủ ba câu: điểm dừng là gì? Bước quy về có làm bài nhỏ đi không? Có bài con nào bị giải lặp lại không (nếu có, cân nhắc nhớ)?
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Thiếu điểm dừng"
          why={<p>Hàm gọi mãi với n âm dần, chương trình chết vì tràn ngăn xếp (stack overflow).</p>}
          wrong={'long long fact(int n) {\n    return n * fact(n - 1) % MOD;\n}'}
          right={'long long fact(int n) {\n    if (n == 0) return 1;\n    return n * fact(n - 1) % MOD;\n}'}
        />
        <Mistake
          title="2. Fibonacci đệ quy thường với n lớn"
          why={<p>n = 50 cần khoảng 4·10^10 lời gọi, chạy nhiều phút.</p>}
          wrong={'long long fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}'}
          right={'long long fib(int n) {\n    if (n <= 1) return n;\n    if (known[n]) return memo[n];\n    known[n] = true;\n    return memo[n] = fib(n - 1) + fib(n - 2);\n}'}
        />
        <Mistake
          title="3. Lấy mod sau khi nhân xong cả dãy"
          why={<p>70! có hơn 100 chữ số, tràn long long từ 21!. Phải mod sau mỗi phép nhân.</p>}
          wrong={'return (n * fact(n - 1)) ;  // mod ở main'}
          right={'return n * fact(n - 1) % MOD;'}
        />
        <Mistake
          title="4. Bước quy về không tiến tới điểm dừng"
          why={<p>Gọi với tham số không đổi hoặc nhảy qua điểm dừng (n − 2 từ số lẻ tới −1) làm hàm không bao giờ dừng.</p>}
          wrong={'int g(int n) {\n    if (n == 0) return 0;\n    return g(n - 2) + 1;  // n lẻ: 1 → −1 → −3 ...\n}'}
          right={'int g(int n) {\n    if (n <= 0) return 0;\n    return g(n - 2) + 1;\n}'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Định nghĩa của đối tượng tự nhắc đến chính nó: dãy truy hồi, cây, biểu thức lồng nhau, fractal.</li>
            <li>Bài cỡ n tách được thành bài cùng dạng nhưng nhỏ hơn: tháp Hà Nội (C2), sinh cấu hình (C3–C5), chia để trị (C10).</li>
            <li>Thấy cây gọi có nhánh lặp lại: dấu hiệu cần nhớ, tức quy hoạch động (nhóm E).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tổng chữ số đệ quy',
              level: 'dễ',
              statement: <p>Viết hàm đệ quy tính tổng các chữ số của n ≤ 10^18.</p>,
              hints: [<>Điểm dừng n = 0; bước quy về: chữ số cuối n % 10 cộng tổng chữ số của n / 10.</>],
              solution: <p>s(n) = n == 0 ? 0 : n % 10 + s(n / 10). Độ sâu ≤ 19.</p>,
            },
            {
              title: 'Lũy thừa đệ quy',
              level: 'trung bình',
              statement: <p>Tính a^b mod m với b ≤ 10^18 bằng đệ quy, không quá 70 tầng.</p>,
              hints: [<>a^b = (a^(b/2))² nếu b chẵn, nhân thêm a nếu b lẻ.</>, <>Mỗi tầng chia đôi b.</>],
              solution: <p>p(a, b) = b == 0 ? 1 : (t = p(a, b / 2), t·t·(b lẻ ? a : 1)) mod m. Độ sâu log2 b ≈ 60. (Xem bài A9.)</p>,
            },
            {
              title: 'Đếm cách leo thang',
              level: 'trung bình',
              statement: <p>Leo n ≤ 70 bậc, mỗi bước 1, 2 hoặc 3 bậc. Có bao nhiêu cách?</p>,
              hints: [<>cách(n) = cách(n−1) + cách(n−2) + cách(n−3), cách(0) = 1, cách âm = 0.</>, <>Đệ quy thường có 3 nhánh mỗi nút: phải nhớ.</>],
              solution: <p>Đệ quy có nhớ, O(n). Với n = 70 đáp án khoảng 2,07·10^18, vẫn vừa long long; n = 80 thì vượt (khoảng 9,2·10^20).</p>,
            },
          ]}
        />
      </Sec>

      <Sec id="tu-kiem-tra">
        <Quiz questions={quiz} />
      </Sec>
    </>
  );
}

const lesson: LessonDef = { meta, sim, quiz, Content };
export default lesson;
