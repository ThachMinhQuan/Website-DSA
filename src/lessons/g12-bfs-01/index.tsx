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
        <Problem name="Đường thu phí" file={meta.problemFile}>
          <p>
            Có n thành phố và m con đường hai chiều. Mỗi đường hoặc có một trạm thu phí (w = 1), hoặc miễn phí (w = 0). Từ thành phố s, với mỗi thành phố hãy cho biết phải đi qua ít nhất bao nhiêu trạm thu
            phí để tới đó; in −1 nếu không tới được.
          </p>
          <p>Dòng đầu n m s; m dòng sau mỗi dòng u v w. In n số trên một dòng.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 0 ≤ m ≤ 2·10<sup>5</sup>; w ∈ {'{'}0, 1{'}'}; không có đường nối một thành phố với chính nó, không có hai đường nối cùng một cặp.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Đây là bài đường đi ngắn nhất với trọng số 0 và 1. Dijkstra giải được trong O(m log n), nhưng ta có cách nhanh hơn. Dijkstra luôn lấy ra đỉnh có khoảng cách nhỏ nhất; ở đây các đỉnh đang chờ chỉ
            có hai mức khoảng cách: d và d + 1. Nên thay heap bằng một <b>deque</b> giữ hai mức này theo thứ tự:
          </p>
          <ul>
            <li>Đi qua cạnh 0: đỉnh mới cùng mức d, đẩy vào <b>đầu</b>.</li>
            <li>Đi qua cạnh 1: đỉnh mới ở mức d + 1, đẩy vào <b>cuối</b>.</li>
          </ul>
          <p>Lấy từ đầu deque luôn được đỉnh có khoảng cách nhỏ nhất, giống Dijkstra mà mỗi thao tác chỉ O(1).</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6 7 1\n1 2 1\n1 3 1\n1 4 0\n4 3 0\n3 5 1\n2 5 0\n5 6 0'} anchors={['goc', 'lay', 'dau', 'cuoi']} cols={['u', 'dist[u]', 'v', 'w', 'dist[v]']} caption="Bộ “Lấy ra bản cũ”: đỉnh 3 được đẩy hai lần" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> khoảng cách lúc đẩy của các phần tử trong deque, đọc từ đầu tới cuối, không giảm và chênh nhau tối đa 1. Lúc đầu deque chỉ có s (mức 0). Lấy ra u ở đầu, mức d. Đẩy vào đầu một
            đỉnh mức d (vẫn nhỏ nhất), hoặc vào cuối một đỉnh mức d + 1 (mà cuối deque đang là d hoặc d + 1). Bất biến được giữ.
          </p>
          <p>
            Vì vậy các đỉnh được lấy ra theo khoảng cách không giảm, đúng như Dijkstra. Lần đầu u được lấy ra với dist[u] hiện tại thì dist[u] đã đúng; các bản cũ lấy ra sau không giãn thêm được gì.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi lần đẩy ứng với một lần giãn cạnh thành công, tổng O(m). Mỗi lần lấy ra duyệt danh sách kề; tổng O(n + m). Bộ nhớ O(n + m).</p>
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
            Không cần mảng "đã chốt": bản cũ của một đỉnh lấy ra sau sẽ thấy <code>dist[u] + w &lt; dist[v]</code> sai với mọi cạnh, nên không làm gì. Muốn bỏ qua sớm, có thể lưu kèm khoảng cách lúc đẩy như
            trong mô phỏng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng BFS thường với mảng đã thăm"
          why={<p>Đỉnh bị đánh dấu khi tới qua cạnh 1, sau đó có đường cạnh 0 rẻ hơn cũng không được cập nhật.</p>}
          wrong={'if (!vis[v]) { vis[v] = 1; dist[v] = dist[u] + w; q.push(v); }'}
          right={'if (dist[u] + w < dist[v]) {\n    dist[v] = dist[u] + w;\n    if (w == 0) dq.push_front(v); else dq.push_back(v);\n}'}
        />
        <Mistake
          title="2. Đẩy ngược đầu/cuối"
          why={<p>Đỉnh mức d + 1 lại được lấy trước đỉnh mức d: sai thứ tự, kết quả có thể sai.</p>}
          wrong={'if (w == 1) dq.push_front(v); else dq.push_back(v);'}
          right={'if (w == 0) dq.push_front(v); else dq.push_back(v);'}
        />
        <Mistake
          title="3. Quên đường hai chiều"
          why={<p>Chỉ thêm u → v, không đi ngược được v → u.</p>}
          wrong={'adj[u].push_back({v, w});'}
          right={'adj[u].push_back({v, w});\nadj[v].push_back({u, w});'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Ít nhất bao nhiêu lần đổi / phá / trả phí", còn các bước khác miễn phí.</li>
            <li>Lưới có ô đi tự do và ô phải phá tường (phá = 1, đi = 0).</li>
            <li>Đổi chiều ít cạnh nhất để đi từ 1 tới n: cạnh đúng chiều trọng số 0, thêm cạnh ngược trọng số 1.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Phá tường',
              level: 'trung bình',
              statement: <p>Lưới r × c gồm '.' và '#'. Đi 4 hướng, vào ô '#' phải phá (tốn 1). Từ góc trên trái tới góc dưới phải phá ít nhất mấy bức?</p>,
              hints: [<>Đỉnh là ô; cạnh vào ô '#' trọng số 1, vào ô '.' trọng số 0.</>],
              solution: <p>BFS 0-1 trên lưới, O(r · c).</p>,
            },
            {
              title: 'Đổi chiều đường một chiều',
              level: 'trung bình',
              statement: <p>Đồ thị có hướng. Phải đổi chiều ít nhất bao nhiêu cạnh để có đường từ 1 tới n?</p>,
              hints: [<>Với mỗi cạnh u → v: thêm u → v trọng số 0 và v → u trọng số 1.</>],
              solution: <p>BFS 0-1 trên đồ thị mới, O(n + m).</p>,
            },
            {
              title: 'Trọng số 0..k',
              level: 'khó',
              statement: <p>Trọng số nguyên 0..k với k nhỏ (≤ 10). Tổng quát hoá BFS 0-1.</p>,
              hints: [<>Giữ k + 1 hàng đợi theo khoảng cách modulo (k + 1) (thuật toán Dial).</>],
              solution: <p>Lần lượt xét các mức khoảng cách tăng dần, mỗi mức một hàng đợi. O(n · k + m).</p>,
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
