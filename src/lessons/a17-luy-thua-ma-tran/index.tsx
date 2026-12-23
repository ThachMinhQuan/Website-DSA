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
        <Problem name="Ma trận" file={meta.problemFile}>
          <p>
            Dãy <M>{'a'}</M> cho bởi <M>{'k'}</M> giá trị đầu <M>{'a_0, \\dots, a_{k-1}'}</M> và công thức truy hồi
          </p>
          <MB>{'a_n = c_1 a_{n-1} + c_2 a_{n-2} + \\cdots + c_k a_{n-k} \\pmod{10^9 + 7} \\quad (n \\ge k)'}</MB>
          <p>
            Trả lời <M>{'q'}</M> câu hỏi: tính <M>{'a_n'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'k'}</M>; dòng 2 là <M>{'c_1, \\dots, c_k'}</M>; dòng 3 là <M>{'a_0, \\dots, a_{k-1}'}</M>; dòng 4 là <M>{'q'}</M>; dòng 5 gồm <M>{'q'}</M>{' '}
            số <M>{'n'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le k \\le 10'}</M>; <M>{'0 \\le c_i, a_i < 10^9 + 7'}</M>; <M>{'q \\le 10'}</M>; <M>{'0 \\le n \\le 10^{18}'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Tính lần lượt <M>{'a_k, a_{k+1}, \\dots, a_n'}</M> tốn <M>{'O(nk)'}</M>: với <M>{'n = 10^{18}'}</M> là không thể. Cách thoát: biểu diễn <b>một bước</b> của truy hồi bằng phép
            nhân ma trận, rồi dùng lũy thừa nhanh (bài A9) để nhảy <M>{'n'}</M> bước bằng <M>{'O(\\log n)'}</M> phép nhân.
          </p>
          <p>
            <b>Nhân ma trận.</b> Với ma trận vuông <M>{'A, B'}</M> cỡ <M>{'k \\times k'}</M>, ô <M>{'(i, j)'}</M> của <M>{'C = AB'}</M> là hàng <M>{'i'}</M> của <M>{'A'}</M> nhân cột{' '}
            <M>{'j'}</M> của <M>{'B'}</M>:
          </p>
          <MB>{'C_{ij} = \\sum_{t=0}^{k-1} A_{it} B_{tj}'}</MB>
          <p>
            Phép nhân ma trận có tính kết hợp <M>{'(AB)C = A(BC)'}</M>, nên lũy thừa nhanh dùng được, nhưng không giao hoán.
          </p>
          <p>
            <b>Ma trận chuyển.</b> Gom <M>{'k'}</M> giá trị liền nhau thành vector trạng thái. Với Fibonacci (<M>{'k = 2'}</M>):
          </p>
          <MB>{'\\begin{pmatrix} F_{m} \\\\ F_{m-1} \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix} \\begin{pmatrix} F_{m-1} \\\\ F_{m-2} \\end{pmatrix} \\quad\\Rightarrow\\quad \\begin{pmatrix} F_{n} \\\\ F_{n-1} \\end{pmatrix} = T^{\\,n-1} \\begin{pmatrix} F_{1} \\\\ F_{0} \\end{pmatrix}'}</MB>
          <p>
            Tổng quát: hàng 0 của <M>{'T'}</M> là <M>{'(c_1, \\dots, c_k)'}</M>, các hàng dưới có một số 1 ngay dưới đường chéo để dời giá trị cũ xuống.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mỗi phép nhân ma trận hiện ra ba bảng A × B = kết quả. Ô đang tính được tô, cùng với hàng của A và cột của B dùng để tính nó. Giữa các phép nhân, mô phỏng hiện T, res và base.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Fibonacci với n = 10, cần T⁹ (sinh từ mô phỏng, chỉ các bước của vòng lặp):</p>
        <HandTrace def={sim} input={'2\n1 1\n0 1\n10'} anchors={['vong', 'tra-loi']} cols={['e', 'bit thấp', 'số phép nhân ma trận']} caption="Số mũ còn lại và số phép nhân đã làm" />
        <p className="prose-ctq">9 = 1001₂: 4 lần bình phương và 2 lần nhân vào res, F₁₀ = 55.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Ma trận chuyển đúng.</b> Gọi <M>{'v_m = (a_m, a_{m-1}, \\dots, a_{m-k+1})^T'}</M>. Hàng 0 của <M>{'T v_{m-1}'}</M> là <M>{'\\sum c_j a_{m-j} = a_m'}</M>; hàng{' '}
            <M>{'i \\ge 1'}</M> chỉ có số 1 ở cột <M>{'i - 1'}</M> nên cho <M>{'a_{m-i}'}</M>. Vậy <M>{'v_m = T v_{m-1}'}</M>, và bằng quy nạp{' '}
            <M>{'v_n = T^{\\,n-k+1} v_{k-1}'}</M>.
          </p>
          <p>
            <b>Lũy thừa nhanh đúng.</b> Chứng minh của bài A9 chỉ dùng tính kết hợp của phép nhân và phần tử đơn vị. Ma trận có cả hai (<M>{'I'}</M> là đơn vị). Thứ tự nhân res · base không
            gây vấn đề vì cả hai đều là lũy thừa của cùng <M>{'T'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Một phép nhân ma trận <M>{'O(k^3)'}</M>; lũy thừa cần khoảng <M>{'2 \\log_2 n'}</M> phép nhân. Mỗi truy vấn <M>{'O(k^3 \\log n)'}</M>: với <M>{'k = 10'}</M>,{' '}
            <M>{'n = 10^{18}'}</M> là khoảng <M>{'1{,}2 \\cdot 10^5'}</M> phép nhân số. Bộ nhớ <M>{'O(k^2)'}</M>.
          </p>
          <ul>
            <li>C++: rất nhanh. Với k = 100 thì k³ log n ≈ 6·10^7 mỗi truy vấn, bắt đầu cần cẩn thận.</li>
            <li>Python: dùng zip và sum để nhân hàng với cột nhanh hơn ba vòng for lồng nhau (xem số đo).</li>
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
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Có thêm hằng số: <M>{'a_n = c_1 a_{n-1} + \\dots + d'}</M>, thêm một thành phần luôn bằng 1 vào vector trạng thái (ma trận cỡ <M>{'k + 1'}</M>). Cần tổng tiền tố{' '}
            <M>{'S_n = a_0 + \\dots + a_n'}</M>: thêm <M>{'S'}</M> vào vector với <M>{'S_n = S_{n-1} + a_n'}</M>.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Sai số mũ"
          why={<p>Vector ban đầu là (a[k−1], …, a[0]), ứng với chỉ số k − 1. Để tới a[n] cần n − (k − 1) = n − k + 1 bước. Dùng T^n sẽ ra a[n + k − 1].</p>}
          wrong={'Mat P = power(T, n);'}
          right={'if (n < k) { cout << a[n]; ... }\nMat P = power(T, n - k + 1);'}
        />
        <Mistake
          title="2. Khởi tạo res bằng ma trận 0"
          why={<p>0 · X = 0, kết quả luôn là ma trận 0. Phần tử đơn vị là ma trận I.</p>}
          wrong={'Mat res(k, vector<long long>(k, 0));'}
          right={'Mat res(k, vector<long long>(k, 0));\nfor (int i = 0; i < k; i++) res[i][i] = 1;'}
        />
        <Mistake
          title="3. Cộng dồn nhiều tích rồi mới lấy dư"
          why={<p>Mỗi tích A[i][t]·B[t][j] tới 10^18; cộng hai tích đã gần tràn long long, cộng 10 tích chắc chắn tràn.</p>}
          wrong={'long long s = 0;\nfor (int t = 0; t < k; t++) s += A[i][t] * B[t][j];\nC[i][j] = s % MOD;'}
          right={'long long s = 0;\nfor (int t = 0; t < k; t++) s = (s + A[i][t] * B[t][j]) % MOD;\nC[i][j] = s;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Truy hồi tuyến tính với hệ số cố định và n rất lớn (10^9 đến 10^18).</li>
            <li>Đếm số đường đi độ dài đúng L trên đồ thị nhỏ: lũy thừa L của ma trận kề.</li>
            <li>Quy hoạch động có ít trạng thái, chuyển trạng thái giống nhau ở mọi bước, số bước rất lớn.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Lát gạch 2 × n',
              level: 'dễ',
              statement: <p>Đếm số cách lát hình chữ nhật 2 × n bằng các viên gạch 1 × 2, n ≤ 10^18, mod 10^9 + 7.</p>,
              hints: [<>Xét cột đầu: một viên đứng, hoặc hai viên nằm chồng nhau.</>],
              solution: <p>f(n) = f(n − 1) + f(n − 2), f(0) = f(1) = 1: chính là Fibonacci, dùng ma trận [[1, 1], [1, 0]].</p>,
            },
            {
              title: 'Đường đi độ dài L',
              level: 'trung bình',
              statement: <p>Đồ thị có hướng n ≤ 50 đỉnh. Đếm số đường đi (được lặp đỉnh) độ dài đúng L ≤ 10^18 từ đỉnh s đến đỉnh t, mod 10^9 + 7.</p>,
              hints: [<>(A²)[s][t] = Σ A[s][u]·A[u][t]: số đường đi độ dài 2.</>],
              solution: <p>Đáp án là ô (s, t) của A^L. O(n³ log L) ≈ 7,5·10^6 phép nhân.</p>,
            },
            {
              title: 'Tổng các số Fibonacci',
              level: 'khó',
              statement: <p>Tính F(0) + F(1) + … + F(n) mod 10^9 + 7 với n ≤ 10^18.</p>,
              hints: [<>Thêm S_n vào vector trạng thái: S_n = S_(n−1) + F_n = S_(n−1) + F_(n−1) + F_(n−2).</>, <>Hoặc dùng đẳng thức S_n = F_(n+2) − 1.</>],
              solution: <p>Vector (F_n, F_(n−1), S_(n−1)) với ma trận 3 × 3, hoặc tính F_(n+2) − 1 bằng ma trận 2 × 2.</p>,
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
