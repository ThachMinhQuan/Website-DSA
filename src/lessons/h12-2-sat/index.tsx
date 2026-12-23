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
        <Problem name="Chọn ca" file={meta.problemFile}>
          <p>
            Có n đội, mỗi đội họp đúng một ca: sáng hoặc chiều. Ban tổ chức nhận m yêu cầu, mỗi yêu cầu gồm hai số a, b và có nghĩa "điều a hoặc điều b phải đúng (hoặc cả hai)". Số dương i nghĩa là "đội i họp
            sáng", số âm −i nghĩa là "đội i họp chiều".
          </p>
          <p>
            Nếu xếp được, in YES rồi n số: 1 nếu đội i họp sáng, 0 nếu họp chiều (nhiều cách thì in cách nào cũng được). Nếu không, in NO.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 5·10<sup>4</sup>; 0 ≤ m ≤ 10<sup>5</sup>; 1 ≤ |a|, |b| ≤ n (a có thể bằng b hoặc −b).
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử hết 2<sup>n</sup> cách là quá nhiều. Mẹo: mỗi yêu cầu "a hoặc b" là hai câu "nếu … thì …". Nếu a sai thì b phải đúng; nếu b sai thì a phải đúng.
          </p>
          <ul>
            <li>
              Dựng <b>đồ thị kéo theo</b> 2n đỉnh: đỉnh i (đội i sáng) và đỉnh ¬i (đội i chiều). Yêu cầu (a ∨ b) cho cạnh ¬a → b và ¬b → a.
            </li>
            <li>Chọn một literal là đúng thì mọi literal nó đi tới được cũng phải đúng.</li>
            <li>
              Nếu i và ¬i cùng một <b>thành phần liên thông mạnh</b> (G10) thì chọn kiểu nào cũng kéo theo kiểu kia: vô nghiệm.
            </li>
            <li>Ngược lại luôn có nghiệm: với mỗi biến, chọn literal nằm sau trong thứ tự tô pô của đồ thị co. Tarjan đánh số thành phần theo thứ tự tô pô ngược, nên chọn i đúng khi comp[i] &lt; comp[¬i].</li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['canh', 'tach', 'gan', 'in']} cols={['a', 'b', 'thành phần', 'biến', 'comp[x]', 'comp[¬x]']} caption="Ví dụ 1: ba đội, bốn yêu cầu" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Đồ thị kéo theo có tính <b>đối xứng</b>: có cạnh p → q thì có cạnh ¬q → ¬p. Vì vậy thành phần của ¬x là "ảnh gương" của thành phần của x, và thứ tự tô pô cũng đối xứng.
          </p>
          <p>
            Giả sử cách chọn theo quy tắc comp nhỏ hơn mà vẫn có literal đúng p đi tới literal sai q. Theo quy tắc, p nằm sau ¬p, q nằm trước ¬q. Có đường p → q nên q không đứng trước p, và theo đối xứng
            có đường ¬q → ¬p. Ghép lại: ¬p đứng trước p ≤ q đứng trước ¬q ≤ ¬p, vòng tròn vô lý. Vậy không có mệnh đề nào bị vi phạm.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>2n đỉnh, 2m cạnh, Tarjan chạy O(n + m). Bộ nhớ O(n + m).</p>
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
            Đánh số literal i đúng là 2(i − 1), i sai là 2(i − 1) + 1: phủ định chỉ là phép XOR với 1. Phần Tarjan giống hệt G10.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ thêm một cạnh cho mỗi mệnh đề"
          why={<p>Mất tính đối xứng, thuật toán có thể báo có nghiệm sai hoặc gán sai.</p>}
          wrong={'adj[lit(a) ^ 1].push_back(lit(b));'}
          right={'adj[lit(a) ^ 1].push_back(lit(b));\nadj[lit(b) ^ 1].push_back(lit(a));'}
        />
        <Mistake
          title="2. Cạnh a → b thay vì ¬a → b"
          why={<p>"a hoặc b" không có nghĩa "a thì b". Cạnh đúng xuất phát từ phủ định.</p>}
          wrong={'adj[lit(a)].push_back(lit(b));'}
          right={'adj[lit(a) ^ 1].push_back(lit(b));'}
        />
        <Mistake
          title="3. Ngược chiều so sánh"
          why={<p>Với Tarjan, số thành phần nhỏ là nằm sau trong thứ tự tô pô. Nếu dùng Kosaraju (đánh số theo tô pô xuôi) thì chiều so sánh đảo lại.</p>}
          wrong={"ans += comp[2 * i] > comp[2 * i + 1] ? '1' : '0';   // với Tarjan"}
          right={"ans += comp[2 * i] < comp[2 * i + 1] ? '1' : '0';"}
        />
        <Mistake
          title="4. Đánh số literal âm sai"
          why={<p>Với a = −i phải ra đỉnh "i sai"; viết nhầm lệch chỉ số sẽ trộn hai biến khác nhau.</p>}
          wrong={'int lit(int a) { return a > 0 ? 2 * a : 2 * (-a) - 1; }'}
          right={'int lit(int a) { return a > 0 ? 2 * (a - 1) : 2 * (-a - 1) + 1; }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Mỗi đối tượng có đúng hai lựa chọn, mọi ràng buộc chỉ liên quan tới hai đối tượng: "không được cùng …", "ít nhất một trong hai …", "nếu A thì B".</li>
            <li>Ràng buộc ba đối tượng trở lên (3-SAT) thì không còn cách nhanh; nghĩ tới quay lui.</li>
            <li>Kết hợp với chặt nhị phân đáp án: "khoảng cách nhỏ nhất lớn nhất" khi mỗi điểm chọn một trong hai vị trí.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Không cùng ca',
              level: 'dễ',
              statement: <p>Đội i và j không được họp cùng ca. Viết thành mệnh đề 2-SAT.</p>,
              hints: [<>"Khác nhau" là hai điều: không cùng sáng, không cùng chiều.</>],
              solution: <p>(¬i ∨ ¬j) và (i ∨ j).</p>,
            },
            {
              title: 'Đặt nhãn bản đồ',
              level: 'khó',
              statement: <p>Mỗi điểm trên đường thẳng đặt nhãn dài L về bên trái hoặc bên phải. Tìm L lớn nhất để các nhãn không chồng nhau.</p>,
              hints: [<>Chặt nhị phân L; với mỗi L, hai nhãn chồng nhau cho một mệnh đề cấm.</>],
              solution: <p>Với L cố định: nếu nhãn trái của p chồng nhãn phải của q thì thêm (¬trái_p ∨ ¬phải_q). Chạy 2-SAT để kiểm tra, chặt nhị phân trên L.</p>,
            },
            {
              title: 'Đèn và công tắc',
              level: 'khó',
              statement: <p>Mỗi đèn nối với đúng hai công tắc; đèn sáng khi đúng một trong hai công tắc bật... muốn tất cả đèn có trạng thái cho trước.</p>,
              hints: [<>"Đúng một" là XOR: tách thành hai mệnh đề.</>],
              solution: <p>x ⊕ y = 1 là (x ∨ y) ∧ (¬x ∨ ¬y); x ⊕ y = 0 là (x ∨ ¬y) ∧ (¬x ∨ y).</p>,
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
