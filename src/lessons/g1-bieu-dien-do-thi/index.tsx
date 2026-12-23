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
        <Problem name="Mạng bạn bè" file={meta.problemFile}>
          <p>
            Một mạng xã hội có n người đánh số 1..n. Quan hệ bạn bè là hai chiều. Có q sự kiện theo thời gian, mỗi sự kiện là ba số t, u, v:
          </p>
          <ul>
            <li>
              <code>1 u v</code>: u và v kết bạn (bảo đảm u ≠ v và trước đó chưa là bạn);
            </li>
            <li>
              <code>2 u v</code>: u và v huỷ kết bạn (bảo đảm đang là bạn).
            </li>
          </ul>
          <p>
            Sau mọi sự kiện, với mỗi người u = 1..n in một dòng: số bạn của u, rồi danh sách bạn của u theo thứ tự tăng dần.
          </p>
          <p>
            <b>Ràng buộc:</b> 2 ≤ n ≤ 10<sup>5</sup>; 1 ≤ q ≤ 2·10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Một <b>đồ thị</b> gồm các đỉnh (ở đây là người) và các cạnh nối hai đỉnh (quan hệ bạn bè). Cạnh <b>vô hướng</b> đi được cả hai chiều. Có ba cách quen thuộc để cất đồ thị vào máy:
          </p>
          <ul>
            <li>
              <b>Ma trận kề</b>: bảng n×n, ô [u][v] = 1 nếu có cạnh. Giống bảng tỉ số giữa các đội: tra một cặp ngay lập tức, nhưng tốn n² ô.
            </li>
            <li>
              <b>Danh sách kề</b>: mỗi đỉnh giữ danh sách các đỉnh nối với nó, như danh bạ riêng của từng người. Tổng độ dài 2m.
            </li>
            <li>
              <b>Danh sách cạnh</b>: chỉ ghi từng cặp (u, v), như sổ ghi các lần bắt tay. Gọn nhất, hợp để sắp xếp cạnh, nhưng muốn tìm cạnh của một đỉnh phải duyệt hết.
            </li>
          </ul>
          <p>
            Với n = 10<sup>5</sup>, ma trận cần 10<sup>10</sup> ô nên loại. Bài cần xoá cạnh và in kề theo thứ tự tăng, nên chọn danh sách kề mà mỗi danh sách là một <code>set</code>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 6\n1 1 2\n1 2 3\n1 1 3\n1 4 1\n2 2 1\n1 5 3'} anchors={['them', 'xoa', 'in']} cols={['u', 'v', 'dòng phải duyệt', 'đỉnh', 'bậc']} caption="Ví dụ 1: từng sự kiện và các dòng in ra" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến: sau mỗi sự kiện, v ∈ adj[u] khi và chỉ khi u và v đang là bạn. Kết bạn thêm v vào adj[u] và u vào adj[v]; huỷ thì xoá cả hai. Vì mỗi cạnh luôn được sửa ở cả hai đầu, bất biến được
            giữ, và dòng của u in đúng tập bạn hiện tại của u. <code>set</code> giữ phần tử tăng dần nên thứ tự in đúng yêu cầu.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <table>
            <thead>
              <tr>
                <th>Thao tác</th>
                <th>Ma trận kề</th>
                <th>Danh sách kề (set)</th>
                <th>Danh sách cạnh</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bộ nhớ</td>
                <td>O(n²)</td>
                <td>O(n + m)</td>
                <td>O(m)</td>
              </tr>
              <tr>
                <td>Thêm cạnh</td>
                <td>O(1)</td>
                <td>O(log n)</td>
                <td>O(1)</td>
              </tr>
              <tr>
                <td>Xoá cạnh / hỏi có cạnh</td>
                <td>O(1)</td>
                <td>O(log n)</td>
                <td>O(m)</td>
              </tr>
              <tr>
                <td>Duyệt kề của u</td>
                <td>O(n)</td>
                <td>O(bậc u)</td>
                <td>O(m)</td>
              </tr>
            </tbody>
          </table>
          <p>Lời giải: q sự kiện O(q log n), in O(n + m). Tổng O(q log n + n).</p>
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
            Khi đồ thị không đổi (chỉ đọc m cạnh rồi duyệt), danh sách kề thường dùng <code>vector&lt;int&gt; adj[n + 1]</code>: nhanh và gọn hơn set. Đó là dạng dùng trong hầu hết các bài sau của nhóm G.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ ghi cạnh vô hướng ở một đầu"
          why={<p>Từ v sẽ không thấy u: bậc sai, duyệt đồ thị bỏ sót.</p>}
          wrong={'adj[u].insert(v);'}
          right={'adj[u].insert(v);\nadj[v].insert(u);'}
        />
        <Mistake
          title="2. Dùng ma trận khi n lớn"
          why={<p>bool a[100001][100001] cần khoảng 10 GB; chương trình không chạy nổi.</p>}
          wrong={'bool a[100001][100001];'}
          right={'vector<set<int>> adj(n + 1);'}
        />
        <Mistake
          title="3. Đánh số đỉnh lệch"
          why={<p>Đề đánh số từ 1; khai báo n phần tử thì adj[n] tràn mảng.</p>}
          wrong={'vector<set<int>> adj(n);'}
          right={'vector<set<int>> adj(n + 1);  // dùng chỉ số 1..n'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>n ≤ khoảng 2000 và cần hỏi "có cạnh u – v?" rất nhiều: ma trận kề.</li>
            <li>n, m lớn, cần duyệt từ một đỉnh sang các đỉnh kề (DFS, BFS, Dijkstra): danh sách kề.</li>
            <li>Cần xử lý cạnh theo thứ tự trọng số (Kruskal) hoặc lặp qua mọi cạnh nhiều lần (Bellman-Ford): danh sách cạnh.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đỉnh bậc lớn nhất',
              level: 'dễ',
              statement: <p>Cho m cạnh vô hướng. In đỉnh có bậc lớn nhất (nhỏ nhất nếu bằng nhau).</p>,
              hints: [<>Chỉ cần mảng đếm bậc, không cần lưu cả đồ thị.</>],
              solution: <p>deg[u]++, deg[v]++ cho mỗi cạnh; duyệt tìm max. O(n + m).</p>,
            },
            {
              title: 'Bạn chung',
              level: 'trung bình',
              statement: <p>Nhiều câu hỏi: u và v có bao nhiêu bạn chung?</p>,
              hints: [<>Duyệt danh sách ngắn hơn, tra từng phần tử trong set của đỉnh kia.</>],
              solution: <p>O(min(bậc u, bậc v) · log n) mỗi câu hỏi.</p>,
            },
            {
              title: 'Đếm tam giác',
              level: 'khó',
              statement: <p>n ≤ 500: đếm số bộ ba đỉnh đôi một là bạn.</p>,
              hints: [<>Ma trận kề + duyệt mọi cặp cạnh u &lt; v &lt; w.</>],
              solution: <p>Ba vòng lặp với ma trận: O(n³) ≈ 2·10^7. Có thể tăng tốc bằng bitset.</p>,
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
