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
        <Problem name="Chia đội" file={meta.problemFile}>
          <p>
            Lớp có n học sinh đánh số 1..n, có m cặp không muốn chung đội. Cô giáo muốn chia cả lớp thành hai đội 1 và 2 sao cho không cặp nào trong m cặp cùng đội (một đội có thể không có ai).
          </p>
          <p>
            Nếu chia được, in <code>YES</code> rồi n số là đội của từng học sinh; trong mỗi nhóm học sinh có liên quan với nhau (một thành phần liên thông), bạn có số nhỏ nhất ở đội 1 (khi đó cách chia là duy
            nhất). Nếu không chia được, in <code>NO</code>, rồi số k và k học sinh x₁, x₂, …, x_k khác nhau tạo thành một vòng lẻ: k lẻ và các cặp (x₁, x₂), …, (x_k, x₁) đều thuộc danh sách. Có nhiều vòng thì in
            vòng nào cũng được.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, m ≤ 2·10<sup>5</sup>; không có cặp trùng nhau, không ai ghét chính mình.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Đồ thị <b>hai phía</b> là đồ thị tô được hai màu sao cho mọi cạnh nối hai màu khác nhau. Khi đã xếp một bạn vào đội 1, mọi người ghét bạn ấy bị ép sang đội 2, người ghét họ lại bị ép về đội 1…
            Không có lựa chọn nào cả: chỉ cần loang (BFS) và tô màu ngược với người đi trước.
          </p>
          <p>
            Nếu gặp cạnh nối hai người đã cùng màu thì thất bại. Bằng chứng là một <b>chu trình lẻ</b>: đi quanh vòng, màu đổi ở mỗi bước, mà số bước lẻ thì không thể quay về đúng màu ban đầu. Trong BFS hai
            đầu u, v của cạnh xung đột ở cùng tầng; leo cả hai lên theo cha cho tới khi gặp nhau, ta có hai đường dài bằng nhau, cộng thêm cạnh u – v thành vòng lẻ.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6 7\n1 2\n2 3\n3 4\n4 1\n4 5\n5 6\n6 4'} anchors={['goc', 'to', 'xung-dot', 'leo', 'in-chu-trinh']} cols={['v', 'đội', 'u', 'bên trái', 'bên phải', 'độ dài']} caption="Ví dụ 1: tô màu, gặp xung đột, leo lên tổ tiên chung" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Nếu in YES:</b> mỗi cạnh đã được xét ít nhất một lần từ một đầu sau khi cả hai đầu có màu; không có xung đột nghĩa là mọi cạnh nối hai màu khác nhau.
          </p>
          <p>
            <b>Nếu in NO:</b> màu theo BFS là chẵn lẻ của khoảng cách tới gốc, nên cùng màu và kề nhau ⇒ dist[u] = dist[v] (hai đỉnh kề chênh nhau không quá 1). Leo đồng thời k bước tới tổ tiên chung w được
            hai đường w ⇝ u và w ⇝ v, mỗi đường k cạnh, không chung đỉnh nào ngoài w. Thêm cạnh u – v được vòng 2k + 1 cạnh: lẻ, và theo lập luận đổi màu ở trên, không cách chia nào tồn tại.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>BFS O(n + m); leo tìm tổ tiên chung tối đa O(n). Tổng O(n + m) thời gian và bộ nhớ.</p>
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
          <p>Màu 3 − col[u] đổi 1 ↔ 2 mà không cần câu lệnh if. Gốc mỗi thành phần là đỉnh nhỏ nhất (vì duyệt s tăng dần), đúng yêu cầu "bạn nhỏ nhất ở đội 1".</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ BFS từ đỉnh 1"
          why={<p>Các nhóm không liên quan tới 1 không được tô, in ra màu 0.</p>}
          wrong={'col[1] = 1; bfs(1);'}
          right={'for (int s = 1; s <= n; s++) if (!col[s]) { col[s] = 1; bfs(s); }'}
        />
        <Mistake
          title="2. Bỏ qua cạnh tới đỉnh đã tô"
          why={<p>Xung đột chỉ lộ ra khi xét cạnh tới đỉnh đã có màu.</p>}
          wrong={'if (!col[v]) { col[v] = 3 - col[u]; q.push(v); }'}
          right={'if (!col[v]) { ... }\nelse if (col[v] == col[u]) { /* xung đột */ }'}
        />
        <Mistake
          title="3. Ghép hai đường mà không bỏ đỉnh chung"
          why={<p>Tổ tiên chung w bị in hai lần, chu trình có đỉnh lặp.</p>}
          wrong={'// a: u..w, b: v..w\na.insert(a.end(), b.rbegin(), b.rend());'}
          right={'// a: u.. (chưa có w), b: v.. (chưa có w)\na.push_back(w);\na.insert(a.end(), b.rbegin(), b.rend());'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Chia làm hai nhóm, hai phe, hai màu với các cặp "phải khác nhau".</li>
            <li>Bài ghép cặp (cặp ghép trên đồ thị hai phía) luôn cần kiểm tra/biết hai phía trước.</li>
            <li>Biến thể có cặp "phải giống nhau" và "phải khác nhau": DSU có chẵn lẻ, hoặc BFS với trọng số 0/1 trên cạnh.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đội đông nhất',
              level: 'trung bình',
              statement: <p>Nếu chia được, mỗi nhóm có thể đổi hai đội cho nhau. Đội 1 đông nhất là bao nhiêu?</p>,
              hints: [<>Mỗi thành phần đóng góp max(số màu 1, số màu 2).</>],
              solution: <p>Tô như bài mẫu, cộng max(a_i, b_i) qua mọi thành phần.</p>,
            },
            {
              title: 'Đội đúng k người',
              level: 'khó',
              statement: <p>Có cách chia nào mà đội 1 có đúng k người không?</p>,
              hints: [<>Mỗi thành phần chọn a_i hoặc b_i: bài toán tổng con (QHĐ cái túi).</>],
              solution: <p>dp[j] = có thể đạt j người. Mỗi thành phần: dp' [j] = dp[j − a_i] or dp[j − b_i]. O(n · k), dùng bitset để nhanh.</p>,
            },
            {
              title: 'Thêm dần các cặp',
              level: 'trung bình',
              statement: <p>Các cặp được thêm dần; in cặp đầu tiên làm việc chia trở nên không thể.</p>,
              hints: [<>DSU lưu thêm chẵn lẻ từ đỉnh tới gốc.</>],
              solution: <p>Khi nối u, v cùng gốc mà chẵn lẻ bằng nhau: đó là cặp cần tìm. O(m α(n)).</p>,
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
