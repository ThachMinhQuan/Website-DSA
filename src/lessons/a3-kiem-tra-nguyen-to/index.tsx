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
        <Problem name="Số nguyên tố" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> số nguyên <M>{'n'}</M>. Với mỗi số, in <code>YES</code> nếu <M>{'n'}</M> là số nguyên tố; ngược lại in <code>NO</code> và ước nhỏ nhất lớn hơn 1 của{' '}
            <M>{'n'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; <M>{'q'}</M> dòng sau, mỗi dòng một số <M>{'n'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng theo yêu cầu.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le q \\le 10'}</M>; <M>{'2 \\le n \\le 10^{12}'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>Ví dụ 1: 91 = 7 · 13 nên in NO 7; 10^12 chẵn nên ước nhỏ nhất là 2.</p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Số nguyên tố là số lớn hơn 1 chỉ có hai ước là 1 và chính nó. Cách làm theo đúng định nghĩa: thử chia <M>{'n'}</M> cho mọi <M>{'d'}</M> từ 2 đến <M>{'n - 1'}</M>. Với{' '}
            <M>{'n = 10^{12}'}</M> nguyên tố, đó là <M>{'10^{12}'}</M> phép chia cho mỗi số: không thể kịp.
          </p>
          <p>
            Quan sát: các ước của <M>{'n'}</M> đi theo cặp <M>{'(d, n/d)'}</M>. Ví dụ với 36: (1, 36), (2, 18), (3, 12), (4, 9), (6, 6). Trong mỗi cặp, một số <M>{'\\le \\sqrt n'}</M>{' '}
            và số kia <M>{'\\ge \\sqrt n'}</M>. Vậy nếu <M>{'n'}</M> có ước nào khác 1 và <M>{'n'}</M>, thì nó có một ước như vậy không vượt quá <M>{'\\sqrt n'}</M>. Chỉ cần thử{' '}
            <M>{'d \\le \\sqrt n'}</M>, tức là khoảng <M>{'10^6'}</M> lần với <M>{'n = 10^{12}'}</M>.
          </p>
          <p>
            Thêm một cải tiến nhỏ: kiểm tra 2 riêng, sau đó chỉ thử các <M>{'d'}</M> lẻ. Số lần thử giảm còn một nửa. Ước đầu tiên tìm được khi thử tăng dần chính là ước nhỏ nhất, đúng
            thứ đề hỏi.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Trục số chia theo thang logarit, nên <M>{'d'}</M> và <M>{'n/d'}</M> nằm đối xứng nhau qua vạch <M>{'\\sqrt n'}</M>. Mỗi lần thử một <M>{'d'}</M> ở vùng tô nhạt bên trái, cung
          gạch nối nó với <M>{'n/d'}</M> bên phải: một phép chia trả lời cho cả hai phía.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">n = 91, √91 ≈ 9,54. Bảng sinh từ chính mô phỏng.</p>
        <HandTrace def={sim} input="91" anchors={['chan', 'chia', 'tim-thay']} cols={['d', 'd·d', 'n mod d']} caption="Thử 2, rồi các số lẻ" />
        <p className="prose-ctq">Dừng ở d = 7 với 91 = 7 · 13. Số 13 &gt; √91 không bao giờ phải thử.</p>
        <HandTrace def={sim} input="49" anchors={['vong', 'tim-thay']} cols={['d', 'd·d']} caption="n = 49: ước 7 nằm đúng tại √n, điều kiện d·d ≤ n phải có dấu bằng" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bổ đề.</b> Nếu <M>{'n'}</M> là hợp số thì <M>{'n'}</M> có một ước <M>{'d'}</M> với <M>{'2 \\le d \\le \\sqrt n'}</M>.
          </p>
          <p>
            Chứng minh: <M>{'n = a \\cdot b'}</M> với <M>{'1 < a \\le b < n'}</M>. Nếu <M>{'a > \\sqrt n'}</M> thì <M>{'b \\ge a > \\sqrt n'}</M> và <M>{'a \\cdot b > n'}</M>, mâu thuẫn.
            Vậy <M>{'a \\le \\sqrt n'}</M>.
          </p>
          <p>
            Do đó, nếu không có <M>{'d \\le \\sqrt n'}</M> nào chia hết <M>{'n'}</M> thì <M>{'n'}</M> nguyên tố. Bỏ qua số chẵn là đúng vì khi <M>{'n'}</M> lẻ, mọi ước của nó đều lẻ.
          </p>
          <p>
            Ước nhỏ nhất lớn hơn 1, gọi là <M>{'p'}</M>, luôn là số nguyên tố: nếu <M>{'p'}</M> có ước <M>{'1 < e < p'}</M> thì <M>{'e'}</M> cũng là ước của <M>{'n'}</M> và nhỏ hơn{' '}
            <M>{'p'}</M>, trái với cách chọn <M>{'p'}</M>.
          </p>
          <MB>{'\\text{số lần thử} \\le 1 + \\left\\lfloor \\frac{\\sqrt n - 1}{2} \\right\\rfloor'}</MB>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi số tốn <M>{'O(\\sqrt n)'}</M> thời gian, <M>{'O(1)'}</M> bộ nhớ. Trường hợp xấu nhất là <M>{'n'}</M> nguyên tố hoặc tích của hai số nguyên tố gần bằng nhau: vòng lặp chạy
            gần hết đến <M>{'\\sqrt n'}</M>.
          </p>
          <ul>
            <li>
              C++: khoảng <M>{'5 \\cdot 10^5'}</M> phép chia cho mỗi số <M>{'10^{12}'}</M>; 10 số vẫn rất nhanh. Phép chia 64 bit chậm hơn phép cộng vài chục lần, nên{' '}
              <M>{'n \\le 10^{14}'}</M> với vài số vẫn kịp, <M>{'10^{18}'}</M> thì không.
            </li>
            <li>
              Python: viết bằng <code>for d in range(...)</code> nhanh hơn vòng <code>while</code> tự tăng d khoảng 4 lần (đo trên máy soạn bài: 0,36 giây so với 1,7 giây cho 10 số
              nguyên tố gần 10^12). Cận trên tính bằng <code>math.isqrt</code>, cho căn nguyên chính xác.
            </li>
            <li>
              Cần kiểm tra rất nhiều số (<M>{'10^5'}</M> số tới <M>{'10^7'}</M>): dùng sàng Eratosthenes (bài A4) thay vì thử chia từng số. Số tới <M>{'10^{18}'}</M>: Miller-Rabin
              (bài A18).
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
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Cần hàm trả lời đúng/sai thì viết <code>bool isPrime(long long n) {'{'} return n &gt;= 2 &amp;&amp; smallestDivisor(n) == n; {'}'}</code>. Nhớ trường hợp <M>{'n < 2'}</M>: 0 và
            1 không phải số nguyên tố.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Coi 1 là số nguyên tố"
          why={<p>Hàm thử chia không tìm thấy ước nào của 1 nên trả về "nguyên tố". Phải loại n &lt; 2 trước.</p>}
          wrong={'bool isPrime(int n) {\n    for (int d = 2; d * d <= n; d++)\n        if (n % d == 0) return false;\n    return true;    // isPrime(1) = true: sai\n}'}
          right={'bool isPrime(int n) {\n    if (n < 2) return false;\n    for (int d = 2; d * d <= n; d++)\n        if (n % d == 0) return false;\n    return true;\n}'}
        />
        <Mistake
          title="2. Dùng d < √n thay vì d ≤ √n"
          why={<p>Với n = 49 = 7·7, ước 7 nằm đúng tại √n. Điều kiện d * d &lt; n bỏ sót nó và kết luận 49 nguyên tố.</p>}
          wrong={'for (long long d = 3; d * d < n; d += 2)'}
          right={'for (long long d = 3; d * d <= n; d += 2)'}
        />
        <Mistake
          title="3. Tràn số ở d * d"
          why={<p>Khi n tới 10^12 mà d khai báo int, d * d tính bằng int và tràn khi d vượt khoảng 46 341, dù kết quả vẫn được so với long long.</p>}
          wrong={'long long n;\nfor (int d = 3; d * d <= n; d += 2)'}
          right={'long long n;\nfor (long long d = 3; d * d <= n; d += 2)'}
        />
        <Mistake
          title="4. Gọi sqrt mỗi vòng lặp"
          why={<p>Điều kiện d &lt;= sqrt(n) tính lại căn ở mỗi vòng (chậm) và dùng số thực (có thể sai với n lớn). Hoặc dùng d * d &lt;= n, hoặc tính giới hạn một lần rồi chỉnh cho đúng.</p>}
          wrong={'for (long long d = 3; d <= sqrt(n); d += 2)'}
          right={'for (long long d = 3; d * d <= n; d += 2)'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Hỏi về một vài số lớn (tới khoảng 10^12, 10^14): thử chia đến √n.</li>
            <li>Hỏi về rất nhiều số nhỏ (tới 10^7): sàng một lần rồi tra (bài A4, A6).</li>
            <li>Cần mọi ước của n: cùng vòng lặp đến √n, mỗi lần tìm thấy d thì ghi cả d và n/d (cẩn thận khi d = n/d).</li>
            <li>Cần phân tích thừa số nguyên tố của n: tiếp tục chia n cho d khi còn chia hết, rồi thử d tiếp theo (bài A6).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Liệt kê ước',
              level: 'dễ',
              statement: <p>Cho n ≤ 10^12. In mọi ước của n theo thứ tự tăng dần.</p>,
              hints: [<>Thử d đến √n; mỗi d chia hết thì có cả d và n/d.</>, <>Hai nửa: các d tăng dần, các n/d giảm dần.</>],
              solution: <p>Lưu các d vào mảng small, các n/d (khi n/d ≠ d) vào mảng big. In small rồi in big theo thứ tự ngược. O(√n).</p>,
            },
            {
              title: 'Số nguyên tố trong đoạn nhỏ',
              level: 'trung bình',
              statement: <p>Cho L ≤ R ≤ 10^9 với R − L ≤ 1000. Đếm số nguyên tố trong [L, R].</p>,
              hints: [<>1001 số, mỗi số thử chia tới khoảng 3·10^4 / 2 lần.</>],
              solution: <p>Kiểm tra từng số bằng hàm trong bài: khoảng 1,6·10^7 phép chia, kịp với C++. Đoạn dài hơn dùng sàng trên đoạn (bài A5).</p>,
            },
            {
              title: 'Tổng hai số nguyên tố',
              level: 'trung bình',
              statement: <p>Cho số chẵn n (4 ≤ n ≤ 10^9). Tìm hai số nguyên tố p ≤ q với p + q = n, p nhỏ nhất có thể.</p>,
              hints: [<>Thử p = 2, 3, 5, … và kiểm tra cả p lẫn n − p.</>, <>Trên thực tế p tìm được rất nhỏ (vài trăm), nên số lần thử ít.</>],
              solution: <p>Duyệt p tăng dần, kiểm tra isPrime(p) và isPrime(n − p) bằng thử chia. Với n ≤ 10^9, p đầu tiên tìm được đều nhỏ, mỗi lần kiểm tra n − p tốn O(√n).</p>,
            },
            {
              title: 'Số có đúng ba ước',
              level: 'khó',
              statement: <p>Đếm các số x ≤ 10^12 có đúng ba ước dương.</p>,
              hints: [<>Ước đi theo cặp; số ước lẻ khi và chỉ khi x là số chính phương.</>, <>x = p² với p nguyên tố thì ước là 1, p, p².</>],
              solution: <p>x có đúng ba ước khi và chỉ khi x = p² với p nguyên tố. Đếm số nguyên tố p ≤ 10^6 bằng sàng (bài A4).</p>,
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
