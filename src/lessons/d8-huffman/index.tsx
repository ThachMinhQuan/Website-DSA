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
        <Problem name="Mã Huffman" file={meta.problemFile}>
          <p>
            Một văn bản có n ký tự khác nhau, ký tự i xuất hiện <M>{'f_i'}</M> lần. Cần gán cho mỗi ký tự một mã nhị phân (dãy bit) sao cho không mã nào là phần đầu (tiền tố) của mã khác, để
            văn bản được ghi liền mà vẫn giải mã được. Tìm tổng số bit nhỏ nhất của văn bản sau khi mã hóa, tức <M>{'\\sum f_i \\cdot \\text{độ dài mã}_i'}</M>.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 10^5'}</M>, <M>{'1 \\le f_i \\le 10^9'}</M>. Với n = 1 in 0.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Mã không-tiền-tố tương ứng với một <b>cây nhị phân</b>: các ký tự là lá, đi sang trái ghi 0, sang phải ghi 1, mã của ký tự là đường đi từ gốc. Độ dài mã chính là độ sâu của lá. Ký
            tự xuất hiện nhiều nên ở gần gốc, ký tự hiếm nằm sâu.
          </p>
          <p>
            Huffman xây cây từ dưới lên: ban đầu mỗi ký tự là một cây. Lặp lại: lấy <b>hai cây nhẹ nhất</b>, ghép làm hai con của một nút mới có trọng số bằng tổng, cho tới khi còn một cây. Mỗi
            lần ghép, mọi ký tự trong hai cây dài thêm 1 bit, nên tổng số bit tăng đúng bằng trọng số nút mới. Đáp án là tổng trọng số các nút được tạo.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Các cây trong rừng được xếp theo trọng số tăng dần, nên hai cây sắp ghép luôn ở bên trái. Bước cuối ghi mã của từng ký tự dưới lá.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['ghep']} cols={['số cây', 'tổng']} caption="Ví dụ 1: sáu ký tự" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bổ đề 1.</b> Có một cây tối ưu mà hai ký tự hiếm nhất x, y là hai lá anh em ở độ sâu lớn nhất. Lý do: trong cây tối ưu, nút sâu nhất có một anh em là lá (vì cây đầy đủ). Đổi x, y vào
            hai vị trí đó: ký tự hiếm xuống sâu hơn, ký tự nhiều lên nông hơn, tổng không tăng.
          </p>
          <p>
            <b>Bổ đề 2.</b> Gộp x, y thành một ký tự mới z với tần suất <M>{'f_x + f_y'}</M>. Mỗi cây cho bài mới ứng với một cây cho bài cũ (tách z thành hai con x, y) và chi phí chênh đúng{' '}
            <M>{'f_x + f_y'}</M>. Vậy giải tối ưu bài nhỏ hơn rồi tách z ra là tối ưu cho bài cũ. Quy nạp theo n được thuật toán Huffman.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>n − 1 lần ghép, mỗi lần hai thao tác lấy ra và một thao tác đưa vào heap: O(n log n). Bộ nhớ O(n).</p>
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
            Bài này chỉ cần tổng nên không phải dựng cây. Khi cần chính các mã, lưu thêm con trái, con phải của mỗi nút mới (như mô phỏng) rồi duyệt cây từ gốc.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng heap lớn nhất"
          why={<p>priority_queue mặc định lấy phần tử lớn nhất: ghép hai cây nặng nhất, kết quả sai.</p>}
          wrong={'priority_queue<long long> pq;'}
          right={'priority_queue<long long, vector<long long>, greater<long long>> pq;'}
        />
        <Mistake
          title="2. Cộng tần suất gốc thay vì trọng số nút mới"
          why={<p>Tổng phải cộng x + y ở mỗi lần ghép (trọng số cây con), không phải chỉ cộng tần suất ban đầu.</p>}
          wrong={'total += f[i];  // một lần cho mỗi ký tự'}
          right={'total += x + y;  // mỗi lần ghép'}
        />
        <Mistake
          title="3. Sắp xếp một lần rồi ghép lần lượt"
          why={<p>Cây vừa ghép có thể nặng hơn các cây chưa ghép. Phải đưa nó trở lại heap để so tiếp, không ghép mãi với phần tử kế tiếp.</p>}
          wrong={'sort(f.begin(), f.end());\nlong long cur = f[0];\nfor (int i = 1; i < n; i++) { cur += f[i]; total += cur; }'}
          right={'while (pq.size() > 1) { ... pq.push(x + y); }'}
        />
        <Mistake
          title="4. Tổng kiểu int"
          why={<p>Tổng có thể tới khoảng 10^9 · 10^5 · 17, tràn int.</p>}
          wrong={'int total = 0;'}
          right={'long long total = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Ghép hai đống thành một, chi phí bằng tổng hai đống, ghép tới khi còn một": đây chính là Huffman (ghép dây, ghép tệp).</li>
            <li>Nếu chỉ được ghép hai đống <b>kề nhau</b> thì không còn là Huffman mà là quy hoạch động đoạn (ghép đá).</li>
            <li>Ghép k cây một lần: thêm các lá trọng số 0 cho (n − 1) chia hết cho (k − 1), rồi mỗi lần lấy k cây nhỏ nhất.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nối dây',
              level: 'dễ',
              statement: <p>Có n sợi dây độ dài <M>{'l_i'}</M>. Nối hai sợi tốn chi phí bằng tổng độ dài. Chi phí nhỏ nhất để nối tất cả thành một sợi?</p>,
              hints: [<>Đổi tên của bài Huffman.</>],
              solution: <p>Đúng code ở trên.</p>,
            },
            {
              title: 'In mã từng ký tự',
              level: 'trung bình',
              statement: <p>In mã Huffman của từng ký tự (nếu nhiều cách thì in cách bất kỳ).</p>,
              hints: [<>Heap lưu (trọng số, chỉ số nút). Lưu con trái, con phải của nút mới.</>],
              solution: <p>Duyệt DFS từ gốc, mang theo xâu mã; tới lá thì ghi lại. O(n log n + tổng độ dài mã).</p>,
            },
            {
              title: 'Ghép ba',
              level: 'khó',
              statement: <p>Mỗi lần được ghép đúng ba đống (chi phí bằng tổng ba đống). Chi phí nhỏ nhất?</p>,
              hints: [<>Nếu n chẵn, thêm một đống 0 để mỗi lần giảm đúng 2 đống mà vẫn kết thúc ở 1.</>],
              solution: <p>Thêm đống 0 cho (n − 1) chia hết cho 2, rồi mỗi lần lấy ba đống nhỏ nhất. O(n log n).</p>,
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
