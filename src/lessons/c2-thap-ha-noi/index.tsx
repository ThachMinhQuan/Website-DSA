import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Tháp Hà Nội" file={meta.problemFile}>
          <p>
            Có ba cọc đánh số 1, 2, 3. Cọc 1 có <M>{'n'}</M> đĩa kích thước 1..n, đĩa lớn ở dưới. Mỗi bước được lấy đĩa trên cùng của một cọc đặt lên cọc khác, nhưng không bao giờ được đặt
            đĩa lớn lên đĩa nhỏ hơn. Hãy chuyển cả chồng sang cọc 3 với số bước ít nhất.
          </p>
          <p>
            <b>Kết quả ra:</b> dòng đầu là số bước; mỗi dòng sau là một bước "a b" (lấy đĩa trên cùng cọc a đặt sang cọc b).
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'0 \\le n \\le 18'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử bằng tay vài đĩa thì rất dễ rối. Hãy nhìn vào <b>đĩa lớn nhất</b>: để nó rời cọc 1 sang cọc 3, cọc 3 phải trống và mọi đĩa khác phải nằm trên cọc 2. Vậy lời giải tách thành ba
            bước:
          </p>
          <ol className="list-decimal pl-6">
            <li>Chuyển n − 1 đĩa trên cùng từ cọc 1 sang cọc 2 (dùng cọc 3 làm trung gian).</li>
            <li>Chuyển đĩa n từ cọc 1 sang cọc 3.</li>
            <li>Chuyển n − 1 đĩa từ cọc 2 sang cọc 3 (dùng cọc 1 làm trung gian).</li>
          </ol>
          <p>
            Bước 1 và 3 là <b>cùng bài toán</b> với n − 1 đĩa, chỉ đổi vai trò các cọc. Đó chính là đệ quy: hàm <M>{'\\text{hanoi}(n, \\text{từ}, \\text{đến}, \\text{trung gian})'}</M>.
          </p>
          <MB>{'T(0) = 0,\\quad T(n) = 2T(n-1) + 1 \\;\\Rightarrow\\; T(n) = 2^n - 1'}</MB>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Ba cọc ở trên, đĩa vừa chuyển có viền dày. Bên dưới là ngăn xếp lời gọi: mỗi khung ghi rõ đang chuyển mấy đĩa, từ đâu đến đâu. Quan sát: mỗi khi một khung chạy tới bước 2, nó chuyển
          đúng đĩa lớn nhất của phần việc của mình.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ba đĩa, chỉ lấy các bước chuyển đĩa:</p>
        <HandTrace def={sim} input="3" anchors={['chuyen']} cols={['lời gọi', 'độ sâu', 'số bước']} caption="Mỗi bước chuyển và lời gọi đang thực hiện nó" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Hợp lệ (quy nạp theo n):</b> giả sử hanoi(n − 1, …) chuyển đúng n − 1 đĩa nhỏ nhất mà không vi phạm luật, và không đụng tới các đĩa lớn hơn nằm bên dưới. Ở bước 1, n − 1 đĩa nhỏ
            chuyển sang cọc trung gian; cọc đích hoặc trống hoặc chỉ chứa đĩa lớn hơn n, nên luật vẫn giữ. Bước 2 đặt đĩa n lên cọc đích (trống hoặc đĩa lớn hơn). Bước 3 tương tự bước 1.
          </p>
          <p>
            <b>Ít nhất:</b> trong mọi lời giải, đĩa n phải đi ít nhất một lần; trước lần đi đầu tiên, n − 1 đĩa kia phải nằm hết ở cọc thứ ba (≥ T(n−1) bước), và sau lần đi cuối cùng chúng phải được
            đưa về đích (≥ T(n−1) bước). Vậy mọi lời giải cần ≥ 2T(n−1) + 1, đúng bằng số bước của thuật toán.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            <M>{'2^n - 1'}</M> bước chuyển, <M>{'2^{n+1} - 1'}</M> lời gọi: <M>{'O(2^n)'}</M>, tối ưu vì đầu ra đã dài chừng đó. Ngăn xếp sâu <M>{'O(n)'}</M>. n = 18: 262 143 dòng.
          </p>
          <ul>
            <li>C++: gom kết quả vào một string rồi in một lần; dùng 1LL &lt;&lt; n cho chắc khi n lớn.</li>
            <li>Python: gom các dòng vào list rồi join, đừng print từng dòng.</li>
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
          maxHeight="28rem"
        />
        <Callout>
          <p>
            Lời giải đệ quy không cần "nhìn" trạng thái các cọc: chỉ cần tin rằng lời gọi con làm đúng phần việc của nó. Đây là cách nghĩ quan trọng nhất khi viết đệ quy: giả sử bài nhỏ hơn đã
            giải xong, ghép lại thế nào?
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đổi nhầm vai trò cọc trong lời gọi con"
          why={<p>Bước 1 phải đưa n − 1 đĩa sang cọc trung gian (via), dùng cọc đích làm trung gian. Viết nhầm thì đĩa n không bao giờ lộ ra.</p>}
          wrong={'hanoi(n - 1, from, to, via);'}
          right={'hanoi(n - 1, from, via, to);'}
        />
        <Mistake
          title="2. Điểm dừng n == 1 nhưng gọi với n = 0"
          why={<p>Nếu đề cho n = 0, hàm gọi hanoi(−1), hanoi(−2), … không dừng.</p>}
          wrong={'if (n == 1) { move(from, to); return; }'}
          right={'if (n == 0) return;'}
        />
        <Mistake
          title="3. In từng dòng bằng endl"
          why={<p>endl xả bộ đệm mỗi dòng, 262 143 dòng chạy rất chậm.</p>}
          wrong={'cout << from << " " << to << endl;'}
          right={"out += to_string(from) + ' ' + to_string(to) + '\\n';"}
        />
        <Mistake
          title="4. Tính 2^n bằng pow"
          why={<p>pow trả về số thực; với n lớn có thể sai số khi ép về số nguyên.</p>}
          wrong={'cout << (long long)pow(2, n) - 1;'}
          right={'cout << (1LL << n) - 1;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Bài toán cỡ n xử lý được nếu đã biết cách xử lý cỡ n − 1 (thường với vai trò đổi chỗ).</li>
            <li>Cấu trúc tự đồng dạng: tam giác Sierpinski, dãy Gray, xâu phân hình.</li>
            <li>Đếm số bước thỏa truy hồi T(n) = aT(n − 1) + b.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Bước thứ k',
              level: 'trung bình',
              statement: <p>n ≤ 60, k ≤ 2^n − 1. In bước thứ k của lời giải tối ưu (không được sinh cả dãy).</p>,
              hints: [<>Bước giữa (k = 2^(n−1)) là chuyển đĩa n.</>, <>k nhỏ hơn: nằm trong lời gọi con đầu; lớn hơn: lời gọi con sau với k − 2^(n−1).</>],
              solution: <p>Đệ quy theo n, mỗi tầng chỉ đi vào một nhánh: O(n).</p>,
            },
            {
              title: 'Hà Nội có ràng buộc kề',
              level: 'trung bình',
              statement: <p>Chỉ được chuyển giữa hai cọc kề nhau (1↔2, 2↔3). Đếm số bước ít nhất để chuyển n đĩa từ cọc 1 sang cọc 3.</p>,
              hints: [<>Đĩa n phải đi 1→2 rồi 2→3; mỗi lần đó, n − 1 đĩa kia phải ở hẳn cọc 3 rồi cọc 1.</>],
              solution: <p>T(n) = 3T(n − 1) + 2, T(0) = 0, nên T(n) = 3^n − 1.</p>,
            },
            {
              title: 'Trạng thái hợp lệ',
              level: 'khó',
              statement: <p>Cho vị trí hiện tại của n ≤ 60 đĩa (mỗi đĩa ở cọc nào). Trạng thái này có xuất hiện trong lời giải tối ưu không? Nếu có thì ở bước thứ mấy?</p>,
              hints: [<>Xét đĩa n: nó phải ở cọc nguồn (đang ở nửa đầu) hoặc cọc đích (nửa sau).</>, <>Đệ quy xuống n − 1 với vai trò cọc tương ứng.</>],
              solution: <p>Đĩa n ở cọc via thì không hợp lệ. Ở cọc from: đệ quy (n − 1, from, via, to); ở cọc to: cộng 2^(n−1) và đệ quy (n − 1, via, to, from). O(n).</p>,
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
