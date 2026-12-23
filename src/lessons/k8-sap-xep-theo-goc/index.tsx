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
        <Problem name="Radar" file={meta.problemFile}>
          <p>
            Đài radar đặt tại gốc toạ độ. Tia quét xuất phát theo hướng +x rồi quay ngược chiều kim đồng hồ đủ một vòng. Có n mục tiêu, mục tiêu thứ i ở (x<sub>i</sub>, y<sub>i</sub>). In chỉ số các mục tiêu theo thứ tự bị
            tia quét qua: góc cực tăng dần trong [0°, 360°); cùng góc thì mục tiêu gần đài hơn trước; trùng hẳn vị trí thì chỉ số nhỏ trước.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n; n dòng sau là x<sub>i</sub> y<sub>i</sub>. <b>Kết quả ra:</b> một dòng n chỉ số.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 5·10<sup>4</sup>; |toạ độ| ≤ 10<sup>6</sup>; không mục tiêu nào ở gốc toạ độ.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Chỉ cần một hàm so sánh đúng rồi gọi sort. Hàm so sánh không tính góc (số thực) mà dùng số nguyên:</p>
          <ol>
            <li>
              <b>Nửa mặt phẳng:</b> nửa trên gồm góc [0°, 180°) (y &gt; 0, hoặc y = 0 và x &gt; 0); nửa dưới gồm [180°, 360°). Khác nửa thì nửa trên trước.
            </li>
            <li>
              <b>Tích có hướng:</b> cùng nửa thì a × b &gt; 0 nghĩa là b ở bên trái a, góc lớn hơn: a trước.
            </li>
            <li>
              <b>Khoảng cách:</b> a × b = 0 (cùng nửa nên cùng hướng): so |a|², gần trước; bằng nhau thì so chỉ số.
            </li>
          </ol>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['nua', 'so-sanh', 'gan']} cols={['a', 'b', 'thứ tự']} caption="Ví dụ 1: mỗi dòng là một cặp kề nhau trong thứ tự quét và lý do" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Tại sao phải chia nửa:</b> a × b = |a||b| sin θ với θ là góc quay từ a sang b. Dấu chỉ đúng "b sau a" khi θ ∈ (0°, 180°). Nếu hai hướng trong cùng nửa [0°, 180°) hoặc [180°, 360°) thì hiệu góc nằm trong
            (−180°, 180°), dấu sin khớp dấu hiệu góc.
          </p>
          <p>
            <b>Thứ tự toàn phần:</b> mỗi điểm có khoá (nửa, góc trong nửa, khoảng cách, chỉ số) và hàm so sánh đúng là so từ điển khoá này, nên sort cho thứ tự duy nhất. Không có hai điểm nào hoà nhau vì chỉ số khác nhau.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi lần so sánh O(1); sort O(n log n) lần so sánh. Bộ nhớ O(n).</p>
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
            Muốn tia bắt đầu ở hướng khác (ví dụ quanh một điểm gốc P trong thuật toán Graham), trừ P khỏi mọi điểm rồi dùng đúng hàm so sánh này. Với Graham, P là điểm thấp nhất nên mọi điểm đều ở nửa trên.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. So sánh chỉ bằng tích có hướng"
          why={<p>Không bắc cầu khi các điểm trải quá nửa vòng: sort có thể cho kết quả sai, thậm chí lỗi chạy (comparator không hợp lệ làm std::sort đọc ra ngoài mảng).</p>}
          wrong={'return a.x * b.y - a.y * b.x > 0;'}
          right={'if (half(a) != half(b)) return half(a) < half(b);\nreturn a.x * b.y - a.y * b.x > 0;'}
        />
        <Mistake
          title="2. Gán (−x, 0) nhầm nửa"
          why={<p>Nếu coi tia −x thuộc nửa trên thì nửa trên chứa cả 0° và 180°: hai hướng ngược nhau cho tích có hướng 0, bị coi là cùng hướng.</p>}
          wrong={'int half(P p) { return p.y < 0; }'}
          right={'int half(P p) { return p.y < 0 || (p.y == 0 && p.x < 0); }'}
        />
        <Mistake
          title="3. Dùng atan2"
          why={<p>Hai hướng gần nhau với toạ độ 10<sup>6</sup> lệch nhau cỡ 10<sup>−12</sup> rad, double có thể coi là bằng hoặc đảo thứ tự.</p>}
          wrong={'sort by atan2(p.y, p.x)'}
          right={'sort by (half, cross, |p|², id)'}
        />
        <Mistake
          title="4. Comparator trả về true khi bằng"
          why={<p>std::sort cần "nhỏ hơn ngặt". Dùng ≥ hoặc trả về true khi hai phần tử bằng nhau là hành vi không xác định.</p>}
          wrong={'if (cr == 0) return da <= db;'}
          right={'if (da != db) return da < db;\nreturn a.id < b.id;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Quay quanh một điểm", "theo chiều kim đồng hồ", "tia quét", "đèn pha".</li>
            <li>Bước chuẩn bị của Graham, của đường quét theo góc, của đếm tam giác chứa gốc.</li>
            <li>Gộp các điểm cùng hướng: sau khi sắp, các điểm cùng hướng nằm liền nhau.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Số hướng khác nhau',
              level: 'dễ',
              statement: <p>Đếm số hướng phân biệt từ gốc tới n điểm.</p>,
              hints: [<>Sắp theo góc; hai điểm kề nhau cùng hướng khi cùng nửa và tích có hướng 0.</>],
              solution: <p>Đếm số lần hướng đổi giữa hai phần tử kề. O(n log n). Hoặc chuẩn hoá (x/g, y/g) rồi đếm khác nhau.</p>,
            },
            {
              title: 'Đèn pha góc α',
              level: 'trung bình',
              statement: <p>Đèn ở gốc chiếu một hình quạt góc 90°, quay tuỳ ý. Chiếu được tối đa bao nhiêu điểm?</p>,
              hints: [<>Sắp theo góc, nhân đôi mảng (góc + 360°), hai con trỏ trên cửa sổ góc ≤ 90°.</>],
              solution: <p>Kiểm tra "góc từ a tới b ≤ 90°" bằng nửa + tích có hướng + tích vô hướng. O(n log n).</p>,
            },
            {
              title: 'Tam giác chứa gốc',
              level: 'khó',
              statement: <p>Cho n điểm (không điểm nào thẳng hàng với gốc và điểm khác). Đếm số tam giác có đỉnh là các điểm đó và chứa gốc toạ độ.</p>,
              hints: [<>Đếm phần bù: tam giác không chứa gốc có ba đỉnh nằm trong nửa mặt phẳng mở. Với mỗi điểm, đếm k điểm trong 180° kế tiếp.</>],
              solution: <p>Đáp án = C(n, 3) − Σ C(k_i, 2). Hai con trỏ trên mảng đã sắp theo góc và nhân đôi. O(n log n).</p>,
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
