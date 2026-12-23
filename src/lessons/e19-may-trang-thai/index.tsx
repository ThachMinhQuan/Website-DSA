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
        <Problem name="Cổ phiếu có ngày nghỉ" file={meta.problemFile}>
          <p>
            Biết trước giá một cổ phiếu trong n ngày. Mỗi ngày được mua một cổ phiếu, bán cổ phiếu đang giữ, hoặc không làm gì; tại mọi lúc giữ nhiều nhất một cổ phiếu. Bán xong thì ngày hôm sau phải
            nghỉ, không được mua. Tính lãi lớn nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 0 ≤ giá ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Cuối mỗi ngày, người chơi ở đúng một trong ba trạng thái, và luật chơi chỉ là các cạnh chuyển giữa chúng:</p>
          <ul>
            <li>
              <b>giữ</b>: đang có cổ phiếu. Đến từ giữ (không làm gì) hoặc từ rảnh (mua, trừ giá).
            </li>
            <li>
              <b>vừa bán</b>: hôm nay bán. Đến từ giữ (cộng giá).
            </li>
            <li>
              <b>rảnh</b>: không giữ và được mua vào ngày mai. Đến từ rảnh hoặc từ vừa bán (hôm nay là ngày nghỉ).
            </li>
          </ul>
          <p>Mỗi trạng thái lưu lãi tốt nhất. Mỗi ngày tính lại cả ba từ giá trị hôm qua. Vẽ sơ đồ trước, công thức tự hiện ra từ các cạnh đi vào mỗi trạng thái.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Cạnh đậm là cạnh cho giá trị tốt nhất, cạnh gạch là cạnh còn lại được so sánh. Bước cuối truy vết một kế hoạch mua bán.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'4\n2 5 1 4'} anchors={['mua', 'ban', 'nghi']} cols={['ngày', 'giá', 'giữ', 'vừa bán', 'rảnh']} caption="Giá 2 5 1 4 (giá trị là của hôm trước khi cập nhật)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mọi chuỗi hành động hợp lệ ứng với một đường đi trên sơ đồ (mỗi ngày một cạnh), và ngược lại. Lãi của chuỗi là tổng nhãn các cạnh. Tương lai chỉ phụ thuộc vào trạng thái hiện tại, không
            phụ thuộc đã đi tới đó thế nào, nên mỗi trạng thái chỉ cần giữ lãi tốt nhất. Đây là QHĐ trên một đồ thị nhiều tầng: tầng là ngày, đỉnh là trạng thái.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>O(n) thời gian, O(1) bộ nhớ (chỉ giữ ba số của hôm qua).</p>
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
          <p>Ba giá trị mới phải tính từ ba giá trị cũ rồi mới gán. Gán ngay hold = ... rồi dùng hold mới để tính sold sẽ cho phép mua và bán trong cùng một ngày.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Gán đè trước khi dùng"
          why={<p>sold cần hold của hôm qua, không phải hold vừa cập nhật.</p>}
          wrong={'hold = max(hold, rest - p);\nsold = hold + p;'}
          right={'long long nh = max(hold, rest - p), ns = hold + p, nr = max(rest, sold);\nhold = nh; sold = ns; rest = nr;'}
        />
        <Mistake
          title="2. Khởi tạo hold = 0"
          why={<p>hold = 0 nghĩa là "đang giữ cổ phiếu mà không mất tiền mua", rồi bán được lãi ảo.</p>}
          wrong={'long long hold = 0, sold = 0, rest = 0;'}
          right={'long long hold = NEG, sold = NEG, rest = 0;'}
        />
        <Mistake
          title="3. Cho mua ngay sau khi bán"
          why={<p>Thêm cạnh vừa bán → giữ là bỏ qua luật nghỉ.</p>}
          wrong={'long long nh = max({hold, rest - p, sold - p});'}
          right={'long long nh = max(hold, rest - p);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Mỗi bước ở một trong vài "chế độ" và luật chuyển giữa các chế độ rõ ràng: vẽ sơ đồ trạng thái, mỗi đỉnh một biến QHĐ.</li>
            <li>Biến thể cổ phiếu: tối đa k giao dịch (thêm chiều số giao dịch), có phí (sửa nhãn cạnh), có ngày nghỉ (thêm trạng thái).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Có phí giao dịch',
              level: 'dễ',
              statement: <p>Không có ngày nghỉ, nhưng mỗi lần bán mất phí f.</p>,
              hints: [<>Hai trạng thái: giữ và không giữ.</>],
              solution: <p>giữ = max(giữ, không − giá); không = max(không, giữ + giá − f).</p>,
            },
            {
              title: 'Tối đa k lần mua',
              level: 'trung bình',
              statement: <p>Được mua tối đa k lần (k ≤ 100), không có ngày nghỉ.</p>,
              hints: [<>Trạng thái (số lần đã mua, đang giữ hay không).</>],
              solution: <p>giữ[j] = max(giữ[j], không[j − 1] − giá); không[j] = max(không[j], giữ[j] + giá). O(n·k).</p>,
            },
            {
              title: 'Xâu không chứa mẫu',
              level: 'khó',
              statement: <p>Đếm xâu độ dài n trên {'{'}a, b{'}'} không chứa "aba".</p>,
              hints: [<>Trạng thái là phần đuôi khớp được với tiền tố của "aba" (0, 1 hoặc 2 ký tự).</>],
              solution: <p>Dựng máy trạng thái 3 đỉnh (như KMP), mỗi bước thêm a hoặc b chuyển trạng thái; đếm đường đi n bước không chạm trạng thái 3.</p>,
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
