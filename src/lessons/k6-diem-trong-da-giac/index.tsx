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
        <Problem name="Hồ nước" file={meta.problemFile}>
          <p>
            Bờ một hồ nước là đa giác đơn n đỉnh (đỉnh nguyên, cho theo thứ tự đi vòng quanh bờ). Có q chiếc phao. Với mỗi phao, cho biết nó nằm trong hồ (<code>TRONG</code>), ngoài hồ (<code>NGOAI</code>) hay
            mắc trên bờ (<code>BIEN</code>).
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n, q; n dòng tiếp là các đỉnh; q dòng cuối là toạ độ phao. <b>Kết quả ra:</b> q dòng.
          </p>
          <p>
            <b>Ràng buộc:</b> 3 ≤ n ≤ 1000; 1 ≤ q ≤ 1000; |toạ độ| ≤ 10<sup>6</sup>; đa giác đơn (có thể lõm).
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Từ phao Q bắn một tia sang phải. Đi dọc tia từ rất xa (chắc chắn ngoài hồ) về Q, mỗi lần vượt qua bờ là một lần đổi trong ↔ ngoài. Vậy chỉ cần đếm tính chẵn lẻ số cạnh tia cắt.</p>
          <ul>
            <li>
              <b>Biên trước:</b> nếu Q nằm trên một cạnh (K3: thẳng hàng và trong hình chữ nhật bao) thì in BIEN ngay.
            </li>
            <li>
              <b>Cạnh vắt qua tia:</b> một đầu có y &gt; qy, đầu kia y ≤ qy (quy tắc nửa mở). Nhờ đó tia đi qua đúng đỉnh hay chạy dọc cạnh ngang vẫn đếm đúng.
            </li>
            <li>
              <b>Giao điểm bên phải Q:</b> cạnh hướng lên thì Q phải ở bên trái cạnh, cạnh hướng xuống thì Q ở bên phải: so dấu tích có hướng với chiều cạnh, không cần tính toạ độ giao.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['bien', 'dem']} cols={['điểm', 'số giao', 'kết quả']} caption="Ví dụ 1: mỗi dòng là kết luận cho một phao" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Chẵn lẻ:</b> biên đa giác đơn là đường cong kín không tự cắt, chia mặt phẳng thành trong và ngoài (định lý đường cong Jordan). Một đường đi chỉ đổi miền khi cắt ngang biên.
          </p>
          <p>
            <b>Quy tắc nửa mở:</b> coi như dời tia lên trên một lượng vô cùng nhỏ ε. Đỉnh có y = qy khi đó nằm dưới tia, khớp với điều kiện "y ≤ qy". Tia dời không đi qua đỉnh nào, nên số giao đếm được là số giao thật của tia
            dời, và Q (không nằm trên biên) cùng miền với điểm dời Q + (0, ε).
          </p>
          <p>
            <b>Bên phải:</b> với cạnh hướng lên (y2 &gt; y1) vắt qua tia, giao điểm nằm bên phải Q đúng khi Q nằm bên trái cạnh, tức (P2 − P1) × (Q − P1) &gt; 0. Cạnh hướng xuống thì ngược lại.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi phao duyệt n cạnh, mỗi cạnh O(1): tổng O(n·q) = 10<sup>6</sup> phép tính. Bộ nhớ O(n).</p>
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
            Nhiều tài liệu viết điều kiện bên phải là <code>qx &lt; x1 + (x2 − x1)(qy − y1)/(y2 − y1)</code>. Đúng về toán, nhưng phép chia số thực có thể sai ở ca biên; nhân chéo cần đổi chiều bất đẳng thức khi mẫu âm. So dấu
            tích có hướng như trên tránh cả hai bẫy.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng điều kiện đóng cả hai đầu"
          why={<p>Tia đi qua đỉnh chung của hai cạnh sẽ bị đếm hai lần, làm sai tính chẵn lẻ.</p>}
          wrong={'if (min(y1, y2) <= qy && qy <= max(y1, y2)) ...'}
          right={'if ((y1 > qy) != (y2 > qy)) ...'}
        />
        <Mistake
          title="2. Không kiểm tra biên riêng"
          why={<p>Điểm trên cạnh có thể bị xếp TRONG hoặc NGOAI tuỳ cạnh nằm phía nào. Đề có loại BIEN thì phải kiểm tra trước.</p>}
          wrong={'// chỉ đếm giao'}
          right={'if (cr == 0 && trong hình chữ nhật bao) return "BIEN";'}
        />
        <Mistake
          title="3. Nhân chéo quên đổi chiều"
          why={<p>Bỏ mẫu (y2 − y1) bằng cách nhân hai vế mà không xét dấu: cạnh hướng xuống cho kết quả ngược.</p>}
          wrong={'if ((qx - x1) * (y2 - y1) < (x2 - x1) * (qy - y1)) in = !in;'}
          right={'if ((cr > 0) == (y2 > y1)) in = !in;'}
        />
        <Mistake
          title="4. Tích có hướng bằng int"
          why={<p>Toạ độ 10<sup>6</sup> cho tích tới 8·10<sup>12</sup>, vượt int.</p>}
          wrong={'int cr = (x2 - x1) * (qy - y1) - (y2 - y1) * (qx - x1);'}
          right={'long long cr = (x2 - x1) * (qy - y1) - (y2 - y1) * (qx - x1);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Hỏi điểm thuộc vùng, lãnh thổ, hồ, khu vực có hình đa giác bất kỳ.</li>
            <li>Đa giác lồi và nhiều truy vấn: dùng tìm nhị phân hình quạt O(log n).</li>
            <li>Đếm điểm của một tập nằm trong đa giác: lặp phép kiểm tra cho từng điểm (hoặc đường quét nếu tập lớn).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đa giác lồi, nhiều truy vấn',
              level: 'trung bình',
              statement: <p>Đa giác lồi n ≤ 10<sup>5</sup> đỉnh ngược chiều kim đồng hồ, q ≤ 10<sup>5</sup> điểm. Phân loại TRONG/NGOAI/BIEN.</p>,
              hints: [<>Xét các tia P1Pk. Tìm nhị phân k sao cho Q nằm giữa P1Pk và P1P(k+1), rồi xét hướng với cạnh PkP(k+1).</>],
              solution: <p>Mỗi truy vấn O(log n). Cẩn thận Q nằm trên tia P1P2 hoặc P1Pn: đó là biên nếu trong đoạn.</p>,
            },
            {
              title: 'Số vòng quấn',
              level: 'trung bình',
              statement: <p>Đường gấp khúc kín (có thể tự cắt). Tính số vòng nó quấn quanh Q.</p>,
              hints: [<>Như tia, nhưng cạnh hướng lên cắt tia cộng 1, hướng xuống trừ 1.</>],
              solution: <p>Cùng điều kiện nửa mở và dấu tích có hướng, cộng ±1 thay vì đảo bit. O(n).</p>,
            },
            {
              title: 'Cây trong vườn',
              level: 'khó',
              statement: <p>Đa giác đơn n ≤ 1000 đỉnh, m ≤ 10<sup>5</sup> cây. Đếm số cây nằm hẳn trong vườn.</p>,
              hints: [<>n·m = 10<sup>8</sup> vẫn chạy được trong C++ nếu cài gọn; hoặc quét theo y với danh sách cạnh hoạt động.</>],
              solution: <p>Sắp cây theo y, quét đường ngang; với mỗi y, các cạnh vắt qua được sắp theo hoành độ giao, đếm chẵn lẻ bằng tìm nhị phân. O((n + m) log n · ...).</p>,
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
