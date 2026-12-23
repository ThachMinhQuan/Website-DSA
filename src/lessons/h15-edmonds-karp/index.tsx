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
        <Problem name="Tiếp nước" file={meta.problemFile}>
          <p>
            Mạng cấp nước có n trạm và m ống một chiều; ống u → v chở được tối đa c đơn vị nước mỗi giây. Nước được bơm vào ở trạm 1 và lấy ra ở trạm n; ở các trạm khác nước vào bao nhiêu thì ra bấy nhiêu.
            Mỗi giây trạm n nhận được nhiều nhất bao nhiêu nước?
          </p>
          <p>
            <b>Ràng buộc:</b> 2 ≤ n ≤ 200; 0 ≤ m ≤ 2000; 0 ≤ c ≤ 10<sup>6</sup>; có thể có nhiều ống nối cùng cặp trạm, theo cả hai chiều.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Ý tưởng tự nhiên: còn đường nào từ 1 tới n mà mọi ống chưa đầy thì đẩy thêm nước theo đường đó. Nhưng đẩy tham lam có thể chọn sai đường và kẹt (ví dụ 2). Cách sửa của Ford-Fulkerson là cho phép{' '}
            <b>rút lại</b>:
          </p>
          <ul>
            <li>
              <b>Đồ thị dư:</b> ống u → v đang chảy f trên sức chứa c cho cạnh dư u → v còn c − f và cạnh <b>ngược</b> v → u còn f (rút bớt được f).
            </li>
            <li>
              <b>Đường tăng:</b> đường từ 1 tới n trên đồ thị dư mà mọi cạnh còn &gt; 0. Đẩy theo nó lượng bằng cạnh hẹp nhất.
            </li>
            <li>
              <b>Edmonds-Karp:</b> luôn chọn đường tăng ít cạnh nhất bằng BFS. Khi BFS không tới được n thì dừng.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['bfs', 'nut-chai', 'day', 'khong-duong']} cols={['lượt', 'đẩy', 'tổng luồng']} caption="Ví dụ 2: lượt thứ hai phải đi qua cạnh ngược 3 ⇠ 2" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Lát cắt:</b> chia trạm thành hai phía S (chứa 1) và T (chứa n). Mọi giọt nước từ 1 tới n đều phải đi qua ống từ S sang T, nên luồng ≤ tổng sức chứa các ống S → T (sức chứa lát cắt).
          </p>
          <p>
            Khi BFS dừng, gọi S là các trạm BFS tới được. Mọi ống S → T phải đầy (còn dư thì BFS đã đi qua), mọi ống T → S phải rỗng (nếu không cạnh ngược cho BFS đi qua). Vậy luồng hiện tại đúng bằng sức
            chứa lát cắt S, T. Không luồng nào vượt được lát cắt này, nên luồng đã cực đại.
          </p>
          <p>Với BFS, khoảng cách từ 1 tới mỗi trạm trên đồ thị dư không bao giờ giảm, và mỗi cạnh chỉ làm "nút chai" O(n) lần: tổng O(n · m) lượt.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>O(n · m) lượt, mỗi lượt BFS O(n + m): O(n · m²) trong trường hợp xấu nhất, thực tế nhanh hơn nhiều. Bộ nhớ O(n + m).</p>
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
            Thêm cạnh xuôi và cạnh ngược liền nhau (chỉ số 2i và 2i + 1) thì cạnh ngược của e là <code>e ^ 1</code>. Luồng trên ống thứ i chính là sức chứa dư của cạnh ngược <code>cap[2i + 1]</code>.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Không cập nhật cạnh ngược"
          why={<p>Không rút lại được luồng: có thể dừng ở luồng nhỏ hơn cực đại (ví dụ 2 cho 1 thay vì 2).</p>}
          wrong={'cap[pe[v]] -= f;'}
          right={'cap[pe[v]] -= f;\ncap[pe[v] ^ 1] += f;'}
        />
        <Mistake
          title="2. Gộp ống song song bằng gán đè"
          why={<p>Hai ống cùng u → v thì sức chứa cộng lại; dùng ma trận kề mà gán đè sẽ mất ống.</p>}
          wrong={'c[u][v] = w;'}
          right={'c[u][v] += w;   // hoặc giữ danh sách cạnh như bài này'}
        />
        <Mistake
          title="3. Tổng luồng tràn int"
          why={<p>m = 2000 ống, mỗi ống 10<sup>6</sup>: tổng có thể tới 2·10<sup>9</sup>.</p>}
          wrong={'int flow = 0;'}
          right={'long long flow = 0;'}
        />
        <Mistake
          title="4. Đánh dấu thăm bằng cạnh xuôi"
          why={<p>BFS phải xét cả cạnh ngược (sức chứa dư = luồng đang chảy), nếu bỏ qua thì mất đường tăng.</p>}
          wrong={'if (!(e & 1) && cap[e] > 0 && pe[v] == -1) ...'}
          right={'if (cap[e] > 0 && pe[v] == -1) ...'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Nhiều nhất bao nhiêu đơn vị đi được từ A tới B", mỗi cạnh có giới hạn: luồng cực đại.</li>
            <li>Số đường đi rời cạnh nhiều nhất: luồng với mọi sức chứa 1. Rời đỉnh: tách mỗi đỉnh thành hai, nối bằng cạnh sức chứa 1.</li>
            <li>Ghép cặp hai phía (H13) là luồng trên mạng nguồn → trái → phải → đích, mọi sức chứa 1.</li>
            <li>n, m lớn hơn: dùng Dinic (H16).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nhiều nguồn',
              level: 'dễ',
              statement: <p>Nước bơm vào ở nhiều trạm, lấy ra ở nhiều trạm. Quy về bài một nguồn một đích thế nào?</p>,
              hints: [<>Thêm đỉnh mới.</>],
              solution: <p>Thêm siêu nguồn nối tới mọi trạm bơm và siêu đích nhận từ mọi trạm lấy, sức chứa vô hạn (hoặc bằng công suất trạm).</p>,
            },
            {
              title: 'Giới hạn ở trạm',
              level: 'trung bình',
              statement: <p>Mỗi trạm v chỉ cho đi qua tối đa d[v] đơn vị.</p>,
              hints: [<>Tách trạm thành cổng vào và cổng ra.</>],
              solution: <p>v thành v_vào → v_ra sức chứa d[v]; ống u → v thành u_ra → v_vào.</p>,
            },
            {
              title: 'Đường rời cạnh',
              level: 'trung bình',
              statement: <p>Có bao nhiêu đường từ 1 tới n mà không hai đường nào chung một con đường?</p>,
              hints: [<>Sức chứa mỗi đường là 1.</>],
              solution: <p>Luồng cực đại với mọi sức chứa 1 (định lý Menger).</p>,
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
