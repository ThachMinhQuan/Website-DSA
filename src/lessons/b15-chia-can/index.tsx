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
        <Problem name="Sổ điểm thay đổi" file={meta.problemFile}>
          <p>
            Cho dãy <M>{'a_1, \\dots, a_n'}</M>. Thực hiện <M>{'q'}</M> thao tác, mỗi thao tác là một trong hai loại:
          </p>
          <ul className="list-disc pl-6">
            <li>
              <code>1 i v</code>: gán <M>{'a_i = v'}</M>;
            </li>
            <li>
              <code>2 l r</code>: in <M>{'a_l + a_{l+1} + \\dots + a_r'}</M>.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n, q \\le 10^5'}</M>; <M>{'|a_i|, |v| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cộng thẳng mỗi lần hỏi tốn <M>{'O(n)'}</M>, tổng <M>{'10^{10}'}</M>. Mảng cộng dồn (B9) hỏi <M>{'O(1)'}</M> nhưng mỗi lần gán phải sửa <M>{'O(n)'}</M> ô. Cần một cách cân bằng hai
            loại thao tác.
          </p>
          <p>
            <b>Chia căn:</b> cắt dãy thành các khối liên tiếp dài <M>{'B'}</M> và giữ tổng mỗi khối. Gán: sửa phần tử và tổng khối của nó, <M>{'O(1)'}</M>. Hỏi <M>{'[l, r]'}</M>: các khối nằm
            trọn trong đoạn dùng tổng khối có sẵn; chỉ phần lẻ ở hai đầu phải cộng từng phần tử.
          </p>
          <p>
            Phần lẻ dài tối đa <M>{'2B'}</M>, số khối trọn tối đa <M>{'n / B'}</M>. Chọn <M>{'B = \\sqrt{n}'}</M> thì mỗi lần hỏi <M>{'O(\\sqrt{n})'}</M>, với n = 10^5 chỉ khoảng 950 phép.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Hàng trên là dãy a chia khối, hàng dưới là tổng từng khối. Khi hỏi, đoạn [l, r] có viền gạch; phần lẻ được cộng từng ô (viền đậm), khối trọn được cộng một lần (ô khối viền đậm, các ô
          bên trong tô xanh không cần đọc). Đổi cỡ khối B = n hoặc B = 1 để thấy hai thái cực chậm.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ví dụ 1: n = 8, B = ⌊√8⌋ = 2, bốn khối (3, 1), (4, 1), (5, 9), (2, 6) có tổng 4, 5, 14, 8.</p>
        <HandTrace
          def={sim}
          input={'8 4\n3 1 4 1 5 9 2 6\n2 1 8\n2 2 6\n1 4 10\n2 3 7'}
          anchors={['gan', 'le-trai', 'khoi', 'le-phai', 'cung-khoi', 'in-kq']}
          cols={['thao tác', 's']}
          caption="Các bước cộng của từng thao tác"
        />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> luôn có <M>{'\\text{blk}[b] = \\sum_{i / B = b} a_i'}</M>. Dựng ban đầu đúng theo định nghĩa; phép gán thay <M>{'a_i'}</M> bằng v làm tổng khối đổi đúng{' '}
            <M>{'v - a_i'}</M>.
          </p>
          <p>
            <b>Hỏi đúng:</b> với <M>{'b_l \\ne b_r'}</M>, đoạn <M>{'[l, r]'}</M> được chia không giao nhau thành <M>{'[l, (b_l+1)B)'}</M>, các khối <M>{'b_l+1..b_r-1'}</M> và{' '}
            <M>{'[b_r B, r]'}</M>. Ba phần phủ đúng đoạn, không sót không trùng, nên tổng ba phần là đáp án.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Dựng <M>{'O(n)'}</M>, gán <M>{'O(1)'}</M>, hỏi <M>{'O(B + n/B) = O(\\sqrt{n})'}</M>. Tổng <M>{'O(n + q\\sqrt{n})'}</M> ≈ <M>{'3 \\cdot 10^7'}</M> phép ở ca xấu. Bộ nhớ{' '}
            <M>{'O(n)'}</M>.
          </p>
          <ul>
            <li>C++: tổng đoạn tới 10^14, dùng long long.</li>
            <li>Python: cộng bằng sum trên lát cắt (a[l:...]) chạy trong C; dù vậy bộ lớn nhất vẫn gần 1 giây (xem số đo), vòng for từng phần tử sẽ chậm hơn nhiều lần.</li>
          </ul>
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
            Bài này cũng giải được bằng cây Fenwick (F13) trong <M>{'O(\\log n)'}</M>. Chia căn mạnh ở chỗ mỗi khối có thể giữ thông tin phức tạp hơn: mảng đã sắp xếp (đếm số phần tử ≤ x
            trong đoạn), mảng đếm tần suất, hay giá trị cộng chờ cho cập nhật đoạn.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Gán mà quên sửa tổng khối"
          why={<p>blk không còn khớp với a; các lần hỏi sau dùng tổng khối cũ.</p>}
          wrong={'a[i] = v;'}
          right={'blk[i / B] += v - a[i];\na[i] = v;'}
        />
        <Mistake
          title="2. Sửa tổng khối sau khi đã gán"
          why={<p>Thứ tự ngược: v − a[i] lúc này bằng 0.</p>}
          wrong={'a[i] = v;\nblk[i / B] += v - a[i];'}
          right={'blk[i / B] += v - a[i];\na[i] = v;'}
        />
        <Mistake
          title="3. Không xử lý riêng trường hợp l, r cùng khối"
          why={<p>Vòng lẻ trái chạy tới hết khối, vượt quá r; vòng lẻ phải lại cộng thêm một lần nữa.</p>}
          wrong={'for (int i = l; i < (bl + 1) * B; i++) s += a[i];\n...\nfor (int i = br * B; i <= r; i++) s += a[i];'}
          right={'if (bl == br) { for (int i = l; i <= r; i++) s += a[i]; }\nelse { ... ba phần ... }'}
        />
        <Mistake
          title="4. Số khối tính bằng n / B"
          why={<p>Khi B không chia hết n, khối cuối (ngắn) bị thiếu, blk[n / B] ra ngoài mảng.</p>}
          wrong={'vector<long long> blk(n / B, 0);'}
          right={'vector<long long> blk((n + B - 1) / B, 0);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>n, q tới 10^5, có cả sửa và hỏi trên đoạn, chấp nhận O(√n) mỗi thao tác.</li>
            <li>Thông tin cần cho mỗi đoạn khó gộp theo kiểu cây (số phần tử ≤ x, phần tử xuất hiện nhiều nhất…).</li>
            <li>Bài có hai loại đối tượng: "lớn" (ít, xử lý riêng) và "nhỏ" (nhiều, mỗi cái nhanh); ngưỡng chia là √n.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Max trên đoạn có gán',
              level: 'dễ',
              statement: <p>Như bài CHIACAN nhưng hỏi giá trị lớn nhất trong đoạn.</p>,
              hints: [<>Gán có thể làm max khối giảm: tính lại max của khối đó, O(√n).</>],
              solution: <p>blkMax[b]; gán thì duyệt lại khối b. Hỏi: phần lẻ duyệt từng ô, khối trọn lấy blkMax. O(√n) mỗi thao tác.</p>,
            },
            {
              title: 'Cộng đoạn, hỏi tổng đoạn',
              level: 'trung bình',
              statement: <p>Thao tác "cộng v vào a_l..a_r" và "hỏi tổng a_l..a_r", n, q ≤ 10^5.</p>,
              hints: [<>Mỗi khối thêm biến lazy[b]: giá trị cộng chờ cho mọi phần tử của khối.</>],
              solution: <p>Khối trọn: lazy[b] += v, blk[b] += v · B. Phần lẻ: a[i] += v, blk[i / B] += v. Khi hỏi phần lẻ, cộng a[i] + lazy[i / B]. O(√n).</p>,
            },
            {
              title: 'Đếm số phần tử ≤ x trong đoạn',
              level: 'khó',
              statement: <p>Thao tác gán a_i = v và hỏi "có bao nhiêu i trong [l, r] mà a_i ≤ x", n, q ≤ 10^5.</p>,
              hints: [<>Mỗi khối giữ một bản sao đã sắp xếp; khối trọn đếm bằng upper_bound.</>, <>Gán: sửa bản sao bằng cách xóa giá trị cũ, chèn giá trị mới (dời O(B)).</>],
              solution: <p>Hỏi O(√n · log n), gán O(√n). Có thể chọn B ≈ √(n log n) để cân bằng hơn.</p>,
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
