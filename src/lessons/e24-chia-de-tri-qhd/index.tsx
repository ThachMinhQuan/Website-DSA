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
        <Problem name="Chia ca làm việc" file={meta.problemFile}>
          <p>
            Có n công việc làm theo thứ tự, việc i có độ khó a<sub>i</sub>. Cần chia thành <b>đúng k ca</b>, mỗi ca là một đoạn việc liên tiếp, khác rỗng. Ca gồm việc l..r gây mệt mỏi (r − l + 1) ·
            (a<sub>l</sub> + ... + a<sub>r</sub>). Tính tổng mệt mỏi nhỏ nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>4</sup>, 1 ≤ k ≤ min(n, 20), 0 ≤ a<sub>i</sub> ≤ 10<sup>6</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <M>{'dp[t][i] = \\min_{t-1 \\le j < i} \\; dp[t-1][j] + (i - j)(P_i - P_j)'}</M>
          </p>
          <p>
            Tính thẳng tốn O(k·n²) = 2·10<sup>9</sup>. Quan sát: gọi opt(i) là điểm cắt tốt nhất cho i. Khi i tăng, ca cuối không nên bắt đầu sớm hơn: <b>opt(i) không giảm</b>.
          </p>
          <p>Tận dụng bằng chia để trị trên i:</p>
          <ul>
            <li>Tính dp[t][mid] cho mid ở giữa đoạn, thử mọi j trong khoảng cho phép, được opt(mid).</li>
            <li>Nửa trái chỉ cần thử j ≤ opt(mid), nửa phải chỉ cần thử j ≥ opt(mid).</li>
          </ul>
          <p>Mỗi tầng đệ quy, các khoảng thử nối tiếp nhau nên tổng chỉ O(n); có log n tầng.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Chọn "Duyệt thẳng" để so số điểm cắt phải thử.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6 3\n4 1 3 2 5 1'} anchors={['giua', 'ghi']} cols={['t', 'mid', 'j thử', 'best', 'opt']} caption="Ví dụ 1: tầng 2 và 3, thứ tự các điểm giữa" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất đẳng thức tứ giác.</b> Với a ≤ b ≤ c ≤ d: cost(a, c) + cost(b, d) ≤ cost(a, d) + cost(b, c). Khi đó opt(i) ≤ opt(i + 1) (chọn điểm cắt nhỏ nhất trong các điểm tốt nhất). Chứng minh:
            giả sử opt(i + 1) = j' &lt; j = opt(i), cộng hai bất đẳng thức tối ưu và áp dụng tứ giác cho j' &lt; j &lt; i &lt; i + 1 ra mâu thuẫn.
          </p>
          <p>
            Ở bài này, chia [a, d] thành rìa trái (dài x, tổng X), giữa, rìa phải (dài z, tổng Z). Khai triển hai vế, hiệu bằng x·Z + z·X ≥ 0 vì a<sub>i</sub> ≥ 0.
          </p>
          <p>
            Khi biết opt(mid), mọi i &lt; mid có opt(i) ≤ opt(mid) và mọi i &gt; mid có opt(i) ≥ opt(mid), nên thu hẹp khoảng không làm mất điểm tối ưu.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi tầng t: O(n log n). Tổng O(k·n log n) ≈ 3·10<sup>6</sup>. Bộ nhớ O(n) (chỉ giữ hai hàng dp).</p>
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
            Không chắc cost có thoả tứ giác? Chạy song song bản O(k·n²) trên nhiều bộ nhỏ ngẫu nhiên và kiểm tra opt(i) ≤ opt(i + 1). Nhanh hơn nhiều so với cố chứng minh trong phòng thi.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cận trên của j vượt mid − 1"
          why={<p>Ca cuối phải khác rỗng: j ≤ mid − 1. Quên điều kiện này thì cost(mid + 1, mid) vô nghĩa.</p>}
          wrong={'for (int j = optl; j <= optr; j++)'}
          right={'for (int j = optl; j <= min(mid - 1, optr); j++)'}
        />
        <Mistake
          title="2. Truyền sai khoảng cho hai nửa"
          why={<p>Hai nửa đều phải chứa opt(mid) (điểm cắt có thể trùng). Bỏ opt khỏi một nửa có thể mất đáp án.</p>}
          wrong={'compute(l, mid - 1, optl, opt - 1);\ncompute(mid + 1, r, opt + 1, optr);'}
          right={'compute(l, mid - 1, optl, opt);\ncompute(mid + 1, r, opt, optr);'}
        />
        <Mistake
          title="3. Ghi đè hàng cũ khi đang tính hàng mới"
          why={<p>dp[t][·] cần nguyên hàng dp[t − 1][·]. Dùng chung một mảng thì giá trị đã bị ghi đè.</p>}
          wrong={'dp[mid] = best;  // dp vừa là hàng cũ vừa là hàng mới'}
          right={'cur[mid] = best;  // hết tầng mới swap(prv, cur)'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Chia dãy thành đúng k đoạn", tối ưu tổng chi phí các đoạn; k vừa phải, n tới 10⁴ – 10⁵.</li>
            <li>Chi phí đoạn kiểu "càng dài càng đắt hơn tỉ lệ": bình phương tổng, độ dài × tổng, số cặp trong đoạn.</li>
            <li>Bản O(k·n²) đúng nhưng chậm, và opt quan sát được là đơn điệu.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Số cặp bằng nhau',
              level: 'khó',
              statement: <p>Chia dãy thành k đoạn, chi phí đoạn là số cặp (p, q) trong đoạn có a<sub>p</sub> = a<sub>q</sub>. Tối thiểu tổng.</p>,
              hints: [<>cost không tính nhanh bằng tiền tố; nhưng chia để trị di chuyển l, r từng bước như thuật toán Mo.</>],
              solution: <p>Giữ cửa sổ [L, R] và mảng đếm, dời hai mép tới đoạn cần hỏi. Tổng số bước dời mỗi tầng vẫn O(n log n).</p>,
            },
            {
              title: 'Đặt k trạm',
              level: 'khó',
              statement: <p>n ngôi nhà trên trục số (đã sắp), đặt k trạm, mỗi nhà đi tới trạm gần nhất. Tối thiểu tổng quãng đường.</p>,
              hints: [<>Một nhóm nhà liên tiếp dùng chung một trạm đặt ở trung vị.</>],
              solution: <p>cost(l, r) tính O(1) bằng tiền tố quanh trung vị, thoả tứ giác; chia để trị cho O(k·n log n).</p>,
            },
            {
              title: 'Kiểm tra đơn điệu',
              level: 'trung bình',
              statement: <p>Viết chương trình nhỏ kiểm tra opt(i) không giảm cho cost của bài này trên các dãy ngẫu nhiên, kể cả có số 0.</p>,
              hints: [<>Lấy opt là j nhỏ nhất đạt min.</>],
              solution: <p>Bản O(k·n²) ghi lại opt, rồi so từng cặp liền kề.</p>,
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
