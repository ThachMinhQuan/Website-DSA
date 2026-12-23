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
        <Problem name="Đường đi ngắn nhất" file={meta.problemFile}>
          <p>
            Cho đồ thị có hướng <M>{'n'}</M> đỉnh, <M>{'m'}</M> cạnh có trọng số không âm và một đỉnh nguồn <M>{'s'}</M>. Với mỗi đỉnh <M>{'v'}</M>, tìm độ dài đường đi ngắn nhất từ{' '}
            <M>{'s'}</M> tới <M>{'v'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 gồm <M>{'n, m, s'}</M>; <M>{'m'}</M> dòng sau, mỗi dòng ba số <M>{'u, v, w'}</M>: cạnh từ <M>{'u'}</M> tới <M>{'v'}</M> dài <M>{'w'}</M>. Có thể có
            nhiều cạnh nối cùng một cặp đỉnh và cạnh từ một đỉnh tới chính nó.
          </p>
          <p>
            <b>Kết quả ra:</b> một dòng gồm <M>{'n'}</M> số, số thứ <M>{'v'}</M> là độ dài đường ngắn nhất tới <M>{'v'}</M>, hoặc <M>{'-1'}</M> nếu không tới được.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 10^5'}</M>; <M>{'0 \\le m \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le w \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>Ví dụ 1: đường 1 → 3 → 2 dài 1 + 2 = 3, ngắn hơn cạnh trực tiếp 1 → 2 dài 4. Ví dụ 2: từ đỉnh 2 chỉ tới được đỉnh 3, qua cạnh nặng 0.</p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nếu mọi cạnh nặng bằng nhau, BFS (bài G3) giải xong trong <M>{'O(n + m)'}</M>: các đỉnh được lấy ra theo thứ tự khoảng cách tăng dần. Với trọng số khác nhau, thứ tự vào hàng đợi
            không còn là thứ tự khoảng cách.
          </p>
          <p>
            Bellman-Ford (bài G13) giãn mọi cạnh <M>{'n - 1'}</M> lượt, tốn <M>{'O(nm)'}</M>, tức <M>{'2 \\cdot 10^{10}'}</M> với giới hạn của đề.
          </p>
          <p>
            Nhận xét của Dijkstra: trong các đỉnh chưa chốt, đỉnh <M>{'u'}</M> có <M>{'dist'}</M> nhỏ nhất đã có khoảng cách đúng. Mọi đường khác tới <M>{'u'}</M> phải rời tập đã chốt qua một
            đỉnh chưa chốt nào đó, mà đỉnh đó đã xa ít nhất bằng <M>{'u'}</M>; đi tiếp chỉ dài thêm vì cạnh không âm. Vậy chốt <M>{'u'}</M>, giãn các cạnh ra từ <M>{'u'}</M>, rồi lặp lại.
          </p>
          <p>
            Tìm đỉnh nhỏ nhất bằng cách duyệt mảng tốn <M>{'O(n)'}</M> mỗi lần, cả thuật toán <M>{'O(n^2 + m)'}</M>: tốt cho đồ thị dày với <M>{'n \\le 5000'}</M>. Với đồ thị thưa như đề bài,
            dùng heap (hàng đợi ưu tiên, bài F6) để lấy phần tử nhỏ nhất trong <M>{'O(\\log m)'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Số phía trên mỗi đỉnh là dist hiện tại. Đỉnh viền đôi là đã chốt; cạnh viền đôi thuộc cây đường đi ngắn nhất. Bấm "Sửa đồ thị bằng hình" để kéo đỉnh, thêm hoặc xóa đỉnh và cạnh; ô nhập
          được cập nhật theo. Thử bộ "Phản ví dụ trọng số âm" để thấy Dijkstra chốt sai.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ví dụ 1 của đề, nguồn s = 1. Bảng giữ các bước lấy ra khỏi heap, chốt đỉnh và cập nhật khoảng cách, sinh từ chính mô phỏng.</p>
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['lay-dinh', 'bo-qua', 'chot', 'cap-nhat']} cols={['u', 'd', 'v', 'w', 'dist mới']} caption="Dijkstra trên ví dụ 1" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi <M>{'\\delta(v)'}</M> là độ dài đường ngắn nhất thật, <M>{'S'}</M> là tập đỉnh đã chốt. Thuật toán giữ hai bất biến:
          </p>
          <ol>
            <li>
              Với mọi <M>{'x \\in S'}</M>: <M>{'dist[x] = \\delta(x)'}</M>.
            </li>
            <li>
              Với mọi <M>{'y \\notin S'}</M>: <M>{'dist[y]'}</M> là độ dài đường ngắn nhất từ <M>{'s'}</M> tới <M>{'y'}</M> mà mọi đỉnh trung gian đều thuộc <M>{'S'}</M> (vô cùng nếu không có).
            </li>
          </ol>
          <p>
            Khi chốt <M>{'u'}</M> có <M>{'dist[u]'}</M> nhỏ nhất ngoài <M>{'S'}</M>: xét một đường bất kỳ từ <M>{'s'}</M> tới <M>{'u'}</M>, gọi <M>{'y'}</M> là đỉnh đầu tiên trên đường không
            thuộc <M>{'S'}</M>. Đoạn từ <M>{'s'}</M> tới <M>{'y'}</M> dài ít nhất <M>{'dist[y]'}</M> (bất biến 2), và <M>{'dist[y] \\ge dist[u]'}</M> vì <M>{'u'}</M> được chọn nhỏ nhất.
            Đoạn còn lại từ <M>{'y'}</M> tới <M>{'u'}</M> dài <M>{'\\ge 0'}</M> vì trọng số không âm. Vậy mọi đường dài ít nhất <M>{'dist[u]'}</M>, tức <M>{'dist[u] = \\delta(u)'}</M>.
          </p>
          <p>
            Sau khi thêm <M>{'u'}</M> vào <M>{'S'}</M>, giãn các cạnh <M>{'u \\to v'}</M> khôi phục bất biến 2 cho các đỉnh ngoài <M>{'S'}</M>. Khi heap rỗng, mọi đỉnh tới được đều đã ở trong{' '}
            <M>{'S'}</M>.
          </p>
          <Callout tone="warn">
            <p>
              Chỗ dùng giả thiết trọng số không âm là "đoạn từ <M>{'y'}</M> tới <M>{'u'}</M> dài <M>{'\\ge 0'}</M>". Với cạnh âm, đoạn này có thể làm đường ngắn lại, và đỉnh đã chốt có thể sai.
              Bộ dữ liệu "Phản ví dụ trọng số âm" trong mô phỏng cho thấy điều đó.
            </p>
          </Callout>
          <p>
            <b>Cặp cũ trong heap.</b> C++ <code>priority_queue</code> không sửa được khóa của phần tử đã có, nên mỗi lần <M>{'dist[v]'}</M> giảm ta đẩy thêm một cặp mới. Cặp mới nhỏ hơn nên được
            lấy ra trước; khi cặp cũ được lấy ra sau, <M>{'v'}</M> đã chốt và bị bỏ qua.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi đỉnh được chốt một lần và khi đó duyệt hết cạnh ra của nó: tổng <M>{'O(n + m)'}</M> lần xét cạnh. Mỗi lần giãn thành công đẩy một cặp, nên heap có không quá <M>{'m + 1'}</M> cặp,
            mỗi thao tác <M>{'O(\\log m)'}</M>. Tổng <M>{'O((n + m) \\log m)'}</M> thời gian, <M>{'O(n + m)'}</M> bộ nhớ.
          </p>
          <ul>
            <li>
              C++: <M>{'n + m'}</M> tới khoảng <M>{'10^6'}</M> vẫn kịp 1 giây.
            </li>
            <li>
              Python với <code>heapq</code>: <M>{'m = 2 \\cdot 10^5'}</M> vẫn kịp trên máy đo, nhưng gấp vài lần C++. Đọc dữ liệu một lần bằng <code>sys.stdin.buffer</code> là bắt buộc; đọc từng
              dòng bằng <code>input()</code> có thể làm chậm gấp đôi.
            </li>
          </ul>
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
            Bài này dùng luôn hàng đợi ưu tiên của thư viện (<code>priority_queue</code>, <code>heapq</code>). Cách tự cài một heap nhị phân có ở bài F6.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên greater<>: heap lớn nhất"
          why={<p>priority_queue mặc định trả về phần tử lớn nhất. Đỉnh xa nhất bị lấy ra trước và bị chốt với khoảng cách sai.</p>}
          wrong={'priority_queue<pair<long long, int>> pq;'}
          right={'priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;'}
        />
        <Mistake
          title="2. Khoảng cách kiểu int"
          why={<p>Đường đi qua 10^5 cạnh, mỗi cạnh tới 10^9, dài tới 10^14.</p>}
          wrong={'vector<int> dist(n + 1, INT_MAX);'}
          right={'vector<long long> dist(n + 1, LLONG_MAX);'}
        />
        <Mistake
          title="3. Không bỏ qua cặp cũ"
          why={
            <p>
              Thiếu dòng kiểm tra, mỗi cặp cũ lại duyệt hết cạnh của đỉnh một lần nữa. Kết quả vẫn đúng, nhưng trên đồ thị có đỉnh bậc lớn bị cập nhật nhiều lần thì thời gian tăng vọt.
            </p>
          }
          wrong={'int u = pq.top().second;\npq.pop();\nfor (auto [v, w] : adj[u]) { ... }'}
          right={'int u = pq.top().second;\npq.pop();\nif (done[u]) continue;\ndone[u] = true;\nfor (auto [v, w] : adj[u]) { ... }'}
        />
        <Mistake
          title="4. Dùng Dijkstra khi có cạnh âm"
          why={
            <p>
              Đồ thị 1 → 2 (2), 1 → 3 (5), 3 → 2 (−4), 2 → 4 (1). Dijkstra chốt đỉnh 2 với khoảng cách 2 và đỉnh 4 với 3, nhưng đường 1 → 3 → 2 → 4 chỉ dài 2. Đề có cạnh âm thì dùng
              Bellman-Ford hoặc SPFA (bài G13).
            </p>
          }
          wrong={'// Đề cho w trong khoảng [-10^9, 10^9]\ndijkstra(s);'}
          right={'// Có cạnh âm: Bellman-Ford, O(n·m)\nbellmanFord(s);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <p>Nghĩ đến Dijkstra khi:</p>
          <ul>
            <li>Tìm đường đi, chi phí, thời gian nhỏ nhất từ một nguồn (hoặc nhiều nguồn cùng lúc) trên đồ thị có trọng số không âm.</li>
            <li>Đồ thị thưa, n và m tới 10^5 đến 10^6.</li>
            <li>Đỉnh là "trạng thái" (vị trí, số vé còn lại, thời điểm...) và mỗi bước có chi phí không âm: dựng đồ thị trạng thái (bài H10).</li>
          </ul>
          <p>Dùng thuật toán khác khi:</p>
          <ul>
            <li>Mọi cạnh nặng 1: BFS (bài G3). Cạnh nặng 0 hoặc 1: BFS 0-1 (bài G12).</li>
            <li>Có cạnh âm: Bellman-Ford, SPFA (bài G13).</li>
            <li>Cần khoảng cách giữa mọi cặp đỉnh và n ≤ 500: Floyd-Warshall (bài G14).</li>
            <li>Đồ thị có hướng không chu trình: quy hoạch động theo thứ tự tô pô (bài E17), kể cả khi có cạnh âm.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'In đường đi',
              level: 'dễ',
              statement: <p>Như bài mở đầu, nhưng chỉ hỏi đường ngắn nhất từ s tới t, và in cả dãy đỉnh trên đường đi.</p>,
              hints: [<>Khi giãn thành công cạnh u → v, ghi lại trace[v] = u.</>],
              solution: <p>Từ t lần ngược trace tới s, rồi đảo ngược dãy. Nếu dist[t] vô cùng thì in −1.</p>,
            },
            {
              title: 'Trạm cứu hỏa gần nhất',
              level: 'dễ',
              statement: <p>Thành phố có n nút giao, m đường hai chiều có độ dài, và k trạm cứu hỏa. Với mỗi nút giao, tìm khoảng cách tới trạm gần nhất.</p>,
              hints: [<>Không cần chạy Dijkstra k lần.</>, <>Hãy tưởng tượng một đỉnh giả nối tới mọi trạm bằng cạnh dài 0.</>],
              solution: <p>Khởi tạo dist = 0 cho mọi trạm và đẩy tất cả vào heap ngay từ đầu, rồi chạy Dijkstra như thường. Đường hai chiều thì thêm cả hai hướng. O((n + m) log m).</p>,
            },
            {
              title: 'Đếm số đường ngắn nhất',
              level: 'trung bình',
              statement: <p>Đếm số đường đi ngắn nhất khác nhau từ 1 tới n, lấy dư cho 10^9 + 7. Trọng số dương.</p>,
              hints: [<>Khi giãn cạnh u → v: nếu tìm được đường ngắn hơn thì cnt[v] = cnt[u]; nếu dài bằng thì cnt[v] += cnt[u].</>, <>Vì sao cần trọng số dương chứ không chỉ không âm?</>],
              solution: (
                <p>
                  Thêm mảng cnt, cnt[s] = 1, cập nhật như gợi ý khi chốt u. Với trọng số dương, mọi đỉnh đứng trước v trên một đường ngắn nhất đều được chốt trước v, nên cnt[v] đã đủ khi v được
                  chốt. Cạnh nặng 0 có thể tạo vòng dài 0 và vô số đường.
                </p>
              ),
            },
            {
              title: 'Phiếu giảm giá',
              level: 'khó',
              statement: <p>Đi từ 1 tới n, có k ≤ 10 phiếu; mỗi phiếu dùng trên một cạnh để trả nửa giá (làm tròn xuống). Tìm chi phí nhỏ nhất.</p>,
              hints: [<>Chỉ biết đang đứng ở đỉnh nào là chưa đủ: còn cần biết đã dùng bao nhiêu phiếu.</>, <>Đỉnh mới là cặp (đỉnh, số phiếu đã dùng): đồ thị có n · (k + 1) đỉnh.</>],
              solution: (
                <p>
                  Từ (u, j) có hai loại cạnh: tới (v, j) giá w, và tới (v, j + 1) giá w / 2 nếu j &lt; k. Chạy Dijkstra trên đồ thị này, đáp án là min theo j của dist(n, j). O(k(n + m) log). Xem
                  thêm bài H10.
                </p>
              ),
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
