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
        <Problem name="Dãy con chung" file={meta.problemFile}>
          <p>
            Cho hai xâu s và t. Một <b>dãy con</b> của xâu là xâu nhận được khi xóa đi một số ký tự (giữ nguyên thứ tự các ký tự còn lại). Tìm độ dài dãy con chung dài nhất của s và t, rồi in một
            dãy con chung có độ dài đó (in dòng trống nếu độ dài bằng 0). Nhiều đáp án thì in cái nào cũng được.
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
            Gọi dp[i][j] là độ dài LCS của i ký tự đầu của s và j ký tự đầu của t. Nhìn vào hai ký tự cuối s[i] và t[j]:
          </p>
          <ul>
            <li>
              <b>Giống nhau</b>: dùng ký tự đó làm phần tử cuối của dãy chung: <M>{'dp[i][j] = dp[i-1][j-1] + 1'}</M>.
            </li>
            <li>
              <b>Khác nhau</b>: ít nhất một trong hai ký tự không nằm trong dãy chung. Bỏ s[i] hoặc bỏ t[j]: <M>{'dp[i][j] = \\max(dp[i-1][j],\\ dp[i][j-1])'}</M>.
            </li>
          </ul>
          <p>Hàng 0, cột 0 (một xâu rỗng) bằng 0. Đáp án là dp[n][m]. Truy vết từ góc dưới phải giống bài lưới E2, chỉ khác là ô khớp đi chéo và lấy ký tự.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Hàng là các ký tự của s, cột là các ký tự của t. Mũi tên chỉ ô nguồn của ô đang tính; ở cuối, các mũi tên đậm là đường truy vết, ô ★ là ký tự được lấy.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'ABCB\nBDCAB'} anchors={['khop', 'khong-khop']} cols={['ô', 'dp']} caption="ABCB và BDCAB" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Trường hợp khớp.</b> Xét một LCS Z của hai tiền tố. Nếu Z không dùng ký tự chung cuối c = s[i] = t[j], ta luôn có thể sửa Z để dùng nó: bỏ phần tử cuối của Z (nếu cần) và thêm c, độ
            dài không giảm. Vậy có LCS kết thúc bằng c, phần trước nó là dãy con chung của s[1..i−1] và t[1..j−1].
          </p>
          <p>
            <b>Trường hợp không khớp.</b> Z không thể kết thúc bằng cả s[i] lẫn t[j] (chúng khác nhau), nên Z là dãy con chung của (s[1..i−1], t) hoặc của (s, t[1..j−1]).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>(n + 1)(m + 1) ô, mỗi ô O(1): O(n·m) thời gian và bộ nhớ. Với 2000 × 2000 là 4·10^6 ô. Vét cạn mọi dãy con của s là 2^n.</p>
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
            Bảng đánh chỉ số từ 1 (dp[i][j] ứng với s[i − 1], t[j − 1] trong code) để hàng 0, cột 0 làm trường hợp cơ sở, không phải viết if riêng cho biên.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lệch chỉ số giữa bảng và xâu"
          why={<p>dp[i][j] nói về i ký tự đầu, ký tự cuối là s[i − 1]. So s[i] với t[j] là lệch một vị trí và đọc ngoài xâu.</p>}
          wrong={'if (s[i] == t[j]) dp[i][j] = dp[i - 1][j - 1] + 1;'}
          right={'if (s[i - 1] == t[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;'}
        />
        <Mistake
          title="2. Khớp thì vẫn lấy max ba ô"
          why={<p>Không sai kết quả nhưng che mất ý nghĩa; tệ hơn là khớp mà quên +1.</p>}
          wrong={'dp[i][j] = max({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});'}
          right={'if (khớp) dp[i][j] = dp[i-1][j-1] + 1;\nelse dp[i][j] = max(dp[i-1][j], dp[i][j-1]);'}
        />
        <Mistake
          title="3. Nhầm với xâu con chung (liên tiếp)"
          why={<p>Xâu con chung dài nhất (liên tiếp) có công thức khác: không khớp thì dp = 0, đáp án là max toàn bảng.</p>}
          wrong={'// dùng LCS cho bài "xâu con liên tiếp"'}
          right={'if (khớp) dp[i][j] = dp[i-1][j-1] + 1; else dp[i][j] = 0;'}
        />
        <Mistake
          title="4. Truy vết khi đã tối ưu bộ nhớ hai hàng"
          why={<p>Chỉ giữ hai hàng thì mất thông tin để đi ngược. Muốn in xâu phải giữ cả bảng.</p>}
          wrong={'vector<int> prev(m + 1), cur(m + 1);  // rồi truy vết'}
          right={'vector<vector<int>> dp(n + 1, vector<int>(m + 1));'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Hai dãy, tìm phần chung giữ thứ tự: LCS, dp hai chiều theo hai tiền tố.</li>
            <li>So sánh văn bản (diff), so trình tự ADN là ứng dụng thực tế.</li>
            <li>Nếu một dãy là hoán vị không lặp, LCS quy về LIS O(n log n) (E4).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Xâu con chung liên tiếp',
              level: 'dễ',
              statement: <p>Tìm độ dài đoạn liên tiếp dài nhất xuất hiện trong cả s và t.</p>,
              hints: [<>Khớp thì dp = chéo + 1, không khớp thì 0.</>],
              solution: <p>Đáp án là max của bảng. O(n·m).</p>,
            },
            {
              title: 'Siêu xâu chung ngắn nhất',
              level: 'trung bình',
              statement: <p>Xâu ngắn nhất nhận cả s và t làm dãy con dài bao nhiêu?</p>,
              hints: [<>Các ký tự chung chỉ cần viết một lần.</>],
              solution: <p>n + m − LCS(s, t).</p>,
            },
            {
              title: 'Xóa ít nhất để thành palindrome',
              level: 'trung bình',
              statement: <p>Xóa ít ký tự nhất của s để được xâu đối xứng.</p>,
              hints: [<>Dãy con đối xứng dài nhất = LCS(s, đảo ngược s).</>],
              solution: <p>n − LCS(s, reverse(s)). O(n²). Xem thêm E11.</p>,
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
