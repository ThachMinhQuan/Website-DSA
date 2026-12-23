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
        <Problem name="Xếp phòng họp" file={meta.problemFile}>
          <p>
            Có n cuộc họp, cuộc họp i diễn ra trong <M>{'[s_i, e_i)'}</M>. Hai cuộc họp chồng nhau phải ở hai phòng khác nhau; một cuộc kết thúc lúc t thì phòng đó dùng được cho cuộc bắt đầu lúc
            t. Cần ít nhất bao nhiêu phòng để tổ chức <b>tất cả</b> cuộc họp?
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>, <M>{'0 \\le s_i < e_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Khác bài D1 (chọn nhiều nhất trong một phòng), ở đây phải xếp hết. Đi theo thời gian: sắp cuộc họp theo giờ bắt đầu. Với mỗi cuộc họp, nếu có phòng nào đã trống thì dùng lại, nếu
            không thì mở phòng mới.
          </p>
          <p>
            Để biết nhanh "có phòng nào trống không", giữ giờ rảnh của các phòng trong một <b>heap nhỏ nhất</b>: đỉnh heap là phòng rảnh sớm nhất. Nếu nó rảnh không muộn hơn giờ bắt đầu thì lấy
            ra, đưa giờ kết thúc mới vào; ngược lại mọi phòng đều bận, đưa thêm một phòng mới vào heap. Số phòng là kích thước heap.
          </p>
          <p>
            <b>Phủ đoạn</b> là một bài tham lam cùng họ: dùng ít đoạn nhất để phủ kín [L, R]. Đứng ở điểm chưa phủ x, trong các đoạn bắt đầu ≤ x chọn đoạn có đầu mút phải xa nhất, rồi nhảy x tới
            đó (bài luyện tập 1).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Đường nét đứt là thời điểm đang xét. Mỗi hàng của biểu đồ là một phòng; heap bên dưới cho biết giờ rảnh của từng phòng.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['dung-lai', 'dat-phong']} cols={['số phòng', 'heap (giờ rảnh)']} caption="Ví dụ 1" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Cận dưới:</b> gọi d là số cuộc họp chồng nhau nhiều nhất tại một thời điểm. Mọi cách xếp đều cần ít nhất d phòng.
          </p>
          <p>
            <b>Tham lam đạt d:</b> giả sử thuật toán mở phòng thứ k khi xét cuộc họp [s, e). Lúc đó k − 1 phòng kia đều bận tại thời điểm s, tức có k − 1 cuộc họp bắt đầu trước s (đã sắp theo s)
            và kết thúc sau s. Cộng cuộc họp đang xét, có k cuộc họp cùng chứa thời điểm s, nên k ≤ d. Vậy số phòng mở ra không vượt d.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Sắp xếp O(n log n); mỗi cuộc họp tối đa một lần lấy ra và một lần đưa vào heap, mỗi lần O(log n). Tổng O(n log n), bộ nhớ O(n).</p>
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
          <p>
            priority_queue của C++ mặc định là heap lớn nhất: phải viết greater&lt;long long&gt; để có heap nhỏ nhất. heapq của Python luôn là heap nhỏ nhất; heapreplace lấy đỉnh và đưa phần tử
            mới vào trong một thao tác.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng heap lớn nhất"
          why={<p>Đỉnh là phòng rảnh muộn nhất: nó còn bận không có nghĩa mọi phòng bận, nên mở phòng thừa.</p>}
          wrong={'priority_queue<long long> freeAt;'}
          right={'priority_queue<long long, vector<long long>, greater<long long>> freeAt;'}
        />
        <Mistake
          title="2. Không sắp theo giờ bắt đầu"
          why={<p>Xét theo thứ tự nhập thì một cuộc họp sớm đến sau có thể không còn phòng nào tuy thực ra đủ phòng.</p>}
          wrong={'for (auto& [s, e] : m) { ... }  // chưa sort'}
          right={'sort(m.begin(), m.end());\nfor (auto& [s, e] : m) { ... }'}
        />
        <Mistake
          title="3. So sánh chặt khi dùng lại phòng"
          why={<p>Phòng rảnh lúc 3 dùng được cho cuộc họp bắt đầu lúc 3. Dùng &lt; thay cho ≤ làm ví dụ 2 cần 3 phòng.</p>}
          wrong={'if (!freeAt.empty() && freeAt.top() < s) freeAt.pop();'}
          right={'if (!freeAt.empty() && freeAt.top() <= s) freeAt.pop();'}
        />
        <Mistake
          title="4. Lấy ra mọi phòng đã rảnh"
          why={<p>Dùng while để lấy hết các phòng đã rảnh thì heap nhỏ lại, kích thước cuối không còn là số phòng. Muốn làm vậy phải đếm max riêng.</p>}
          wrong={'while (!freeAt.empty() && freeAt.top() <= s) freeAt.pop();\n...\ncout << freeAt.size();'}
          right={'if (!freeAt.empty() && freeAt.top() <= s) freeAt.pop();\n...\ncout << freeAt.size();'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Xếp tất cả công việc (đoạn) vào ít "máy", "phòng", "làn đường" nhất: số đoạn chồng nhau nhiều nhất.</li>
            <li>Chỉ hỏi số lượng thì đếm sự kiện +1/−1 cũng được; cần biết cuộc họp nào ở phòng nào thì dùng heap (giữ cả số phòng).</li>
            <li>Phủ đoạn: chọn đoạn vươn xa nhất trong số đoạn còn bắt đầu được.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Phủ đoạn',
              level: 'trung bình',
              statement: <p>Cho n đoạn [a, b] và đoạn đích [L, R]. Chọn ít đoạn nhất phủ kín [L, R], hoặc báo không phủ được.</p>,
              hints: [<>Sắp theo a. Đứng ở x = L, trong các đoạn có a ≤ x chọn b lớn nhất, đặt x = b.</>],
              solution: <p>Dùng một con trỏ quét các đoạn theo a, O(n log n). Nếu b lớn nhất vẫn &lt; x (với đoạn đóng, &lt; x thì hở) thì không phủ được.</p>,
            },
            {
              title: 'In cách xếp',
              level: 'dễ',
              statement: <p>In thêm số phòng của từng cuộc họp theo thứ tự nhập.</p>,
              hints: [<>Heap chứa cặp (giờ rảnh, số phòng); nhớ chỉ số gốc khi sắp.</>],
              solution: <p>Đúng như mô phỏng: lấy đỉnh thì gán số phòng của nó cho cuộc họp.</p>,
            },
            {
              title: 'Đông người nhất',
              level: 'trung bình',
              statement: <p>Mỗi cuộc họp có w_i người. Tại thời điểm nào tòa nhà đông người nhất, và đông bao nhiêu?</p>,
              hints: [<>Sự kiện +w tại s, −w tại e; sắp, ưu tiên sự kiện −w khi trùng thời điểm.</>],
              solution: <p>Cộng dồn theo thứ tự sự kiện, lấy max. Nếu tọa độ nhỏ có thể dùng mảng hiệu (B10).</p>,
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
