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
        <Problem name="Mê cung đổi điểm" file={meta.problemFile}>
          <p>
            Mê cung có n phòng và m cửa một chiều. Đi qua cửa u → v thì điểm phạt thay đổi w (w &lt; 0 nghĩa là được trừ bớt điểm phạt). Bắt đầu ở phòng s với 0 điểm phạt, được đi qua một cửa nhiều lần.
            Với mỗi phòng, tìm tổng điểm phạt nhỏ nhất khi tới phòng đó.
          </p>
          <p>
            In n kết quả trên một dòng: <code>INF</code> nếu không tới được, <code>-INF</code> nếu điểm phạt có thể nhỏ tuỳ ý, ngược lại là số nhỏ nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 1000, 0 ≤ m ≤ 5000, |w| ≤ 10<sup>6</sup>; không có cửa từ phòng vào chính nó, không có hai cửa cùng chiều giữa một cặp phòng.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Có cạnh âm nên Dijkstra không dùng được. <b>Bellman-Ford</b> làm đơn giản hơn: lặp nhiều vòng, mỗi vòng <i>giãn</i> mọi cạnh u → v: nếu dist[u] + w &lt; dist[v] thì gán dist[v] = dist[u] + w.
          </p>
          <ul>
            <li>Sau vòng k, mọi đường ngắn nhất dùng ≤ k cạnh đã được tìm ra.</li>
            <li>Đường đi ngắn nhất (khi tồn tại) là đường đơn, ≤ n − 1 cạnh. Vậy n − 1 vòng là đủ; vòng nào không đổi gì thì dừng sớm.</li>
            <li>
              Nếu sau n − 1 vòng vẫn còn cạnh giãn được thì có <b>chu trình âm</b>: đi vòng mãi, điểm giảm mãi. Đỉnh cuối của cạnh đó và mọi đỉnh đi tới được từ nó đều là −∞.
            </li>
          </ul>
          <p>
            <b>SPFA</b> là Bellman-Ford có hàng đợi: chỉ giãn cạnh ra từ những đỉnh vừa giảm dist. Thường nhanh hơn nhiều, nhưng trường hợp xấu nhất vẫn O(n · m) và có thể bị đề cố ý làm chậm.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 4 1\n4 5 -1\n3 4 2\n2 3 -1\n1 2 3'} anchors={['goc', 'gian', 'dung-som']} cols={['vòng', 'u', 'v', 'w', 'dist[v]', 'thay đổi']} caption="Cạnh xếp ngược: mỗi vòng chỉ tiến được một bước" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Quy nạp:</b> giả sử đường ngắn nhất tới v là s = x₀ → x₁ → … → x_k = v. Sau vòng 1, cạnh x₀ → x₁ đã được giãn nên dist[x₁] đúng. Sau vòng i, dist[x_i] đúng vì cạnh x_(i−1) → x_i được giãn
            trong vòng i khi dist[x_(i−1)] đã đúng. Vậy sau vòng k, dist[v] đúng. Không có chu trình âm thì k ≤ n − 1.
          </p>
          <p>
            <b>Phát hiện chu trình âm:</b> nếu một chu trình âm C đi tới được từ s mà không cạnh nào trên C giãn được, cộng các bất đẳng thức dist[v] ≤ dist[u] + w quanh C được 0 ≤ tổng w &lt; 0, vô lý. Vậy
            luôn có cạnh còn giãn, và cạnh còn giãn chỉ có khi có chu trình âm phía trước.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Tối đa n − 1 vòng, mỗi vòng m cạnh: O(n · m) = 5·10<sup>6</sup> phép giãn với giới hạn của đề. Vòng kiểm tra và loang −∞ thêm O(n + m).</p>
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
            Bỏ qua cạnh xuất phát từ đỉnh có dist = INF. Nếu không, INF + w (w âm) nhỏ hơn INF, đỉnh không tới được bị coi là tới được; còn INF + w (w dương) thì tràn số với <code>long long</code>.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Giãn từ đỉnh chưa tới được"
          why={<p>dist[u] = INF cộng w âm nhỏ hơn INF: đỉnh không tới được thành có khoảng cách.</p>}
          wrong={'if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;'}
          right={'if (dist[u] != INF && dist[u] + w < dist[v]) dist[v] = dist[u] + w;'}
        />
        <Mistake
          title="2. Chỉ đánh dấu −∞ ở đỉnh còn giãn được"
          why={<p>Đỉnh đứng sau chu trình âm cũng giảm mãi được, nhưng ở vòng thứ n có thể chưa giãn tới nó.</p>}
          wrong={'if (dist[u] + w < dist[v]) neg[v] = 1;   // dừng ở đây'}
          right={'if (dist[u] + w < dist[v]) { neg[v] = 1; q.push(v); }\n// rồi loang: mọi đỉnh tới được từ q cũng -INF'}
        />
        <Mistake
          title="3. Dùng int cho khoảng cách"
          why={<p>Với chu trình âm, dist có thể giảm tới cỡ n · m · |w| trong lúc giãn: vượt quá int.</p>}
          wrong={'vector<int> dist(n + 1, INT_MAX);'}
          right={'vector<long long> dist(n + 1, LLONG_MAX);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đường đi ngắn nhất có trọng số âm, n và m vừa phải (n · m ≲ 10<sup>7</sup>).</li>
            <li>"Có cách kiếm lợi vô hạn không": đổi tiền vòng quanh, điểm thưởng lặp lại → chu trình âm (dùng −log tỉ giá hoặc đổi dấu).</li>
            <li>Hệ ràng buộc hiệu x_v − x_u ≤ w: mỗi ràng buộc là một cạnh u → v trọng số w; vô nghiệm khi có chu trình âm.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Có chu trình âm ở đâu đó?',
              level: 'dễ',
              statement: <p>Kiểm tra đồ thị có chu trình âm bất kỳ (không cần đi tới được từ s).</p>,
              hints: [<>Khởi tạo dist[v] = 0 với mọi v (như có đỉnh ảo nối tới mọi đỉnh bằng cạnh 0).</>],
              solution: <p>Chạy n vòng; vòng thứ n còn giãn được là có chu trình âm. O(n · m).</p>,
            },
            {
              title: 'In ra chu trình âm',
              level: 'trung bình',
              statement: <p>Nếu có chu trình âm, in các đỉnh của một chu trình như vậy.</p>,
              hints: [<>Lưu cha khi giãn. Lấy đỉnh x giãn được ở vòng n, lùi theo cha n lần để chắc chắn rơi vào chu trình.</>],
              solution: <p>Từ đỉnh y đó, đi theo cha cho tới khi gặp lại y; đảo ngược danh sách.</p>,
            },
            {
              title: 'Ràng buộc hiệu',
              level: 'khó',
              statement: <p>Cho các ràng buộc x_b − x_a ≤ c. Tìm một nghiệm nguyên hoặc báo vô nghiệm.</p>,
              hints: [<>Cạnh a → b trọng số c; đỉnh ảo nối mọi đỉnh trọng số 0.</>],
              solution: <p>Bellman-Ford từ đỉnh ảo; có chu trình âm là vô nghiệm, ngược lại x_v = dist[v].</p>,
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
