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
        <Problem name="Vườn cây" file={meta.problemFile}>
          <p>Một khu vườn chia thành lưới n hàng, m cột, ban đầu chưa có cây nào. Có q thao tác:</p>
          <ul>
            <li>
              <code>1 x y v</code>: số cây ở ô (x, y) thay đổi v (v âm là chặt bớt);
            </li>
            <li>
              <code>2 x1 y1 x2 y2</code>: in tổng số cây trong hình chữ nhật từ hàng x1 đến x2, cột y1 đến y2.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, m ≤ 500; 1 ≤ q ≤ 2·10<sup>4</sup>; |v| ≤ 10<sup>9</sup>; có ít nhất một thao tác loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Mảng cộng dồn hai chiều (B9) hỏi O(1) nhưng sửa một ô phải dựng lại O(n·m). Duyệt cả hình chữ nhật thì hỏi O(n·m). Với 2·10<sup>4</sup> thao tác, cả hai cỡ 5·10<sup>9</sup>.
          </p>
          <p>
            Fenwick hai chiều lồng hai Fenwick một chiều: <code>bit[i][j]</code> giữ tổng hình chữ nhật hàng (i − lowbit(i), i] và cột (j − lowbit(j), j]. Thao tác trên hàng đi như F13, và tại mỗi hàng
            bit lại đi như F13 trên cột.
          </p>
          <p>
            Câu hỏi hình chữ nhật dùng bốn tổng tiền tố P(x, y) = tổng (1,1)..(x,y), ghép bằng <b>bao hàm loại trừ</b> giống mảng cộng dồn hai chiều.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'4 5 5\n1 2 3 5\n1 4 5 2\n2 1 1 4 5\n1 3 3 -1\n2 2 2 3 4'} anchors={['tong', 'hoi']} cols={['x', 'y', 'tổng']} caption="Ví dụ 1: bốn tổng tiền tố cho mỗi câu hỏi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Các đoạn hàng (i − lowbit(i), i] khi i đi xuống từ x phủ kín [1, x], không chồng (như F13); tương tự các đoạn cột phủ [1, y]. Tích của hai cách chia là một cách chia hình (1,1)..(x,y) thành các
            mảnh hình chữ nhật, mỗi mảnh đúng là một ô bit. Vậy P(x, y) đúng.
          </p>
          <p>Cộng v vào (x, y) phải sửa đúng những ô bit có mảnh chứa (x, y): hàng của mảnh chứa x và cột chứa y, tức là i trên dãy x, x + lowbit(x), ... và j trên dãy y, y + lowbit(y), ...</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi thao tác O(log n · log m) (câu hỏi gấp 4). Với n = m = 500: khoảng 81 ô một lần cộng. Bộ nhớ O(n·m).</p>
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
            Vòng trong phải bắt đầu lại từ y ở <b>mỗi</b> hàng i: khởi tạo <code>j = y</code> bên trong vòng ngoài. Bản Python lấy sẵn <code>row = bit[i]</code> để khỏi tra hai lần trong vòng trong.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Khởi tạo j ngoài vòng hàng"
          why={<p>Sau hàng đầu tiên j đã vượt m, các hàng sau không cập nhật gì.</p>}
          wrong={'int j = y;\nfor (int i = x; i <= n; i += i & -i)\n    for (; j <= m; j += j & -j) bit[i][j] += v;'}
          right={'for (int i = x; i <= n; i += i & -i)\n    for (int j = y; j <= m; j += j & -j) bit[i][j] += v;'}
        />
        <Mistake
          title="2. Quên cộng lại góc"
          why={<p>Phần (1,1)..(x1−1,y1−1) bị trừ hai lần.</p>}
          wrong={'P(x2,y2) - P(x1-1,y2) - P(x2,y1-1)'}
          right={'P(x2,y2) - P(x1-1,y2) - P(x2,y1-1) + P(x1-1,y1-1)'}
        />
        <Mistake
          title="3. Trừ với x1, y1 thay vì x1 − 1, y1 − 1"
          why={<p>Hàng x1 và cột y1 thuộc hình cần hỏi; trừ P(x1, ...) là bỏ mất chúng.</p>}
          wrong={'P(x2,y2) - P(x1,y2) - P(x2,y1) + P(x1,y1)'}
          right={'P(x2,y2) - P(x1-1,y2) - P(x2,y1-1) + P(x1-1,y1-1)'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Lưới vừa phải (vài trăm đến vài nghìn), cập nhật điểm và hỏi tổng hình chữ nhật xen kẽ.</li>
            <li>Đếm điểm trong hình chữ nhật khi điểm được thêm dần.</li>
            <li>Cộng cả hình chữ nhật, hỏi một ô: Fenwick 2D trên mảng hiệu hai chiều (B10).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tưới cả vùng',
              level: 'trung bình',
              statement: <p>Thao tác cộng v vào mọi ô của hình chữ nhật; hỏi giá trị một ô.</p>,
              hints: [<>Mảng hiệu 2D: cộng v ở (x1,y1), trừ ở (x1,y2+1) và (x2+1,y1), cộng ở (x2+1,y2+1).</>],
              solution: <p>Giá trị ô (x, y) là P(x, y) trên mảng hiệu. Bốn lần add, một lần prefix.</p>,
            },
            {
              title: 'Có cây hay không',
              level: 'dễ',
              statement: <p>Ô chỉ có hoặc không có cây (bật/tắt). Hỏi số ô có cây trong hình chữ nhật.</p>,
              hints: [<>Giữ mảng trạng thái, bật thì add(+1), tắt thì add(−1).</>],
              solution: <p>Đúng bài trên với v = ±1, kiểm tra trạng thái trước khi cộng.</p>,
            },
            {
              title: 'Hình vuông nhiều cây nhất',
              level: 'trung bình',
              statement: <p>Sau mỗi lần trồng, tìm hình vuông k × k có nhiều cây nhất (n, m ≤ 100).</p>,
              hints: [<>Có (n − k + 1)(m − k + 1) hình vuông, mỗi hình hỏi bằng 4 tổng tiền tố.</>],
              solution: <p>Mỗi lần trồng duyệt mọi hình vuông: O(n·m·log n·log m); hoặc dựng lại cộng dồn 2D O(n·m) vì n, m nhỏ.</p>,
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
