import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Ghép số" file={meta.problemFile}>
          <p>
            Cho n số nguyên không âm. Xếp chúng theo một thứ tự rồi viết liền nhau thành một số. Tìm số lớn nhất có thể tạo ra. Kết quả có thể rất dài nên in dưới dạng xâu (không có chữ số 0 thừa ở
            đầu).
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 10^5'}</M>, <M>{'0 \\le a_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cảm giác đầu tiên là "số lớn đứng trước" hoặc "chữ số đầu lớn đứng trước". Cả hai đều sai: 9 và 81 thì 9 trước (981 &gt; 819) dù 9 &lt; 81; 3 và 30 thì 3 trước (330 &gt; 303) dù "3"
            &lt; "30" theo từ điển.
          </p>
          <p>
            Quy tắc đúng chỉ nhìn vào hai số cần so: <b>x đứng trước y khi xâu x+y lớn hơn y+x</b>. Hai xâu này cùng độ dài nên so theo từ điển cũng chính là so giá trị. Sắp toàn bộ dãy theo phép so
            sánh này rồi nối lại.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mô phỏng dùng sắp xếp chèn để các em thấy từng phép so sánh (code thật dùng sort, O(n log n) lần so). Ô bên dưới cho thấy hai cách ghép của cặp đang so. Đổi "So sánh" để thấy hai cách sai.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['so-sanh']} cols={['dãy']} caption="Ví dụ 1: 3 30 34 5 9" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Lập luận đổi chỗ (exchange argument).</b> Xét một cách xếp có hai số kề nhau x rồi y mà y+x &gt; x+y. Đổi chỗ hai số đó: phần trước và phần sau giữ nguyên, đoạn giữa từ x+y thành
            y+x, cùng độ dài nhưng lớn hơn, nên cả số lớn hơn. Vậy cách xếp tốt nhất không còn cặp kề nào "sai thứ tự", tức nó đã được sắp theo phép so sánh.
          </p>
          <p>
            Còn một điều cần kiểm: phép so sánh này phải <b>bắc cầu</b> (x trước y, y trước z thì x trước z) thì sort mới dùng được. Điều này đúng: x+y &gt; y+x tương đương với xâu lặp vô hạn
            xxx... lớn hơn yyy..., mà so các xâu lặp vô hạn thì bắc cầu.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Sort cần O(n log n) lần so, mỗi lần ghép hai xâu dài tối đa L = 10 chữ số: O(n log n · L). Bộ nhớ O(n · L) cho các xâu và kết quả.
          </p>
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
            Hàm so sánh cho sort của C++ phải là "nhỏ hơn chặt": hai phần tử bằng nhau phải trả về false. Viết x + y &gt;= y + x sẽ vi phạm, sort có thể chạy sai hoặc đọc tràn mảng. Python dùng
            cmp_to_key với hàm trả về −1, 0, 1.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. So theo giá trị số"
          why={<p>9 và 81: so số thì 81 trước, ghép 819 nhỏ hơn 981.</p>}
          wrong={'sort(a.begin(), a.end(), [](auto& x, auto& y) { return stoll(x) > stoll(y); });'}
          right={'sort(a.begin(), a.end(), [](auto& x, auto& y) { return x + y > y + x; });'}
        />
        <Mistake
          title="2. So xâu theo từ điển"
          why={<p>"30" &gt; "3" theo từ điển nên 30 lên trước, ra 303 thay vì 330.</p>}
          wrong={'sort(a.rbegin(), a.rend());  // giảm dần theo từ điển'}
          right={'sort(a.begin(), a.end(), [](auto& x, auto& y) { return x + y > y + x; });'}
        />
        <Mistake
          title="3. Dùng >= trong hàm so sánh"
          why={<p>Với hai số bằng nhau hàm trả về true: vi phạm yêu cầu của sort, có thể gây lỗi khi chạy.</p>}
          wrong={'return x + y >= y + x;'}
          right={'return x + y > y + x;'}
        />
        <Mistake
          title="4. Quên trường hợp toàn số 0"
          why={<p>Dãy 0 0 0 ghép ra "000", nhưng số đó viết là 0.</p>}
          wrong={'for (auto& s : a) res += s;\ncout << res;'}
          right={'if (a[0] == "0") { cout << "0\\n"; return 0; }\nfor (auto& s : a) res += s;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Bài yêu cầu "xếp thứ tự để tối ưu" mà giá trị phụ thuộc vào cặp kề nhau: thử lập luận đổi chỗ hai phần tử kề.</li>
            <li>Từ lập luận đó rút ra hàm so sánh; kiểm tra nó bắc cầu rồi mới dùng sort.</li>
            <li>Cùng kỹ thuật: xếp việc theo tỉ lệ thời gian/trọng số, Johnson hai máy (D7).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Số nhỏ nhất',
              level: 'dễ',
              statement: <p>Cùng đề nhưng tìm số nhỏ nhất (cho phép chữ số 0 ở đầu kết quả).</p>,
              hints: [<>Đảo phép so: x trước y khi x+y &lt; y+x.</>],
              solution: <p>Lập luận đổi chỗ y hệt, chỉ đổi chiều bất đẳng thức.</p>,
            },
            {
              title: 'Xếp việc có trọng số',
              level: 'trung bình',
              statement: <p>Mỗi việc mất <M>{'t_i'}</M> thời gian, có trọng số <M>{'w_i'}</M>. Xếp thứ tự làm để tổng <M>{'w_i \\cdot C_i'}</M> nhỏ nhất (C_i là thời điểm xong việc i).</p>,
              hints: [<>Đổi chỗ hai việc kề i, j: chênh lệch là w_j·t_i − w_i·t_j.</>],
              solution: <p>i trước j khi t_i·w_j &lt; t_j·w_i (quy tắc Smith). Sắp bằng nhân chéo, O(n log n).</p>,
            },
            {
              title: 'Xếp xâu nhỏ nhất',
              level: 'trung bình',
              statement: <p>Cho n xâu chữ thường. Nối tất cả theo thứ tự nào để được xâu nhỏ nhất theo từ điển?</p>,
              hints: [<>Giống hệt bài này với chữ cái thay cho chữ số.</>],
              solution: <p>Sắp theo x+y &lt; y+x rồi nối.</p>,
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
