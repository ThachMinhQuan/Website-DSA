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
        <Problem name="Tin đồn lan" file={meta.problemFile}>
          <p>
            Một khu tập thể có n hộ, m cặp hộ là hàng xóm sát vách (quan hệ hai chiều). Sáng nay hộ s biết một tin đồn. Mỗi phút, tin đồn truyền từ mỗi hộ đã biết sang mọi hàng xóm của hộ đó.
          </p>
          <p>
            Với mỗi hộ v, in hai số: phút đầu tiên v biết tin (s biết ở phút 0; không bao giờ biết thì in −1), và số <b>đường truyền nhanh nhất</b> khác nhau từ s tới v, lấy dư cho 10<sup>9</sup> + 7 (không
            bao giờ biết thì in 0). Đường truyền là dãy hộ s = x₀, x₁, …, x_k = v mà hai hộ liền nhau là hàng xóm.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, m ≤ 2·10<sup>5</sup>; không có cặp trùng nhau, không có hộ tự là hàng xóm của mình.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Tin đồn lan như gợn sóng khi ném hòn đá xuống ao: vòng 1 gồm các hàng xóm của s, vòng 2 gồm hàng xóm của vòng 1 chưa biết tin, … <b>Duyệt theo chiều rộng</b> (BFS) mô phỏng đúng điều này bằng
            một <b>hàng đợi</b>: lấy đỉnh ở đầu, đưa các đỉnh kề chưa biết tin vào cuối.
          </p>
          <p>
            Vì vào trước ra trước, mọi đỉnh lớp d được lấy ra trước mọi đỉnh lớp d + 1. Lần đầu tiên chạm tới v chính là lúc biết khoảng cách ngắn nhất của nó. Để đếm số đường: mỗi đường ngắn nhất tới v
            đi qua đúng một đỉnh u ở lớp ngay trước, nên cnt[v] = tổng cnt[u] với u là hàng xóm của v và dist[u] = dist[v] − 1.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6 7 1\n1 2\n1 3\n2 4\n3 4\n4 5\n2 3\n4 6'} anchors={['khoi-tao', 'lay', 'moi', 'them-cach']} cols={['u', 'v', 'dist[v]', 'cnt[v]']} caption="Ví dụ 1: thứ tự lấy ra khỏi hàng đợi và các lần cập nhật" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Khoảng cách:</b> chứng minh quy nạp theo lớp. Hàng đợi luôn có dạng [lớp d …, lớp d + 1 …]. Khi lấy u ở lớp d, mọi đỉnh kề chưa có dist đều có khoảng cách thật đúng bằng d + 1 (không thể nhỏ
            hơn, vì khi đó nó đã được chạm tới từ một đỉnh lớp nhỏ hơn d).
          </p>
          <p>
            <b>Số đường:</b> khi u được lấy ra, mọi đỉnh lớp d − 1 đã được lấy ra trước đó và đã cộng vào cnt[u]; vậy cnt[u] đầy đủ. Sau đó u cộng cnt[u] vào mọi hàng xóm ở lớp d + 1, đúng theo công thức.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đỉnh vào và ra hàng đợi đúng một lần, mỗi cạnh được xét hai lần (mỗi đầu một lần): O(n + m) thời gian, O(n + m) bộ nhớ.</p>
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
          maxHeight="34rem"
        />
        <Callout>
          <p>
            Bản Python dùng <code>collections.deque</code>: <code>popleft</code> O(1). Dùng <code>list.pop(0)</code> thì mỗi lần lấy tốn O(n), cả thuật toán thành O(n²).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đánh dấu khi lấy ra thay vì khi đưa vào"
          why={<p>Một đỉnh có thể bị đưa vào hàng đợi nhiều lần (từ nhiều hàng xóm cùng lớp), chạy chậm và đếm sai số đường.</p>}
          wrong={'u = q.front(); q.pop();\nif (vis[u]) continue;\nvis[u] = true;\nfor (int v : adj[u]) if (!vis[v]) q.push(v);'}
          right={'for (int v : adj[u]) if (dist[v] == -1) {\n    dist[v] = dist[u] + 1;\n    q.push(v);\n}'}
        />
        <Mistake
          title="2. Cộng số đường từ đỉnh cùng lớp"
          why={<p>Hàng xóm cùng lớp không nằm trên đường ngắn nhất tới v.</p>}
          wrong={'else cnt[v] += cnt[u];'}
          right={'else if (dist[v] == dist[u] + 1) cnt[v] = (cnt[v] + cnt[u]) % MOD;'}
        />
        <Mistake
          title="3. Quên lấy dư"
          why={<p>Số đường tăng theo hàm mũ, tràn long long chỉ sau vài chục lớp.</p>}
          wrong={'cnt[v] += cnt[u];'}
          right={'cnt[v] = (cnt[v] + cnt[u]) % MOD;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đường đi ngắn nhất tính bằng số bước (mọi cạnh như nhau).</li>
            <li>Lan truyền theo từng đợt, "sau bao nhiêu phút/lượt".</li>
            <li>Biến thể: nhiều nguồn cùng lúc (đưa hết nguồn vào hàng đợi ban đầu), loang trên lưới (G4), trọng số 0/1 (G12).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nhiều nguồn',
              level: 'dễ',
              statement: <p>Có k hộ biết tin từ đầu. Tính phút mỗi hộ biết tin.</p>,
              hints: [<>Đưa cả k hộ vào hàng đợi với dist = 0 trước khi bắt đầu.</>],
              solution: <p>Một lần BFS: O(n + m), giống như thêm một đỉnh ảo nối tới cả k nguồn.</p>,
            },
            {
              title: 'Truy vết đường đi',
              level: 'dễ',
              statement: <p>In một đường ngắn nhất từ s tới t.</p>,
              hints: [<>Lưu par[v] = u khi lần đầu chạm v.</>],
              solution: <p>Đi ngược par từ t về s rồi đảo lại.</p>,
            },
            {
              title: 'Đỉnh nằm trên mọi đường ngắn nhất',
              level: 'trung bình',
              statement: <p>Tìm các đỉnh v mà mọi đường ngắn nhất s → t đều đi qua v.</p>,
              hints: [<>Đếm cnt từ s và cnt' từ t (hai lần BFS).</>],
              solution: <p>v trên mọi đường ⇔ dist_s[v] + dist_t[v] = dist_s[t] và cnt_s[v] · cnt_t[v] ≡ cnt_s[t] (mod p, kiểm thêm một mod khác cho chắc).</p>,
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
