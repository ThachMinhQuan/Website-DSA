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
        <Problem name="Đường dài nhất" file={meta.problemFile}>
          <p>
            Cho đồ thị có hướng không chu trình n đỉnh, m cạnh, cạnh u → v dài w. Tìm độ dài đường đi dài nhất từ đỉnh 1 tới đỉnh n và số đường đạt độ dài đó (modulo 10<sup>9</sup> + 7). Nếu không có
            đường thì in −1.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 0 ≤ m ≤ 4·10<sup>5</sup>, 1 ≤ w ≤ 10<sup>9</sup>. Có thể có nhiều cạnh giữa cùng một cặp đỉnh.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Đồ thị không chu trình nên các đỉnh xếp được thành thứ tự tô pô: mọi cạnh đi từ trước ra sau. Xét đỉnh theo thứ tự đó, khi tới u thì mọi đường vào u đã biết hết, nên dist[u] và cnt[u] đã
            chốt. Đẩy sang các cạnh ra:
          </p>
          <ul>
            <li>
              <M>{'dist[u] + w > dist[v]'}</M>: đường tốt hơn, dist[v] = dist[u] + w, cnt[v] = cnt[u].
            </li>
            <li>
              <M>{'dist[u] + w = dist[v]'}</M>: thêm cnt[u] đường.
            </li>
          </ul>
          <p>Mọi bài QHĐ đều là QHĐ trên một DAG ngầm: đỉnh là trạng thái, cạnh là phép chuyển. Ở đây DAG được cho tường minh.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Thứ tự lấy đỉnh theo thuật toán Kahn. Bước cuối tô các cạnh thuộc một đường dài nhất.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'4 4\n1 2 1\n1 3 2\n2 4 2\n3 4 1'} anchors={['topo', 'tot-hon', 'bang']} cols={['u', 'dist[u]', 'cnt[u]']} caption="Hai đường dài 3 từ 1 tới 4" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mọi đường từ 1 tới v kết thúc bằng một cạnh u → v, với u đứng trước v trong thứ tự tô pô. Khi v được lấy ra, mọi cạnh vào nó đã được đẩy, mỗi cạnh từ một u có dist, cnt đã chốt (quy nạp
            theo thứ tự tô pô). Vậy dist[v] là max của dist[u] + w, và cnt[v] cộng đúng số đường của các u đạt max.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đỉnh vào hàng đợi một lần, mỗi cạnh xét một lần: O(n + m).</p>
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
          <p>Đỉnh chưa tới được từ 1 vẫn phải đi qua vòng lặp để giảm bậc vào của các đỉnh sau, nếu không chúng sẽ không bao giờ vào hàng đợi.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Bỏ qua hẳn đỉnh chưa tới được"
          why={<p>Không giảm bậc vào thì các đỉnh phía sau kẹt mãi ngoài hàng đợi.</p>}
          wrong={'if (dist[u] == NONE) continue;'}
          right={'for (auto [v, w] : adj[u]) {\n    if (dist[u] != NONE) { ... }\n    if (--indeg[v] == 0) q.push(v);\n}'}
        />
        <Mistake
          title="2. Khởi tạo dist bằng 0"
          why={<p>dist = 0 nghĩa là "có đường dài 0", nên đỉnh không tới được lại có đáp án.</p>}
          wrong={'vector<long long> dist(n + 1, 0);'}
          right={'vector<long long> dist(n + 1, LLONG_MIN);\ndist[1] = 0;'}
        />
        <Mistake
          title="3. Đường dài hơn mà vẫn cộng cnt"
          why={<p>Các đường cũ không còn dài nhất.</p>}
          wrong={'if (dist[u] + w >= dist[v]) { dist[v] = dist[u] + w; cnt[v] += cnt[u]; }'}
          right={'if (dist[u] + w > dist[v]) { dist[v] = dist[u] + w; cnt[v] = cnt[u]; }\nelse if (dist[u] + w == dist[v]) cnt[v] += cnt[u];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đồ thị có hướng, đề nói "không có chu trình" hoặc cạnh luôn đi từ số nhỏ sang số lớn: QHĐ theo thứ tự tô pô.</li>
            <li>Đường dài nhất, đếm số đường, đường có tổng lớn nhất: đều là QHĐ trên DAG.</li>
            <li>Các việc có thứ tự trước sau (lịch học, dự án): thời gian hoàn thành sớm nhất là đường dài nhất.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm mọi đường',
              level: 'dễ',
              statement: <p>Đếm số đường đi (bất kỳ độ dài) từ 1 tới n.</p>,
              hints: [<>Chỉ còn cnt.</>],
              solution: <p>cnt[v] += cnt[u] với mọi cạnh, theo thứ tự tô pô.</p>,
            },
            {
              title: 'Dự án',
              level: 'trung bình',
              statement: <p>n công việc, việc i mất t<sub>i</sub> ngày và cần một số việc làm xong trước. Thời gian sớm nhất hoàn thành tất cả?</p>,
              hints: [<>finish[v] = t[v] + max finish của các việc cần trước.</>],
              solution: <p>QHĐ theo thứ tự tô pô, đáp án max finish.</p>,
            },
            {
              title: 'Dãy con trên lưới',
              level: 'khó',
              statement: <p>Lưới số, đi tới ô kề có giá trị lớn hơn. Đường đi dài nhất?</p>,
              hints: [<>Cạnh luôn đi từ giá trị nhỏ tới lớn, nên đây là DAG.</>],
              solution: <p>Sắp các ô theo giá trị tăng dần, đó là thứ tự tô pô; dp[ô] = 1 + max dp ô kề nhỏ hơn.</p>,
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
