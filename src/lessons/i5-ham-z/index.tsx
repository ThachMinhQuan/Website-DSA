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
        <Problem name="Lặp lại" file={meta.problemFile}>
          <p>
            Cho xâu s dài n. Với mỗi vị trí i, gọi z[i] là độ dài đoạn dài nhất bắt đầu tại i mà trùng với phần đầu của s (quy ước z[0] = n). In mảng z, rồi in tổng z[1] + z[2] + … + z[n−1]: đó cũng là tổng số
            lần các tiền tố của s xuất hiện lại ở một vị trí khác 0.
          </p>
          <p>
            <b>Dữ liệu vào:</b> một dòng chứa s (chữ thường). <b>Kết quả ra:</b> dòng 1 là z[0..n−1]; dòng 2 là tổng.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>So trực tiếp từng i mất O(n) mỗi vị trí, O(n²) tất cả (xâu toàn chữ a). Hàm Z tận dụng những gì đã so:</p>
          <ul>
            <li>
              <b>Hộp [l, r):</b> trong các đoạn khớp đã tìm được (s[l..r−1] trùng s[0..r−l−1]), giữ đoạn có r lớn nhất.
            </li>
            <li>
              <b>Chép:</b> với i &lt; r, đoạn s[i..r−1] là bản sao của s[i−l..r−l−1], mà z[i−l] đã tính. Nên z[i] ≥ min(r − i, z[i−l]) mà không cần so ký tự nào.
            </li>
            <li>
              <b>So thêm:</b> chỉ so các ký tự từ r trở đi. Khớp đến đâu thì r dời đến đó.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['dung-lai', 'mo-rong', 'hop']} cols={['i', 'z[i − l]', 'z[i]', 'so thêm', 'l', 'r']} caption="Ví dụ 1: i = 5 chép z[1] = 1 từ hộp [4, 7)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến: s[l..r−1] = s[0..r−l−1]. Với l &lt; i &lt; r, đoạn s[i..r−1] = s[i−l..r−l−1]. Nếu z[i−l] &lt; r − i thì sự khác nhau ở vị trí z[i−l] của bản gốc nằm trong hộp, được chép y nguyên: z[i] =
            z[i−l] chính xác. Nếu z[i−l] ≥ r − i thì ít nhất r − i ký tự đầu khớp, phần sau r phải so. Trong cả hai trường hợp, vòng while bắt đầu từ một độ dài đã chắc chắn khớp, nên kết quả bằng cách so từ
            đầu.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi lần so khớp thành công trong vòng while so một ký tự ở vị trí ≥ r, và ngay sau đó r được dời qua vị trí đó. r chỉ tăng và ≤ n, nên tổng số lần khớp ≤ n. Mỗi i có thêm tối đa một lần so thất bại.
            Tổng O(n) thời gian, O(n) bộ nhớ.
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Hàm Z và hàm tiền tố π (I4) giải được cùng một nhóm bài và đổi qua lại được trong O(n). Z dễ hình dung hơn khi đề hỏi về "khớp với phần đầu xâu tại vị trí i"; π tự nhiên hơn khi xử lý luồng ký tự
            đến dần.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chép z[i − l] mà không cắt ở r"
          why={<p>Phần ngoài hộp chưa được so, z[i − l] có thể lớn hơn r − i: kết quả quá lớn.</p>}
          wrong={'if (i < r) z[i] = z[i - l];'}
          right={'if (i < r) z[i] = min(r - i, z[i - l]);'}
        />
        <Mistake
          title="2. Hộp đóng [l, r] lẫn với nửa mở"
          why={<p>Code dùng r là vị trí sau cuối thì điều kiện là i &lt; r và độ dài r − i. Trộn với cách viết r là vị trí cuối sẽ lệch 1.</p>}
          wrong={'if (i <= r) z[i] = min(r - i, z[i - l]);  // r là sau cuối'}
          right={'if (i < r) z[i] = min(r - i, z[i - l]);   // hộp [l, r)'}
        />
        <Mistake
          title="3. Quên kiểm tra hết xâu trong while"
          why={<p>Xâu toàn chữ a: so s[i + z[i]] khi i + z[i] = n là đọc ngoài xâu.</p>}
          wrong={'while (s[z[i]] == s[i + z[i]]) z[i]++;'}
          right={'while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;'}
        />
        <Mistake
          title="4. Tổng z bằng int"
          why={<p>Xâu toàn chữ a dài 2·10^5: tổng là n(n−1)/2 ≈ 2·10^10, vượt int.</p>}
          wrong={'int total = 0;'}
          right={'long long total = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Câu hỏi về "đoạn bắt đầu tại i khớp với phần đầu xâu dài bao nhiêu": chính là z[i].</li>
            <li>Tìm mẫu: z của P + '#' + T. So sánh hậu tố với xâu khác: z của xâu đảo ngược.</li>
            <li>Chu kỳ: xâu có chu kỳ d khi i = d thoả i + z[i] = n.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chu kỳ ngắn nhất bằng Z',
              level: 'dễ',
              statement: <p>Tìm d nhỏ nhất sao cho s[i] = s[i + d] với mọi i hợp lệ.</p>,
              hints: [<>d là chu kỳ khi và chỉ khi d + z[d] = n.</>],
              solution: <p>Duyệt d = 1..n−1, lấy d đầu tiên thoả d + z[d] = n; không có thì d = n.</p>,
            },
            {
              title: 'Xâu con khác nhau',
              level: 'khó',
              statement: <p>Đếm số xâu con khác nhau của s với n ≤ 5000.</p>,
              hints: [<>Thêm từng ký tự vào cuối; xâu con mới là các hậu tố của xâu hiện tại chưa xuất hiện trước đó.</>, <>Tính z của xâu hiện tại đảo ngược.</>],
              solution: <p>Khi thêm c, số xâu con mới = độ dài − max z của xâu đảo ngược (bỏ z[0]). Mỗi bước O(n): tổng O(n²).</p>,
            },
            {
              title: 'Tiền tố, giữa và hậu tố',
              level: 'khó',
              statement: <p>Tìm xâu dài nhất vừa là tiền tố, vừa là hậu tố, vừa xuất hiện ở một chỗ không phải đầu hay cuối của s.</p>,
              hints: [<>Hậu tố trùng tiền tố dài L khi i = n − L có z[i] = L.</>, <>Xuất hiện ở giữa: có j với 0 &lt; j &lt; n − L và z[j] ≥ L.</>],
              solution: <p>Gọi M = max z[j] với 1 ≤ j ≤ n − 2 (không tính đuôi). Duyệt L giảm dần trong các L có z[n−L] = L, lấy L đầu tiên mà L ≤ M. O(n).</p>,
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
