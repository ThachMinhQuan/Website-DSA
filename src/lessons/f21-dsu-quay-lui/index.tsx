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
        <Problem name="Cầu phao" file={meta.problemFile}>
          <p>
            Một vùng sông nước có n cù lao đánh số 1..n. Đội công binh thử bắc các cầu phao tạm, đôi khi tháo cây cầu vừa bắc gần nhất. Có q thao tác:
          </p>
          <ul>
            <li>
              <code>1 u v</code>: bắc một cầu giữa u và v (có thể u = v, hoặc trùng cầu đã có);
            </li>
            <li>
              <code>2 u v</code>: in <code>YES</code> nếu đi được từ u tới v qua các cầu đang có, ngược lại in <code>NO</code>;
            </li>
            <li>
              <code>3</code>: tháo cây cầu được bắc gần nhất trong số các cầu chưa bị tháo (bảo đảm còn ít nhất một cây).
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 2·10<sup>5</sup>; có ít nhất một thao tác loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Không có thao tác 3 thì đây là DSU quen thuộc (F11). Thao tác 3 giống phím Ctrl+Z: luôn huỷ việc <b>gần nhất</b>, nên các thay đổi cần được nhớ theo kiểu ngăn xếp: vào sau ra trước.
          </p>
          <p>Để mỗi lần nối chỉ thay đổi rất ít, ta:</p>
          <ul>
            <li>
              <b>bỏ nén đường đi</b>: nén sửa cha của cả đường đi, quá nhiều thứ phải ghi lại;
            </li>
            <li>
              <b>giữ gộp theo kích thước</b>: gắn gốc cây nhỏ vào gốc cây lớn, cây vẫn chỉ cao O(log n).
            </li>
          </ul>
          <p>Khi đó mỗi lần nối chỉ đổi par[v] và sz[u]. Ghi v vào ngăn xếp; lúc huỷ đặt lại par[v] = v và trừ sz[u] đi sz[v].</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 9\n1 1 2\n1 3 4\n2 1 4\n1 2 3\n2 1 4\n3\n2 1 4\n3\n2 3 4'} anchors={['noi', 'trung', 'hoi', 'lay', 'hoan-tac']} cols={['gốc a', 'gốc b', 'ô trên cùng', 'đáp án']} caption="Ví dụ 1: nối, hỏi, rồi huỷ hai lần" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến: sau mỗi thao tác, rừng DSU đúng bằng rừng có được nếu chỉ thực hiện lần lượt các lần nối chưa bị tháo, và ngăn xếp có đúng một ô cho mỗi lần nối đó, theo thứ tự.
          </p>
          <ul>
            <li>Nối: thêm một lần nối vào cuối và đẩy đúng một ô (kể cả ô "không đổi").</li>
            <li>
              Huỷ: lần nối gần nhất là lần cuối cùng được thực hiện, mọi lần sau nó đã bị huỷ, nên rừng hiện tại là rừng ngay sau nó. Đặt lại par[v], sz[u] cho ra đúng rừng ngay trước nó.
            </li>
          </ul>
          <p>Vì thao tác lần cuối chỉ đổi hai ô nhớ, đảo hai ô đó là đủ.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Tìm gốc O(log n) vì cây cao không quá log₂ n; nối và hỏi O(log n), huỷ O(1). Tổng O(q log n). Bộ nhớ O(n + q). Đổi lại, ta mất nén đường đi: DSU thường gần như O(1) mỗi thao tác, ở đây là
            O(log n).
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
          maxHeight="34rem"
        />
        <Callout>
          <p>
            DSU có quay lui thường được dùng trong kỹ thuật "chia để trị theo thời gian" cho bài kết nối động có cả xoá cạnh bất kỳ: mỗi cạnh tồn tại trong một khoảng thời gian, được gắn vào cây phân đoạn trên
            trục thời gian, đi xuống thì nối, quay lên thì huỷ.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Giữ nén đường đi"
          why={<p>Hàm find nén sửa cha của nhiều đỉnh không được ghi lại; huỷ xong rừng vẫn mang dấu của lần nối đã tháo.</p>}
          wrong={'int find(int x) { return par[x] == x ? x : par[x] = find(par[x]); }'}
          right={'int find(int x) { while (par[x] != x) x = par[x]; return x; }'}
        />
        <Mistake
          title="2. Không đẩy ô cho lần nối không đổi gì"
          why={<p>Lệnh huỷ sau đó lấy nhầm ô của lần nối trước, tháo một cầu vẫn còn.</p>}
          wrong={'if (u == v) continue;'}
          right={'if (u == v) { hist.push_back(0); continue; }'}
        />
        <Mistake
          title="3. Bỏ gộp theo kích thước"
          why={<p>Không nén lại không gộp cân bằng thì cây có thể thành đường thẳng dài n, mỗi lần tìm O(n).</p>}
          wrong={'par[v] = u;  // luôn gắn v vào u'}
          right={'if (sz[u] < sz[v]) swap(u, v);\npar[v] = u;\nsz[u] += sz[v];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề có thao tác "huỷ thao tác gần nhất", "quay về trạng thái trước".</li>
            <li>Bài quay lui (nhóm C) mà mỗi bước thêm cạnh vào DSU, quay về thì cần gỡ cạnh.</li>
            <li>Kết nối động có xoá cạnh, làm offline: DSU quay lui + chia để trị theo thời gian.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm số nhóm',
              level: 'dễ',
              statement: <p>Bổ sung thao tác 4: in số nhóm hiện tại.</p>,
              hints: [<>Một biến đếm: nối thành công giảm 1, huỷ một lần nối thật tăng 1.</>],
              solution: <p>Giữ biến comps = n; khi par[v] = u thì comps--, khi hoàn tác ô v ≠ 0 thì comps++.</p>,
            },
            {
              title: 'Quay về mốc',
              level: 'trung bình',
              statement: <p>Thao tác "đặt mốc" và "quay về mốc gần nhất" (huỷ mọi lần nối kể từ mốc).</p>,
              hints: [<>Mốc chính là kích thước ngăn xếp lúc đặt mốc.</>],
              solution: <p>Lưu các mốc trong một ngăn xếp khác; quay về thì huỷ cho tới khi hist.size() bằng mốc trên cùng, rồi bỏ mốc.</p>,
            },
            {
              title: 'Kiểm tra hai phía',
              level: 'khó',
              statement: <p>Thêm/huỷ cạnh như đề; sau mỗi thao tác cho biết đồ thị còn là đồ thị hai phía không.</p>,
              hints: [<>DSU lưu thêm độ chẵn lẻ từ đỉnh tới cha; cạnh trong cùng nhóm mà cùng chẵn lẻ thì sinh chu trình lẻ.</>],
              solution: <p>Mỗi lần nối ghi thêm cả biến "đã hỏng" cũ vào ngăn xếp để hoàn tác cùng lúc với par, sz, độ chẵn lẻ.</p>,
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
