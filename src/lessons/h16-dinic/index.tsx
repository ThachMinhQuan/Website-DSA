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
        <Problem name="Băng thông" file={meta.problemFile}>
          <p>
            Mạng có n máy chủ và m cáp quang hai chiều; cáp u – v truyền được tối đa c đơn vị dữ liệu mỗi giây, theo một trong hai chiều (tổng hai chiều không vượt c sau khi bù trừ). Tính lượng dữ liệu lớn
            nhất truyền được mỗi giây từ máy s tới máy t.
          </p>
          <p>
            <b>Ràng buộc:</b> 2 ≤ n ≤ 1000; 0 ≤ m ≤ 10<sup>4</sup>; 0 ≤ c ≤ 10<sup>9</sup>; s ≠ t; có thể có nhiều cáp nối cùng cặp máy.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Edmonds-Karp (H15) BFS lại từ đầu sau mỗi đường tăng. Dinic tiết kiệm hơn: một lần BFS dùng cho cả loạt đường tăng cùng độ dài.</p>
          <ul>
            <li>
              <b>Pha:</b> BFS từ s gán <b>lớp</b> cho mọi máy trên đồ thị dư. Chỉ giữ cạnh đi từ lớp d sang d + 1: đó là đồ thị phân lớp.
            </li>
            <li>
              Trong đồ thị phân lớp, liên tục tìm đường s → t và đẩy, tới khi không còn đường (đạt <b>luồng chặn</b>). Con trỏ it[u] nhớ cạnh đang dùng; ngõ cụt bị gán lớp −1 để không ai ghé lại.
            </li>
            <li>Hết pha thì BFS lại. Khi BFS không tới được t, luồng là cực đại.</li>
          </ul>
          <p>Cáp hai chiều: cạnh u → v và v → u đều bắt đầu với sức chứa c, và chúng là cạnh ngược của nhau.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['bfs', 'tien', 'lui', 'day', 'het']} cols={['pha', 'u', 'v', 'đẩy', 'tổng luồng']} caption="Ví dụ 2: nhánh 1 → 2 → 4 là ngõ cụt" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Dinic vẫn là Ford-Fulkerson: mỗi lần đẩy là đẩy theo một đường tăng trên đồ thị dư, nên khi dừng (không còn đường s → t) luồng là cực đại theo đúng lập luận lát cắt ở H15.
          </p>
          <p>
            Về số pha: sau luồng chặn, mọi đường ngắn nhất cũ đều có cạnh đầy. Cạnh dư mới sinh ra là cạnh ngược, đi từ lớp d + 1 về d, không rút ngắn được đường. Nên khoảng cách s → t tăng ít nhất 1 sau
            mỗi pha: tối đa n − 1 pha.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi pha: BFS O(m), mỗi đường tìm được tốn O(n) cộng với những lần tăng con trỏ (tổng O(m) cả pha), có tối đa m đường: O(n · m). Nhân với n pha: O(n² · m). Mạng sức chứa 1 (ghép cặp) chỉ
            O(m √n).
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Bản đệ quy quen thuộc <code>long long dfs(u, pushed)</code> ngắn hơn, nhưng đệ quy sâu tới n. Ở đây đường được giữ trong mảng <code>path</code>: tiến thì thêm cạnh, ngõ cụt thì bỏ cạnh cuối.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cáp hai chiều mà cạnh ngược để 0"
          why={<p>Dữ liệu chỉ đi được theo chiều nhập; đáp án nhỏ hơn thật.</p>}
          wrong={'add(u, v, c); add(v, u, 0);'}
          right={'// một cặp: u → v còn c, v → u còn c\nadd(u, v, c); add(v, u, c);'}
        />
        <Mistake
          title="2. Đặt lại con trỏ sau mỗi đường"
          why={<p>Cạnh đã đầy và ngõ cụt bị dò lại từ đầu; mỗi pha chậm đi rất nhiều.</p>}
          wrong={'while (true) { fill(it.begin(), it.end(), 0); /* tìm đường */ }'}
          right={'fill(it.begin(), it.end(), 0);   // một lần mỗi pha\nwhile (true) { /* tìm đường */ }'}
        />
        <Mistake
          title="3. Không kiểm tra lớp"
          why={<p>Đi cả cạnh cùng lớp hay lùi lớp: đường có thể vòng vòng, mất bảo đảm số pha.</p>}
          wrong={'if (cap[e] > 0) break;'}
          right={'if (cap[e] > 0 && level[to[e]] == level[u] + 1) break;'}
        />
        <Mistake
          title="4. Quên tăng con trỏ khi lùi"
          why={<p>Lùi về đỉnh trước mà con trỏ vẫn chỉ vào cạnh dẫn tới ngõ cụt: đi lại đúng chỗ đó mãi.</p>}
          wrong={'u = to[e ^ 1];'}
          right={'u = to[e ^ 1];\nit[u]++;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Luồng cực đại với n tới vài nghìn, m tới 10<sup>5</sup>: Dinic là lựa chọn mặc định.</li>
            <li>Ghép cặp hai phía cỡ lớn: Dinic trên mạng sức chứa 1 chạy như Hopcroft-Karp.</li>
            <li>Cạnh vô hướng: một cặp cạnh cùng sức chứa c, không cần bốn cạnh.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Giới hạn ở máy',
              level: 'trung bình',
              statement: <p>Thêm: máy v chỉ chuyển tiếp được tối đa d[v] đơn vị mỗi giây.</p>,
              hints: [<>Như bài trạm ở H15.</>],
              solution: <p>Tách v thành v_vào → v_ra sức chứa d[v]; cáp u – v thành u_ra → v_vào và v_ra → u_vào.</p>,
            },
            {
              title: 'Phân công có hạn mức',
              level: 'trung bình',
              statement: <p>n người, k việc; người i làm tối đa a[i] việc, việc j cần đúng b[j] người. Có phân công được không?</p>,
              hints: [<>Nguồn → người (a[i]) → việc (1) → đích (b[j]).</>],
              solution: <p>Luồng cực đại bằng tổng b[j] thì được.</p>,
            },
            {
              title: 'Luồng chặn bằng tay',
              level: 'dễ',
              statement: <p>Vì sao luồng chặn của một pha chưa chắc là luồng cực đại?</p>,
              hints: [<>Pha chỉ dùng cạnh lớp d → d + 1.</>],
              solution: <p>Có thể cần đường dài hơn đi qua cạnh ngược mới tạo ra; pha sau sẽ tìm.</p>,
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
