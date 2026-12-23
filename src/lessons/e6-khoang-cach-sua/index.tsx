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
        <Problem name="Sửa xâu" file={meta.problemFile}>
          <p>
            Biến xâu s thành xâu t bằng ba loại phép: <b>chèn</b> một ký tự, <b>xóa</b> một ký tự, <b>thay</b> một ký tự bằng ký tự khác. Cần ít nhất bao nhiêu phép? (Đây là khoảng cách
            Levenshtein, dùng trong gợi ý sửa chính tả.)
          </p>
          <p>
            <b>Ràng buộc:</b> mỗi xâu dài từ 1 đến 2000, chỉ gồm chữ cái và chữ số.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Gọi dp[i][j] là số phép ít nhất biến i ký tự đầu của s thành j ký tự đầu của t. Xét ký tự cuối của hai tiền tố:
          </p>
          <ul>
            <li>
              <b>Giống nhau</b>: để nguyên nó, <M>{'dp[i][j] = dp[i-1][j-1]'}</M>.
            </li>
            <li>
              <b>Khác nhau</b>: phép cuối cùng là một trong ba: xóa s[i] (còn lại dp[i−1][j]), chèn t[j] (còn lại dp[i][j−1]), thay s[i] thành t[j] (còn lại dp[i−1][j−1]). Lấy ít nhất rồi cộng 1.
            </li>
          </ul>
          <p>Biên: dp[i][0] = i (xóa hết), dp[0][j] = j (chèn hết). Đáp án dp[n][m].</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Mũi tên chỉ ô cho giá trị nhỏ nhất. Bước cuối truy vết một dãy phép sửa tối ưu và liệt kê chúng dưới bảng.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'cat\ncut'} anchors={['giong', 'sua']} cols={['ô', 'dp']} caption="cat → cut" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Xét một dãy phép sửa tối ưu, sắp theo vị trí từ trái sang phải. Ký tự cuối của s hoặc bị xóa, hoặc trở thành ký tự cuối của t (giữ hoặc thay), hoặc ký tự cuối của t được chèn mới. Mỗi
            trường hợp để lại đúng một bài toán con nhỏ hơn, và phần đó cũng phải tối ưu. Khi hai ký tự cuối giống nhau, giữ nguyên chúng không bao giờ tệ hơn (một chút lập luận đổi chỗ), nên chỉ
            cần ô chéo.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>O(n·m) thời gian và bộ nhớ. Chỉ cần đáp án thì giữ hai hàng: O(m) bộ nhớ.</p>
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
            <code>min({'{'}a, b, c{'}'})</code> của C++ (danh sách khởi tạo) lấy min ba số trong một lần gọi. Thiếu cặp ngoặc nhọn thì phải viết min(a, min(b, c)).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên khởi tạo biên"
          why={<p>Để biên bằng 0 thì "biến 'abc' thành ''" tốn 0 phép: sai.</p>}
          wrong={'vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));'}
          right={'for (int i = 0; i <= n; i++) dp[i][0] = i;\nfor (int j = 0; j <= m; j++) dp[0][j] = j;'}
        />
        <Mistake
          title="2. Giống nhau mà vẫn +1"
          why={<p>Ký tự giống thì không cần phép nào.</p>}
          wrong={'if (s[i-1] == t[j-1]) dp[i][j] = dp[i-1][j-1] + 1;'}
          right={'if (s[i-1] == t[j-1]) dp[i][j] = dp[i-1][j-1];'}
        />
        <Mistake
          title="3. Thiếu phép thay"
          why={<p>Chỉ có chèn, xóa thì "cat" → "cut" tốn 2 thay vì 1.</p>}
          wrong={'dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1]);'}
          right={'dp[i][j] = 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});'}
        />
        <Mistake
          title="4. Nhầm vai trò xóa/chèn khi truy vết"
          why={<p>Đi lên (i giảm) là xóa ký tự của s; đi trái (j giảm) là chèn ký tự của t. Đổi nhầm sẽ in sai phép.</p>}
          wrong={'if (dp[i][j] == dp[i-1][j] + 1) cout << "chèn";'}
          right={'if (dp[i][j] == dp[i-1][j] + 1) cout << "xóa " << s[i-1];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Biến xâu này thành xâu kia với ít thao tác nhất": dp hai chiều trên hai tiền tố, giống LCS.</li>
            <li>Chi phí các phép khác nhau: thay 1 bằng chi phí tương ứng trong công thức.</li>
            <li>Chỉ cần biết khoảng cách ≤ k nhỏ: chỉ tính dải |i − j| ≤ k, O((n + m)·k).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chi phí khác nhau',
              level: 'dễ',
              statement: <p>Chèn tốn a, xóa tốn b, thay tốn c. Chi phí ít nhất?</p>,
              hints: [<>Biên: dp[i][0] = i·b, dp[0][j] = j·a.</>],
              solution: <p>dp[i][j] = min(dp[i−1][j] + b, dp[i][j−1] + a, dp[i−1][j−1] + (giống ? 0 : c)).</p>,
            },
            {
              title: 'In các phép',
              level: 'trung bình',
              statement: <p>In một dãy phép sửa tối ưu.</p>,
              hints: [<>Truy vết từ (n, m), ở mỗi ô kiểm tra ô nào cho ra đúng giá trị.</>],
              solution: <p>Như bước cuối của mô phỏng; đảo ngược danh sách phép trước khi in.</p>,
            },
            {
              title: 'Gần đúng',
              level: 'khó',
              statement: <p>n, m ≤ 10^5 nhưng chỉ cần trả lời khoảng cách có ≤ 50 không.</p>,
              hints: [<>Nếu |i − j| &gt; 50 thì dp[i][j] &gt; 50 chắc chắn.</>],
              solution: <p>Chỉ tính các ô trong dải |i − j| ≤ 50, coi ngoài dải là vô cực. O(n·100).</p>,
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
