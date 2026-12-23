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
        <Problem name="Bản đồ du lịch" file={meta.problemFile}>
          <p>
            Khu du lịch có n điểm và m đường một chiều. Đi đường u → v tốn chi phí w; một số đường có khuyến mãi nên w có thể âm, nhưng không có cách đi vòng nào có tổng chi phí âm. Có q câu hỏi "u v": chi
            phí nhỏ nhất để đi từ u tới v là bao nhiêu? In −1 nếu không đi được.
          </p>
          <p>Dòng đầu n m; m dòng u v w; dòng tiếp theo q; q dòng u v. In q dòng kết quả.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 150; m ≤ n(n − 1); |w| ≤ 10<sup>6</sup>; 1 ≤ q ≤ 10<sup>5</sup>; không có đường từ một điểm vào chính nó, không có hai đường cùng chiều giữa một cặp điểm.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Có nhiều câu hỏi với đủ loại điểm xuất phát, n nhỏ: tính sẵn khoảng cách cho <b>mọi cặp</b> rồi trả lời O(1). Floyd-Warshall làm việc này bằng QHĐ trên tập đỉnh trung gian được phép dùng:
          </p>
          <ul>
            <li>Lúc đầu d[i][j] là cạnh trực tiếp (không đi qua ai).</li>
            <li>
              Lần lượt cho phép thêm đỉnh k làm trạm trung chuyển: đường tốt nhất từ i tới j qua các trạm 1..k hoặc không dùng k (giữ d[i][j]), hoặc dùng k đúng một lần (d[i][k] + d[k][j]).
            </li>
          </ul>
          <p>
            Ba vòng lặp lồng nhau, <b>k ở ngoài cùng</b>. Đổi phép min/cộng thành hoặc/và là được <b>bao đóng bắc cầu</b>: bảng "i có đi tới được j không".
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'4 6\n1 2 5\n2 3 -2\n1 3 4\n3 4 1\n4 2 3\n2 1 2\n4\n1 4\n4 1\n3 2\n2 2'} anchors={['trung-gian', 'gian']} cols={['k', 'i', 'j', 'd[i][j]']} caption="Ví dụ 1: chỉ ghi các ô được cải thiện" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> sau khi xử lý k, d[i][j] là chi phí nhỏ nhất của đường i ⇝ j mà mọi đỉnh trung gian thuộc {'{'}1..k{'}'}. Xét đường tốt nhất như vậy. Nếu nó không đi qua k, nó đã được tính ở bước k − 1.
            Nếu có, vì không có chu trình âm nên có thể coi nó đi qua k đúng một lần: phần i ⇝ k và k ⇝ j chỉ dùng trung gian 1..k − 1, đã có trong d[i][k], d[k][j].
          </p>
          <p>
            <b>Cập nhật tại chỗ vẫn đúng:</b> trong bước k, hàng k và cột k không đổi (vì d[k][k] = 0), nên d[i][k], d[k][j] đọc được là giá trị của bước k − 1.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Ba vòng n: O(n³) ≈ 3,4·10<sup>6</sup> với n = 150. Bộ nhớ O(n²). Mỗi truy vấn O(1).</p>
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
          maxHeight="38rem"
        />
        <Callout>
          <p>
            INF chọn LLONG_MAX / 4 và luôn kiểm tra ∞ trước khi cộng: với cạnh âm, ∞ + (−3) &lt; ∞ sẽ biến ô "không đi được" thành đi được. Bản Python tính cả hàng i một lượt bằng list comprehension, vì ba vòng
            lặp thuần Python quá chậm.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đặt k ở vòng trong"
          why={<p>d[i][k] dùng tới có thể chưa được cập nhật đầy đủ; kết quả sai mà không báo lỗi.</p>}
          wrong={'for i: for j: for k:\n    d[i][j] = min(d[i][j], d[i][k] + d[k][j]);'}
          right={'for k: for i: for j:\n    d[i][j] = min(d[i][j], d[i][k] + d[k][j]);'}
        />
        <Mistake
          title="2. INF quá lớn bị tràn khi cộng"
          why={<p>LLONG_MAX + LLONG_MAX tràn thành số âm, trở thành "đường rất rẻ".</p>}
          wrong={'const long long INF = LLONG_MAX;\nd[i][j] = min(d[i][j], d[i][k] + d[k][j]);'}
          right={'const long long INF = LLONG_MAX / 4;\nif (d[i][k] != INF && d[k][j] != INF) ...'}
        />
        <Mistake
          title="3. Ghi đè cạnh trùng"
          why={<p>Có hai đường cùng cặp (ở bài khác cho phép) thì phải giữ đường rẻ hơn, không phải đường đọc sau.</p>}
          wrong={'d[u][v] = w;'}
          right={'d[u][v] = min(d[u][v], w);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>n ≤ 400–500, cần khoảng cách giữa nhiều cặp hoặc mọi cặp.</li>
            <li>"Ai đi tới được ai" (bao đóng bắc cầu), quan hệ thứ bậc suy ra từ các so sánh.</li>
            <li>Tìm chu trình ngắn nhất: min d[i][j] + w(j, i), hoặc d[i][i] sau khi khởi tạo d[i][i] = ∞.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Xếp hạng từ các trận đấu',
              level: 'trung bình',
              statement: <p>Biết m kết quả "a thắng b" (thắng có tính bắc cầu). Có bao nhiêu người xác định được chính xác thứ hạng?</p>,
              hints: [<>Bao đóng bắc cầu: người i xác định được khi số người i thắng + số người thắng i = n − 1.</>],
              solution: <p>Floyd với phép hoặc/và, O(n³).</p>,
            },
            {
              title: 'Xoá dần đỉnh',
              level: 'khó',
              statement: <p>Lần lượt xoá các đỉnh theo thứ tự cho trước; trước mỗi lần xoá in tổng khoảng cách mọi cặp còn lại.</p>,
              hints: [<>Làm ngược: thêm dần đỉnh, mỗi đỉnh vừa thêm chính là k trong Floyd.</>],
              solution: <p>Thêm đỉnh theo thứ tự ngược, sau mỗi lần làm bước k với k là đỉnh mới, cộng các cặp đã thêm. O(n³).</p>,
            },
            {
              title: 'Chu trình ngắn nhất',
              level: 'trung bình',
              statement: <p>Đồ thị có hướng trọng số dương, tìm chu trình có tổng nhỏ nhất.</p>,
              hints: [<>Khởi tạo d[i][i] = ∞ thay vì 0.</>],
              solution: <p>Sau Floyd, d[i][i] là chu trình ngắn nhất qua i. Lấy min.</p>,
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
