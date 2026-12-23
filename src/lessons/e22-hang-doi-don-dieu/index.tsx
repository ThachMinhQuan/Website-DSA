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
        <Problem name="Nhảy đá" file={meta.problemFile}>
          <p>
            Có n hòn đá xếp thành hàng, hòn thứ i ghi điểm a<sub>i</sub> (có thể âm). Một chú ếch đứng ở hòn 1, mỗi lần nhảy tiến lên 1 đến k hòn, và phải dừng đúng ở hòn n. Điểm nhận được là tổng điểm
            các hòn đá ếch đã đứng (kể cả hòn 1 và hòn n). Tính điểm lớn nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ k ≤ n ≤ 5·10<sup>5</sup>, |a<sub>i</sub>| ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <M>{'dp[1] = a_1, \\qquad dp[i] = a_i + \\max_{i-k \\le j \\le i-1} dp[j]'}</M>
          </p>
          <p>
            Lấy max trực tiếp tốn O(k) mỗi ô, tổng O(n·k), tới 5·10<sup>8</sup>. Nhưng các cửa sổ [i − k, i − 1] chỉ <b>trượt sang phải</b>: đây là bài max trên cửa sổ trượt, giải bằng hàng đợi đơn
            điệu, chỉ khác là các giá trị dp được sinh ra dần trong lúc trượt.
          </p>
          <p>Deque giữ các chỉ số ứng viên, dp giảm dần từ đầu tới cuối. Ứng viên bị loại ở hai đầu:</p>
          <ul>
            <li>Đầu: hết hạn (ra khỏi cửa sổ).</li>
            <li>Cuối: vô ích (cũ hơn ô mới mà dp không lớn hơn).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Chọn "Duyệt cả cửa sổ" để so số phép so sánh với deque trên cùng dữ liệu.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'8 3\n2 -5 -1 4 -8 -3 -2 6'} anchors={['them']} cols={['i', 'cửa sổ', 'dp[i]', 'deque']} caption="Ví dụ 1, k = 3: deque ghi số thứ tự ô sau khi thêm ô i" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> deque chứa (theo thứ tự chỉ số tăng) mọi ô trong cửa sổ hiện tại có thể còn là max ở một cửa sổ sau, và dp của chúng giảm ngặt.
          </p>
          <p>
            Bỏ ở cuối đúng vì: j &lt; i và dp[j] ≤ dp[i] thì mọi cửa sổ sau này chứa j cũng chứa i (cửa sổ là đoạn liền và chỉ trượt phải), nên j không bao giờ là max duy nhất. Bỏ ở đầu đúng vì cửa sổ
            không trượt lùi. Vì dp giảm dần, đầu deque là max.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi chỉ số được đẩy vào một lần và lấy ra nhiều nhất một lần: tổng O(n) dù có vòng while lồng. Bộ nhớ O(n) cho dp, deque O(k).</p>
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
            Dạng tổng quát dùng được kỹ thuật này: dp[i] = f(i) + max (g(j)) với j chạy trong cửa sổ [L(i), i − 1] mà L(i) không giảm. Ví dụ g(j) = dp[j] − c·j cũng được, miễn g(j) không phụ thuộc i.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lưu giá trị thay vì chỉ số"
          why={<p>Chỉ có giá trị thì không biết phần tử nào đã ra khỏi cửa sổ.</p>}
          wrong={'deque<long long> dq;  // chứa dp\ndq.push_back(dp[i]);'}
          right={'deque<int> dq;  // chứa chỉ số\ndq.push_back(i);'}
        />
        <Mistake
          title="2. Lệch biên cửa sổ"
          why={<p>Cửa sổ của i là [i − k, i − 1]; điều kiện bỏ đầu là front &lt; i − k, không phải ≤.</p>}
          wrong={'while (dq.front() <= i - k) dq.pop_front();'}
          right={'while (dq.front() < i - k) dq.pop_front();'}
        />
        <Mistake
          title="3. Khởi tạo max bằng 0 khi có số âm"
          why={<p>Toàn số âm thì dp âm; dp[1] = a[1] chứ không phải max(0, a[1]), và không được bỏ qua ô n.</p>}
          wrong={'dp[0] = max(0LL, a[0]);'}
          right={'dp[0] = a[0];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Công thức QHĐ lấy max/min trên một đoạn chỉ số liền ngay trước i, có độ dài cố định hoặc hai mép chỉ tiến.</li>
            <li>"Nhảy tối đa k bước", "không quá k phần tử liên tiếp", "khoảng cách giữa hai lần chọn ≤ k".</li>
            <li>n·k quá lớn nhưng n đủ cho O(n).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Không bỏ quá k ô',
              level: 'trung bình',
              statement: <p>Chọn một số ô sao cho không có k ô liên tiếp nào bị bỏ hết, tổng chi phí các ô được chọn nhỏ nhất.</p>,
              hints: [<>dp[i] = c[i] + min dp[j] với i − k ≤ j &lt; i, thêm ô giả ở hai đầu.</>],
              solution: <p>Hàng đợi đơn điệu giữ min, giống hệt bài này với dấu ngược lại.</p>,
            },
            {
              title: 'Đoạn có tổng lớn nhất, độ dài ≤ k',
              level: 'trung bình',
              statement: <p>Tìm đoạn con dài không quá k có tổng lớn nhất.</p>,
              hints: [<>Tổng đoạn (j, i] = P[i] − P[j]; cần min P[j] với i − k ≤ j &lt; i.</>],
              solution: <p>Deque giữ min trên tiền tố P trong cửa sổ, O(n).</p>,
            },
            {
              title: 'Cái túi có số lượng, O(nW)',
              level: 'khó',
              statement: <p>Cái túi giới hạn số lượng c món mỗi loại (bài E8), làm trong O(n·W).</p>,
              hints: [<>Chia các khối lượng j theo j mod w; trong mỗi lớp, dp mới là max trên cửa sổ c + 1 phần tử.</>],
              solution: <p>Với j = r + t·w: dp'[j] = max (dp[r + s·w] − s·v) + t·v với t − c ≤ s ≤ t. Hàng đợi đơn điệu trên s.</p>,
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
