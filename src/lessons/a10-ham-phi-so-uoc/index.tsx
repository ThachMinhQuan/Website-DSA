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
        <Problem name="Số ước" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> số nguyên dương <M>{'n'}</M>. Với mỗi số, in ba giá trị:
          </p>
          <ul>
            <li>
              <M>{'\\varphi(n)'}</M>: số các số <M>{'k'}</M> trong <M>{'1..n'}</M> nguyên tố cùng nhau với <M>{'n'}</M> (<M>{'\\gcd(k, n) = 1'}</M>);
            </li>
            <li>
              <M>{'d(n)'}</M>: số ước dương của <M>{'n'}</M>;
            </li>
            <li>
              <M>{'\\sigma(n)'}</M>: tổng các ước dương của <M>{'n'}</M>.
            </li>
          </ul>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; <M>{'q'}</M> dòng sau, mỗi dòng một số <M>{'n'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng, mỗi dòng ba số <M>{'\\varphi(n)\\ d(n)\\ \\sigma(n)'}</M>.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le q \\le 10'}</M>; <M>{'1 \\le n \\le 10^{12}'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cách ngây thơ: duyệt <M>{'k = 1..n'}</M>, đếm ước và tính <M>{'\\gcd(k, n)'}</M>. Với <M>{'n = 10^{12}'}</M> là <M>{'10^{12}'}</M> bước, không thể. Duyệt ước đến{' '}
            <M>{'\\sqrt n'}</M> cho được <M>{'d(n)'}</M> và <M>{'\\sigma(n)'}</M> trong <M>{'10^6'}</M> bước, nhưng <M>{'\\varphi(n)'}</M> vẫn chưa có cách.
          </p>
          <p>
            Ý tưởng: cả ba đại lượng đều tính thẳng từ dạng phân tích <M>{'n = p_1^{e_1} p_2^{e_2} \\cdots p_k^{e_k}'}</M>.
          </p>
          <p>
            <b>Số ước.</b> Mỗi ước có dạng <M>{'p_1^{a_1} \\cdots p_k^{a_k}'}</M> với <M>{'0 \\le a_i \\le e_i'}</M>. Mỗi <M>{'a_i'}</M> có <M>{'e_i + 1'}</M> cách chọn, chọn độc lập:
          </p>
          <MB>{'d(n) = (e_1 + 1)(e_2 + 1)\\cdots(e_k + 1)'}</MB>
          <p>
            <b>Tổng ước.</b> Khai triển tích dưới đây, mỗi số hạng là đúng một ước, mỗi ước xuất hiện đúng một lần:
          </p>
          <MB>{'\\sigma(n) = \\prod_{i=1}^{k} \\left(1 + p_i + p_i^2 + \\cdots + p_i^{e_i}\\right) = \\prod_{i=1}^{k} \\frac{p_i^{e_i+1} - 1}{p_i - 1}'}</MB>
          <p>
            <b>Hàm phi.</b> Số <M>{'k'}</M> không nguyên tố cùng nhau với <M>{'n'}</M> khi và chỉ khi nó chia hết cho ít nhất một <M>{'p_i'}</M>. Loại các bội của <M>{'p_1'}</M> (chiếm{' '}
            <M>{'1/p_1'}</M>), rồi các bội của <M>{'p_2'}</M> trong phần còn lại (cũng chiếm <M>{'1/p_2'}</M>), …:
          </p>
          <MB>{'\\varphi(n) = n \\left(1 - \\frac{1}{p_1}\\right)\\left(1 - \\frac{1}{p_2}\\right)\\cdots\\left(1 - \\frac{1}{p_k}\\right)'}</MB>
          <p>
            Vậy chỉ cần phân tích <M>{'n'}</M> bằng thử chia như bài A3, A6 (tới <M>{'\\sqrt n = 10^6'}</M>), rồi nhân các nhân tử. Ví dụ <M>{'12 = 2^2 \\cdot 3'}</M>:{' '}
            <M>{'\\varphi = 12 \\cdot \\tfrac12 \\cdot \\tfrac23 = 4'}</M> (các số 1, 5, 7, 11), <M>{'d = 3 \\cdot 2 = 6'}</M>, <M>{'\\sigma = (1+2+4)(1+3) = 28'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Pha đầu thử chia để tách các thừa số. Pha sau, bảng đầu tiên ghi nhân tử mỗi thừa số góp vào phi, cnt, sum. Bảng ước bên dưới cho thấy vì sao nhân: mỗi ước mới là một ước cũ nhân với
          một lũy thừa của <M>{'p'}</M>. Với <M>{'n \\le 60'}</M> có thêm dãy 1..n, các số bị gạch khi tính phi.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Áp công thức cho 360 = 2³ · 3² · 5 (sinh từ mô phỏng, chỉ lấy các bước nhân):</p>
        <HandTrace def={sim} input="360" anchors={['f-phi', 'f-dem', 'f-tong']} cols={['p', 'e', 'phi', 'cnt', 'sum']} caption="Mỗi thừa số cập nhật phi, cnt, sum" />
        <p className="prose-ctq">
          φ(360) = 96, d(360) = 24, σ(360) = 15 · 13 · 6 = 1170. Nếu đếm tay 24 ước của 360 rồi cộng, các em sẽ được đúng 1170.
        </p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Phân tích đúng.</b> Như bài A6: khi gặp <M>{'d'}</M> chia hết <M>{'x'}</M>, mọi số nguyên tố nhỏ hơn <M>{'d'}</M> đã bị chia hết khỏi <M>{'x'}</M>, nên <M>{'d'}</M> là số
            nguyên tố. Khi dừng (<M>{'d^2 > x'}</M>), nếu <M>{'x > 1'}</M> thì <M>{'x'}</M> không có ước nào trong <M>{'[2, \\sqrt x]'}</M>, nên <M>{'x'}</M> nguyên tố.
          </p>
          <p>
            <b>Số ước và tổng ước.</b> Theo định lý cơ bản của số học, ước <M>{'m'}</M> của <M>{'n'}</M> ứng một-một với bộ số mũ <M>{'(a_1, \\dots, a_k)'}</M>,{' '}
            <M>{'0 \\le a_i \\le e_i'}</M>. Đếm bộ cho <M>{'d(n)'}</M>. Khai triển tích <M>{'\\prod (1 + p_i + \\cdots + p_i^{e_i})'}</M> sinh đúng mỗi bộ một số hạng{' '}
            <M>{'p_1^{a_1}\\cdots p_k^{a_k}'}</M>, nên tổng là <M>{'\\sigma(n)'}</M>.
          </p>
          <p>
            <b>Hàm phi.</b> Trong <M>{'1..n'}</M>, số bội của <M>{'p_1'}</M> là <M>{'n/p_1'}</M>. Theo định lý phần dư Trung Hoa (bài A16), với các số nguyên tố khác nhau, việc chia
            hết cho <M>{'p_1'}</M> và cho <M>{'p_2'}</M> độc lập trên <M>{'1..n'}</M>: tỉ lệ số không chia hết cho cả hai là <M>{'(1 - 1/p_1)(1 - 1/p_2)'}</M>. Có thể kiểm tra bằng
            bao hàm loại trừ (bài A14):
          </p>
          <MB>{'n - \\frac{n}{p_1} - \\frac{n}{p_2} + \\frac{n}{p_1 p_2} = n\\left(1 - \\frac{1}{p_1}\\right)\\left(1 - \\frac{1}{p_2}\\right)'}</MB>
          <p>
            Trong code, <code>phi = phi / p * (p - 1)</code> luôn là phép chia hết: sau khi xử lý <M>{'p_1, \\dots, p_{i-1}'}</M>, <M>{'\\mathrm{phi} = n \\prod_{j<i} (p_j - 1)/p_j'}</M>{' '}
            vẫn chứa thừa số <M>{'p_i^{e_i}'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Thử chia: <M>{'O(\\sqrt n)'}</M>, trường hợp xấu nhất là <M>{'n'}</M> nguyên tố (khoảng <M>{'5 \\cdot 10^5'}</M> số lẻ cần thử với <M>{'n \\approx 10^{12}'}</M>). Áp công
            thức: <M>{'n'}</M> có không quá 40 thừa số tính cả số mũ, nên <M>{'O(\\log n)'}</M>. Bộ nhớ <M>{'O(\\log n)'}</M> cho danh sách thừa số.
          </p>
          <ul>
            <li>C++: 10 số nguyên tố gần 10^12, tổng 5·10^6 phép chia, chạy rất nhanh.</li>
            <li>
              Python: mỗi vòng <code>while</code> tốn vài trăm nano giây, 5·10^6 vòng mất khoảng 0,7 giây, đã sát giới hạn (xem số đo). Nhiều số hơn thì cần thuật toán khác: Pollard rho (bài A18), hoặc sàng spf
              (bài A6) khi <M>{'n \\le 10^7'}</M>.
            </li>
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
          maxHeight="34rem"
        />
        <Callout>
          <p>
            Cần <M>{'\\varphi'}</M> của mọi số từ 1 đến <M>{'N \\le 10^7'}</M>: dùng sàng phi. Khởi tạo <code>phi[i] = i</code>; với mỗi số nguyên tố <M>{'p'}</M> (là số còn{' '}
            <code>phi[p] == p</code> khi tới lượt), duyệt mọi bội <M>{'j'}</M> của <M>{'p'}</M> và làm <code>phi[j] -= phi[j] / p</code>. Độ phức tạp <M>{'O(N \\log \\log N)'}</M>.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên thừa số nguyên tố lớn còn lại"
          why={<p>Với n = 2 · 999983, vòng thử chia chỉ tìm được 2. Phần còn lại 999983 &gt; 1 cũng là một thừa số. Bỏ nó thì cả ba kết quả đều sai.</p>}
          wrong={'for (long long d = 2; d * d <= x; d++) { ... }\n// hết, áp công thức luôn'}
          right={'for (long long d = 2; d * d <= x; d++) { ... }\nif (x > 1) f.push_back({x, 1});'}
        />
        <Mistake
          title="2. Tràn số khi tính phi hoặc tổng ước"
          why={
            <p>
              <code>phi * (p - 1)</code> có thể vượt <code>long long</code> khi n gần 10^18. Tính σ bằng <code>(pow(p, e + 1) - 1) / (p - 1)</code> cũng tràn khi p^(e+1) lớn, và{' '}
              <code>pow</code> trả về <code>double</code> mất chính xác.
            </p>
          }
          wrong={'phi = phi * (p - 1) / p;\nsum *= (pow(p, e + 1) - 1) / (p - 1);'}
          right={'phi = phi / p * (p - 1);\nlong long term = 1, s = 1;\nfor (int k = 0; k < e; k++) { term *= p; s += term; }\nsum *= s;'}
        />
        <Mistake
          title="3. Nhân số mũ thay vì (số mũ + 1)"
          why={<p>Quên trường hợp số mũ bằng 0 (ước không chứa p). Với n = 12 = 2² · 3, viết cnt *= e cho 2 · 1 = 2, đúng phải là 3 · 2 = 6.</p>}
          wrong={'cnt *= e;'}
          right={'cnt *= e + 1;'}
        />
        <Mistake
          title="4. Đếm ước bằng vòng d * d <= n nhưng đếm trùng căn"
          why={<p>Khi n là số chính phương, d = √n và n / d là cùng một ước. Cộng cả hai làm d(36) thành 10 thay vì 9.</p>}
          wrong={'for (long long d = 1; d * d <= n; d++)\n    if (n % d == 0) cnt += 2;'}
          right={'for (long long d = 1; d * d <= n; d++)\n    if (n % d == 0) cnt += (d * d == n) ? 1 : 2;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề hỏi số ước, tổng ước, số cặp/số phân số tối giản, số k ≤ n có gcd(k, n) = 1: phân tích rồi áp công thức.</li>
            <li>Đếm cặp (a, b) với gcd(a, b) = g: chia cho g, quy về đếm số nguyên tố cùng nhau, cần φ.</li>
            <li>Tìm số có nhiều ước nhất trong một đoạn: dùng công thức d(n) để duyệt dạng phân tích thay vì duyệt từng số.</li>
            <li>Rút gọn số mũ khổng lồ: a^φ(m) ≡ 1 (mod m) khi gcd(a, m) = 1 (định lý Euler, mở rộng định lý Fermat nhỏ ở bài A9).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Số phân số tối giản',
              level: 'dễ',
              statement: <p>Cho n ≤ 10^6. Đếm số phân số tối giản a/b với 0 &lt; a &lt; b ≤ n.</p>,
              hints: [<>Với mẫu b cố định, số tử a hợp lệ là φ(b).</>, <>Tính φ cho mọi b ≤ n bằng sàng phi.</>],
              solution: <p>Đáp số φ(2) + φ(3) + … + φ(n). Sàng phi O(n log log n), cộng dồn bằng long long vì tổng cỡ 3n²/π² ≈ 3·10^11.</p>,
            },
            {
              title: 'Ước chính phương',
              level: 'trung bình',
              statement: <p>Cho n ≤ 10^12. Đếm số ước của n là số chính phương.</p>,
              hints: [<>Ước chính phương có mọi số mũ chẵn.</>, <>Với p^e, số mũ chẵn chọn được từ 0, 2, 4, …, tức ⌊e/2⌋ + 1 cách.</>],
              solution: <p>Phân tích n, nhân các (⌊e/2⌋ + 1). Ví dụ 72 = 2³ · 3²: (1 + 1)(1 + 1) = 4 ước chính phương 1, 4, 9, 36.</p>,
            },
            {
              title: 'Tổng gcd',
              level: 'khó',
              statement: <p>Cho n ≤ 10^12. Tính gcd(1, n) + gcd(2, n) + … + gcd(n, n).</p>,
              hints: [
                <>Gom theo giá trị g = gcd(k, n). g phải là ước của n.</>,
                <>Số k ≤ n có gcd(k, n) = g bằng số k' ≤ n/g có gcd(k', n/g) = 1, tức φ(n/g).</>,
              ],
              solution: <p>Đáp số Σ g · φ(n/g) trên mọi ước g của n. Phân tích n một lần, sinh mọi ước (tối đa 6720 ước với n ≤ 10^12), tính φ(n/g) từ chính các thừa số của n.</p>,
            },
            {
              title: 'Số nhỏ nhất có đúng k ước',
              level: 'khó',
              statement: <p>Cho k ≤ 1000. Tìm số n nhỏ nhất có đúng k ước, biết đáp án ≤ 10^18.</p>,
              hints: [<>n nhỏ nhất nên dùng các số nguyên tố nhỏ nhất 2, 3, 5, … với số mũ không tăng.</>, <>Quay lui trên số mũ, cắt nhánh khi tích vượt 10^18.</>],
              solution: (
                <p>
                  Quay lui: thử số mũ e cho số nguyên tố thứ i với e không vượt số mũ trước, nhân vào tích và (e + 1) vào số ước; dừng khi số ước bằng k và cập nhật đáp án. Kiểm tra tràn trước mỗi phép
                  nhân.
                </p>
              ),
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
