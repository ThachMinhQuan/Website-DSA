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
        <Problem name="Nhật ký thám hiểm" file={meta.problemFile}>
          <p>
            Một hệ thống hang động có n hang đánh số 1..n và m đường hầm một chiều u → v. Nhà thám hiểm đi theo quy tắc: đang ở hang u, chọn đường hầm chưa đi có số hiệu hang đích <b>nhỏ nhất</b>; nếu
            hang đích đã từng đến thì không vào mà xét đường hầm kế; hết đường hầm thì quay lại hang trước đó. Khi quay về hết, nếu còn hang chưa đến thì bắt đầu lại từ hang có số nhỏ nhất chưa đến.
          </p>
          <p>
            Đồng hồ bắt đầu từ 0 và tăng 1 mỗi khi nhà thám hiểm lần đầu vào một hang (ghi tin) hoặc rời hẳn một hang (ghi tout). Mỗi đường hầm u → v được phân loại vào lúc xét:{' '}
            <b>cây</b> nếu v chưa đến; <b>ngược</b> nếu v đã vào mà chưa rời; <b>xuôi</b> nếu v đã rời và tin[v] &gt; tin[u]; <b>chéo</b> trong trường hợp còn lại.
          </p>
          <p>In n dòng "tin tout" của từng hang, rồi một dòng gồm số đường hầm loại cây, ngược, xuôi, chéo.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, m ≤ 2·10<sup>5</sup>; không có hầm u → u, không có hai hầm trùng nhau.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Quy tắc của nhà thám hiểm chính là <b>duyệt theo chiều sâu</b> (DFS): cứ đi sâu nhất có thể, hết đường thì lùi một bước. Giống như đi mê cung với một cuộn chỉ: cuộn chỉ là ngăn xếp các hang
            đang mở, lùi là cuốn bớt chỉ lại.
          </p>
          <p>Cài đặt bằng ngăn xếp:</p>
          <ul>
            <li>Đỉnh trên cùng là u. Nếu u còn cạnh chưa xét thì lấy cạnh kế tiếp u → v (con trỏ it[u] nhớ vị trí).</li>
            <li>v chưa thăm: ghi tin[v], đẩy v vào ngăn xếp.</li>
            <li>u hết cạnh: ghi tout[u], lấy u ra.</li>
          </ul>
          <p>
            Tại mỗi thời điểm, ngăn xếp đúng là đường đi từ gốc tới đỉnh hiện tại, nên "v đã vào mà chưa ra" nghĩa là v đang nằm trên đường đó: v là tổ tiên của u.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 7\n1 2\n2 3\n3 1\n1 3\n4 3\n4 5\n5 4'} anchors={['goc', 'cay', 'nguoc', 'xuoi', 'cheo', 'ra']} cols={['u', 'v', 'tin[v]', 'tout[v]', 'timer']} caption="Ví dụ 1: từng bước đi, lùi và loại cạnh" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đúng thứ tự:</b> ngăn xếp giữ đúng các lời gọi đang dở của DFS đệ quy; it[u] thay cho biến vòng lặp của lời gọi dfs(u). Vì vậy thứ tự vào/ra giống hệt bản đệ quy.
          </p>
          <p>
            <b>Đúng loại cạnh:</b> khoảng [tin, tout] của các đỉnh hoặc lồng nhau, hoặc rời nhau (định lý dấu ngoặc). Khi xét u → v: nếu v đang mở thì khoảng của u lồng trong của v (v là tổ tiên: ngược). Nếu
            v đã đóng và tin[v] &gt; tin[u] thì v được mở sau u và đóng trước: v là hậu duệ (xuôi). Nếu v đã đóng trước khi u mở thì hai khoảng rời nhau (chéo).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi đỉnh vào/ra ngăn xếp một lần, mỗi cạnh được xét đúng một lần: O(n + m). Thêm bước sắp xếp danh sách kề O(m log m) để đi theo thứ tự tăng. Bộ nhớ O(n + m).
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
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Bản đệ quy ngắn hơn và vẫn hay dùng khi đồ thị nhỏ: <code>void dfs(int u) {'{'} tin[u] = ++timer; for (int v : adj[u]) if (!tin[v]) dfs(v); tout[u] = ++timer; {'}'}</code>. Với n tới 10
            <sup>5</sup> trở lên, nên chuyển sang ngăn xếp như bài này.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đánh dấu khi lấy ra thay vì khi đẩy vào, rồi đẩy hết kề một lượt"
          why={<p>Kiểu "đẩy tất cả đỉnh kề vào ngăn xếp" cho ra một thứ tự khác DFS thật, thời điểm vào/ra và loại cạnh đều sai.</p>}
          wrong={'u = st.back(); st.pop_back();\nfor (int v : adj[u]) if (!vis[v]) st.push_back(v);'}
          right={'u = st.back();\nif (it[u] < adj[u].size()) { v = adj[u][it[u]++]; ... }\nelse { tout[u] = ++timer; st.pop_back(); }'}
        />
        <Mistake
          title="2. Chỉ DFS từ đỉnh 1"
          why={<p>Đỉnh không tới được từ 1 sẽ không bao giờ được thăm, tin = 0.</p>}
          wrong={'dfs(1);'}
          right={'for (int s = 1; s <= n; s++) if (!tin[s]) dfs(s);'}
        />
        <Mistake
          title="3. Nhầm cạnh ngược với cạnh xuôi"
          why={<p>Chỉ kiểm tra "đã thăm" là chưa đủ: cần biết v còn mở (trên ngăn xếp) hay đã đóng.</p>}
          wrong={'if (vis[v]) back++;'}
          right={'if (tin[v] && !tout[v]) back++;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cần đi hết các đỉnh tới được, thứ tự không quan trọng hoặc phải theo chiều sâu.</li>
            <li>Hỏi quan hệ tổ tiên/hậu duệ trên cây: so sánh tin, tout.</li>
            <li>Nền tảng của phát hiện chu trình (G7), sắp xếp tô pô (G8), cầu và khớp (G9), thành phần liên thông mạnh (G10).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tổ tiên',
              level: 'dễ',
              statement: <p>Cây gốc 1, nhiều câu hỏi: u có là tổ tiên của v không?</p>,
              hints: [<>Một lần DFS lấy tin, tout.</>],
              solution: <p>u là tổ tiên của v ⇔ tin[u] ≤ tin[v] và tout[v] ≤ tout[u]. Mỗi câu hỏi O(1).</p>,
            },
            {
              title: 'Kích thước cây con',
              level: 'dễ',
              statement: <p>Cây gốc 1: với mỗi đỉnh in số đỉnh trong cây con của nó.</p>,
              hints: [<>Nếu timer chỉ tăng khi vào, số đỉnh cây con là tout − tin + 1.</>],
              solution: <p>Hoặc cộng dồn sz[u] += sz[v] khi rời v (lúc lấy v ra khỏi ngăn xếp).</p>,
            },
            {
              title: 'Tới được từ mọi nơi',
              level: 'trung bình',
              statement: <p>Đồ thị có hướng: có đỉnh nào mà mọi đỉnh khác đều tới được nó không?</p>,
              hints: [<>Đảo chiều các cạnh, rồi DFS từ ứng viên.</>],
              solution: <p>Đỉnh rời cuối cùng trong DFS toàn bộ của đồ thị đảo là ứng viên duy nhất; kiểm tra bằng một DFS nữa. O(n + m).</p>,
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
