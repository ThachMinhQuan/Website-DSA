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
        <Problem name="Phân tích số lớn" file={meta.problemFile}>
          <p>
            Cho <M>{'q'}</M> số nguyên dương <M>{'n'}</M>. Với mỗi số, in phân tích ra thừa số nguyên tố theo thứ tự tăng dần, dạng <code>p^e * q * ...</code> (bỏ <code>^1</code>
            ). Với <M>{'n = 1'}</M> in <code>1</code>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng đầu là <M>{'q'}</M>; <M>{'q'}</M> dòng sau, mỗi dòng một số <M>{'n'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng, mỗi dòng một phân tích.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'q \\le 10'}</M>; <M>{'1 \\le n \\le 10^{18}'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử chia tới <M>{'\\sqrt n'}</M> (bài A3) tốn <M>{'10^9'}</M> phép chia khi <M>{'n = 10^{18}'}</M>. Sàng cũng không dùng được vì không thể sàng tới <M>{'10^9'}</M>. Cần tách bài
            toán làm hai việc:
          </p>
          <ul>
            <li>
              <b>Kiểm tra n có nguyên tố không</b> mà không tìm ước: Miller-Rabin, khoảng <M>{'12 \\cdot 60'}</M> phép nhân modulo.
            </li>
            <li>
              <b>Tìm một ước bất kỳ</b> của hợp số n: Pollard rho, khoảng <M>{'\\sqrt p \\le n^{1/4}'}</M> bước với p là ước nguyên tố nhỏ nhất.
            </li>
          </ul>
          <p>
            Ghép lại: nếu n nguyên tố thì xong; nếu không, tìm một ước d, rồi phân tích đệ quy <M>{'d'}</M> và <M>{'n/d'}</M>.
          </p>
          <p>
            <b>Miller-Rabin.</b> Định lý Fermat nhỏ: n nguyên tố thì <M>{'a^{n-1} \\equiv 1 \\pmod n'}</M>. Nhưng có hợp số (số Carmichael như 561) thỏa điều này với mọi a. Miller-Rabin
            kiểm tra chặt hơn. Viết <M>{'n - 1 = 2^s d'}</M> với d lẻ, rồi xét dãy
          </p>
          <MB>{'a^d,\\ a^{2d},\\ a^{4d},\\ \\dots,\\ a^{2^s d} = a^{n-1} \\pmod n'}</MB>
          <p>
            Mỗi số là bình phương số trước. Nếu n nguyên tố, dãy kết thúc bằng 1, và số đứng ngay trước số 1 đầu tiên phải là <M>{'\\pm 1'}</M>. Vậy dãy hoặc bắt đầu bằng 1, hoặc có{' '}
            <M>{'n - 1'}</M> ở một vị trí trước cuối. Cơ số a làm hỏng điều đó gọi là <b>nhân chứng</b>: n chắc chắn là hợp số.
          </p>
          <p>
            <b>Pollard rho.</b> Lấy dãy <M>{'x_0 = 2,\\ x_{i+1} = x_i^2 + c \\bmod n'}</M>. Nhìn dãy theo modulo một ước nguyên tố p (chưa biết) của n: chỉ có p giá trị nên dãy phải lặp, và vì
            mỗi số chỉ phụ thuộc số trước nên từ lúc lặp nó chạy vòng mãi. Hình vẽ của nó là chữ <M>{'\\rho'}</M>: một đoạn đuôi rồi một vòng. Theo nghịch lý ngày sinh, đuôi cộng vòng dài cỡ{' '}
            <M>{'\\sqrt p'}</M>.
          </p>
          <p>
            Không biết p thì làm sao thấy vòng? Cho rùa <M>{'x = x_i'}</M> và thỏ <M>{'y = x_{2i}'}</M> chạy cùng lúc (Floyd). Khi cả hai đã vào vòng, thỏ đuổi kịp rùa theo modulo p, tức là p
            chia hết <M>{'x - y'}</M>. Lúc đó <M>{'\\gcd(|x - y|, n)'}</M> là bội của p, thường nhỏ hơn n: ta có ước.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Chế độ Miller-Rabin hiện bảng: mỗi hàng một cơ số, các ô là dãy bình phương liên tiếp; ô bằng n − 1 được tô màu kết quả. Chế độ Pollard rho vẽ dãy theo modulo ước nguyên tố p sắp tìm ra
          (mô phỏng tự tính p để vẽ, thuật toán không biết p), cùng vị trí của rùa và thỏ.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Pollard rho với n = 8051 = 83 · 97, c = 1 (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'8051'} opts={{ mode: 'rho' }} anchors={['rho-gcd']} cols={['x', 'y', 'gcd(|x − y|, n)']} caption="Rùa x, thỏ y và gcd sau mỗi bước" />
        <p className="prose-ctq">
          Theo modulo 97 dãy là 2, 5, 26, 95, 5, 26, 95, …: đuôi dài 1, vòng dài 3. Sau 3 bước rùa ở x₃, thỏ ở x₆, cả hai bằng 95 theo modulo 97, nên 97 chia hết x − y = 871 − 677 = 194.
          Theo modulo 83 thì x ≡ 13, y ≡ 41 còn khác nhau, nên gcd ra 97 chứ không phải 8051.
        </p>
        <p className="prose-ctq">Miller-Rabin với 252601 = 41 · 61 · 101, một số Carmichael:</p>
        <HandTrace def={sim} input={'252601'} opts={{ mode: 'mr' }} anchors={['mr-mu', 'mr-binh-phuong', 'mr-hop-so']} cols={['a', 'x']} caption="Cơ số a và giá trị x theo từng bước" />
        <p className="prose-ctq">Cơ số 2 cho qua (gặp n − 1), cơ số 3 thì không: 3 là nhân chứng, 252601 là hợp số.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Căn bậc hai của 1.</b> Nếu p nguyên tố và <M>{'x^2 \\equiv 1 \\pmod p'}</M> thì p chia hết <M>{'(x-1)(x+1)'}</M>, nên p chia hết một trong hai thừa số: <M>{'x \\equiv \\pm 1'}</M>.
            Áp dụng cho dãy <M>{'a^d, a^{2d}, \\dots, a^{n-1}'}</M>: số cuối bằng 1 theo Fermat, nên đi ngược từ cuối, số đứng trước mỗi số 1 phải là 1 hoặc <M>{'-1 = n - 1'}</M>. Đó chính là điều
            kiện mà code kiểm tra.
          </p>
          <p>
            <b>Bộ cơ số cố định.</b> Với một hợp số lẻ n, ít nhất 3/4 số cơ số là nhân chứng (định lý Rabin), nên thử ngẫu nhiên k cơ số sai với xác suất <M>{'\\le 4^{-k}'}</M>. Hơn thế, người ta
            đã kiểm tra bằng máy: 12 số nguyên tố đầu tiên (2 đến 37) bắt được mọi hợp số nhỏ hơn <M>{'3{,}3 \\cdot 10^{24}'}</M>. Với n ≤ 10^18 kết luận là chắc chắn, không còn xác suất.
          </p>
          <p>
            <b>Pollard rho trả về ước thật.</b> Thuật toán chỉ dừng khi <M>{'d = \\gcd(|x - y|, n) > 1'}</M>; nếu <M>{'d < n'}</M> thì d là ước thật. Trường hợp <M>{'d = n'}</M> (rùa và thỏ trùng nhau
            theo modulo n, tức là theo mọi ước cùng một lúc) thì đổi c. Điều này hiếm vì vòng lặp theo các ước khác nhau thường dài khác nhau; thực tế chỉ cần vài giá trị c. Phương pháp này là
            heuristic: chưa ai chứng minh được thời gian <M>{'O(\\sqrt p)'}</M>, nhưng nó luôn đúng trong thực tế.
          </p>
          <p>
            <b>Đệ quy dừng.</b> Mỗi lần tách, d và n/d đều nhỏ hơn n và lớn hơn 1; số thừa số nguyên tố không quá <M>{'\\log_2 n'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Miller-Rabin: 12 cơ số, mỗi cơ số một lũy thừa nhanh <M>{'O(\\log n)'}</M> phép nhân modulo, tổng khoảng <M>{'12 \\cdot 2 \\cdot 60 \\approx 1500'}</M> phép nhân. Pollard rho: kỳ vọng{' '}
            <M>{'O(\\sqrt p)'}</M> bước với p là ước nguyên tố nhỏ nhất, mỗi bước 3 phép nhân và một gcd <M>{'O(\\log n)'}</M>. Trường hợp xấu nhất là n = p·q với p, q gần{' '}
            <M>{'10^9'}</M>: khoảng <M>{'3 \\cdot 10^4'}</M> bước.
          </p>
          <ul>
            <li>C++: phép nhân modulo 64 bit cần __int128 (hoặc nhân Ấn Độ); mỗi số mất dưới một phần nghìn giây.</li>
            <li>Python: số nguyên lớn có sẵn nên code ngắn, nhưng mỗi phép nhân và gcd chậm hơn nhiều; 10 số xấu nhất vẫn trong giới hạn (xem số đo).</li>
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Bản nhanh hơn trong thực tế (thuật toán Brent): thay vì gcd mỗi bước, nhân dồn <M>{'|x - y|'}</M> của khoảng 100 bước vào một tích modulo n rồi mới gcd một lần. Ở bài này bản Floyd
            đơn giản đã đủ nhanh.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Nhân modulo bị tràn"
          why={<p>a, b gần 10^18 thì a·b gần 10^36, vượt xa unsigned long long (khoảng 1,8·10^19). Kết quả sai lặng lẽ, Miller-Rabin trả lời sai.</p>}
          wrong={'ull mulmod(ull a, ull b, ull m) { return a * b % m; }'}
          right={'ull mulmod(ull a, ull b, ull m) { return (unsigned __int128)a * b % m; }'}
        />
        <Mistake
          title="2. Gọi Pollard rho trên số nguyên tố"
          why={<p>Với n nguyên tố, gcd luôn là 1 hoặc n: vòng lặp đổi c chạy mãi. Phải kiểm tra Miller-Rabin trước khi gọi rho.</p>}
          wrong={'void factor(ull n, vector<ull>& out) {\n    if (n == 1) return;\n    ull d = rho(n);  // n nguyên tố: không bao giờ dừng\n    ...'}
          right={'void factor(ull n, vector<ull>& out) {\n    if (n == 1) return;\n    if (isPrime(n)) { out.push_back(n); return; }\n    ull d = rho(n);\n    ...'}
        />
        <Mistake
          title="3. Không xử lý trường hợp gcd = n"
          why={<p>Với một số c, dãy gặp nhau theo modulo n trước khi gặp theo modulo p. Khi đó gcd = n, không tách được gì. Nếu trả về d = n thì đệ quy factor(n) mãi mãi.</p>}
          wrong={'while (d == 1) { ... }\nreturn d;'}
          right={'while (d == 1) { ... }\nif (d != n) return d;\n// ngược lại: thử c tiếp theo'}
        />
        <Mistake
          title="4. Quên số chẵn hoặc số có ước nhỏ"
          why={<p>Pollard rho với f(v) = v² + c có thể chạy rất lâu khi n chẵn (ví dụ n = 4). Code xử lý riêng n chẵn, và Miller-Rabin đã loại các số chia hết cho số nguyên tố ≤ 37.</p>}
          wrong={'ull rho(ull n) {\n    for (ull c = 1;; c++) { ... }\n}'}
          right={'ull rho(ull n) {\n    if (n % 2 == 0) return 2;\n    for (ull c = 1;; c++) { ... }\n}'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Kiểm tra nguyên tố hoặc phân tích thừa số với n tới 10^18, nhiều truy vấn: thử chia tới √n không kịp.</li>
            <li>Cần ước, số ước, tổng ước, phi Euler (bài A10) của số rất lớn: phân tích bằng Pollard rho rồi dùng công thức.</li>
            <li>Chỉ cần biết n có nguyên tố không (ví dụ tìm số nguyên tố kế tiếp sau n ≤ 10^18): chỉ cần Miller-Rabin, khoảng cách giữa hai số nguyên tố liên tiếp nhỏ (vài trăm).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Số nguyên tố kế tiếp',
              level: 'dễ',
              statement: <p>Cho n ≤ 10^18. Tìm số nguyên tố nhỏ nhất lớn hơn hoặc bằng n.</p>,
              hints: [<>Khoảng cách giữa hai số nguyên tố liên tiếp dưới 10^18 không quá vài nghìn.</>],
              solution: <p>Thử lần lượt n, n + 1, … bằng Miller-Rabin. Chỉ cần thử các số lẻ (trừ n ≤ 2).</p>,
            },
            {
              title: 'Số ước của số lớn',
              level: 'trung bình',
              statement: <p>Cho n ≤ 10^18. Đếm số ước dương của n.</p>,
              hints: [<>Phân tích n = p₁^e₁ · … · p_k^e_k.</>, <>Mỗi ước chọn số mũ của p_i từ 0 đến e_i.</>],
              solution: <p>Phân tích bằng Pollard rho, đáp án (e₁ + 1)(e₂ + 1)…(e_k + 1), như bài A10.</p>,
            },
            {
              title: 'Có phải lũy thừa của số nguyên tố',
              level: 'trung bình',
              statement: <p>Cho n ≤ 10^18. Kiểm tra n có dạng p^k (p nguyên tố, k ≥ 1) hay không.</p>,
              hints: [<>Phân tích rồi đếm số thừa số khác nhau.</>, <>Hoặc: thử k từ 1 đến 60, lấy căn bậc k nguyên của n, kiểm tra lại bằng lũy thừa và Miller-Rabin.</>],
              solution: <p>Cách 2 không cần Pollard rho: với mỗi k tính r = ⌊n^(1/k)⌋ (chỉnh ±1 cho đúng), nếu r^k = n và r nguyên tố thì đúng. Cẩn thận tràn số khi tính r^k.</p>,
            },
            {
              title: 'Ước chung lớn nhất là số nguyên tố',
              level: 'khó',
              statement: <p>Cho q ≤ 10^4 cặp (a, b) với a, b ≤ 10^18. Với mỗi cặp, cho biết gcd(a, b) có phải số nguyên tố không.</p>,
              hints: [<>Không cần phân tích a hay b.</>],
              solution: <p>Tính g = gcd(a, b) bằng Euclid (bài A7) rồi kiểm tra g bằng Miller-Rabin: O(q · 12 · log g) phép nhân.</p>,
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
