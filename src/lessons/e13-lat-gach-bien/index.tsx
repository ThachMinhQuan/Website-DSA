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
        <Problem name="Lát gạch" file={meta.problemFile}>
          <p>
            Bảng m × n gồm ô trống '.' và ô cấm '#'. Đếm số cách phủ kín mọi ô trống bằng các viên gạch 1 × 2 (đặt ngang hoặc dọc), không viên nào chồng lên nhau, đè lên ô cấm hay thò ra ngoài.
            In theo modulo 10<sup>9</sup> + 7.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ m ≤ 10, 1 ≤ n ≤ 300.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Xét các ô lần lượt theo cột: hết cột 1 (từ trên xuống) rồi tới cột 2... Khi đứng ở ô (r, c), phần đã quyết định chỉ ảnh hưởng tới tương lai qua <b>đường biên</b>: m ô chưa xét ngay sau
            nó, gồm ô cột c + 1 ở các hàng trên r và ô cột c ở các hàng từ r xuống. Mỗi ô biên chỉ cần một bit: đã bị gạch phủ hay chưa.
          </p>
          <p>dp[mask] = số cách đi tới ô hiện tại với đường biên mask. Tại ô (r, c), bit hàng r cho biết ô đang xét:</p>
          <ul>
            <li>đã bị phủ (từ một gạch ngang ở cột trước): bỏ qua, bit về 0;</li>
            <li>chưa bị phủ: đặt gạch ngang (bit r = 1, nói về ô bên phải) hoặc gạch dọc (bit r + 1 = 1).</li>
          </ul>
          <p>Mỗi ô chỉ dịch đường biên đi một bước, nên gọi là QHĐ đường biên (broken profile).</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Bảng bên trái vẽ đường biên của mask đang xét. Bảng bên phải là dp theo mọi đường biên: cột "dp" trước ô này, cột "mới" sau ô này.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'2 2\n..\n..'} anchors={['da-phu', 'ngang', 'doc']} cols={['ô', 'mask', 'số cách']} caption="Bảng 2 × 2" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mỗi cách lát được xây dựng đúng một lần: duyệt các ô theo thứ tự, ô trống chưa bị phủ đầu tiên phải là ô trên hoặc ô trái của viên gạch chứa nó, nên viên gạch đó chỉ có thể là ngang (sang
            phải) hoặc dọc (xuống dưới). Hai lựa chọn này cho hai cách lát khác nhau.
          </p>
          <p>
            Hai trạng thái có cùng đường biên có tương lai giống hệt nhau: các ô phía sau chỉ "nhìn thấy" ô nào trên biên đã bị phủ. Vì vậy cộng số cách của chúng lại là đúng.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            m·n ô, mỗi ô duyệt 2<sup>m</sup> đường biên: 10 · 300 · 1024 ≈ 3·10<sup>6</sup>. Bộ nhớ chỉ hai mảng 2<sup>m</sup>. Cách QHĐ "theo từng cột" (chuyển cả cột một lần) tốn 4<sup>m</sup> mỗi cột,
            chậm hơn nhiều.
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
          <p>Nên chọn m là cạnh ngắn hơn: nếu đề cho bảng 300 × 10, hãy xoay bảng (đổi hàng thành cột) trước khi chạy để mask chỉ có 10 bit.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đặt gạch dọc mà quên kiểm tra ô dưới"
          why={<p>Ô dưới có thể đã bị một gạch ngang từ cột trước phủ (bit r + 1 = 1).</p>}
          wrong={'if (r + 1 < m && g[r + 1][c] == \'.\') nd[mask | bit << 1] += v;'}
          right={'if (r + 1 < m && g[r + 1][c] == \'.\' && !(mask & bit << 1)) nd[mask | bit << 1] += v;'}
        />
        <Mistake
          title="2. Không xóa mảng mới mỗi ô"
          why={<p>nd còn số cũ từ ô trước nên số cách bị cộng dồn sai.</p>}
          wrong={'for (int r = 0; r < m; r++) {\n    for (mask ...) ...\n    swap(dp, nd);\n}'}
          right={'for (int r = 0; r < m; r++) {\n    fill(nd.begin(), nd.end(), 0);\n    for (mask ...) ...\n    swap(dp, nd);\n}'}
        />
        <Mistake
          title="3. Lấy tổng mọi biên ở cuối"
          why={<p>Biên khác 0 nghĩa là có gạch ngang ở cột cuối thò ra ngoài bảng.</p>}
          wrong={'long long ans = accumulate(dp.begin(), dp.end(), 0LL);'}
          right={'long long ans = dp[0];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Bảng có một chiều rất nhỏ (≤ 10 đến 12), đếm cách lát, tô màu, đặt quân không chạm nhau: QHĐ đường biên.</li>
            <li>Ràng buộc chỉ giữa các ô kề nhau: trạng thái chỉ cần nhớ hàng (hoặc đường biên) cuối.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Bảng 3 × n',
              level: 'dễ',
              statement: <p>Đếm số cách lát bảng 3 × n trống, n ≤ 10^5.</p>,
              hints: [<>m = 3 thì chỉ có 8 đường biên.</>],
              solution: <p>Chạy đúng thuật toán trên, O(3n·8). Với n lẻ đáp án 0.</p>,
            },
            {
              title: 'Đặt quân không kề nhau',
              level: 'trung bình',
              statement: <p>Đếm số cách chọn một tập ô trống (m ≤ 10) sao cho không có hai ô kề cạnh cùng được chọn.</p>,
              hints: [<>Biên lưu ô nào trong m ô gần nhất được chọn.</>],
              solution: <p>Duyệt theo ô, bit r cho ô ngay trái, bit r − 1 (đã cập nhật) cho ô ngay trên. Chọn ô khi cả hai bit bằng 0.</p>,
            },
            {
              title: 'Gạch hình chữ L',
              level: 'khó',
              statement: <p>Thêm viên gạch hình chữ L ba ô. Đếm số cách lát.</p>,
              hints: [<>Biên có thể cần 2 cột phía trước.</>],
              solution: <p>Mở rộng biên thành 2 bit mỗi hàng (2 cột tới), hoặc chọn thứ tự duyệt sao cho mỗi hình chỉ thò ra một cột.</p>,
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
