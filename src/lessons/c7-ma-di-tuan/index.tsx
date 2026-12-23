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
        <Problem name="Mã đi tuần" file={meta.problemFile}>
          <p>
            Bàn cờ <M>{'n \\times n'}</M>, quân mã đứng ở hàng r, cột c. Mỗi nước mã đi theo hình chữ L: hai ô theo một hướng rồi một ô theo hướng vuông góc. Hãy cho mã đi qua <b>mọi ô</b>, mỗi ô
            đúng một lần (không cần quay về ô xuất phát).
          </p>
          <p>
            <b>Dữ liệu vào:</b> một dòng n r c. <b>Kết quả ra:</b> n dòng, mỗi dòng n số; số ở ô là thứ tự bước mã đi qua ô đó (ô xuất phát ghi 1). Nếu không có hành trình, in -1. Có nhiều
            đáp án thì in một đáp án bất kỳ.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 10'}</M>, <M>{'1 \\le r, c \\le n'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Quay lui như bài N quân hậu: hàm go(r, c, step) ghi step vào ô (r, c), rồi thử nhảy tới từng ô trống kế tiếp. Nếu mọi hướng đều bế tắc thì xóa ô và quay lui. Mảng board vừa là
            kết quả vừa là mảng đánh dấu.
          </p>
          <p>
            Thử theo thứ tự cố định thì cây tìm kiếm rất lớn: ngay bàn 5 × 5 đã cần hàng chục tới hàng trăm nghìn lời gọi, bàn 8 × 8 có thể chạy hàng giờ. Mẹo quyết định là{' '}
            <b>quy tắc Warnsdorff</b>: trong các ô kế tiếp, thử trước ô có <b>ít lối ra nhất</b> (ít ô trống mã nhảy tới được từ đó). Ô ở góc, ở mép chỉ có vài lối vào; nếu để sau, chúng dễ
            thành ngõ cụt. Đi tới chúng sớm thì hầu như không phải quay lui.
          </p>
          <p>
            Thêm một nhận xét tô màu loại bỏ hẳn một số đầu vào: mỗi nước mã đổi màu ô. Khi n lẻ, màu của ô (1, 1) có <M>{'(n^2+1)/2'}</M> ô, nhiều hơn màu kia một ô, nên hành trình phải bắt
            đầu ở màu đó, tức r + c chẵn. Ngược lại in -1 ngay.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Ô ghi ·k là ô kế tiếp có k lối ra. Đổi "Thứ tự thử" sang quay lui thuần với 5 × 5 để thấy số lời gọi tăng hàng nghìn lần.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input="5 1 1" anchors={['dat', 'ung-vien']} cols={['bước', 'ô', 'ứng viên', 'quay lui']} caption="Mười bước đầu trên bàn 5 × 5 (ô:số lối ra)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Kết quả in ra luôn đúng:</b> mỗi lời gọi chỉ nhảy tới ô trống theo nước mã, nên khi step = n², bảng chứa đúng 1..n², hai bước liền nhau cách nhau một nước mã.
          </p>
          <p>
            <b>Không bỏ sót:</b> Warnsdorff chỉ đổi <i>thứ tự</i> thử, không bỏ ô nào. Nếu một nhánh thất bại, vòng for vẫn thử các ô còn lại, nên toàn bộ cây vẫn được duyệt. Vì vậy khi code in
            -1 (n = 2, 3, 4) thì thật sự không có hành trình. Trường hợp tô màu in -1 được chứng minh ở trên.
          </p>
          <p>Warnsdorff là một heuristic: không có định lý nào bảo đảm nó không phải quay lui. Thứ tự hướng trong code đã được thử với mọi ô xuất phát cho n ≤ 10, nhiều nhất 329 lần quay lui.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi lời gọi tốn O(8 · 8) để đếm lối ra của tối đa 8 ô kế tiếp. Nếu không phải quay lui, có đúng n² lời gọi: <M>{'O(64 n^2)'}</M>. Xấu nhất (lý thuyết) vẫn là hàm mũ như mọi bài quay
            lui, vì vậy ràng buộc được đặt n ≤ 10 và đã kiểm với mọi ô xuất phát. Bộ nhớ O(n²) cho bảng và độ sâu đệ quy n².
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
            Độ sâu đệ quy bằng n² (100 với n = 10). Python mặc định cho sâu 1000 nên đủ, nhưng với bàn lớn hơn hãy nhớ sys.setrecursionlimit. Hai mảng DR, DC giúp viết 8 hướng bằng một vòng
            for thay vì 8 lệnh if.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Không trả ô về 0 khi quay lui"
          why={<p>Ô vẫn mang số cũ nên các nhánh sau coi nó là đã đi: bỏ sót hành trình, hoặc bảng in ra có số thừa.</p>}
          wrong={'for (...) if (go(nr, nc, step + 1)) return true;\nreturn false;'}
          right={'for (...) if (go(nr, nc, step + 1)) return true;\nboard[r][c] = 0;\nreturn false;'}
        />
        <Mistake
          title="2. Không dừng khi đã tìm thấy hành trình"
          why={<p>Thiếu return true thì vòng for tiếp tục thử, các ô bị xóa dần khi quay lui và bảng cuối cùng toàn 0.</p>}
          wrong={'go(nr, nc, step + 1);'}
          right={'if (go(nr, nc, step + 1)) return true;'}
        />
        <Mistake
          title="3. Đếm lối ra trước khi đánh dấu ô hiện tại"
          why={<p>Ô hiện tại phải được ghi số trước, nếu không nó bị đếm là một lối ra của các ô kế tiếp, làm sai thứ tự Warnsdorff.</p>}
          wrong={'for (...) cand.push_back({degree(nr, nc), ...});\nboard[r][c] = step;'}
          right={'board[r][c] = step;\nfor (...) cand.push_back({degree(nr, nc), ...});'}
        />
        <Mistake
          title="4. Kiểm tra biên sau khi đọc mảng"
          why={<p>Đọc board[nr][nc] với nr âm hoặc ≥ n là truy cập ngoài mảng. Điều kiện biên phải đứng trước trong biểu thức &&.</p>}
          wrong={'board[nr][nc] == 0 && nr >= 0 && nr < n && nc >= 0 && nc < n'}
          right={'nr >= 0 && nr < n && nc >= 0 && nc < n && board[nr][nc] == 0'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đi qua mọi ô, mọi đỉnh đúng một lần (đường đi Hamilton) trên lưới hoặc đồ thị nhỏ: quay lui.</li>
            <li>Cây tìm kiếm quá lớn nhưng chỉ cần một lời giải: sắp thứ tự thử bằng heuristic "khó nhất trước" (ít lựa chọn nhất trước), giống chọn ô ít khả năng nhất trong Sudoku.</li>
            <li>Đề hỏi "có tồn tại không" trên lưới: thử lập luận tô màu, chẵn lẻ để loại nhanh.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm hành trình',
              level: 'dễ',
              statement: <p>Bàn 5 × 5, đếm số hành trình mã đi tuần xuất phát ở ô (1, 1).</p>,
              hints: [<>Bỏ return true, khi step = 25 thì tăng biến đếm rồi quay lui bình thường.</>],
              solution: <p>Đáp số 304. Khi đếm mọi hành trình, Warnsdorff không giúp gì vì vẫn phải duyệt cả cây.</p>,
            },
            {
              title: 'Mã trên bàn chữ nhật',
              level: 'trung bình',
              statement: <p>Làm lại bài với bàn m × n (m, n ≤ 8) và một số ô bị cấm.</p>,
              hints: [<>Ô cấm coi như đã đi từ đầu; điều kiện dừng là số ô đã đi bằng số ô không cấm.</>],
              solution: <p>Hàm free kiểm thêm ô cấm. Lập luận tô màu tổng quát: hiệu số ô hai màu phải ≤ 1, và nếu bằng 1 thì xuất phát ở màu nhiều hơn.</p>,
            },
            {
              title: 'Số nước ít nhất',
              level: 'khó',
              statement: <p>Bàn n × n với n ≤ 1000, mã đi từ ô A tới ô B. Tìm số nước ít nhất.</p>,
              hints: [<>Không cần quay lui: đây là đường đi ngắn nhất trên đồ thị không trọng số.</>],
              solution: <p>BFS trên lưới (nhóm F), O(n²). Bài này cho thấy cùng hình ảnh "quân mã" nhưng câu hỏi khác thì thuật toán khác hẳn.</p>,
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
