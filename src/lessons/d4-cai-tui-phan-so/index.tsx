import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Cái túi phân số" file={meta.problemFile}>
          <p>
            Có n món hàng, món i có giá trị <M>{'v_i'}</M> và khối lượng <M>{'w_i'}</M>. Túi chứa được tổng khối lượng không quá W. Món hàng là bột, gạo, vải... nên được <b>cắt</b>: lấy
            phần x (0 ≤ x ≤ 1) của món i thì được <M>{'x \\cdot v_i'}</M> giá trị và chiếm <M>{'x \\cdot w_i'}</M> khối lượng. Tìm tổng giá trị lớn nhất, in dưới dạng phân số tối giản p/q
            (in p nếu q = 1).
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 10^5'}</M>, <M>{'1 \\le W \\le 10^9'}</M>, <M>{'1 \\le v_i, w_i \\le 10^4'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Mỗi đơn vị khối lượng trong túi là một chỗ quý. Món i đem lại <M>{'v_i / w_i'}</M> giá trị cho mỗi đơn vị nó chiếm, gọi là <b>đơn giá</b>. Vì được cắt tùy ý, ta muốn mỗi đơn vị chỗ
            trống được lấp bằng thứ có đơn giá cao nhất còn lại.
          </p>
          <p>
            Vậy: sắp các món theo đơn giá giảm dần, lấy trọn từng món cho tới khi gặp món không vừa, cắt đúng phần còn trống của món đó và dừng. Chỉ có nhiều nhất <b>một</b> món bị cắt.
          </p>
          <p>
            Để đáp án chính xác tuyệt đối, ta giữ tổng giá trị dưới dạng phân số num/den. Món cuối cùng góp <M>{'v \\cdot r / w'}</M> với r là chỗ còn trống, nên mẫu số chỉ có thể là w.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Đổi "Thứ tự xét" để thử hai cách chọn sai: giá trị lớn trước, hoặc nhẹ trước. Hai bộ dữ liệu "Nặng mà quý" và "Nhẹ mà rẻ" là phản ví dụ cho từng cách.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['lay-het', 'lay-mot-phan']} cols={['túi còn', 'giá trị']} caption="Ví dụ 1: túi 10, bốn món" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Lập luận trao đổi.</b> Giả sử một phương án tối ưu lấy chưa hết món a (đơn giá cao) nhưng lại lấy một phần món b (đơn giá thấp hơn). Đổi một lượng khối lượng ε của b sang a: khối
            lượng không đổi, giá trị tăng <M>{'\\varepsilon (v_a/w_a - v_b/w_b) \\ge 0'}</M>. Lặp lại việc đổi, ta được một phương án không tệ hơn mà các món đơn giá cao được lấy trước, đúng
            là phương án của thuật toán.
          </p>
          <p>
            Lập luận này cần được <b>cắt</b> món. Ở cái túi 0/1 (không cắt) ta không đổi được "một chút" của món, nên tham lam theo đơn giá sai (câu 3 phần tự kiểm tra) và phải dùng quy hoạch động
            (E7).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Sắp xếp O(n log n), duyệt O(n), bộ nhớ O(n). Tử số lớn nhất khoảng 10^9 · 10^4 = 10^13, vẫn vừa long long.</p>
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
          <p>
            Bản Python sắp bằng khóa số thực v / w cho nhanh. Điều này an toàn ở đây vì v, w ≤ 10^4: hai đơn giá khác nhau lệch ít nhất 1/10^8, còn sai số của số thực nhỏ hơn rất nhiều. Hai
            đơn giá bằng nhau (như 1/3 và 2/6) cho cùng một số thực vì phép chia được làm tròn chuẩn.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. So sánh bằng phép chia nguyên"
          why={<p>v, w nguyên thì a.v / a.w là chia nguyên: 7/4 và 5/3 đều bằng 1, thứ tự sắp sai.</p>}
          wrong={'return a.v / a.w > b.v / b.w;'}
          right={'return a.v * b.w > b.v * a.w;'}
        />
        <Mistake
          title="2. Sắp theo giá trị hoặc theo khối lượng"
          why={<p>Món giá trị lớn có thể rất nặng; món nhẹ có thể rất rẻ. Chỉ đơn giá mới cho biết mỗi đơn vị chỗ trống đáng bao nhiêu.</p>}
          wrong={'sort(... return a.v > b.v; ...)'}
          right={'sort(... return a.v * b.w > b.v * a.w; ...)'}
        />
        <Mistake
          title="3. Cắt món rồi vẫn xét tiếp"
          why={<p>Sau khi cắt, túi đã đầy. Nếu không dừng (hoặc không đặt cap = 0) thì món sau bị cộng thêm sai.</p>}
          wrong={'num = num * it.w + it.v * cap;\nden = it.w;  // quên cap = 0'}
          right={'num = num * it.w + it.v * cap;\nden = it.w;\ncap = 0;'}
        />
        <Mistake
          title="4. Dùng tham lam này cho cái túi 0/1"
          why={<p>Không được cắt thì lập luận trao đổi không còn đúng: túi 50, các món (60,10), (100,20), (120,30) cho 160 thay vì 220.</p>}
          wrong={'// không được cắt mà vẫn sắp theo v/w rồi lấy'}
          right={'// không được cắt: quy hoạch động dp[c] (E7)'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tài nguyên chia nhỏ được (thời gian, khối lượng, dung tích) và mỗi lựa chọn có "giá trị trên đơn vị": sắp theo tỉ lệ đó.</li>
            <li>So sánh tỉ lệ bằng nhân chéo; cẩn thận tràn số khi nhân.</li>
            <li>Thấy chữ "không được chia nhỏ / lấy cả hoặc không" thì đây là cái túi 0/1, không dùng cách này.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Pha nước',
              level: 'dễ',
              statement: <p>Có n loại nước trái cây, loại i còn <M>{'a_i'}</M> lít, mỗi lít cho độ ngọt <M>{'s_i'}</M>. Pha đúng L lít sao cho tổng độ ngọt lớn nhất.</p>,
              hints: [<>Đơn giá ở đây đã là s_i (độ ngọt trên lít).</>],
              solution: <p>Sắp theo s_i giảm dần, lấy lần lượt cho đủ L lít. O(n log n).</p>,
            },
            {
              title: 'Đếm số món được cắt',
              level: 'dễ',
              statement: <p>In thêm số món được lấy trọn và chỉ số món bị cắt (nếu có).</p>,
              hints: [<>Đếm trong nhánh lay-het; ghi chỉ số ở nhánh lay-mot-phan.</>],
              solution: <p>Giữ chỉ số gốc khi sắp xếp (struct thêm trường id).</p>,
            },
            {
              title: 'Tối thiểu khối lượng',
              level: 'trung bình',
              statement: <p>Cần đạt tổng giá trị ít nhất V với khối lượng nhỏ nhất (vẫn được cắt món).</p>,
              hints: [<>Đối xứng với bài gốc: mỗi đơn vị giá trị tốn w/v khối lượng.</>],
              solution: <p>Vẫn sắp theo v/w giảm dần, lấy cho tới khi đủ V, món cuối cắt phần (V − đã có)/v_i. O(n log n).</p>,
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
