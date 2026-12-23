import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Đổi cơ số" file={meta.problemFile}>
          <p>
            Có <M>{'q'}</M> yêu cầu. Mỗi yêu cầu cho một số <M>{'s'}</M> viết ở cơ số <M>{'b_1'}</M>, hãy viết lại số đó ở cơ số <M>{'b_2'}</M>. Chữ số lớn hơn 9 viết bằng chữ in
            hoa: A = 10, B = 11, …, Z = 35.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'q'}</M>; mỗi dòng tiếp theo gồm <M>{'s, b_1, b_2'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng, mỗi dòng là số đã đổi, không có chữ số 0 thừa ở đầu.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le q \\le 10^5'}</M>; <M>{'2 \\le b_1, b_2 \\le 36'}</M>; giá trị của <M>{'s'}</M> từ 0 đến <M>{'10^{18}'}</M>, <M>{'s'}</M> không có chữ số 0
            thừa ở đầu.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>
            Ví dụ 2: ZZ ở cơ số 36 là <M>{'35 \\cdot 36 + 35 = 1295'}</M>, và <M>{'1295 = 2 \\cdot 8^3 + 4 \\cdot 8^2 + 1 \\cdot 8 + 7'}</M>.
          </p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Một số viết ở cơ số <M>{'b'}</M> là tổng các chữ số nhân với lũy thừa của <M>{'b'}</M>:
          </p>
          <MB>{'\\overline{d_{k-1} \\dots d_1 d_0}_{(b)} = d_{k-1} b^{k-1} + \\dots + d_1 b + d_0'}</MB>
          <p>
            Đổi trực tiếp từ <M>{'b_1'}</M> sang <M>{'b_2'}</M> rất rối. Cách gọn là đi qua giá trị: đọc <M>{'s'}</M> thành một số nguyên <M>{'x'}</M> trong máy, rồi viết <M>{'x'}</M>{' '}
            ở cơ số <M>{'b_2'}</M>. Máy tính giữ <M>{'x'}</M> ở dạng nhị phân, nhưng ta không cần quan tâm.
          </p>
          <p>
            <b>Đọc vào.</b> Cách ngây thơ tính từng lũy thừa <M>{'b^i'}</M> rồi cộng. Gọn hơn là sơ đồ Horner: đọc từ trái sang phải, mỗi lần gặp chữ số <M>{'d'}</M> thì{' '}
            <M>{'x \\leftarrow x \\cdot b + d'}</M>. Đây chính là cách ta đọc số thập phân "2024": 2, rồi 20, rồi 202, rồi 2024.
          </p>
          <p>
            <b>Viết ra.</b> Chữ số hàng đơn vị của <M>{'x'}</M> ở cơ số <M>{'b'}</M> là <M>{'x \\bmod b'}</M>. Chia nguyên <M>{'x'}</M> cho <M>{'b'}</M> thì bỏ được hàng đơn vị đó và
            các hàng còn lại dịch xuống. Lặp đến khi <M>{'x = 0'}</M>. Các chữ số ra theo thứ tự từ hàng thấp lên, nên cuối cùng phải đảo ngược.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Bên trái là pha đọc (Horner), bên phải là bảng chia liên tiếp. Dưới mỗi chữ số là trọng số của nó. Bật "Đoán trước" để tự tính giá trị mới của x hoặc chữ số tiếp theo trước khi
          xem.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Đổi 13 từ cơ số 10 sang cơ số 2. Pha 1 cho x = 13; pha 2:</p>
        <HandTrace def={sim} input="13 10 2" anchors={['d-lay-du', 'd-chia']} cols={['x', 'res']} caption="Mỗi cặp dòng: lấy dư rồi chia" />
        <p className="prose-ctq">Các số dư lần lượt là 1, 0, 1, 1. Đảo ngược được 1101: đúng vì 8 + 4 + 1 = 13.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Horner.</b> Gọi <M>{'x_i'}</M> là giá trị sau khi đọc <M>{'i'}</M> chữ số đầu. Bất biến: <M>{'x_i'}</M> bằng giá trị của số tạo bởi <M>{'i'}</M> chữ số đầu. Thêm chữ số{' '}
            <M>{'d'}</M> vào bên phải một số nghĩa là mọi chữ số cũ lên một hàng (nhân <M>{'b'}</M>) và <M>{'d'}</M> đứng ở hàng đơn vị: <M>{'x_{i+1} = x_i \\cdot b + d'}</M>.
          </p>
          <p>
            <b>Chia lấy dư.</b> Nếu <M>{'x = \\overline{d_{k-1} \\dots d_0}_{(b)}'}</M> thì
          </p>
          <MB>{'x = b \\cdot \\overline{d_{k-1} \\dots d_1}_{(b)} + d_0, \\quad 0 \\le d_0 < b'}</MB>
          <p>
            Theo định nghĩa phép chia có dư, <M>{'d_0 = x \\bmod b'}</M> và <M>{'\\overline{d_{k-1} \\dots d_1} = \\lfloor x / b \\rfloor'}</M>. Lặp lại trên thương thì lấy được{' '}
            <M>{'d_1, d_2, \\dots'}</M>. Vòng lặp dừng vì <M>{'x'}</M> giảm ít nhất một nửa mỗi lần (vì <M>{'b \\ge 2'}</M>).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Pha đọc chạy một lần cho mỗi chữ số của <M>{'s'}</M>, pha viết chạy một lần cho mỗi chữ số của kết quả. Một số <M>{'x'}</M> có <M>{'\\lfloor \\log_b x \\rfloor + 1'}</M> chữ
            số ở cơ số <M>{'b'}</M>, nên mỗi yêu cầu tốn <M>{'O(\\log x)'}</M>: với <M>{'x \\le 10^{18}'}</M> và cơ số 2 là khoảng 60 bước. Cả bài <M>{'O(q \\log x)'}</M>.
          </p>
          <ul>
            <li>C++: 10^5 yêu cầu, mỗi yêu cầu khoảng 100 phép tính: rất nhanh.</li>
            <li>
              Python: 10^5 yêu cầu đổi sang cơ số 2 là khoảng 6 triệu lượt lặp, mất gần 1 giây (xem số đo). Nên gom kết quả vào danh sách rồi in một lần thay vì gọi print cho từng dòng.
            </li>
          </ul>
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
            Python có sẵn <code>int(s, b)</code> để đọc số ở cơ số <M>{'b'}</M>, và <code>bin</code>, <code>oct</code>, <code>hex</code> cho cơ số 2, 8, 16. C++ có{' '}
            <code>stoll(s, nullptr, b)</code> để đọc. Không có hàm chuẩn để viết ra cơ số tùy ý, nên hàm <code>fromDecimal</code> vẫn cần tự viết.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên đảo ngược"
          why={<p>Chữ số lấy ra đầu tiên là hàng đơn vị. In theo thứ tự lấy được sẽ ra số viết ngược: 13 thành "1011" thay vì "1101".</p>}
          wrong={'while (x > 0) { res += digitChar(x % b); x /= b; }\nreturn res;'}
          right={'while (x > 0) { res += digitChar(x % b); x /= b; }\nreverse(res.begin(), res.end());\nreturn res;'}
        />
        <Mistake
          title="2. Bỏ quên trường hợp x = 0"
          why={<p>Vòng while không chạy, hàm trả về xâu rỗng. Đề yêu cầu in "0".</p>}
          wrong={'string res;\nwhile (x > 0) { ... }'}
          right={'if (x == 0) return "0";\nstring res;\nwhile (x > 0) { ... }'}
        />
        <Mistake
          title="3. Đổi chữ cái sai"
          why={<p>'A' - '0' bằng 17, không phải 10. Chữ số từ A trở đi phải tính riêng.</p>}
          wrong={'int d = c - \'0\';'}
          right={'int d = (c <= \'9\') ? c - \'0\' : c - \'A\' + 10;'}
        />
        <Mistake
          title="4. Dùng int cho giá trị tới 10^18"
          why={<p>Giá trị vượt giới hạn int ngay khi có hơn 10 chữ số thập phân.</p>}
          wrong={'int x = 0;\nfor (char c : s) x = x * b + digitValue(c);'}
          right={'long long x = 0;\nfor (char c : s) x = x * b + digitValue(c);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề nói rõ "cơ số", "hệ nhị phân", "hệ thập lục phân".</li>
            <li>Đề hỏi về các chữ số của một số: tổng chữ số, chữ số cuối, số chữ số. Dùng ngay vòng lặp "lấy dư, chia" với b = 10.</li>
            <li>Đề có các trạng thái gồm nhiều phần, mỗi phần nhận ít giá trị: có thể mã hóa thành một số ở cơ số phù hợp (cơ số 2 là mặt nạ bit, bài A12, E15).</li>
            <li>Đếm số có tính chất về chữ số trong một đoạn lớn tới 10^18: quy hoạch động chữ số (bài E17) dựa trên việc tách số thành các chữ số.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tổng chữ số ở cơ số b',
              level: 'dễ',
              statement: <p>Cho x ≤ 10^18 và b (2 ≤ b ≤ 36). Tính tổng các chữ số của x khi viết ở cơ số b.</p>,
              hints: [<>Không cần tạo xâu: chỉ cộng các số dư.</>],
              solution: <p>while (x &gt; 0) {'{'} sum += x % b; x /= b; {'}'}. O(log x).</p>,
            },
            {
              title: 'Số đối xứng ở hai cơ số',
              level: 'trung bình',
              statement: <p>Đếm các số x ≤ 10^6 sao cho x viết ở cơ số 10 và cơ số 2 đều đối xứng (đọc xuôi ngược như nhau).</p>,
              hints: [<>Viết hàm kiểm tra đối xứng cho dãy chữ số lấy được từ vòng lặp chia.</>, <>Dãy chữ số chưa đảo ngược vẫn dùng được để kiểm tra đối xứng.</>],
              solution: <p>Với mỗi x, lấy dãy chữ số ở cơ số 10 và cơ số 2, so dãy với bản đảo của nó. Tổng O(10^6 · log x).</p>,
            },
            {
              title: 'Cơ số âm',
              level: 'khó',
              statement: <p>Viết số nguyên x (có thể âm, |x| ≤ 10^9) ở cơ số −2, chỉ dùng chữ số 0 và 1. Ví dụ 2 = 110 vì 4 − 2 + 0 = 2.</p>,
              hints: [
                <>Vẫn lấy dư rồi chia, nhưng dư phải nằm trong {'{'}0, 1{'}'}. Phép % trong C++ có thể ra −1 khi x âm.</>,
                <>Nếu dư bằng −1 thì cộng thêm 2 vào dư và tăng thương thêm 1.</>,
              ],
              solution: (
                <p>
                  Lặp khi x ≠ 0: r = x % (−2), x = x / (−2); nếu r &lt; 0 thì r += 2, x += 1. Ghi r, cuối cùng đảo ngược. Đúng vì x = (−2)·q + r vẫn được giữ sau khi chỉnh.
                </p>
              ),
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
