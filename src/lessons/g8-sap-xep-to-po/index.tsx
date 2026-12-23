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
        <Problem name="Lịch học" file={meta.problemFile}>
          <p>
            Chương trình có n môn học đánh số 1..n và m điều kiện "u v": phải học xong môn u rồi mới được học môn v. Mỗi lúc chỉ học một môn. Hãy xếp thứ tự học cả n môn thoả mọi điều kiện; nếu có nhiều cách,
            in cách <b>nhỏ nhất theo thứ tự từ điển</b> (so sánh môn đầu tiên, bằng nhau thì so môn thứ hai, …). Nếu không thể học hết, in <code>-1</code>.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, m ≤ 2·10<sup>5</sup>; u ≠ v; không có điều kiện nào lặp lại.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Môn nào không còn môn tiên quyết nào chưa học thì học được ngay. Ta đếm <b>bậc vào</b> indeg[v] là số môn phải học trước v mà chưa học. Mỗi khi học xong u, ta "xoá" các cạnh u → v: indeg[v]
            giảm 1, về 0 thì v đủ điều kiện.
          </p>
          <p>
            Thuật toán Kahn giữ một tập các môn đủ điều kiện. Để thứ tự nhỏ nhất theo từ điển, mỗi lần lấy ra môn có số <b>nhỏ nhất</b>: tập này là một min-heap. Nếu tập rỗng mà chưa học hết thì các môn còn
            lại chờ nhau thành vòng.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6 6\n3 1\n5 1\n1 2\n6 2\n5 4\n2 4'} anchors={['nguon', 'lay', 'giam', 'them', 'in']} cols={['heap', 'u', 'v', 'indeg[1]', 'indeg[2]', 'indeg[4]', 'đã học']} caption="Ví dụ 1: theo dõi heap và bậc vào" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Hợp lệ:</b> v chỉ vào heap khi mọi u có cạnh u → v đã được lấy ra trước, nên u đứng trước v.
          </p>
          <p>
            <b>Học hết khi không có vòng:</b> giả sử heap rỗng mà còn đỉnh. Mỗi đỉnh còn lại có bậc vào &gt; 0, tức có cạnh vào từ một đỉnh còn lại khác. Đi ngược các cạnh này mãi trong tập hữu hạn thì phải
            lặp đỉnh: có vòng. Vậy không có vòng thì Kahn học hết.
          </p>
          <p>
            <b>Nhỏ nhất theo từ điển:</b> ở mỗi vị trí, các môn đặt được vào đó chính là các môn đang trong heap. Chọn môn nhỏ nhất không làm mất lựa chọn nào về sau, vì học thêm một môn chỉ làm bậc vào của
            các môn khác giảm.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đỉnh vào và ra heap một lần (O(log n) mỗi lần), mỗi cạnh xoá một lần: O(n log n + m). Dùng queue thường (khi không cần thứ tự từ điển) thì O(n + m).</p>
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
            <code>priority_queue</code> trong C++ mặc định lấy phần tử <b>lớn nhất</b>; phải viết <code>greater&lt;int&gt;</code> để có min-heap. <code>heapq</code> của Python vốn là min-heap.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. priority_queue mặc định là max-heap"
          why={<p>Lấy ra môn số lớn nhất: vẫn hợp lệ nhưng sai yêu cầu "nhỏ nhất theo từ điển".</p>}
          wrong={'priority_queue<int> pq;'}
          right={'priority_queue<int, vector<int>, greater<int>> pq;'}
        />
        <Mistake
          title="2. Đẩy vào heap mỗi lần bậc vào giảm"
          why={<p>v vào heap nhiều lần, bị in lặp; hoặc v được học khi còn môn tiên quyết chưa học.</p>}
          wrong={'indeg[v]--;\npq.push(v);'}
          right={'indeg[v]--;\nif (indeg[v] == 0) pq.push(v);'}
        />
        <Mistake
          title="3. Quên kiểm tra học hết hay chưa"
          why={<p>Đồ thị có vòng thì thứ tự chỉ có một phần đỉnh; in luôn là sai.</p>}
          wrong={'for (int x : order) cout << x << " ";'}
          right={'if ((int)order.size() < n) { cout << -1; return 0; }\nfor (int x : order) cout << x << " ";'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Phải làm A trước B", "phụ thuộc", "thứ tự cài đặt gói", "thứ tự tính công thức trong bảng tính".</li>
            <li>QHĐ trên DAG: duyệt đỉnh theo thứ tự tô pô để mọi đỉnh trước đã có giá trị.</li>
            <li>Kiểm tra có vòng mà không cần dựng lại vòng: Kahn trả về ít hơn n đỉnh.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Số học kỳ ít nhất',
              level: 'trung bình',
              statement: <p>Mỗi học kỳ học bao nhiêu môn cũng được, miễn đủ điều kiện. Cần ít nhất mấy học kỳ?</p>,
              hints: [<>Kahn theo từng lớp: mỗi lớp là các đỉnh có bậc vào 0 cùng lúc.</>],
              solution: <p>Số lớp của Kahn, tức độ dài đường đi dài nhất trên DAG (tính theo đỉnh). O(n + m).</p>,
            },
            {
              title: 'Thứ tự duy nhất?',
              level: 'dễ',
              statement: <p>Cho biết thứ tự học có duy nhất không.</p>,
              hints: [<>Duy nhất khi và chỉ khi tập đủ điều kiện luôn có đúng 1 phần tử.</>],
              solution: <p>Chạy Kahn với queue, nếu lúc nào queue có ≥ 2 phần tử thì không duy nhất.</p>,
            },
            {
              title: 'Số đường đi trên DAG',
              level: 'khó',
              statement: <p>Đếm số đường đi từ đỉnh 1 tới đỉnh n trên DAG, theo modulo 10⁹ + 7.</p>,
              hints: [<>cnt[1] = 1; duyệt theo thứ tự tô pô, cnt[v] += cnt[u] với mỗi cạnh u → v.</>],
              solution: <p>QHĐ trên DAG theo thứ tự tô pô. O(n + m).</p>,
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
