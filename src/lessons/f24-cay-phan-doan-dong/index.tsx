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
        <Problem name="Cảm biến trên tuyến cáp" file={meta.problemFile}>
          <p>
            Một tuyến cáp quang dài 10<sup>9</sup> mét, các mốc đánh số 1..10<sup>9</sup>. Mỗi khi một cảm biến ở mốc p báo về, độ suy hao ở mốc đó tăng thêm x (x có thể âm khi đã sửa). Có q thao tác:
          </p>
          <ul>
            <li>
              <code>1 p x</code>: cộng x vào mốc p;
            </li>
            <li>
              <code>2 l r</code>: in tổng độ suy hao của các mốc từ l đến r.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 5·10<sup>4</sup>; 1 ≤ p ≤ 10<sup>9</sup>; 1 ≤ l ≤ r ≤ 10<sup>9</sup>; |x| ≤ 10<sup>9</sup>; có ít nhất một thao tác loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cây phân đoạn thường (F15) dựng sẵn đủ 2n − 1 nút. Với n = 10<sup>9</sup> thì không thể. Nhưng phần lớn tuyến cáp không bao giờ có cảm biến: hầu hết các nút sẽ mãi có tổng 0.
          </p>
          <p>
            Ý tưởng giống như ghi sổ: trang nào chưa ghi gì thì khỏi mở. Chỉ <b>tạo nút khi cần</b>: lúc cộng điểm, đi từ gốc xuống, gặp con chưa có thì tạo; lúc hỏi, gặp con chưa có thì hiểu đoạn đó tổng 0.
            Mỗi lần cộng tạo nhiều nhất 30 nút, nên sau q thao tác cây có không quá 30q nút.
          </p>
          <p>
            Phép cộng điểm chỉ cần cộng x vào mọi nút trên đường đi (mọi nút đó đều chứa p). Câu hỏi đoạn được viết thành hiệu hai tiền tố, mỗi tiền tố là một đường đi: cả hai đều là vòng lặp, không cần đệ
            quy.
          </p>
          <h3>Mở rộng: hai chiều</h3>
          <p>
            Cây phân đoạn hai chiều là "cây của cây": cây ngoài chia theo hàng, mỗi nút của nó giữ một cây phân đoạn theo cột cho các hàng thuộc đoạn đó. Cộng một ô cập nhật O(log n) cây trong, mỗi cây O(log
            m); câu hỏi hình chữ nhật cũng O(log n · log m). Khi lưới quá lớn (10<sup>9</sup> × 10<sup>9</sup>), cả cây ngoài và các cây trong đều cấp phát động như bài này.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6\n1 16 5\n1 7 3\n2 1 10\n1 9 -2\n2 8 16\n2 1 16'} anchors={['tao', 'cong-trai', 'tron', 'het', 'hoi']} cols={['nút mới', 'số nút', 'r', 's', 'đáp án']} caption="Ví dụ 1 thu nhỏ về miền [1, 16]: các nút được tạo và các câu hỏi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến: mỗi nút đã tạo giữ đúng tổng các giá trị trong đoạn của nó; mỗi nút chưa tạo có đoạn không chứa điểm nào được cộng (tổng 0). Khi cộng x vào p, đúng các nút có đoạn chứa p là các nút trên
            đường gốc → lá p; chúng được tạo nếu thiếu và được cộng x. Câu hỏi tiền tố cộng các nửa trái nằm trọn trong [1, r]; gặp nút chưa tạo thì phần còn lại đúng bằng 0.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi thao tác đi một (hoặc hai) đường dài ⌈log₂ C⌉ = 30 với C = 10<sup>9</sup>: O(log C). Tổng O(q log C) thời gian, O(q log C) bộ nhớ, khoảng 1,5·10<sup>6</sup> nút ở giới hạn lớn nhất.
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
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Bài này đọc được hết dữ liệu trước, nên nén toạ độ + Fenwick (F13) cũng làm được. Cấp phát động trở nên cần thiết khi bài <b>bắt trả lời ngay</b> (thao tác sau phụ thuộc đáp án trước), hoặc khi
            kết hợp với cây bền vững (F22) và cây hai chiều.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Câu hỏi cũng tạo nút"
          why={<p>Hàm hỏi dùng chung đoạn "thiếu thì tạo" làm bộ nhớ phình theo số câu hỏi, có thể vượt giới hạn.</p>}
          wrong={'if (!ch[u][d]) ch[u][d] = newNode();  // trong prefix'}
          right={'u = ch[u][0];  // có thể là 0: vòng lặp dừng, trả về s'}
        />
        <Mistake
          title="2. Giữ tham chiếu qua push_back"
          why={<p>newNode() đẩy thêm phần tử, vector có thể cấp phát lại; tham chiếu cũ thành treo.</p>}
          wrong={'int &c = ch[u][d];\nif (!c) c = newNode();'}
          right={'if (!ch[u][d]) {\n    int w = newNode();\n    ch[u][d] = w;\n}'}
        />
        <Mistake
          title="3. Tính mid bị tràn"
          why={<p>lo + hi có thể vượt 2^31 − 1 khi miền gần 2·10^9 hoặc khi dùng miền có số âm.</p>}
          wrong={'int mid = (lo + hi) / 2;'}
          right={'int mid = lo + (hi - lo) / 2;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Toạ độ tới 10^9 hoặc 10^18, số thao tác vừa phải, và phải trả lời ngay.</li>
            <li>Cần một cây phân đoạn cho mỗi phần tử (mỗi đỉnh, mỗi hàng): tổng các cây thường quá lớn, cấp phát động chỉ tốn theo số điểm thật.</li>
            <li>Đếm điểm trong hình chữ nhật có cập nhật: cây hai chiều (hoặc Fenwick hai chiều F14 khi lưới nhỏ).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Bắt buộc trả lời ngay',
              level: 'dễ',
              statement: <p>Như bài mẫu, nhưng p, l, r thật bằng số đọc được XOR với |đáp án câu hỏi trước| (ban đầu 0).</p>,
              hints: [<>Không nén trước được; giải mã rồi làm y như bài mẫu.</>],
              solution: <p>Giữ biến last; với mỗi thao tác giải mã toạ độ bằng last, rồi gọi add hoặc prefix. Độ phức tạp không đổi.</p>,
            },
            {
              title: 'Gán đoạn trên miền lớn',
              level: 'khó',
              statement: <p>Gán mọi mốc trong [l, r] bằng v, hỏi tổng đoạn; toạ độ tới 10^9.</p>,
              hints: [<>Cấp phát động + cập nhật lười (F16): khi đẩy nợ xuống thì tạo hai con nếu chưa có.</>],
              solution: <p>Mỗi thao tác tạo O(log C) nút mới (các nút trên hai đường biên và con của chúng). Tổng O(q log C).</p>,
            },
            {
              title: 'Đếm điểm trong hình chữ nhật',
              level: 'khó',
              statement: <p>Thêm điểm (x, y) với toạ độ tới 10^9; đếm số điểm trong hình chữ nhật [x1, x2] × [y1, y2].</p>,
              hints: [<>Cây ngoài theo x cấp phát động; mỗi nút ngoài có một cây trong theo y, cũng cấp phát động.</>],
              solution: <p>Thêm điểm: đi đường theo x, ở mỗi nút ngoài cộng 1 vào cây trong tại y. Hỏi: tách [x1, x2] thành O(log C) nút ngoài, hỏi cây trong của từng nút. O(log² C).</p>,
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
