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
        <Problem name="Hội trường bận rộn" file={meta.problemFile}>
          <p>
            Hội trường nhận n đăng ký, đăng ký thứ i dùng hội trường trong khoảng thời gian <M>{'[s_i, e_i)'}</M>. Hai đăng ký nhận cùng lúc được nếu không chồng nhau (một cái kết thúc lúc cái
            kia bắt đầu thì vẫn được). Nhận được nhiều đăng ký nhất là bao nhiêu?
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>, <M>{'0 \\le s_i < e_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Tham lam</b> (greedy): xây lời giải từng bước, mỗi bước chọn cái "có vẻ tốt nhất lúc này" và không bao giờ quay lại sửa. Khó nhất là chọn đúng tiêu chí. Với bài này có ba ứng viên
            tự nhiên:
          </p>
          <ul>
            <li>Bắt đầu sớm nhất trước: sai, một hoạt động dài bắt đầu sớm chiếm hết chỗ (ví dụ 2).</li>
            <li>Ngắn nhất trước: sai, một hoạt động ngắn nằm vắt giữa hai hoạt động khác.</li>
            <li>
              <b>Kết thúc sớm nhất trước: đúng.</b> Hoạt động kết thúc sớm nhất trả lại hội trường sớm nhất, chừa nhiều thời gian nhất cho phần còn lại.
            </li>
          </ul>
          <p>
            Thuật toán: sắp theo giờ kết thúc, đi từ đầu, nhận hoạt động nếu nó bắt đầu không sớm hơn giờ kết thúc của hoạt động vừa nhận (lastEnd).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Đổi "Sắp theo" sang hai tiêu chí sai với các bộ phản ví dụ để thấy chúng chọn được ít hơn tối ưu.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['chon', 'bo']} cols={['đã chọn', 'lastEnd']} caption="Ví dụ 1, theo thứ tự đã sắp" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Lập luận đổi chỗ</b> (exchange argument). Gọi g là hoạt động kết thúc sớm nhất, và O là một lời giải tối ưu bất kỳ với hoạt động đầu tiên (theo thời gian) là o. Vì <M>{'e_g \\le e_o'}</M>,
            thay o bằng g trong O: g kết thúc không muộn hơn o nên không chồng lên các hoạt động sau của O. Ta được lời giải cùng số lượng, chứa g. Vậy luôn có lời giải tối ưu chứa lựa chọn tham
            lam đầu tiên.
          </p>
          <p>
            Bỏ g và mọi hoạt động chồng lên g, bài còn lại cùng dạng với các hoạt động bắt đầu từ <M>{'e_g'}</M> trở đi. Quy nạp: tham lam tối ưu trên phần còn lại, nên tối ưu trên cả bài.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Sắp xếp O(n log n), quét O(n). Bộ nhớ O(n).</p>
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
          <p>Lưu cặp (kết thúc, bắt đầu) để hàm sort mặc định sắp theo kết thúc, không cần viết hàm so sánh.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Sắp theo giờ bắt đầu"
          why={<p>Hoạt động [0, 10) đứng đầu, được chọn, chặn mất ba hoạt động ngắn bên trong. Ví dụ 2 in 1 thay vì 3.</p>}
          wrong={'sort(act.begin(), act.end());  // act[i] = {s, e}'}
          right={'sort(act.begin(), act.end());  // act[i] = {e, s}'}
        />
        <Mistake
          title="2. Sai dấu khi chạm nhau"
          why={<p>Đề dùng [s, e): kết thúc lúc 6 và bắt đầu lúc 6 không chồng nhau. Dùng &gt; sẽ bỏ sót.</p>}
          wrong={'if (s > lastEnd) { ... }'}
          right={'if (s >= lastEnd) { ... }'}
        />
        <Mistake
          title="3. Khởi tạo lastEnd = 0"
          why={<p>Nếu mốc thời gian có thể âm (hoặc đề khác cho s từ âm), hoạt động đầu bị bỏ oan. Khởi tạo bằng âm vô cùng an toàn hơn.</p>}
          wrong={'long long lastEnd = 0;'}
          right={'long long lastEnd = LLONG_MIN;'}
        />
        <Mistake
          title="4. Cập nhật lastEnd bằng max sai chỗ"
          why={<p>Cập nhật lastEnd cả khi bỏ hoạt động làm mốc bị đẩy xa vô lý.</p>}
          wrong={'if (s >= lastEnd) cnt++;\nlastEnd = e;'}
          right={'if (s >= lastEnd) { cnt++; lastEnd = e; }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Chọn nhiều đoạn nhất không giao nhau, đặt nhiều lịch nhất vào một phòng, một máy.</li>
            <li>Biến thể: số điểm ít nhất đâm thủng mọi đoạn (cũng sắp theo đầu mút phải, đáp án bằng số đoạn chọn được).</li>
            <li>Nếu mỗi hoạt động có trọng số (giá trị) thì tham lam sai, phải dùng quy hoạch động kết hợp tìm kiếm nhị phân.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Bắn bóng bay',
              level: 'dễ',
              statement: <p>n quả bóng là các đoạn [a, b] trên trục x. Một mũi tên bắn tại x làm nổ mọi bóng có a ≤ x ≤ b. Cần ít nhất bao nhiêu mũi tên?</p>,
              hints: [<>Sắp theo b. Bắn tại b của quả đầu tiên chưa nổ.</>],
              solution: <p>Giống hệt chọn hoạt động với đoạn đóng: đáp án bằng số đoạn rời nhau nhiều nhất. Điều kiện bắn mới: a &gt; vị trí bắn trước.</p>,
            },
            {
              title: 'Bỏ ít nhất',
              level: 'trung bình',
              statement: <p>Bỏ ít đoạn nhất để các đoạn còn lại không giao nhau.</p>,
              hints: [<>Đáp án = n − (số hoạt động chọn được).</>],
              solution: <p>Phần bù của tập lớn nhất không giao nhau.</p>,
            },
            {
              title: 'Hoạt động có giá trị',
              level: 'khó',
              statement: <p>Mỗi đăng ký trả w_i đồng. Chọn tập không chồng nhau có tổng tiền lớn nhất.</p>,
              hints: [<>Sắp theo e. dp[i] = max(dp[i − 1], w_i + dp[j]) với j là đăng ký cuối kết thúc ≤ s_i.</>],
              solution: <p>Tìm j bằng tìm kiếm nhị phân trên mảng e đã sắp: O(n log n). Tham lam theo e không đúng nữa vì một hoạt động dài có thể đáng giá hơn nhiều hoạt động ngắn.</p>,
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
