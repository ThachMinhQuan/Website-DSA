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
        <Problem name="Du lịch" file={meta.problemFile}>
          <p>
            Có n thành phố, đường hai chiều giữa thành phố i và j dài c<sub>ij</sub>. Một người xuất phát từ thành phố 1, đi qua mỗi thành phố khác đúng một lần rồi trở về 1. In tổng quãng đường
            ngắn nhất và một hành trình đạt được (n + 1 số, bắt đầu và kết thúc bằng 1). Có nhiều hành trình thì in hành trình nào cũng được.
          </p>
          <p>
            <b>Ràng buộc:</b> 2 ≤ n ≤ 16, c<sub>ii</sub> = 0, c<sub>ij</sub> = c<sub>ji</sub>, 1 ≤ c<sub>ij</sub> ≤ 10<sup>6</sup> với i ≠ j.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Vét cạn thử (n − 1)! thứ tự, với n = 16 là 1,3·10<sup>12</sup>. Nhưng để đi tiếp, ta chỉ cần biết <b>tập đã đi</b> và <b>đang đứng ở đâu</b>, không cần biết đã đi theo thứ tự nào. Lưu tập
            bằng một số nguyên n bit (mask): bit i bật khi đã qua thành phố i.
          </p>
          <p>
            <M>{'dp[mask][j] = \\min_{i \\in mask \\setminus \\{j\\}} \\big(dp[mask \\setminus \\{j\\}][i] + c_{ij}\\big)'}</M>, với dp[{'{'}1{'}'}][1] = 0.
          </p>
          <p>
            Đáp án <M>{'\\min_j \\big(dp[\\text{tất cả}][j] + c_{j1}\\big)'}</M>. Cùng kỹ thuật cho bài phân công: dp[mask] = chi phí nhỏ nhất khi đã giao tập việc mask cho những người đầu tiên.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Bảng chỉ có các tập chứa thành phố 1. Đồ thị tô các thành phố trong tập, cạnh đang thử là cạnh từ thành phố ngay trước tới j. Cuối cùng truy vết thành hành trình.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'3\n0 2 9\n2 0 4\n9 4 0'} anchors={['chuyen', 've']} cols={['mask', 'j', 'dp']} caption="Ba thành phố" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Xét một đường đi tốt nhất qua đúng tập mask, kết thúc ở j. Bỏ bước cuối, phần còn lại đi qua mask \ {'{'}j{'}'} và kết thúc ở thành phố i ngay trước j. Phần đó phải là tốt nhất trong các
            đường cùng (tập, điểm cuối), nếu không thay nó bằng đường tốt hơn sẽ được đường tới j ngắn hơn. Mọi cách tiếp tục từ đây chỉ phụ thuộc vào (tập, điểm cuối), nên gộp mọi thứ tự khác nhau
            vào một ô là an toàn.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            2<sup>n</sup>·n ô, mỗi ô thử n đỉnh trước: O(2<sup>n</sup>·n²) ≈ 1,7·10<sup>7</sup> với n = 16 (chỉ nửa số mask chứa thành phố 1). Bộ nhớ O(2<sup>n</sup>·n). Dấu hiệu nhận biết: n ≤ 20.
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
          maxHeight="30rem"
        />
        <Callout>
          <p>
            <code>mask &gt;&gt; j &amp; 1</code> kiểm tra bit j; <code>mask ^ (1 &lt;&lt; j)</code> tắt bit j (đã biết đang bật). Bản Python lấy min trên cả hàng dp[prev] cộng cột c[·][j] bằng{' '}
            <code>map(add, ...)</code>; các i không thuộc prev có dp = vô cực nên tự bị loại.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Ưu tiên toán tử với phép bit"
          why={<p>Trong C++, == ưu tiên cao hơn &amp;, nên biểu thức bên trái thành mask &amp; (1 == 0).</p>}
          wrong={'if (mask & 1 << j == 0) continue;'}
          right={'if (!(mask >> j & 1)) continue;'}
        />
        <Mistake
          title="2. Quên đoạn đường về"
          why={<p>dp[full][j] mới là đường đi hết các thành phố, chưa quay lại điểm xuất phát.</p>}
          wrong={'ans = min(ans, dp[full][j]);'}
          right={'ans = min(ans, dp[full][j] + c[j][0]);'}
        />
        <Mistake
          title="3. Vô cực cộng thêm bị tràn"
          why={<p>INF = INT_MAX rồi cộng c[i][j] sẽ tràn thành số âm và trở thành "tốt nhất".</p>}
          wrong={'const int INF = INT_MAX;\ndp[mask][j] = min(dp[mask][j], dp[prev][i] + c[i][j]);'}
          right={'const long long INF = LLONG_MAX / 4;  // cộng thêm vẫn không tràn'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>n rất nhỏ (≤ 20) và cần chọn tập hoặc thứ tự: trạng thái là tập con dưới dạng mask.</li>
            <li>"Đi qua mỗi điểm đúng một lần": dp[mask][điểm cuối].</li>
            <li>"Ghép mỗi người với một việc": dp[mask], người thứ popcount(mask).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Phân công',
              level: 'dễ',
              statement: <p>n ≤ 20 người, n việc, a[i][j] là chi phí người i làm việc j. Tổng chi phí nhỏ nhất?</p>,
              hints: [<>Người k = popcount(mask) nhận việc tiếp theo.</>],
              solution: <p>dp[mask | 1 &lt;&lt; j] = min(dp[mask] + a[k][j]) với j ∉ mask. O(2ⁿ·n).</p>,
            },
            {
              title: 'Đường đi Hamilton',
              level: 'trung bình',
              statement: <p>Không cần quay về, được bắt đầu ở bất kỳ đâu.</p>,
              hints: [<>Khởi tạo dp[{'{'}i{'}'}][i] = 0 với mọi i.</>],
              solution: <p>Cùng công thức, đáp án min_j dp[full][j].</p>,
            },
            {
              title: 'Đếm hoán vị tốt',
              level: 'khó',
              statement: <p>Đếm số hoán vị của n ≤ 16 số sao cho hai số kề nhau luôn có tổng là số nguyên tố.</p>,
              hints: [<>Đếm thay vì min.</>],
              solution: <p>cnt[mask][j] = Σ cnt[mask \ j][i] với i + j nguyên tố. Đáp án Σ cnt[full][j].</p>,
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
