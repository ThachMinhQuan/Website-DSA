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
        <Problem name="Vòng hạt" file={meta.problemFile}>
          <p>
            Một vòng tròn có n hạt, mỗi hạt khắc một chữ cái; đọc theo chiều kim đồng hồ từ hạt 1 được xâu s. Cắt vòng ở trước một hạt rồi duỗi thẳng, đọc từ hạt đó. Hãy chọn chỗ cắt sao cho xâu đọc được nhỏ
            nhất theo thứ tự từ điển; nếu nhiều chỗ cắt cho cùng xâu nhỏ nhất, chọn hạt có số thứ tự nhỏ nhất.
          </p>
          <p>
            <b>Dữ liệu vào:</b> một dòng chứa s (chữ thường). <b>Kết quả ra:</b> dòng 1 là số thứ tự hạt bắt đầu; dòng 2 là xâu đọc được.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Giữ hai ứng viên i, j (hai chỗ cắt chưa bị loại), đọc song song từ i và từ j, so ký tự thứ k:</p>
          <ul>
            <li>
              <b>Bằng nhau:</b> tăng k.
            </li>
            <li>
              <b>Khác nhau,</b> giả sử bên i lớn hơn: đọc từ i thua đọc từ j. Hơn thế, đọc từ i + 1 cũng thua đọc từ j + 1, …, đọc từ i + k thua đọc từ j + k (cùng phần đầu, cùng cặp lệch). Loại cả k + 1 vị
              trí: i nhảy tới i + k + 1, đặt lại k = 0.
            </li>
            <li>
              <b>Dừng</b> khi một ứng viên vượt n (mọi chỗ cắt của nó đã bị loại), hoặc k = n (hai cách cắt cho cùng xâu). Ứng viên còn lại, nhỏ hơn, là đáp án.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['bang', 'loai']} cols={['i', 'j', 'k', 'loại']} caption="Ví dụ 2: i, j là số thứ tự hạt (từ 1)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi R(x) là xâu đọc từ hạt x. Nếu R(i) và R(j) khớp k ký tự đầu và lệch ở ký tự k + 1 với bên i lớn hơn, thì với 0 ≤ d ≤ k, R(i + d) và R(j + d) khớp k − d ký tự đầu rồi lệch đúng ở cặp đó, nên
            R(i + d) &gt; R(j + d). Không vị trí nào trong i..i+k có thể là đáp án. Mọi vị trí bị bỏ qua đều đã được chứng minh thua, nên đáp án luôn là i hoặc j hoặc nằm phía trước chúng chưa bị loại; khi một
            bên vượt n, bên kia là vị trí duy nhất còn lại.
          </p>
          <p>Khi k = n, R(i) = R(j) và xâu có chu kỳ |i − j|; mọi vị trí còn lại phía sau lặp lại các xâu đã gặp, nên min(i, j) là vị trí nhỏ nhất cho xâu nhỏ nhất.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi vòng lặp hoặc tăng k, hoặc tăng i hay j thêm k + 1. Tổng lượng tăng của i và j ≤ 2n, nên tổng số vòng ≤ 3n: O(n). Bộ nhớ O(n) cho xâu (bản Python nhân đôi xâu để khỏi lấy dư).</p>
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
            Cách khác: thuật toán Booth (dựa trên hàm tiền tố của s + s) hoặc phân tích Lyndon (Duval). Cả hai đều O(n); cách hai ứng viên ở đây ngắn nhất và dễ chứng minh nhất.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ nhảy một bước"
          why={<p>Vẫn đúng nhưng mất tính O(n): xâu gần toàn chữ a sẽ chạy O(n²).</p>}
          wrong={'if (a > b) i = i + 1; else j = j + 1;'}
          right={'if (a > b) i = i + k + 1; else j = j + k + 1;'}
        />
        <Mistake
          title="2. Quên xử lý i = j"
          why={<p>Hai ứng viên trùng nhau thì so với chính mình mãi, k chạy tới n rồi dừng sai.</p>}
          wrong={'if (a > b) i += k + 1; else j += k + 1;\nk = 0;'}
          right={'if (a > b) i += k + 1; else j += k + 1;\nif (i == j) j++;\nk = 0;'}
        />
        <Mistake
          title="3. Không lấy dư khi đọc vòng"
          why={<p>i + k có thể ≥ n: phải quay về đầu xâu (dùng % n hoặc xâu nhân đôi s + s).</p>}
          wrong={'char a = s[i + k], b = s[j + k];'}
          right={'char a = s[(i + k) % n], b = s[(j + k) % n];'}
        />
        <Mistake
          title="4. In max(i, j) hoặc i"
          why={<p>Khi vòng dừng, bên vượt n là bên đã bị loại hết; đáp án là bên nhỏ hơn.</p>}
          wrong={'int start = i;'}
          right={'int start = min(i, j);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đối tượng là vòng tròn, cần một cách viết "chuẩn" duy nhất: dùng xoay vòng nhỏ nhất làm dạng chuẩn.</li>
            <li>Kiểm tra hai vòng có giống nhau sau khi xoay không: so dạng chuẩn của hai vòng.</li>
            <li>Đếm số vòng khác nhau trong danh sách: đưa mỗi vòng về dạng chuẩn rồi đếm xâu khác nhau.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Hai vòng cùng loại',
              level: 'dễ',
              statement: <p>Hai vòng hạt cùng số hạt. Có xoay được vòng này thành vòng kia không?</p>,
              hints: [<>So dạng chuẩn.</>],
              solution: <p>Tính xoay nhỏ nhất của cả hai rồi so; hoặc tìm s₂ trong s₁ + s₁ bằng KMP.</p>,
            },
            {
              title: 'Xoay lớn nhất',
              level: 'dễ',
              statement: <p>Tìm chỗ cắt cho xâu lớn nhất.</p>,
              hints: [<>Đổi chiều phép so.</>],
              solution: <p>Bên có ký tự nhỏ hơn bị loại; phần còn lại giữ nguyên.</p>,
            },
            {
              title: 'Đếm vòng khác nhau',
              level: 'trung bình',
              statement: <p>Cho m vòng hạt (tổng số hạt ≤ 10^6). Có bao nhiêu loại vòng khác nhau, coi hai vòng là một loại nếu xoay được thành nhau?</p>,
              hints: [<>Dạng chuẩn rồi đưa vào set hoặc sắp xếp.</>],
              solution: <p>Mỗi vòng O(độ dài) để chuẩn hoá; sắp xếp các xâu chuẩn và đếm số xâu khác nhau.</p>,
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
