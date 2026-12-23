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
        <Problem name="Lưới" file={meta.problemFile}>
          <p>
            Lưới m hàng, n cột, mỗi ô ghi một số nguyên (có thể âm). Một robot đi từ ô (1, 1) tới ô (m, n), mỗi bước chỉ sang phải (R) hoặc xuống dưới (D). Tìm tổng lớn nhất của các ô trên đường
            đi (kể cả hai ô đầu, cuối) và in một đường đi đạt tổng đó. Nếu nhiều đường cùng tổng, in đường nào cũng được.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le m, n \\le 500'}</M>, <M>{'|a_{ij}| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Gọi dp[i][j] là tổng lớn nhất của một đường từ ô đầu tới ô (i, j). Bước cuối cùng tới (i, j) đến từ ô trên (i − 1, j) hoặc ô trái (i, j − 1), nên
          </p>
          <p className="text-center">
            <M>{'dp[i][j] = a[i][j] + \\max(dp[i-1][j],\\ dp[i][j-1]).'}</M>
          </p>
          <p>
            Ô ở hàng đầu chỉ có ô trái, ô ở cột đầu chỉ có ô trên. Lấp bảng theo từng hàng, từ trái sang phải. Đáp án là dp[m][n].
          </p>
          <p>
            Để in đường đi, <b>truy vết</b> ngược từ ô cuối: ở mỗi ô, ô đi trước là ô (trên hoặc trái) có dp lớn hơn. Ghi các bước rồi đảo ngược xâu.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Bảng trái là giá trị ô, bảng phải là dp. Mũi tên chỉ ô đã cho giá trị lớn hơn; ở cuối, các mũi tên đậm là đường truy vết.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['co-so', 'tinh']} cols={['ô', 'dp']} caption="Ví dụ 1: lưới 3×4" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Một đường tối ưu tới (i, j) bỏ ô cuối đi là một đường tới ô trên hoặc ô trái. Phần đó cũng phải tối ưu trong số các đường tới ô ấy: nếu có đường tốt hơn, thay vào sẽ được đường tới
            (i, j) tốt hơn. Vậy dp[i][j] chỉ cần dp của hai ô trước. Đây là <b>cấu trúc con tối ưu</b>.
          </p>
          <p>
            Truy vết đúng vì ở mỗi ô, ô ta lùi về có dp + a[i][j] = dp[i][j], tức nó nằm trên một đường tối ưu. Lặp lại tới ô đầu được cả đường.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            m·n ô, mỗi ô O(1): O(m·n) thời gian. Bảng dp O(m·n) bộ nhớ (cần giữ cả bảng để truy vết; nếu chỉ cần tổng thì một hàng là đủ). Số đường đi là C(m + n − 2, m − 1), với 500×500 là con
            số khổng lồ: không thể thử hết.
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
            NEG = LLONG_MIN / 2 đại diện cho "không có ô": max(NEG, x) luôn là x. Không dùng 0 vì a có thể âm, khi đó 0 sẽ "thắng" một cách sai.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng 0 cho ô ngoài lưới"
          why={<p>Với số âm, max(0, dp trái) có thể chọn 0, như thể đi từ ngoài lưới vào.</p>}
          wrong={'long long top = i > 0 ? dp[i - 1][j] : 0;'}
          right={'long long top = i > 0 ? dp[i - 1][j] : NEG;'}
        />
        <Mistake
          title="2. Truy vết bằng giá trị a thay vì dp"
          why={<p>Lùi về ô có a lớn hơn chẳng nói gì về đường tối ưu; phải so dp.</p>}
          wrong={'if (a[i - 1][j] >= a[i][j - 1]) i--;'}
          right={'if (dp[i - 1][j] >= dp[i][j - 1]) i--;'}
        />
        <Mistake
          title="3. Quên đảo ngược đường đi"
          why={<p>Truy vết đi từ cuối về đầu, xâu ghi được là ngược.</p>}
          wrong={'cout << path;'}
          right={'reverse(path.begin(), path.end());\ncout << path;'}
        />
        <Mistake
          title="4. Tổng kiểu int"
          why={<p>999 ô × 10^9 vượt xa int.</p>}
          wrong={'vector<vector<int>> dp(m, vector<int>(n));'}
          right={'vector<vector<long long>> dp(m, vector<long long>(n));'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Di chuyển trên lưới theo hướng không quay lại (chỉ phải/xuống): quy hoạch động theo ô, thứ tự hàng rồi cột.</li>
            <li>Đi được cả bốn hướng thì có chu trình: không còn là quy hoạch động, phải dùng đồ thị (Dijkstra, BFS).</li>
            <li>Cần in cách làm: giữ cả bảng, truy vết từ ô cuối.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm đường đi tránh vật cản',
              level: 'dễ',
              statement: <p>Một số ô có đá, không đi vào được. Đếm số đường từ (1, 1) tới (m, n), mod 10^9 + 7.</p>,
              hints: [<>Thay max bằng tổng; ô đá có giá trị 0.</>],
              solution: <p>cnt[i][j] = cnt[i−1][j] + cnt[i][j−1] nếu ô trống. O(m·n).</p>,
            },
            {
              title: 'Hai robot',
              level: 'khó',
              statement: <p>Hai robot cùng đi từ (1, 1) tới (m, n). Ô nào được đi qua (bởi một hay cả hai) chỉ tính một lần. Tổng lớn nhất?</p>,
              hints: [<>Cho hai robot đi đồng thời; sau k bước cả hai ở trên đường chéo i + j = k.</>],
              solution: <p>dp[k][i1][i2], 4 cách chuyển. O((m + n)·m²).</p>,
            },
            {
              title: 'Chỉ cần tổng, ít bộ nhớ',
              level: 'dễ',
              statement: <p>m, n ≤ 5000, chỉ in tổng. Bộ nhớ 64 MB.</p>,
              hints: [<>dp[i][j] chỉ cần hàng i − 1 và chính hàng i.</>],
              solution: <p>Dùng một mảng dp[j], cập nhật dp[j] = a[i][j] + max(dp[j], dp[j−1]) theo j tăng. O(n) bộ nhớ.</p>,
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
