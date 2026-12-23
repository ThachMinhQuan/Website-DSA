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
        <Problem name="Đoạn con tổng lớn nhất" file={meta.problemFile}>
          <p>
            Cho dãy n số nguyên (có thể âm). Tìm một đoạn liên tiếp <b>khác rỗng</b> <M>{'a_l, a_{l+1}, \\dots, a_r'}</M> có tổng lớn nhất. In tổng đó, rồi in l và r (đánh số từ 1). Nhiều đoạn
            cùng tổng thì in đoạn nào cũng được.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>, <M>{'|a_i| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thay vì hỏi "đoạn tốt nhất ở đâu", hỏi hẹp hơn: <b>đoạn tốt nhất kết thúc đúng tại i</b> có tổng bao nhiêu? Gọi giá trị đó là cur(i). Đoạn này hoặc chỉ gồm a_i, hoặc là đoạn tốt nhất
            kết thúc tại i − 1 nối thêm a_i:
          </p>
          <p className="text-center">
            <M>{'\\text{cur}(i) = \\max(\\text{cur}(i-1),\\ 0) + a_i.'}</M>
          </p>
          <p>
            Nói bằng lời: nếu đoạn đang giữ có tổng âm thì <b>bỏ nó, bắt đầu lại</b>; ngược lại <b>nối tiếp</b>. Đáp án là cur lớn nhất qua mọi i. Đây là quy hoạch động chỉ cần nhớ một số, nên
            không cần mảng.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Vùng ngoặc trên dãy là đoạn đang giữ. Hàng cur tô mờ những lúc tổng âm (sẽ bị bỏ ở bước sau); hàng best tô đoạn tốt nhất.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['noi-tiep', 'cap-nhat']} cols={['i', 'cur', 'best']} caption="Ví dụ 1" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mọi đoạn đều kết thúc ở một vị trí i nào đó, nên đáp án = max<sub>i</sub> cur(i). Còn cur(i) đúng vì: một đoạn kết thúc tại i dài hơn 1 phần tử thì bỏ a_i ra là một đoạn kết thúc tại i −
            1; để tổng lớn nhất, phần đó phải là đoạn tốt nhất kết thúc tại i − 1, tức cur(i − 1). Nếu cur(i − 1) &lt; 0 thì thà không lấy (chỉ lấy a_i).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Một lần duyệt, O(1) mỗi phần tử: O(n) thời gian, O(1) bộ nhớ ngoài mảng vào. Vét cạn mọi đoạn là O(n²), với n = 2·10^5 là 2·10^10 phép.</p>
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
            Cách viết khác cùng ý nghĩa: <code>cur = max(a[i], cur + a[i])</code>. Code ở đây tách thành "bỏ nếu âm" rồi "cộng" để giữ được vị trí bắt đầu start.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Khởi tạo best = 0"
          why={<p>Dãy toàn số âm thì đáp án âm, nhưng best = 0 sẽ in 0 (tương ứng đoạn rỗng, không được phép).</p>}
          wrong={'long long best = 0;'}
          right={'long long best = a[0];'}
        />
        <Mistake
          title="2. Bỏ đoạn khi gặp số âm"
          why={<p>Số âm ở giữa vẫn có thể đáng giữ: 4, −1, 2 có tổng 5 &gt; 4. Chỉ bỏ khi tổng cả đoạn âm.</p>}
          wrong={'if (a[i] < 0) { cur = 0; start = i + 1; }'}
          right={'if (cur < 0) { cur = 0; start = i; }'}
        />
        <Mistake
          title="3. Cập nhật best trước khi cộng a[i]"
          why={<p>best phải so với cur sau khi đã cộng phần tử hiện tại, nếu không phần tử cuối không bao giờ được tính.</p>}
          wrong={'best = max(best, cur);\ncur += a[i];'}
          right={'cur += a[i];\nbest = max(best, cur);'}
        />
        <Mistake
          title="4. Tổng kiểu int"
          why={<p>2·10^5 số, mỗi số tới 10^9: tổng tới 2·10^14.</p>}
          wrong={'int cur = 0, best = a[0];'}
          right={'long long cur = 0, best = a[0];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Đoạn con liên tiếp tổng lớn nhất / lợi nhuận lớn nhất một quãng": Kadane.</li>
            <li>Mẹo "cố định điểm kết thúc" (dp kết thúc tại i) dùng cho rất nhiều bài về đoạn con.</li>
            <li>Đoạn trên vòng tròn: max(Kadane, tổng − đoạn có tổng nhỏ nhất).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tích lớn nhất',
              level: 'trung bình',
              statement: <p>Tìm đoạn con liên tiếp có tích lớn nhất (các số nguyên nhỏ, có thể âm, có 0).</p>,
              hints: [<>Giữ cả tích lớn nhất và nhỏ nhất kết thúc tại i, vì số âm đảo chiều.</>],
              solution: <p>mx = max(a, mx·a, mn·a), mn = min(a, mx·a, mn·a) (dùng giá trị cũ). O(n).</p>,
            },
            {
              title: 'Dãy vòng',
              level: 'trung bình',
              statement: <p>Dãy xếp trên vòng tròn: đoạn có thể đi qua cuối dãy về đầu. Tổng lớn nhất?</p>,
              hints: [<>Đoạn đi vòng = tổng cả dãy − một đoạn ở giữa.</>],
              solution: <p>max(Kadane, tổng − Kadane_min), trừ khi mọi số âm (khi đó lấy Kadane). O(n).</p>,
            },
            {
              title: 'Bảng 2D',
              level: 'khó',
              statement: <p>Ma trận m × n (m, n ≤ 300). Tìm hình chữ nhật con có tổng lớn nhất.</p>,
              hints: [<>Cố định hàng trên và hàng dưới, cộng dồn theo cột rồi chạy Kadane.</>],
              solution: <p>O(m²·n) với tổng tiền tố theo cột.</p>,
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
