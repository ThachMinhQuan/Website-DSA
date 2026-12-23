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
        <Problem name="Xẻ gỗ" file={meta.problemFile}>
          <p>
            Một thanh gỗ dài L cần được cắt tại m vị trí cho trước (tính từ đầu trái). Mỗi lần chỉ cắt một khúc thành hai, và tốn chi phí bằng chiều dài khúc đang cắt. Thứ tự cắt tuỳ chọn. Tính tổng chi
            phí nhỏ nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 2 ≤ L ≤ 10<sup>9</sup>, 0 ≤ m ≤ min(1000, L − 1), các vị trí khác nhau trong 1..L − 1 (không nhất thiết đã sắp).
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thêm hai đầu thanh làm điểm x<sub>0</sub> = 0 và x<sub>m+1</sub> = L. dp(i, j) là chi phí cắt hết các điểm nằm giữa x<sub>i</sub> và x<sub>j</sub>, với khúc (x<sub>i</sub>, x<sub>j</sub>)
            đang nguyên. Chọn chỗ cắt đầu tiên k:
          </p>
          <p>
            <M>{'dp(i, j) = (x_j - x_i) + \\min_{i < k < j} \\big( dp(i, k) + dp(k, j) \\big)'}</M>
          </p>
          <p>
            QHĐ đoạn thẳng như bài E10: O(m³) = 10<sup>9</sup>. <b>Tối ưu Knuth</b>: chỗ cắt tốt nhất opt(i, j) bị kẹp giữa opt(i, j − 1) và opt(i + 1, j). Thêm một điểm bên phải thì chỗ cắt tốt nhất
            không lùi sang trái, và ngược lại.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Chọn "Thử mọi k" để so số lần thử với Knuth.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'10 3\n2 4 7'} anchors={['ghi']} cols={['đoạn (i, j)', 'k thử', 'min tới giờ', 'opt']} caption="Ví dụ 1: x = 0, 2, 4, 7, 10" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>Với dp(i, j) = min dp(i, k) + dp(k, j) + w(i, j), Knuth (và Yao) chứng minh opt(i, j − 1) ≤ opt(i, j) ≤ opt(i + 1, j) nếu w thoả:</p>
          <ul>
            <li>Tứ giác: w(a, c) + w(b, d) ≤ w(a, d) + w(b, c) với a ≤ b ≤ c ≤ d.</li>
            <li>Đơn điệu theo bao hàm: w(b, c) ≤ w(a, d) khi [b, c] ⊆ [a, d].</li>
          </ul>
          <p>
            Ở đây w(i, j) = x<sub>j</sub> − x<sub>i</sub>: tứ giác xảy ra dấu bằng, và khúc lớn hơn thì dài hơn. Khi đó dp cũng thoả tứ giác, từ đó suy ra opt đơn điệu theo cả hai đầu.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Cố định độ dài len, tổng các khoảng thử theo i là một tổng lồng: Σ (opt(i+1, j) − opt(i, j−1) + 1) ≤ 2n. Có n độ dài: O(n²) với n = m + 2. Bộ nhớ O(n²) cho dp và opt.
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
          maxHeight="32rem"
        />
        <Callout>
          <p>
            Thứ tự tính phải là theo độ dài tăng dần: khi tính (i, j) cần opt của (i, j − 1) và (i + 1, j), đều ngắn hơn một. Tính theo i giảm dần, j tăng dần cũng được.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên sắp xếp vị trí cắt"
          why={<p>Đề không cho sẵn thứ tự. Các điểm lộn xộn thì x[j] − x[i] có thể âm và dp sai.</p>}
          wrong={'for (int i = 1; i <= m; i++) cin >> x[i];'}
          right={'for (int i = 1; i <= m; i++) cin >> x[i];\nsort(x.begin() + 1, x.begin() + m + 1);'}
        />
        <Mistake
          title="2. Không kẹp khoảng vào (i, j)"
          why={<p>Ở đoạn dài 2, opt của đoạn dài 1 không có nghĩa. Phải giữ i &lt; k &lt; j.</p>}
          wrong={'int lo = opt[i][j - 1], hi = opt[i + 1][j];'}
          right={'int lo = max(opt[i][j - 1], i + 1);\nint hi = min(opt[i + 1][j], j - 1);'}
        />
        <Mistake
          title="3. Áp Knuth cho chi phí không thoả điều kiện"
          why={<p>Không phải w nào cũng thoả. Áp vào chi phí chưa kiểm tra thì opt có thể không đơn điệu, kết quả sai mà không báo lỗi.</p>}
          wrong={'// w(i,j) = (a_i + ... + a_j) * (j - i)  -- chưa kiểm tra'}
          right={'// kiểm tra tứ giác + đơn điệu (hoặc so với bản O(n^3) trên dữ liệu ngẫu nhiên)'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>QHĐ đoạn dạng dp(i, j) = min dp(i, k) + dp(k, j) + w(i, j), n tới vài nghìn.</li>
            <li>w là "tổng trên đoạn" hoặc chiều dài: ghép đá (chi phí là tổng), cây nhị phân tìm kiếm tối ưu, cắt gỗ.</li>
            <li>O(n³) quá chậm, O(n²) vừa đủ.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Ghép đá n ≤ 5000',
              level: 'khó',
              statement: <p>Bài E10 (gộp hai đống kề nhau, tốn tổng hai đống) với n ≤ 5000.</p>,
              hints: [<>w(i, j) = tổng a<sub>i..j</sub> thoả cả hai điều kiện của Knuth.</>],
              solution: <p>Đổi vòng k thành khoảng [opt(i, j−1), opt(i+1, j)], O(n²).</p>,
            },
            {
              title: 'Cây tìm kiếm tối ưu',
              level: 'khó',
              statement: <p>n khoá đã sắp với tần suất truy cập f<sub>i</sub>. Dựng cây nhị phân tìm kiếm có tổng (độ sâu × tần suất) nhỏ nhất.</p>,
              hints: [<>Chọn gốc k cho đoạn (i, j); mọi khoá trong đoạn sâu thêm 1.</>],
              solution: <p>dp(i, j) = min dp(i, k−1) + dp(k+1, j) + tổng f trên [i, j]. Knuth cho O(n²), đúng như Knuth đã dùng năm 1971.</p>,
            },
            {
              title: 'Đếm số lần thử',
              level: 'trung bình',
              statement: <p>Với m = 1000 ngẫu nhiên, đếm số lần vòng k chạy ở bản Knuth và bản đầy đủ.</p>,
              hints: [<>Thêm biến đếm vào hai bản.</>],
              solution: <p>Bản đầy đủ ≈ m³/6 ≈ 1,7·10⁸; Knuth chỉ vài triệu.</p>,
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
