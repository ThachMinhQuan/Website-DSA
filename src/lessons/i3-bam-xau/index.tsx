import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="So đoạn" file={meta.problemFile}>
          <p>
            Cho xâu s gồm chữ thường và q câu hỏi. Mỗi câu hỏi cho bốn số l1 r1 l2 r2: đoạn s[l1..r1] có giống hệt đoạn s[l2..r2] không (cùng độ dài và cùng từng ký tự)? Vị trí đánh số từ 1, hai đoạn
            được phép chồng lên nhau.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là s; dòng 2 là q; q dòng sau, mỗi dòng l1 r1 l2 r2. <b>Kết quả ra:</b> mỗi câu hỏi một dòng YES hoặc NO.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ |s| ≤ 10<sup>5</sup>, 1 ≤ q ≤ 5·10<sup>4</sup>, 1 ≤ l ≤ r ≤ |s|.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            So trực tiếp mỗi câu hỏi tốn tới 10<sup>5</sup> phép so sánh, 5·10<sup>4</sup> câu là 5·10<sup>9</sup>: quá chậm. Ta muốn biến mỗi đoạn thành <b>một con số</b> (mã băm) để so hai đoạn chỉ
            bằng một phép so sánh.
          </p>
          <ul>
            <li>
              <b>Coi xâu là một số:</b> mã a = 1, b = 2, …; xâu c₁c₂…cₖ ứng với số c₁·B<sup>k−1</sup> + … + cₖ trong hệ cơ số B (B = 131), lấy dư cho một số nguyên tố lớn M để vừa kiểu số.
            </li>
            <li>
              <b>Mã tiền tố:</b> h[0] = 0, h[i + 1] = h[i]·B + c[i]. Giống như viết thêm một chữ số vào cuối một số thập phân: nhân 10 rồi cộng.
            </li>
            <li>
              <b>Mã một đoạn:</b> h[r] − h[l]·B<sup>r−l</sup>. Ví dụ hệ thập phân: số 52734, muốn lấy "734" thì lấy 52734 − 52·10<sup>3</sup>.
            </li>
            <li>
              <b>Va chạm:</b> hai đoạn khác nhau có thể trùng mã. Dùng hai mô-đun độc lập (10<sup>9</sup>+7 và 998244353) thì xác suất này cỡ 10<sup>−18</sup> mỗi cặp.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['doan', 'so']} cols={['đoạn 1', 'đoạn 2', 'mã 1', 'mã 2', 'kết quả']} caption="Ví dụ 1: mã 1, mã 2 là mã theo M₁ của hai đoạn" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Không lấy dư thì h[r] − h[l]·B<sup>r−l</sup> đúng bằng số ứng với đoạn [l, r), và hai đoạn cùng độ dài bằng nhau khi và chỉ khi hai số đó bằng nhau (vì mỗi mã ký tự 1..26 &lt; B, nên đó là
            cách viết duy nhất trong hệ cơ số B). Lấy dư giữ nguyên chiều "giống nhau thì cùng mã", nên trả lời NO luôn đúng. Chiều ngược lại chỉ sai khi va chạm.
          </p>
          <p>
            Hai xâu khác nhau cùng độ dài L cho ra hiệu là một đa thức bậc &lt; L theo B, khác 0, có tối đa L − 1 nghiệm theo mô-đun M. Nếu B được chọn ngẫu nhiên thì xác suất va chạm ≤ L/M ≈ 10
            <sup>−4</sup> với một mô-đun; hai mô-đun độc lập thì cỡ 10<sup>−8</sup> trở xuống.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Dựng p (luỹ thừa của B) và h: O(n). Mỗi câu hỏi bốn lần lấy mã, mỗi lần O(1): tổng O(n + q). Bộ nhớ O(n) cho bốn mảng.</p>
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Trong kỳ thi có thể bị chèn test chống băm khi B và M cố định và ai cũng biết. Cách phòng: chọn B ngẫu nhiên lúc chạy (ví dụ từ đồng hồ hệ thống), hoặc dùng mô-đun 2<sup>61</sup> − 1. Bài
            này dùng B cố định để kết quả mô phỏng giống hệt code.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Kết quả âm"
          why={<p>Trong C++, phép % giữ dấu số bị chia: h[r] − h[l]·p &lt; 0 thì mã âm, hai đoạn giống nhau có thể ra hai mã khác nhau (−5 và M − 5).</p>}
          wrong={'return (h[r] - h[l] * p[r - l] % M) % M;'}
          right={'return ((h[r] - h[l] * p[r - l]) % M + M) % M;'}
        />
        <Mistake
          title="2. Tràn số khi nhân"
          why={<p>h[l] và p[len] đều có thể gần 10^9: tích cỡ 10^18 vượt int.</p>}
          wrong={'vector<int> h(n + 1), p(n + 1);'}
          right={'vector<long long> h(n + 1), p(n + 1);'}
        />
        <Mistake
          title="3. Dùng tràn tự nhiên 2^64 với cơ số chẵn hoặc test cố tình"
          why={<p>unsigned long long tự lấy dư 2^64. Có họ xâu (dãy Thue–Morse) làm mọi cơ số trùng mã với mô-đun 2^64; đề có thể có test như vậy.</p>}
          wrong={'unsigned long long h = h * B + c;  // ngầm lấy dư 2^64'}
          right={'h1 = (h1 * B + c) % M1;\nh2 = (h2 * B + c) % M2;  // hai mô-đun nguyên tố'}
        />
        <Mistake
          title="4. Quên so độ dài"
          why={<p>Hai đoạn khác độ dài vẫn có thể cùng mã (ví dụ đoạn bắt đầu bằng ký tự mã 0, hoặc va chạm); phải trả lời NO ngay.</p>}
          wrong={'same = get(l1, r1) == get(l2, r2);'}
          right={'same = (r1 - l1 == r2 - l2) && get(l1, r1) == get(l2, r2);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Rất nhiều câu hỏi "hai đoạn có bằng nhau không": dựng mã tiền tố một lần, trả lời O(1).</li>
            <li>Cần so đoạn bên trong vòng lặp của thuật toán khác (chặt nhị phân độ dài, đếm xâu con khác nhau theo độ dài): băm biến bước so O(L) thành O(1).</li>
            <li>Chấp nhận được xác suất sai cực nhỏ; nếu đề cần chắc chắn tuyệt đối thì dùng KMP, hàm Z hoặc mảng hậu tố.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm lần xuất hiện bằng băm',
              level: 'dễ',
              statement: <p>Giải lại bài TIMMAU (I2) với |T|, |P| ≤ 10^6 bằng băm.</p>,
              hints: [<>Tính mã của P một lần, so với mã của từng đoạn T dài |P|.</>],
              solution: <p>Mã tiền tố của T, mỗi vị trí i so get(i, i + m) với mã P. O(n + m).</p>,
            },
            {
              title: 'Tiền tố chung dài nhất',
              level: 'trung bình',
              statement: <p>Mỗi câu hỏi cho i, j: tìm độ dài tiền tố chung dài nhất của hai hậu tố bắt đầu ở i và j.</p>,
              hints: [<>Nếu hai đoạn dài L bằng nhau thì mọi L' &lt; L cũng vậy: chặt nhị phân L.</>],
              solution: <p>Chặt nhị phân L, kiểm tra bằng so mã. O(log n) mỗi câu hỏi.</p>,
            },
            {
              title: 'Xâu con lặp dài nhất',
              level: 'khó',
              statement: <p>Tìm độ dài lớn nhất L sao cho có một xâu con dài L xuất hiện ít nhất hai lần trong s (n ≤ 10^5).</p>,
              hints: [<>Có lặp dài L thì cũng có lặp dài L − 1.</>, <>Với L cố định, đưa mã của mọi đoạn dài L vào tập hợp, xem có trùng không.</>],
              solution: <p>Chặt nhị phân L, mỗi lần kiểm tra O(n) (dùng sort hoặc unordered_set các cặp mã). Tổng O(n log n).</p>,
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
