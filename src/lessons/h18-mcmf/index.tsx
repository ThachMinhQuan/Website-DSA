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
        <Problem name="Chở hàng" file={meta.problemFile}>
          <p>
            Cần chở K tấn hàng từ kho 1 tới kho n qua m tuyến một chiều; tuyến u → v chở tối đa c tấn, cước w cho mỗi tấn. Nếu không chở đủ K tấn thì chở nhiều nhất có thể. In số tấn chở được và tổng cước
            nhỏ nhất để chở đúng lượng đó.
          </p>
          <p>
            <b>Ràng buộc:</b> 2 ≤ n ≤ 100; 0 ≤ m ≤ 1000; 1 ≤ K ≤ 10<sup>9</sup>; 0 ≤ c ≤ 100; 0 ≤ w ≤ 1000; có thể có nhiều tuyến nối cùng cặp kho.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Ghép hai bài đã học: luồng (H15) quyết định chở được bao nhiêu, đường đi ngắn nhất (G13) quyết định rẻ cỡ nào. <b>Đường tăng rẻ nhất</b>:
          </p>
          <ul>
            <li>Đồ thị dư như H15, thêm cước: cạnh xuôi cước w, cạnh ngược cước −w (bớt một tấn đã chở thì được trả lại w).</li>
            <li>Mỗi lượt tìm đường rẻ nhất từ 1 tới n trên đồ thị dư. Có cạnh âm nên dùng SPFA (Bellman-Ford với hàng đợi).</li>
            <li>Chở theo đường đó min(cạnh hẹp nhất, phần K còn thiếu) tấn. Lặp tới khi đủ K hoặc hết đường.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['spfa', 'nut-chai', 'day', 'in']} cols={['lượt', 'cước/tấn', 'chở thêm', 'đã chở', 'tổng cước']} caption="Ví dụ 2: lượt hai trả lại hàng trên tuyến 2 → 3" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Một luồng có cước nhỏ nhất (trong các luồng cùng lượng) khi và chỉ khi đồ thị dư không có chu trình cước âm: nếu có thì đẩy quanh chu trình đó, lượng giữ nguyên mà cước giảm.
          </p>
          <p>
            Bắt đầu từ luồng 0 (không có chu trình âm vì mọi cước ≥ 0). Giả sử trước một lượt không có chu trình âm; tăng theo đường rẻ nhất thì sau lượt vẫn không có (cạnh ngược mới sinh nằm trên đường ngắn
            nhất nên dist[v] = dist[u] + w, không tạo vòng âm). Quy nạp: sau mỗi lượt luồng hiện tại là rẻ nhất cho lượng của nó.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi lượt SPFA O(n · m) trường hợp xấu nhất (thường nhanh hơn nhiều). Số lượt F không quá luồng cực đại, và trên thực tế nhỏ hơn nhiều vì mỗi lượt chở trọn cạnh hẹp nhất. Tổng O(F · n · m).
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
            Bản nhanh hơn dùng Dijkstra với thế vị h[v] (cước rút gọn w + h[u] − h[v] ≥ 0), cập nhật h bằng dist sau mỗi lượt. Bản SPFA ở đây ngắn và đủ cho n, m vừa phải.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cạnh ngược cước 0 hoặc +w"
          why={<p>Trả lại hàng mà không được hoàn cước: thuật toán ngại đi cạnh ngược, kết quả đắt hơn thật.</p>}
          wrong={'add(v, u, 0, w);   // hoặc cước 0'}
          right={'add(v, u, 0, -w);'}
        />
        <Mistake
          title="2. Dùng Dijkstra thường"
          why={<p>Cạnh âm làm Dijkstra chốt sai đỉnh (G11), đường tìm được không rẻ nhất.</p>}
          wrong={'priority_queue ... // Dijkstra trên đồ thị dư'}
          right={'SPFA / Bellman-Ford, hoặc Dijkstra với thế vị'}
        />
        <Mistake
          title="3. Chở vượt K"
          why={<p>Lượt cuối có thể chỉ cần một phần của cạnh hẹp nhất.</p>}
          wrong={'long long f = LLONG_MAX;'}
          right={'long long f = K - flow;'}
        />
        <Mistake
          title="4. Tổng cước tràn int"
          why={<p>Có thể tới 10<sup>5</sup> tấn × cước đường 10<sup>5</sup> = 10<sup>10</sup>.</p>}
          wrong={'int total = 0;'}
          right={'long long total = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Luồng có giá cho mỗi đơn vị trên cạnh, hỏi "rẻ nhất" hoặc "lợi nhất": luồng chi phí nhỏ nhất.</li>
            <li>Bài phân công có trọng số (n người, n việc, chi phí c[i][j]): luồng chi phí nhỏ nhất trên mạng hai phía, hoặc thuật toán Hungary (H19).</li>
            <li>Chọn k đường rời nhau có tổng độ dài nhỏ nhất: luồng k đơn vị, sức chứa 1, cước = độ dài.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Hai lần đi',
              level: 'trung bình',
              statement: <p>Đi từ 1 tới n hai lần, không dùng chung con đường nào, tổng độ dài nhỏ nhất.</p>,
              hints: [<>Mỗi đường sức chứa 1.</>],
              solution: <p>Luồng chi phí nhỏ nhất với K = 2, sức chứa 1, cước = độ dài.</p>,
            },
            {
              title: 'Lợi nhuận lớn nhất',
              level: 'trung bình',
              statement: <p>Mỗi tuyến cho lợi nhuận p mỗi tấn, muốn tổng lợi nhuận lớn nhất (chở bao nhiêu cũng được).</p>,
              hints: [<>Đổi dấu.</>],
              solution: <p>Cước = −p. Lặp tới khi đường rẻ nhất có cước ≥ 0 thì dừng (không bắt buộc chở thêm).</p>,
            },
            {
              title: 'Phân công',
              level: 'khó',
              statement: <p>n thợ, n việc, thợ i làm việc j tốn c[i][j]. Mỗi thợ một việc, tổng nhỏ nhất.</p>,
              hints: [<>Nguồn → thợ → việc → đích, mọi sức chứa 1.</>],
              solution: <p>Luồng n đơn vị chi phí nhỏ nhất. Bài này còn có thuật toán Hungary O(n³) ở H19.</p>,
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
