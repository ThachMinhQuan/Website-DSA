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
        <Problem name="Cửa sổ trượt" file={meta.problemFile}>
          <p>
            Cho dãy n số nguyên và số k. Với mỗi cửa sổ gồm k phần tử liên tiếp (a<sub>1..k</sub>, a<sub>2..k+1</sub>, ..., a<sub>n−k+1..n</sub>), tìm giá trị nhỏ nhất và lớn nhất. In các min trên dòng
            1, các max trên dòng 2.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ k ≤ n ≤ 2·10<sup>5</sup>, |a<sub>i</sub>| ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Tính lại min từng cửa sổ tốn O(k), tổng O(n·k). Khi cửa sổ trượt, chỉ một phần tử vào và một phần tử ra. Giữ một danh sách <b>ứng viên</b>: những phần tử còn có thể là min của cửa sổ này
            hoặc cửa sổ sau. Có hai lý do để loại một ứng viên:
          </p>
          <ul>
            <li>
              <b>Hết hạn</b>: đã ra khỏi cửa sổ. Đó luôn là ứng viên cũ nhất, ở đầu danh sách.
            </li>
            <li>
              <b>Vô ích</b>: có phần tử mới hơn mà nhỏ hơn hoặc bằng nó. Phần tử mới sống lâu hơn và tốt không kém, nên ứng viên cũ không bao giờ là min nữa. Đó là các phần tử ở cuối danh sách.
            </li>
          </ul>
          <p>Loại ở hai đầu: dùng deque. Các ứng viên còn lại tăng dần, nên min nằm ngay đầu deque.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'8 3\n1 3 -1 -3 5 3 6 7'} anchors={['het-han']} cols={['i', 'cửa sổ', 'deque min', 'deque max']} caption="Ví dụ 1, k = 3 (giá trị trong deque sau mỗi bước)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến</b> (deque min, sau bước i): deque chứa, theo thứ tự chỉ số tăng, đúng những j trong cửa sổ [i − k + 1, i] mà không có j' &gt; j trong cửa sổ với a[j'] ≤ a[j]. Các a[j] đó tăng
            ngặt.
          </p>
          <p>
            Min của cửa sổ là phần tử nhỏ nhất, chọn chỉ số lớn nhất nếu bằng nhau: không ai phía sau nhỏ hơn hoặc bằng nó, nên nó nằm trong deque, và là phần tử nhỏ nhất của deque, tức ở đầu.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi chỉ số vào mỗi deque một lần và ra nhiều nhất một lần: O(n). Bộ nhớ O(k) cho deque, O(n) cho kết quả.</p>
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
          <p>Deque lưu chỉ số chứ không lưu giá trị: cần chỉ số để biết phần tử nào đã hết hạn, còn giá trị thì đọc a[chỉ số].</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Bỏ hết hạn trước khi thêm, khi k = 1"
          why={<p>Thứ tự trong bài: thêm i trước, rồi kiểm tra đầu. Nếu kiểm tra đầu trước khi thêm, deque có thể rỗng và front() lỗi.</p>}
          wrong={'if (mn.front() <= i - k) mn.pop_front();  // deque có thể rỗng\nmn.push_back(i);'}
          right={'mn.push_back(i);\nif (mn.front() <= i - k) mn.pop_front();'}
        />
        <Mistake
          title="2. Điều kiện hết hạn lệch một"
          why={<p>Cửa sổ là [i − k + 1, i]: chỉ số i − k đã ra ngoài.</p>}
          wrong={'if (mn.front() < i - k) mn.pop_front();'}
          right={'if (mn.front() <= i - k) mn.pop_front();'}
        />
        <Mistake
          title="3. In kết quả trước khi đủ k phần tử"
          why={<p>Cửa sổ đầu tiên kết thúc ở i = k − 1 (đếm từ 0).</p>}
          wrong={'lo.push_back(a[mn.front()]);'}
          right={'if (i >= k - 1) lo.push_back(a[mn.front()]);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Min/max trên mọi đoạn độ dài cố định, hoặc đoạn có hai mép chỉ tiến.</li>
            <li>QHĐ lấy min/max trên k ô trước (bài E22).</li>
            <li>Hai con trỏ cần biết max − min của đoạn hiện tại.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đoạn dài nhất có max − min ≤ d',
              level: 'trung bình',
              statement: <p>Tìm đoạn con dài nhất có hiệu max − min không vượt d.</p>,
              hints: [<>Hai con trỏ; mép trái tiến khi hiệu vượt d.</>],
              solution: <p>Hai deque giữ max và min của đoạn [l, r]; tiến l thì bỏ ở đầu deque nếu chỉ số đầu &lt; l. O(n).</p>,
            },
            {
              title: 'Ma trận k×k',
              level: 'trung bình',
              statement: <p>Với mọi hình vuông k×k trong ma trận m×n, tìm max.</p>,
              hints: [<>Làm theo hàng trước, rồi theo cột trên kết quả.</>],
              solution: <p>Mỗi hàng: max cửa sổ k → ma trận m×(n−k+1); mỗi cột của nó: max cửa sổ k. O(m·n).</p>,
            },
            {
              title: 'Tổng đoạn lớn nhất, độ dài ≤ k',
              level: 'trung bình',
              statement: <p>Tìm đoạn con dài không quá k có tổng lớn nhất.</p>,
              hints: [<>Tổng (j, i] = P[i] − P[j], cần min P[j] trên cửa sổ.</>],
              solution: <p>Deque min trên mảng tiền tố, cửa sổ j ∈ [i − k, i − 1].</p>,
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
