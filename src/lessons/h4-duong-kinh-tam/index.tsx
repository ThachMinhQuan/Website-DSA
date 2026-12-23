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
        <Problem name="Xây trạm" file={meta.problemFile}>
          <p>Thị trấn có n khu dân cư và n − 1 con đường hai chiều, giữa hai khu bất kỳ có đúng một lối đi (một cây). Mỗi con đường dài 1. Hãy in ba dòng:</p>
          <ol>
            <li>Độ dài lối đi dài nhất giữa hai khu (đường kính).</li>
            <li>
              Các khu đặt <b>trạm cứu hoả</b> tốt nhất: khoảng cách từ trạm tới khu xa nhất là nhỏ nhất (các <b>tâm</b>), tăng dần.
            </li>
            <li>
              Các khu đặt <b>trạm biến áp</b> tốt nhất: nếu trạm hỏng, khu đó mất điện và thị trấn tách thành các mảnh; muốn mảnh lớn nhất ít khu nhất (các <b>trọng tâm</b>), tăng dần.
            </li>
          </ol>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Đường kính, hai lượt BFS:</b> BFS từ đỉnh bất kỳ, lấy đỉnh xa nhất a. BFS từ a, lấy đỉnh xa nhất b. Đường a–b là đường kính.
            </li>
            <li>
              <b>Tâm:</b> độ lệch tâm của v là khoảng cách tới đỉnh xa nhất. Đỉnh xa nhất của v luôn là một đầu đường kính, nên tâm phải nằm giữa đường kính: D chẵn có 1 tâm, D lẻ có 2 tâm kề nhau.
            </li>
            <li>
              <b>Trọng tâm:</b> gỡ v ra, các mảnh là các cây con của v (gốc 1) và phần phía trên có n − sz[v] đỉnh. Tính sz bằng cách cộng từ con lên cha, rồi kiểm tra mảnh lớn nhất ≤ n/2. Trọng tâm luôn
              tồn tại.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['xa1', 'xa2', 'duong', 'tam', 'trong']} cols={['a', 'b', 'D', 'tâm', 'v', 'mảnh lớn nhất']} caption="Ví dụ 2: tâm 3 nằm giữa đường dài, trọng tâm 1 ở chỗ đông đỉnh" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đỉnh xa nhất là đầu đường kính.</b> Gọi s là đỉnh xuất phát, a là đỉnh xa s nhất, x–y là một đường kính. Đường từ s tới x–y gặp nó tại c. Vì a xa s nhất nên d(c, a) ≥ max(d(c, x), d(c, y))
            (nếu a nằm ngoài, so qua điểm rẽ). Thay x bằng a: d(a, y) ≥ d(x, y), nên đường a–y cũng là đường kính. Vậy BFS lần hai từ a cho đúng đường kính.
          </p>
          <p>
            <b>Trọng tâm tồn tại:</b> bắt đầu ở gốc, nếu có cây con lớn hơn n/2 thì đi xuống con đó. Phần phía trên luôn &lt; n/2 vì cây con vừa rời có &gt; n/2 đỉnh. Cỡ cây con giảm dần nên sẽ dừng ở
            một đỉnh mà mọi mảnh ≤ n/2.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Ba lượt BFS và một lượt duyệt ngược: O(n) thời gian, O(n) bộ nhớ.</p>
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
            Không cần DFS đệ quy: thứ tự BFS từ gốc có cha luôn đứng trước con, nên duyệt ngược thứ tự đó là duyệt con trước cha, đủ để cộng dồn cỡ cây con.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. BFS một lần từ gốc rồi lấy hai đỉnh sâu nhất"
          why={<p>Hai đỉnh sâu nhất có thể cùng một nhánh; đường kính chưa chắc đi qua gốc.</p>}
          wrong={'D = depth[deepest1] + depth[deepest2];'}
          right={'a = bfs(1).back();\nb = bfs(a).back();\nD = dist[b];'}
        />
        <Mistake
          title="2. Quên phần phía trên khi tìm trọng tâm"
          why={<p>Gỡ v còn mảnh chứa cha của v, có n − sz[v] đỉnh. Chỉ xét các cây con sẽ nhận lá làm trọng tâm.</p>}
          wrong={'if (big[v] * 2 <= n) cents.push_back(v);'}
          right={'if (max(big[v], n - sz[v]) * 2 <= n) cents.push_back(v);'}
        />
        <Mistake
          title="3. Chỉ in một tâm khi đường kính lẻ"
          why={<p>D lẻ thì hai đỉnh giữa đường kính đều có độ lệch tâm ⌈D/2⌉.</p>}
          wrong={'centers = {path[D / 2]};'}
          right={'centers = {path[D / 2]};\nif (D % 2 == 1) centers.push_back(path[D / 2 + 1]);'}
        />
        <Mistake
          title="4. So n/2 bằng chia nguyên"
          why={<p>n = 7: mảnh 4 &gt; 3,5 nhưng 4 &gt; 7/2 = 3 vẫn đúng; còn mảnh 3 ≤ 3. Nhân 2 hai vế cho an toàn: 2·mảnh ≤ n.</p>}
          wrong={'if (worst <= n / 2.0)  // so số thực'}
          right={'if (worst * 2 <= n)'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Hai điểm xa nhau nhất trên cây", "đặt một trạm để khoảng cách xa nhất nhỏ nhất": đường kính và tâm.</li>
            <li>Có trọng số dương trên cạnh: vẫn hai lượt duyệt, nhưng dùng DFS/BFS cộng trọng số (hoặc QHĐ trên cây nếu trọng số âm).</li>
            <li>"Gỡ một đỉnh để các mảnh đều nhỏ": trọng tâm, nền tảng của phân rã trọng tâm (H7).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đường kính có trọng số',
              level: 'dễ',
              statement: <p>Mỗi con đường có độ dài dương. Tìm đường kính.</p>,
              hints: [<>Lượt duyệt nào cũng được, miễn là cộng đúng độ dài trên cây.</>],
              solution: <p>Hai lượt DFS cộng trọng số; đỉnh xa nhất vẫn là đầu đường kính khi trọng số không âm.</p>,
            },
            {
              title: 'Xa nhất từ mọi đỉnh',
              level: 'trung bình',
              statement: <p>In độ lệch tâm của từng đỉnh.</p>,
              hints: [<>Đỉnh xa nhất của v là a hoặc b (hai đầu đường kính).</>],
              solution: <p>BFS từ a và từ b; độ lệch tâm của v = max(d(a, v), d(b, v)). O(n).</p>,
            },
            {
              title: 'Nối hai cây',
              level: 'khó',
              statement: <p>Hai cây có đường kính D1, D2. Nối một cạnh giữa chúng sao cho đường kính cây mới nhỏ nhất.</p>,
              hints: [<>Nối hai tâm.</>],
              solution: <p>Đáp án max(D1, D2, ⌈D1/2⌉ + ⌈D2/2⌉ + 1).</p>,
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
