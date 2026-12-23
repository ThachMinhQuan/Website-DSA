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
        <Problem name="Lộ trình" file={meta.problemFile}>
          <p>
            Một xe tự hành đi lần lượt qua các điểm P<sub>1</sub>, P<sub>2</sub>, …, P<sub>n</sub> theo đường thẳng giữa hai điểm liên tiếp. Tại mỗi điểm P<sub>2</sub> … P<sub>n−1</sub>, xe rẽ trái (<code>T</code>), rẽ
            phải (<code>P</code>), đi thẳng không đổi hướng (<code>S</code>) hay quay đầu ngược lại (<code>Q</code>)? In số lần rẽ trái, số lần rẽ phải, rồi xâu n − 2 ký tự mô tả hướng ở từng điểm.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n; n dòng sau là toạ độ x y của P<sub>1</sub>…P<sub>n</sub>. <b>Kết quả ra:</b> dòng 1 hai số trái, phải; dòng 2 là xâu hướng.
          </p>
          <p>
            <b>Ràng buộc:</b> 3 ≤ n ≤ 2·10<sup>5</sup>; |toạ độ| ≤ 10<sup>9</sup>; hai điểm liền nhau khác nhau.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Đứng ở P<sub>i</sub>, mặt hướng theo u (từ P<sub>i−1</sub> tới), sắp đi theo v (tới P<sub>i+1</sub>). Câu hỏi "rẽ trái hay phải" chính là "v nằm bên nào của u": dấu của u×v (K1).</p>
          <ul>
            <li>u×v &gt; 0: rẽ trái (ngược chiều kim đồng hồ).</li>
            <li>u×v &lt; 0: rẽ phải.</li>
            <li>u×v = 0: thẳng hàng. Còn phải phân biệt đi tiếp hay quay lại: u·v &gt; 0 cùng chiều, u·v &lt; 0 ngược chiều.</li>
          </ul>
          <p>
            Hàm <code>ccw(A, B, C) = (B − A)×(C − A)</code> cho đúng dấu đó với ba điểm A, B, C; nó là viên gạch cho K3 (cắt nhau), K6 (điểm trong đa giác), K7 (bao lồi).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['huong', 'thang']} cols={['đỉnh', 'u×v', 'u·v', 's']} caption="Ví dụ 1: mỗi dòng là một đỉnh giữa" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            u×v = |u|·|v|·sin θ, với θ là góc có hướng từ u quay sang v, lấy trong (−180°, 180°]. sin θ &gt; 0 khi θ ∈ (0°, 180°): v nằm nửa mặt phẳng bên trái đường theo u, xe quay ngược chiều kim đồng hồ, là rẽ
            trái. sin θ &lt; 0 là rẽ phải. sin θ = 0 khi θ = 0° (đi thẳng) hoặc 180° (quay đầu); khi đó cos θ = ±1 nên dấu u·v = |u||v| cos θ tách được hai trường hợp.
          </p>
          <p>Mọi phép tính đều là số nguyên nên không có sai số: ba điểm thẳng hàng thật sự cho đúng 0.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đỉnh O(1): tổng O(n) thời gian, O(n) bộ nhớ để lưu điểm (có thể giảm còn O(1) nếu chỉ giữ ba điểm gần nhất).</p>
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
            Trong các bài sau nên viết sẵn <code>int ccw(Pt a, Pt b, Pt c)</code> trả về 1, −1 hoặc 0. Gọi hàm này thay vì viết lại công thức giúp tránh nhầm thứ tự.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lấy u = Pi − P(i+1)"
          why={<p>Đảo chiều một vectơ làm đổi dấu tích có hướng: mọi T thành P và ngược lại.</p>}
          wrong={'long long vx = x[i] - x[i + 1], vy = y[i] - y[i + 1];'}
          right={'long long vx = x[i + 1] - x[i], vy = y[i + 1] - y[i];'}
        />
        <Mistake
          title="2. Gộp chung thẳng hàng"
          why={<p>u×v = 0 có hai nghĩa: đi tiếp hoặc quay đầu. Bỏ qua u·v sẽ ghi S cho cả lúc xe quay ngược.</p>}
          wrong={'else s += \'S\';'}
          right={'else if (ux * vx + uy * vy > 0) s += \'S\';\nelse s += \'Q\';'}
        />
        <Mistake
          title="3. Dùng góc atan2 để so"
          why={<p>atan2 trả về số thực; ba điểm thẳng hàng với toạ độ 10<sup>9</sup> có thể ra hiệu góc 1e-17 thay vì 0, rồi bị coi là rẽ.</p>}
          wrong={'double g = atan2(vy, vx) - atan2(uy, ux);\nif (g > 0) ...'}
          right={'long long c = ux * vy - uy * vx;\nif (c > 0) ...'}
        />
        <Mistake
          title="4. Tích có hướng bằng int"
          why={<p>Hiệu toạ độ tới 2·10<sup>9</sup>, tích tới 8·10<sup>18</sup>. Phải dùng long long cho cả hiệu lẫn tích.</p>}
          wrong={'int c = ux * vy - uy * vx;'}
          right={'long long c = ux * vy - uy * vx;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề hỏi "bên trái/bên phải", "cùng chiều/ngược chiều kim đồng hồ", "thẳng hàng".</li>
            <li>Kiểm tra đa giác lồi, thứ tự đỉnh, điểm nằm phía nào của đường thẳng.</li>
            <li>Bước con trong bài lớn hơn: cắt nhau (K3), bao lồi (K7), sắp xếp theo góc (K8).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đa giác lồi',
              level: 'dễ',
              statement: <p>Cho đa giác n đỉnh theo thứ tự (không biết chiều nào). Kiểm tra nó có lồi không (bỏ qua đỉnh thẳng hàng).</p>,
              hints: [<>Xét ccw tại mọi đỉnh, kể cả vòng về đỉnh đầu.</>],
              solution: <p>Lồi khi các ccw khác 0 cùng dấu. O(n).</p>,
            },
            {
              title: 'Chia hai phía',
              level: 'dễ',
              statement: <p>Cho đường thẳng qua A, B và n điểm. Đếm số điểm bên trái, bên phải, nằm trên đường thẳng.</p>,
              hints: [<>Dấu ccw(A, B, P).</>],
              solution: <p>Mỗi điểm một lần tính ccw. O(n).</p>,
            },
            {
              title: 'Ba điểm thẳng hàng',
              level: 'trung bình',
              statement: <p>Cho n ≤ 2000 điểm phân biệt. Đếm số bộ ba điểm thẳng hàng.</p>,
              hints: [<>Cố định điểm đầu, chuẩn hoá vectơ tới các điểm còn lại bằng UCLN và dấu, rồi đếm vectơ trùng.</>],
              solution: <p>Với mỗi i, đếm số j &gt; i theo hướng chuẩn hoá; nhóm cỡ c góp c(c−1)/2. O(n² log n).</p>,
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
