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
        <Problem name="Bế tắc" file={meta.problemFile}>
          <p>
            Máy chủ có n tiến trình đánh số 1..n. Có m quan hệ chờ dạng "u v": tiến trình u đang chờ v nhả tài nguyên. Hệ thống bị <b>bế tắc</b> nếu có một nhóm tiến trình chờ nhau thành vòng: x₁ chờ x₂, x₂
            chờ x₃, …, x_k chờ x₁.
          </p>
          <p>
            Nếu có bế tắc, in <code>YES</code>, rồi số k và k tiến trình x₁ … x_k khác nhau của một vòng như vậy (có nhiều vòng thì in vòng nào cũng được). Nếu không, in <code>NO</code>.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, m ≤ 2·10<sup>5</sup>; u ≠ v; không có cặp (u, v) nào lặp lại (nhưng có thể có cả "u v" lẫn "v u").
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Đi DFS theo chiều "chờ". Ở mỗi thời điểm, các đỉnh trên ngăn xếp tạo thành một đường đi từ gốc tới đỉnh hiện tại. Nếu từ đỉnh hiện tại có cạnh quay về một đỉnh <i>đang nằm trên đường đi đó</i>
            thì ta đã đi vòng về chỗ cũ: có chu trình.
          </p>
          <p>Muốn biết một đỉnh có đang trên đường đi hay không, ta tô ba màu:</p>
          <table>
            <thead>
              <tr>
                <th>Màu</th>
                <th>Nghĩa</th>
                <th>Cạnh u → v tới đỉnh màu này</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>trắng</td>
                <td>chưa thăm</td>
                <td>đi xuống v (cạnh cây)</td>
              </tr>
              <tr>
                <td>xám</td>
                <td>đã vào, chưa ra: đang trên đường đi</td>
                <td>cạnh ngược, có vòng</td>
              </tr>
              <tr>
                <td>đen</td>
                <td>đã duyệt xong mọi thứ đi tới được</td>
                <td>bỏ qua (cạnh xuôi hoặc chéo)</td>
              </tr>
            </tbody>
          </table>
          <p>Khi gặp cạnh ngược u → v, lùi từ u theo mảng cha cho tới v là lấy được vòng.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'8 9\n1 2\n2 3\n3 4\n1 5\n5 3\n6 7\n7 8\n8 6\n6 1'} anchors={['goc', 'vao', 'xet', 'xong', 'nguoc', 'truy-vet', 'in-vong']} cols={['s', 'u', 'v', 'màu v', 'x', 'cha', 'độ dài']} caption="Bộ “Vòng ở cuối”: cạnh 5 → 3 tới đỉnh đen bị bỏ qua, vòng thật nằm ở 6 → 7 → 8" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Gặp cạnh ngược thì có vòng thật:</b> đỉnh xám v đang trên ngăn xếp, nên có đường cây v ⇝ u. Thêm cạnh u → v được vòng, và các đỉnh trên đường cây khác nhau.
          </p>
          <p>
            <b>Có vòng thì chắc chắn gặp cạnh ngược:</b> gọi w là đỉnh của vòng được DFS thăm đầu tiên. Lúc w vừa xám, mọi đỉnh khác của vòng còn trắng, nên theo đường trắng chúng đều thành hậu duệ của w và
            được thăm trước khi w ra. Đỉnh đứng ngay trước w trên vòng có cạnh về w, mà lúc đó w vẫn xám: đó là một cạnh ngược.
          </p>
          <p>
            <b>Cạnh tới đỉnh đen không tạo vòng với đường hiện tại:</b> đỉnh đen đã đi hết mọi thứ nó tới được. Nếu nó tới được u (đang xám) thì u đã phải được thăm trong lúc nó còn xám, vô lý.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đỉnh đổi màu hai lần, mỗi cạnh được xét một lần: O(n + m). Bài mẫu sắp xếp danh sách kề để thứ tự duyệt tất định, thêm O(m log m). Truy vết vòng O(n).</p>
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
          <p>Dùng ngăn xếp tự quản lý thay cho đệ quy: đường đi dài 2·10<sup>5</sup> đỉnh dễ làm tràn ngăn xếp hệ thống (C++) và vượt giới hạn đệ quy (Python).</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ dùng hai màu (đã thăm / chưa thăm)"
          why={<p>Cạnh tới đỉnh đã xong (cạnh chéo, cạnh xuôi) bị nhận nhầm là vòng. Ví dụ 1 → 2, 1 → 3, 2 → 3 không có vòng nhưng bị báo YES.</p>}
          wrong={'if (visited[v]) { /* có vòng */ }'}
          right={'if (color[v] == 1) { /* có vòng */ }\n// color[v] == 2: bỏ qua'}
        />
        <Mistake
          title="2. Quên tô đen khi rời đỉnh"
          why={<p>Đỉnh còn xám mãi, lần DFS sau đi tới nó sẽ báo vòng sai.</p>}
          wrong={'if (it[u] == adj[u].size()) st.pop_back();'}
          right={'if (it[u] == adj[u].size()) {\n    color[u] = 2;\n    st.pop_back();\n}'}
        />
        <Mistake
          title="3. In vòng theo chiều cha"
          why={<p>Lùi từ u theo cha cho ra u, cha(u), …, v: đi ngược chiều cạnh. Với đồ thị có hướng, phải đảo lại.</p>}
          wrong={'for (int x = cu; x != cv; x = par[x]) cyc.push_back(x);\ncyc.push_back(cv);\n// in luôn cyc'}
          right={'for (int x = cu; x != cv; x = par[x]) cyc.push_back(x);\ncyc.push_back(cv);\nreverse(cyc.begin(), cyc.end());'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Quan hệ "chờ", "phụ thuộc", "phải làm trước": hỏi có thực hiện được không, có mâu thuẫn vòng không.</li>
            <li>Kiểm tra một đồ thị có phải DAG trước khi làm QHĐ trên DAG hoặc sắp xếp tô pô.</li>
            <li>Đồ thị hàm (mỗi đỉnh một cạnh ra): DFS ba màu tìm mọi vòng trong O(n).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Vòng trong đồ thị vô hướng',
              level: 'dễ',
              statement: <p>Đồ thị vô hướng: tìm một chu trình (ít nhất 3 đỉnh) hoặc báo không có.</p>,
              hints: [<>Chỉ cần đã thăm / chưa thăm, nhưng bỏ qua cạnh vừa đi tới (cạnh về cha).</>],
              solution: <p>DFS lưu cha; gặp cạnh u – v với v đã thăm và v ≠ cha(u) thì lùi từ u tới v theo cha. O(n + m).</p>,
            },
            {
              title: 'Mỗi người chỉ một người',
              level: 'trung bình',
              statement: <p>Mỗi người i chỉ vào đúng một người a[i]. Đếm số người nằm trên một vòng nào đó.</p>,
              hints: [<>Đồ thị hàm: đi theo a từ mỗi đỉnh trắng, gặp đỉnh xám của chính lượt này thì vòng bắt đầu ở đó.</>],
              solution: <p>Mỗi lượt đi tới khi gặp đỉnh đã thăm. Nếu đỉnh đó thuộc lượt hiện tại, đếm từ nó vòng quanh lại. Mỗi đỉnh đi qua một lần: O(n).</p>,
            },
            {
              title: 'Vòng ngắn nhất',
              level: 'khó',
              statement: <p>Đồ thị có hướng n ≤ 2000, m ≤ 5000: tìm độ dài vòng ngắn nhất.</p>,
              hints: [<>DFS không cho vòng ngắn nhất. BFS từ mỗi đỉnh s, vòng qua s ngắn nhất = min dist[u] + 1 với cạnh u → s.</>],
              solution: <p>n lần BFS: O(n · (n + m)).</p>,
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
