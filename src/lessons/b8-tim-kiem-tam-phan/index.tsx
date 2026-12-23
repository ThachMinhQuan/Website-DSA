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
        <Problem name="Đặt trạm" file={meta.problemFile}>
          <p>
            Trên một con đường thẳng có <M>{'n'}</M> khu dân cư, khu thứ i ở vị trí <M>{'p_i'}</M> với <M>{'w_i'}</M> người. Cần đặt một trạm ở vị trí nguyên <M>{'x'}</M> sao cho tổng quãng
            đường của mọi người tới trạm, <M>{'f(x) = \\sum_i w_i |x - p_i|'}</M>, nhỏ nhất. In giá trị nhỏ nhất đó.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n'}</M>; <M>{'n'}</M> dòng sau, mỗi dòng <M>{'p_i'}</M> và <M>{'w_i'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> giá trị nhỏ nhất của <M>{'f'}</M>.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^4'}</M>; <M>{'0 \\le p_i \\le 10^9'}</M>; <M>{'1 \\le w_i \\le 10^4'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử mọi x trong <M>{'[\\min p, \\max p]'}</M> tốn tới <M>{'10^9 \\cdot n'}</M>. Nhưng hàm <M>{'f'}</M> có hình chữ V mở rộng: <b>lồi</b>, giảm dần rồi tăng dần (có thể có đáy
            phẳng). Mỗi <M>{'w_i|x - p_i|'}</M> là một chữ V, tổng của các hàm lồi vẫn lồi.
          </p>
          <p>
            <b>Tìm kiếm tam phân.</b> Lấy hai điểm <M>{'m_1 < m_2'}</M> chia khoảng [lo, hi] làm ba. So sánh:
          </p>
          <MB>{'f(m_1) \\le f(m_2) \\Rightarrow \\text{bỏ } [m_2, \\text{hi}], \\qquad f(m_1) > f(m_2) \\Rightarrow \\text{bỏ } [\\text{lo}, m_1]'}</MB>
          <p>
            Khác tìm nhị phân (B6, B7): tìm nhị phân cần một điều kiện đúng/sai đơn điệu; tam phân tìm <b>đáy</b> của hàm giảm-rồi-tăng, mỗi bước bỏ một phần ba.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Đường nét đứt là toàn bộ hàm f để các em thấy hình dạng; thuật toán chỉ "nhìn thấy" các chấm (những điểm đã tính). Hai chấm lớn là m1 và m2, vùng tô nền là phần đã bỏ. Bộ đếm "lượt
          thăm" là số lần tính f.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">8 điểm rải trên [0, 60] (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'0 2\n7 1\n13 5\n21 1\n34 3\n40 1\n52 2\n60 9'} anchors={['ham']} cols={['lo', 'hi', 'm1', 'm2', 'f(m1)', 'f(m2)']} caption="Mỗi vòng: khoảng hiện tại và hai điểm thử" />
        <p className="prose-ctq">Mỗi vòng khoảng ngắn còn khoảng 2/3, cho tới khi còn dưới 4 vị trí thì tính hết.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Hàm lồi.</b> Với <M>{'a < b < c'}</M>: <M>{'f(b) \\le \\max(f(a), f(c))'}</M>, và đồ thị nằm dưới đoạn thẳng nối hai điểm bất kỳ. Hệ quả: nếu <M>{'f(m_1) \\le f(m_2)'}</M>{' '}
            thì với mọi <M>{'x \\ge m_2'}</M>, <M>{'m_2'}</M> nằm giữa <M>{'m_1'}</M> và x nên <M>{'f(m_2) \\le \\max(f(m_1), f(x))'}</M>; nếu <M>{'f(x) < f(m_1)'}</M> thì{' '}
            <M>{'f(m_2) \\le f(m_1)'}</M>, trái giả thiết khi bất đẳng thức chặt, còn khi bằng thì <M>{'f(m_1)'}</M> đã nhỏ nhất. Vậy bỏ <M>{'[m_2, \\text{hi}]'}</M> không mất giá trị nhỏ
            nhất. Trường hợp còn lại đối xứng.
          </p>
          <p>
            <b>Dừng.</b> Khi <M>{'\\text{hi} - \\text{lo} \\ge 3'}</M>, <M>{'(\\text{hi} - \\text{lo})/3 \\ge 1'}</M> nên mỗi vòng khoảng ngắn đi ít nhất 1. Vòng lặp dừng khi còn tối đa
            3 vị trí, ta tính hết.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Khoảng còn 2/3 sau mỗi vòng: <M>{'\\log_{3/2} (10^9) \\approx 51'}</M> vòng, mỗi vòng 2 lần tính f, mỗi lần <M>{'O(n)'}</M>. Tổng khoảng <M>{'104 n \\approx 2 \\cdot 10^6'}</M>{' '}
            phép tính. Bộ nhớ <M>{'O(n)'}</M>.
          </p>
          <ul>
            <li>C++: f(x) tới 2·10^17, dùng long long.</li>
            <li>Python: mỗi lần tính f là một sum trên n phần tử; 104 lần với n = 2·10^4 vẫn nhanh (xem số đo).</li>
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
          maxHeight="32rem"
        />
        <Callout>
          <p>
            Hàm lồi trên số nguyên còn có cách tìm nhị phân trên "đạo hàm": tìm x nhỏ nhất có <M>{'f(x+1) - f(x) \\ge 0'}</M>, chỉ cần <M>{'\\log_2'}</M> thay vì{' '}
            <M>{'\\log_{3/2}'}</M> vòng. Với số thực, lặp cố định khoảng 100 vòng tam phân.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng tam phân cho hàm không lồi"
          why={<p>Hàm có nhiều đáy (ví dụ tổng chi phí có ràng buộc lạ) làm tam phân bỏ nhầm phần chứa đáy thật. Phải chứng minh hoặc kiểm tra tính lồi trước.</p>}
          wrong={'// f có hai đáy ở x = 2 và x = 9\nwhile (hi - lo >= 3) { ... }'}
          right={'// Kiểm tra: f(x+1) - f(x) không giảm theo x thì f lồi\n// Không lồi: duyệt, hoặc chia nhỏ miền thành các đoạn lồi'}
        />
        <Mistake
          title="2. Lặp tới lo < hi với m1, m2 bị trùng"
          why={<p>Khi hi − lo nhỏ, (hi − lo)/3 = 0 nên m1 = lo, m2 = hi; một nhánh không bớt được gì, lặp vô hạn.</p>}
          wrong={'while (lo < hi) {\n    long long m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;\n    if (cost(m1) <= cost(m2)) hi = m2; else lo = m1;\n}'}
          right={'while (hi - lo >= 3) { ... hi = m2 - 1; ... lo = m1 + 1; }\nfor (long long x = lo; x <= hi; x++) best = min(best, cost(x));'}
        />
        <Mistake
          title="3. Tính f bằng int"
          why={<p>w·|x − p| tới 10^13 cho mỗi điểm, tổng tới 2·10^17: tràn int, so sánh f(m1) với f(m2) sai.</p>}
          wrong={'int s = 0;\nfor (int i = 0; i < n; i++) s += w[i] * abs(x - p[i]);'}
          right={'long long s = 0;\nfor (int i = 0; i < n; i++) s += w[i] * llabs(x - p[i]);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tìm x làm một đại lượng nhỏ nhất (lớn nhất), và đại lượng đó giảm rồi tăng (tăng rồi giảm) theo x.</li>
            <li>Tổng khoảng cách, tổng bình phương, khoảng cách từ điểm chạy trên đoạn thẳng tới một điểm cố định: hàm lồi.</li>
            <li>Hàm số thực (vật lý, hình học) không có công thức đóng cho điểm cực trị.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đỉnh của dãy một đỉnh',
              level: 'dễ',
              statement: <p>Dãy n ≤ 10^6 số tăng chặt rồi giảm chặt. Tìm phần tử lớn nhất bằng O(log n) lần đọc.</p>,
              hints: [<>So a[mid] với a[mid + 1].</>],
              solution: <p>Nếu a[mid] &lt; a[mid + 1] thì đỉnh ở bên phải mid, ngược lại ở mid hoặc bên trái. Tìm nhị phân trên "đạo hàm", O(log n).</p>,
            },
            {
              title: 'Hai người gặp nhau',
              level: 'trung bình',
              statement: <p>Hai người đi thẳng đều trên mặt phẳng, biết vị trí lúc t = 0 và vận tốc. Tìm khoảng cách nhỏ nhất giữa họ trong [0, T].</p>,
              hints: [<>Khoảng cách bình phương là hàm bậc hai của t.</>],
              solution: <p>d²(t) là parabol (lồi), tam phân số thực trên [0, T] khoảng 100 vòng; hoặc tính đỉnh parabol rồi kẹp vào [0, T].</p>,
            },
            {
              title: 'Đặt trạm trên mặt phẳng',
              level: 'khó',
              statement: <p>n ≤ 1000 điểm trên mặt phẳng. Tìm điểm (x, y) thực làm tổng khoảng cách Euclid tới các điểm nhỏ nhất (sai số 10^−4).</p>,
              hints: [<>Tổng khoảng cách là hàm lồi theo (x, y).</>, <>Tam phân lồng nhau: với mỗi x, tam phân y; rồi tam phân theo x.</>],
              solution: <p>g(x) = min theo y của f(x, y) vẫn lồi. Tam phân x ngoài, tam phân y trong, mỗi tầng 60 vòng: 60·2·60·2·n ≈ 1,4·10^7.</p>,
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
