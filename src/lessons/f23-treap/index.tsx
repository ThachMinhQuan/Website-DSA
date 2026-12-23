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
        <Problem name="Bảng xếp hạng" file={meta.problemFile}>
          <p>Một cuộc thi trực tuyến ghi nhận điểm của các lượt nộp bài. Có q thao tác, mỗi thao tác là hai số t, x:</p>
          <ul>
            <li>
              <code>1 x</code>: ghi nhận một lượt được x điểm;
            </li>
            <li>
              <code>2 x</code>: huỷ một lượt có đúng x điểm (nếu không có lượt nào như vậy thì bỏ qua);
            </li>
            <li>
              <code>3 x</code>: in điểm nhỏ thứ x trong các lượt đang được ghi nhận (tính cả lượt trùng điểm); nếu có ít hơn x lượt thì in -1.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 5·10<sup>4</sup>; 0 ≤ điểm ≤ 10<sup>9</sup>; 1 ≤ x ≤ 10<sup>9</sup> với thao tác 3; có ít nhất một thao tác loại 3.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cây tìm kiếm nhị phân (F8) làm được cả ba thao tác, nhưng nếu điểm đến theo thứ tự tăng dần thì cây thành một đường thẳng. Treap sửa điều đó bằng một mẹo: mỗi nút được bốc thăm một{' '}
            <b>độ ưu tiên</b> ngẫu nhiên, và cây phải vừa là cây tìm kiếm theo khoá, vừa là đống theo độ ưu tiên (cha lớn hơn con, như F6).
          </p>
          <p>Hai thao tác nền:</p>
          <ul>
            <li>
              <b>Tách</b> (split) theo x: cắt cây thành phần khoá &lt; x và phần khoá ≥ x, giống bổ một cỗ bài đã xếp.
            </li>
            <li>
              <b>Ghép</b> (merge) hai cây mà mọi khoá bên trái nhỏ hơn bên phải: gốc nào ưu tiên cao hơn thì làm gốc chung.
            </li>
          </ul>
          <p>
            Thêm x = tách theo x, rồi ghép trái + nút mới + phải. Xoá x = tách ra phần giữa có đúng các khoá bằng x, bỏ một nút ở đó, ghép lại. Mỗi nút giữ cỡ cây con để tìm nhỏ thứ k như F8.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'9\n1 50\n1 20\n1 80\n1 35\n3 2\n2 20\n3 2\n1 35\n3 3'} anchors={['chen-ghep', 'xoa-tach', 'xoa-ghep', 'di-trai', 'di-phai', 'thu-k']} cols={['cỡ', 'số bằng x', 'k', 'cỡ trái', 'đáp án']} caption="Ví dụ 1: kết quả sau mỗi thao tác và đường đi khi tìm nhỏ thứ k" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Tách đúng:</b> nếu key[t] &lt; x thì t và cả cây con trái của t (khoá còn nhỏ hơn) thuộc phần trái; chỉ cây con phải còn lẫn lộn nên tách tiếp nó, phần &lt; x của nó gắn làm con phải mới của
            t. Thứ tự khoá và thứ tự ưu tiên (cha &gt; con) đều được giữ vì ta chỉ thay một cây con bằng một phần của chính nó.
          </p>
          <p>
            <b>Ghép đúng:</b> gốc chung phải là nút ưu tiên lớn nhất, tức một trong hai gốc. Nếu là gốc a thì cây con trái của a giữ nguyên, còn cây con phải của a (khoá vẫn nhỏ hơn b) ghép đệ quy với b.
          </p>
          <p>
            <b>Chiều cao:</b> với ưu tiên ngẫu nhiên, treap có hình dạng giống cây tìm kiếm dựng từ một hoán vị ngẫu nhiên, chiều cao kỳ vọng khoảng 2 ln n ≈ 1,4 log₂ n.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Tách và ghép đi theo một (hoặc hai) đường từ gốc: O(chiều cao) = O(log n) kỳ vọng. Mỗi thao tác gọi một số hằng lần tách/ghép, nên tổng O(q log q) kỳ vọng. Bộ nhớ O(q) nút.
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
          maxHeight="38rem"
        />
        <Callout>
          <p>
            Bản C++ dùng <code>mt19937</code> với hạt cố định, bản Python dùng <code>random</code>: hai bản sinh ưu tiên khác nhau nên cây có hình khác, nhưng đáp án luôn như nhau vì nó chỉ phụ thuộc
            tập khoá. Mô phỏng dùng ưu tiên từ 1 đến 99 cho dễ đọc.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên cập nhật cỡ sau khi tách/ghép"
          why={<p>Cỡ cây con sai làm phép tìm nhỏ thứ k đi nhầm hướng.</p>}
          wrong={'split(R[t], x, R[t], b);\na = t;\n// thiếu upd(t)'}
          right={'split(R[t], x, R[t], b);\na = t;\nupd(t);  // sz[t] = 1 + sz[L[t]] + sz[R[t]]'}
        />
        <Mistake
          title="2. Xoá hết mọi lần xuất hiện"
          why={<p>Đề chỉ huỷ một lượt; bỏ cả phần giữa sẽ xoá mọi lượt cùng điểm.</p>}
          wrong={'split(b, x + 1, m, c);\nroot = merge(a, c);  // mất hết các khoá bằng x'}
          right={'split(b, x + 1, m, c);\nif (m) m = merge(L[m], R[m]);\nroot = merge(a, merge(m, c));'}
        />
        <Mistake
          title="3. Ghép sai thứ tự"
          why={<p>merge(a, b) giả định mọi khoá a nhỏ hơn b; đảo thứ tự làm hỏng thứ tự khoá.</p>}
          wrong={'root = merge(b, merge(a, newNode(x)));'}
          right={'root = merge(merge(a, newNode(x)), b);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tập động cần thứ hạng: nhỏ thứ k, đếm số nhỏ hơn x, mà set của STL không trả lời được nhanh.</li>
            <li>Cắt/dán đoạn của dãy, đảo ngược đoạn: treap ngầm (khoá là vị trí, tách theo cỡ) kèm cập nhật lười.</li>
            <li>Cần cây cân bằng nhưng muốn code ngắn hơn AVL (F9).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm số nhỏ hơn x',
              level: 'dễ',
              statement: <p>Thêm thao tác 4 x: in số lượt có điểm nhỏ hơn x.</p>,
              hints: [<>Tách theo x, đọc cỡ phần trái, ghép lại.</>],
              solution: <p>split(root, x, a, b); in sz[a]; root = merge(a, b). O(log n).</p>,
            },
            {
              title: 'Cắt và dán đoạn',
              level: 'khó',
              statement: <p>Dãy n phần tử; thao tác: cắt đoạn [l, r] rồi dán vào cuối dãy. In dãy cuối cùng.</p>,
              hints: [<>Treap ngầm: tách theo số phần tử (cỡ cây con trái) thay vì theo khoá.</>],
              solution: <p>Tách thành A | B | C theo vị trí l − 1 và r, rồi ghép A + C + B. Duyệt trung thứ tự để in.</p>,
            },
            {
              title: 'Đảo ngược đoạn',
              level: 'khó',
              statement: <p>Như trên nhưng thao tác là đảo ngược đoạn [l, r].</p>,
              hints: [<>Gắn cờ "đảo" vào gốc phần giữa, đẩy xuống trước khi đi vào con (giống cập nhật lười F16).</>],
              solution: <p>Cờ đảo: khi đẩy xuống thì đổi chỗ hai con và lật cờ của hai con. Mỗi thao tác O(log n) kỳ vọng.</p>,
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
