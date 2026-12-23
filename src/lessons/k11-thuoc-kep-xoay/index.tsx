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
        <Problem name="Cáp treo" file={meta.problemFile}>
          <p>
            Trong khu du lịch có n trụ (một số trụ có thể trùng vị trí). Công ty muốn kéo một sợi cáp treo thẳng nối hai trụ xa nhau nhất. Hãy in bình phương độ dài sợi cáp đó.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n; n dòng sau là toạ độ trụ. <b>Kết quả ra:</b> bình phương khoảng cách lớn nhất giữa hai trụ (0 nếu mọi trụ trùng nhau).
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>; |toạ độ| ≤ 10<sup>6</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Chỉ đỉnh bao:</b> cặp xa nhất luôn gồm hai đỉnh bao lồi (K7). Nhưng bao có thể có tới n đỉnh, xét mọi cặp đỉnh vẫn O(n²).
            </li>
            <li>
              <b>Hai đường song song kẹp bao:</b> hình dung một chiếc thước kẹp. Một má áp sát cạnh h[i]h[i+1], má kia song song, áp vào đỉnh xa cạnh nhất h[j] (điểm đối). Cặp xa nhất luôn là một cặp "đối" như vậy.
            </li>
            <li>
              <b>Xoay:</b> chuyển sang cạnh kế tiếp, điểm đối chỉ tiến về phía trước (diện tích tam giác với cạnh còn tăng thì đẩy j). Mỗi cạnh xét hai cặp (h[i], h[j]) và (h[i+1], h[j]). Tổng O(h).
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['doi']} cols={['cạnh', 'j', 'cặp 1', 'cặp 2', 'best']} caption="Ví dụ 1: mỗi dòng là một cạnh bao và điểm đối của nó" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Cặp xa nhất là cặp đối:</b> gọi a, b là cặp xa nhất. Hai đường thẳng qua a và b, vuông góc với ab, kẹp cả tập điểm (nếu có điểm vượt ra ngoài thì điểm đó xa hơn). Xoay hai đường này cùng nhau tới khi một
            đường áp vào một cạnh bao: đỉnh trên đường kia là điểm đối của cạnh đó, và a hoặc b là một đầu của cạnh hoặc chính điểm đối. Do đó cặp (a, b) có mặt trong các cặp đã xét.
          </p>
          <p>
            <b>j đơn điệu:</b> khoảng cách từ các đỉnh bao tới đường chứa một cạnh tăng rồi giảm khi đi vòng (hàm đơn đỉnh trên đa giác lồi ngặt). Khi cạnh xoay ngược chiều kim đồng hồ, đỉnh đạt max cũng xoay cùng chiều,
            nên j không bao giờ phải lùi.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Bao lồi O(n log n). Thước kẹp: i đi một vòng, j đi tối đa hai vòng: O(h). Tổng O(n log n), bộ nhớ O(n).</p>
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
            Bao một hoặc hai đỉnh phải xử lý riêng: với hai đỉnh, vòng while so diện tích luôn bằng 0 và j không thay đổi, nhưng cặp đúng chỉ là (h[0], h[1]).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Giữ điểm thẳng hàng trên bao"
          why={<p>Hai đỉnh liên tiếp cách cạnh bằng nhau làm vòng while dừng sớm, j kẹt lại và bỏ sót điểm đối thật.</p>}
          wrong={'while (... && cross(...) < 0) h.pop_back();  // giữ điểm thẳng hàng'}
          right={'while (... && cross(...) <= 0) h.pop_back();'}
        />
        <Mistake
          title="2. Chỉ xét cặp (h[i], h[j])"
          why={<p>Điểm xa h[j] nhất trên cạnh có thể là h[i+1]. Bỏ cặp thứ hai có thể thiếu đáp án ở một số hình.</p>}
          wrong={'best = max(best, d2(h[i], h[j]));'}
          right={'best = max({best, d2(h[i], h[j]), d2(h[ni], h[j])});'}
        />
        <Mistake
          title="3. Đặt lại j = 0 cho mỗi cạnh"
          why={<p>Vẫn đúng nhưng mỗi cạnh lại đi gần cả vòng: O(h²), với bao 10<sup>5</sup> đỉnh là quá chậm.</p>}
          wrong={'for (int i = 0; i < m; i++) { int j = 0; ... }'}
          right={'int j = 1;\nfor (int i = 0; i < m; i++) { /* j tiếp tục từ cạnh trước */ }'}
        />
        <Mistake
          title="4. Quên trường hợp bao hai đỉnh"
          why={<p>Với mọi điểm thẳng hàng, m = 2. Cạnh "khép kín" trùng cạnh đầu, diện tích luôn 0 và đáp án vẫn đúng nhờ (h[ni], h[j]), nhưng nếu m = 1 thì truy cập h[1] lỗi.</p>}
          wrong={'int j = 1;  // khi m = 1, h[1] không tồn tại'}
          right={'if (m == 2) best = d2(h[0], h[1]);\nelse if (m >= 3) { ... }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đường kính, bề rộng của tập điểm; hình chữ nhật bao có diện tích hay chu vi nhỏ nhất.</li>
            <li>Khoảng cách xa nhất/gần nhất giữa hai đa giác lồi.</li>
            <li>Mọi bài "hai đường song song xoay quanh đa giác lồi" với con trỏ chỉ tiến.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Bề rộng nhỏ nhất',
              level: 'trung bình',
              statement: <p>Tìm khoảng cách nhỏ nhất giữa hai đường thẳng song song kẹp mọi điểm (in với sai số 10<sup>−6</sup>).</p>,
              hints: [<>Một trong hai đường luôn chứa một cạnh bao.</>],
              solution: <p>Cùng vòng thước kẹp; với mỗi cạnh, bề rộng = diện tích (cạnh, h[j]) / độ dài cạnh. Lấy min. O(n log n).</p>,
            },
            {
              title: 'Hình chữ nhật bao nhỏ nhất',
              level: 'khó',
              statement: <p>Tìm diện tích nhỏ nhất của hình chữ nhật (xoay tuỳ ý) chứa mọi điểm.</p>,
              hints: [<>Một cạnh hình chữ nhật nằm trên một cạnh bao. Giữ ba con trỏ: điểm xa nhất, điểm cực trái, cực phải theo hướng cạnh.</>],
              solution: <p>Ba con trỏ đều chỉ tiến; với mỗi cạnh tính chiều dài (qua tích vô hướng) và chiều rộng (qua tích có hướng). O(n log n).</p>,
            },
            {
              title: 'Tam giác lớn nhất',
              level: 'khó',
              statement: <p>Chọn ba điểm trong n điểm sao cho tam giác có diện tích lớn nhất (n ≤ 2000).</p>,
              hints: [<>Ba đỉnh nằm trên bao. Cố định đỉnh i, hai con trỏ j, k chỉ tiến.</>],
              solution: <p>Với mỗi i, quét j và đẩy k khi diện tích tăng. O(h²), đủ nhanh với h ≤ 2000.</p>,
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
