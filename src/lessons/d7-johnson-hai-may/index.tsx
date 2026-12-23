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
        <Problem name="Hai máy" file={meta.problemFile}>
          <p>
            Một xưởng có hai máy. Mỗi việc i phải qua máy 1 trong <M>{'a_i'}</M> đơn vị thời gian, <b>sau đó</b> qua máy 2 trong <M>{'b_i'}</M> đơn vị. Mỗi máy làm một việc tại một lúc, hai
            máy làm các việc theo cùng một thứ tự. Chọn thứ tự để mọi việc xong sớm nhất; in thời điểm đó.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>, <M>{'1 \\le a_i, b_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Máy 1 chạy liền một mạch, không bao giờ chờ. Thời gian bị phí là lúc <b>máy 2 ngồi không</b>: đầu buổi (chờ việc đầu qua máy 1) và giữa chừng (việc sau chưa qua máy 1 xong). Muốn xong
            sớm, ta muốn máy 2 bắt đầu sớm và không bị ngắt quãng, còn máy 1 nên xong sớm để việc cuối trên máy 2 ngắn.
          </p>
          <p>Quy tắc Johnson (1954):</p>
          <ul>
            <li>
              Việc có a ≤ b (máy 2 lâu hơn) làm <b>trước</b>, theo a tăng dần: việc đầu qua máy 1 nhanh, máy 2 sớm có việc, và máy 2 dồn việc nên ít khi phải chờ.
            </li>
            <li>
              Việc có a &gt; b làm <b>sau</b>, theo b giảm dần: đối xứng với nhóm đầu khi nhìn ngược thời gian, việc cuối cùng trên máy 2 càng ngắn càng tốt.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Biểu đồ Gantt: hàng trên là máy 1, hàng dưới là máy 2. Khoảng trống ở hàng dưới là lúc máy 2 ngồi không. Đổi "Thứ tự làm" để so với các cách sai.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['may-1', 'may-2']} cols={['t1', 't2']} caption="Ví dụ 1: năm việc" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Lập luận đổi chỗ.</b> Xét hai việc kề nhau i rồi j. Đổi chỗ chúng không ảnh hưởng các việc trước; với các việc sau, chỉ cần thời điểm máy 2 xong cặp này. Tính ra: đặt i trước j không
            tệ hơn đặt j trước i khi
          </p>
          <p className="text-center">
            <M>{'\\min(a_i, b_j) \\le \\min(a_j, b_i).'}</M>
          </p>
          <p>
            Thứ tự hai nhóm ở trên thỏa điều kiện này cho mọi cặp: trong nhóm đầu min là a, a tăng dần; trong nhóm sau min là b, b giảm dần; việc nhóm đầu i với việc nhóm sau j thì{' '}
            <M>{'\\min(a_i,b_j) \\le a_i \\le b_i'}</M> và <M>{'\\min(a_i,b_j) \\le b_j < a_j'}</M>. Từ một lịch tối ưu bất kỳ, đổi dần các cặp kề sai thứ tự mà không làm tệ đi, ta tới lịch
            Johnson.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Chia nhóm O(n), sắp xếp O(n log n), mô phỏng hai máy O(n). Bộ nhớ O(n).</p>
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
            Dùng thẳng min(a_i, b_j) ≤ min(a_j, b_i) làm hàm so sánh cho sort là <b>không an toàn</b>: khi có nhiều việc với min bằng nhau, phép so này không bắc cầu, sort có thể cho thứ tự
            sai. Chia hai nhóm như code tránh được vấn đề đó.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Máy 2 bắt đầu ngay khi máy 1 xong"
          why={<p>Quên rằng máy 2 có thể còn bận việc trước. Phải lấy max của hai thời điểm.</p>}
          wrong={'t1 += a;\nt2 = t1 + b;'}
          right={'t1 += a;\nt2 = max(t2, t1) + b;'}
        />
        <Mistake
          title="2. Sắp cả hai nhóm theo cùng một chiều"
          why={<p>Nhóm sau phải theo b giảm dần. Xếp theo a tăng dần cho mọi việc sai với bộ "a tăng dần sai" (20 thay vì 19).</p>}
          wrong={'sort(all.begin(), all.end());  // a tăng dần cho mọi việc'}
          right={'sort(early.begin(), early.end());\nsort(late.begin(), late.end(), [](auto& x, auto& y) { return x.second > y.second; });'}
        />
        <Mistake
          title="3. Dùng min làm hàm so sánh của sort"
          why={<p>Không phải thứ tự yếu chặt khi có min bằng nhau; sort có thể sai hoặc lỗi.</p>}
          wrong={'sort(..., [](auto& x, auto& y) { return min(x.a, y.b) < min(y.a, x.b); });'}
          right={'// chia nhóm a <= b và a > b, sắp mỗi nhóm theo một khóa'}
        />
        <Mistake
          title="4. Thời gian kiểu int"
          why={<p>Tổng tới 2·10^5 · 2·10^9 = 4·10^14, tràn int.</p>}
          wrong={'int t1 = 0, t2 = 0;'}
          right={'long long t1 = 0, t2 = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Hai công đoạn nối tiếp, mọi việc qua cùng thứ tự máy, tối thiểu thời điểm xong: Johnson.</li>
            <li>Ba máy trở lên thì bài là NP-khó; đề thi thường chỉ hai máy hoặc có điều kiện đặc biệt.</li>
            <li>Bài lập lịch có "đổi hai việc kề nhau thì sao": lập luận đổi chỗ như D6.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'In thứ tự',
              level: 'dễ',
              statement: <p>In thêm thứ tự các việc (theo chỉ số gốc) cho lịch tối ưu.</p>,
              hints: [<>Lưu chỉ số cùng (a, b) trong hai nhóm.</>],
              solution: <p>Ghép nhóm đầu rồi nhóm sau, in chỉ số theo thứ tự đó.</p>,
            },
            {
              title: 'Rửa và sấy',
              level: 'trung bình',
              statement: <p>n mẻ đồ: rửa mất <M>{'a_i'}</M>, sấy mất <M>{'b_i'}</M>; chỉ một máy rửa, một máy sấy. Khi nào xong hết sớm nhất?</p>,
              hints: [<>Đây chính là bài hai máy.</>],
              solution: <p>Áp dụng Johnson, đọc dữ liệu và in như code.</p>,
            },
            {
              title: 'Máy 2 chờ bao lâu',
              level: 'trung bình',
              statement: <p>Với lịch Johnson, tính tổng thời gian máy 2 ngồi không.</p>,
              hints: [<>Mỗi việc máy 2 chờ max(0, t1 − t2) trước khi chạy.</>],
              solution: <p>Cộng max(0, t1 − t2) trong vòng lặp; kết quả bằng t2 cuối − tổng b.</p>,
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
