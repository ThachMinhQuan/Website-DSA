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
        <Problem name="Ghép đôi" file={meta.problemFile}>
          <p>
            Câu lạc bộ có n bạn, bạn thứ i có điểm năng lực a<sub>i</sub>. Thầy muốn ghép đôi hai bạn sao cho tổng điểm đúng bằng S. Hãy đếm số cách chọn một đôi (hai bạn khác nhau, không phân biệt thứ tự).
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n và S; dòng 2 là a<sub>1</sub>, …, a<sub>n</sub>. <b>Kết quả ra:</b> số cặp i &lt; j có a<sub>i</sub> + a<sub>j</sub> = S.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>; |a<sub>i</sub>|, |S| ≤ 10<sup>9</sup>.
          </p>
          <ul>
            <li>Subtask 1 (30 điểm): n ≤ 2000.</li>
            <li>
              Subtask 2 (30 điểm): 0 ≤ a<sub>i</sub> ≤ 10<sup>6</sup>, 0 ≤ S ≤ 2·10<sup>6</sup>.
            </li>
            <li>Subtask 3 (40 điểm): không có ràng buộc gì thêm.</li>
          </ul>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p className="text-sm text-muted">Ví dụ 1: bốn đôi (3, 4) từ hai số 3 và hai số 4, thêm (1, 6) và (9, −2). Ví dụ 2: chọn 2 trong bốn số 5 được 6 đôi, thêm (2, 8).</p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Đọc subtask như bản đồ điểm:</b> mỗi subtask là một bài dễ hơn. Ghi ra cho từng subtask cách đơn giản nhất kịp giờ (L1), rồi cộng điểm lại. Ở đây: vét cạn O(n²) cho subtask 1, mảng đếm cho subtask 2, sắp
              xếp + hai con trỏ cho tất cả.
            </li>
            <li>
              <b>Viết từ dễ tới khó:</b> nộp ngay cách 1 để chắc 30 điểm. Viết thêm cách 2, chọn theo dữ liệu: 60 điểm. Còn thời gian mới viết cách 3.
            </li>
            <li>
              <b>Chọn cách theo dữ liệu:</b> chương trình nộp đọc dữ liệu, tự kiểm tra thuộc subtask nào và gọi cách tương ứng. Nhánh đơn giản luôn được ưu tiên khi nó đủ nhanh, vì nó ít khả năng sai nhất.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['cach3']} cols={['l', 'r', 'tổng', 'cách 3']} caption="Ví dụ 1, cách 3: hai con trỏ trên mảng đã sắp [−2, 1, 3, 3, 4, 4, 6, 9]" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Cách 2:</b> mỗi cặp i &lt; j được đếm đúng một lần, lúc duyệt tới j: khi đó a<sub>i</sub> = S − a<sub>j</sub> đã nằm trong cnt. Điều kiện 0 ≤ a<sub>i</sub> ≤ 10<sup>6</sup> bảo đảm mọi chỉ số hợp lệ; S − x
            ngoài [0, 10<sup>6</sup>] thì chắc chắn chưa gặp nên bỏ qua.
          </p>
          <p>
            <b>Cách 3:</b> nếu b[l] + b[r] &lt; S thì b[l] cộng với bất kỳ phần tử nào trong [l, r] cũng ≤ b[l] + b[r] &lt; S, nên b[l] không còn cặp nào: bỏ được. Tương tự khi tổng lớn hơn S. Khi bằng S và b[l] ≠ b[r], mọi phần
            tử bằng b[l] ghép với mọi phần tử bằng b[r]: cl·cr cặp, và các phần tử này không ghép được với ai khác trong đoạn. Khi b[l] = b[r] thì cả đoạn bằng nhau, số cặp là m(m−1)/2.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Cách 1: O(n²), 2·10<sup>6</sup> phép tính khi n = 2000. Cách 2: O(n + 10<sup>6</sup>) thời gian và bộ nhớ. Cách 3: O(n log n) cho sắp xếp, hai con trỏ O(n).</p>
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
            Mỗi cách viết thành một hàm riêng nhận cùng dữ liệu. Nhờ vậy dễ thêm, bớt từng cách, và dễ gọi hai cách trên cùng test để so (bài L3). Ghi chú điều kiện của mỗi nhánh ngay tại chỗ chọn.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Gọi cách 2 mà không kiểm tra điều kiện"
          why={<p>Dữ liệu subtask 3 có a_i âm: cnt[x] truy cập ngoài mảng, bị lỗi chạy và mất luôn cả test của subtask khác.</p>}
          wrong={'if (n > 2000) ans = cach2(a, S);'}
          right={'if (n <= 2000) ans = cach1(a, S);\nelse if (small) ans = cach2(a, S);\nelse ans = cach3(a, S);'}
        />
        <Mistake
          title="2. Đếm int"
          why={<p>n = 2·10<sup>5</sup> số giống nhau với S = 2a cho khoảng 2·10<sup>10</sup> cặp, tràn int.</p>}
          wrong={'int ans = 0;'}
          right={'long long ans = 0;'}
        />
        <Mistake
          title="3. Quên cnt chỉ tính phần tử đứng trước"
          why={<p>Tăng cnt[x] trước khi cộng thì x tự ghép với chính nó khi 2x = S, đếm thừa.</p>}
          wrong={'cnt[x]++;\nans += cnt[S - x];'}
          right={'ans += cnt[S - x];\ncnt[x]++;'}
        />
        <Mistake
          title="4. Hai con trỏ chỉ cộng 1 khi gặp tổng S"
          why={<p>Với giá trị lặp, mỗi lần chỉ ghép một cặp rồi dịch cả hai con trỏ làm thiếu các cặp chéo giữa hai nhóm.</p>}
          wrong={'else { ans++; l++; r--; }'}
          right={'else { /* đếm cl, cr */ ans += cl * cr; l += cl; r -= cr; }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề có bảng subtask: luôn đọc kỹ, tìm subtask có lời giải ngắn nhất và nộp trước.</li>
            <li>Subtask "giá trị nhỏ" gợi ý mảng đếm; "n nhỏ" gợi ý vét cạn; "dữ liệu đặc biệt" (mảng tăng, cây là đường thẳng) gợi ý lời giải riêng cho dạng đó.</li>
            <li>Lời giải các subtask thường là bậc thang dẫn tới lời giải đầy đủ: thử hỏi "cách cho subtask 2 mở rộng thế nào?".</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Ba bạn một nhóm',
              level: 'trung bình',
              statement: <p>Đếm bộ ba i &lt; j &lt; k có tổng S. Subtask: n ≤ 100; n ≤ 3000; n ≤ 3000 và giá trị ≤ 10<sup>6</sup>.</p>,
              hints: [<>Vét cạn O(n³) cho subtask 1. Cố định i rồi đếm cặp như bài này: O(n²).</>],
              solution: <p>Với mỗi k, đếm các cặp (i, j) đứng trước có tổng S − a_k bằng bảng băm hoặc mảng đếm cập nhật dần. O(n²).</p>,
            },
            {
              title: 'Hiệu bằng D',
              level: 'dễ',
              statement: <p>Đếm cặp i &lt; j có |a_i − a_j| = D. Viết lời giải ba subtask tương tự bài này.</p>,
              hints: [<>Sắp xếp rồi hai con trỏ cùng chiều, hoặc đếm a + D.</>],
              solution: <p>Đếm tần suất, cộng c[x]·c[x + D] (D &gt; 0) hoặc C(c[x], 2) khi D = 0. O(n log n).</p>,
            },
            {
              title: 'Tự chia subtask',
              level: 'khó',
              statement: <p>Lấy một bài em đã làm ở nhóm E (quy hoạch động). Tự đề xuất ba subtask và viết ba lời giải, kiểm tra chúng cho cùng kết quả trên test nhỏ.</p>,
              hints: [<>Bắt đầu từ quay lui, rồi QHĐ chậm, rồi QHĐ tối ưu.</>],
              solution: <p>Điểm từng phần thường đi theo đúng thứ tự tư duy: vét cạn → nhận ra trạng thái lặp → tối ưu chuyển trạng thái.</p>,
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
