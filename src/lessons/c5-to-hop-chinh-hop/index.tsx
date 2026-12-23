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
        <Problem name="Bốn kiểu chọn" file={meta.problemFile}>
          <p>
            Cho <M>{'n, k'}</M> và loại <M>{'t'}</M>. Liệt kê theo thứ tự từ điển mọi dãy <M>{'a_1, \\dots, a_k'}</M> với <M>{'1 \\le a_i \\le n'}</M> thỏa:
          </p>
          <ul className="list-disc pl-6">
            <li>t = 1 (tổ hợp): <M>{'a_1 < a_2 < \\dots < a_k'}</M>;</li>
            <li>t = 2 (tổ hợp lặp): <M>{'a_1 \\le a_2 \\le \\dots \\le a_k'}</M>;</li>
            <li>t = 3 (chỉnh hợp không lặp): các <M>{'a_i'}</M> đôi một khác nhau;</li>
            <li>t = 4 (chỉnh hợp lặp): không ràng buộc.</li>
          </ul>
          <p>
            <b>Kết quả ra:</b> số dãy, rồi mỗi dãy một dòng. <b>Ràng buộc:</b> <M>{'1 \\le k \\le n \\le 10'}</M>, số dãy không quá <M>{'10^5'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cả bốn loại đều là "chọn lần lượt k phần tử", nên dùng chung một cây quay lui k tầng như bài C3. Chỉ khác ở <b>tập giá trị được thử</b> tại mỗi vị trí:
          </p>
          <ul>
            <li>Chỉnh hợp lặp: mọi v từ 1 tới n.</li>
            <li>Chỉnh hợp không lặp: mọi v chưa dùng (mảng đánh dấu used[]).</li>
            <li>Tổ hợp: chỉ v lớn hơn phần tử trước. Nhờ vậy mỗi tập chỉ được sinh một lần (dạng tăng dần), không cần lọc trùng.</li>
            <li>Tổ hợp lặp: v không nhỏ hơn phần tử trước.</li>
          </ul>
          <p>
            Với tổ hợp còn cắt thêm: vị trí pos cần chừa chỗ cho <M>{'k - pos - 1'}</M> số lớn hơn phía sau, nên <M>{'v \\le n - (k - pos - 1)'}</M>. Nhánh vượt cận này chắc chắn không ra cấu hình
            nào.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Đổi bộ dữ liệu để so sánh bốn cây quay lui với cùng n, k. Với chỉnh hợp không lặp, hàng "Các số đã dùng" cho biết vì sao một nhánh bị bỏ qua (nút chấm mờ trên cây).
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input="4 2 1" anchors={['bat-dau', 'chon', 'in-day']} cols={['pos', 'đang có', 'đã in']} caption="Tổ hợp chập 2 của 4" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mỗi dãy thỏa điều kiện ứng với đúng một đường đi từ gốc xuống lá: ở tầng i đi theo nhánh <M>{'a_i'}</M>. Nhánh đó luôn được thử, vì <M>{'a_i'}</M> nằm trong khoảng thử của loại tương
            ứng (với tổ hợp, <M>{'a_i \\le n - (k - i)'}</M> vì còn k − i số lớn hơn phía sau). Ngược lại, mọi lá đều thỏa điều kiện vì mỗi bước chọn đều đã kiểm. Các giá trị được thử theo thứ
            tự tăng nên dãy in ra theo thứ tự từ điển.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Số cấu hình: <M>{'\\binom{n}{k}'}</M>, <M>{'\\binom{n+k-1}{k}'}</M>, <M>{'\\frac{n!}{(n-k)!}'}</M>, <M>{'n^k'}</M>. Mỗi cấu hình in O(k). Số nút trong cây không quá k lần số lá (với
            tổ hợp nhờ cận trên mọi nhánh đều ra lá); riêng chỉnh hợp không lặp tốn thêm O(n) mỗi nút cho các lần bỏ qua.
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
            Python có sẵn itertools.combinations, combinations_with_replacement, permutations(src, k) và product(src, repeat=k) cho đúng bốn loại này. Tự viết quay lui vẫn cần khi phải cắt
            nhánh theo điều kiện riêng của đề.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Sinh tổ hợp bằng cách thử mọi số rồi lọc trùng"
          why={<p>Thử mọi v ở mỗi vị trí sinh cả 1 2 lẫn 2 1. Ép tăng dần thì không cần lọc.</p>}
          wrong={'for (int v = 1; v <= n; v++) { ... }  // rồi sắp xếp, khử trùng'}
          right={'for (int v = a[pos - 1] + 1; v <= n - (k - pos - 1); v++) { ... }'}
        />
        <Mistake
          title="2. Quên trả lại used[v]"
          why={<p>Sau khi quay lui, v vẫn bị đánh dấu nên các nhánh sau không dùng được v: thiếu cấu hình.</p>}
          wrong={'used[v] = true;\ngen(pos + 1);'}
          right={'used[v] = true;\ngen(pos + 1);\nused[v] = false;'}
        />
        <Mistake
          title="3. Đọc a[pos − 1] khi pos = 0"
          why={<p>Vị trí đầu tiên không có phần tử trước; phải bắt đầu từ 1.</p>}
          wrong={'int from = a[pos - 1] + 1;'}
          right={'int from = (pos > 0) ? a[pos - 1] + 1 : 1;'}
        />
        <Mistake
          title="4. Nhầm tổ hợp lặp với chỉnh hợp lặp"
          why={<p>Tổ hợp lặp không phân biệt thứ tự (1 2 và 2 1 là một), nên phải ép không giảm; chỉnh hợp lặp thì không.</p>}
          wrong={'// t = 2\nint from = 1;'}
          right={'// t = 2\nint from = (pos > 0) ? a[pos - 1] : 1;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Chọn k trong n" (thứ tự không quan trọng) → tổ hợp; "xếp k trong n vào k vị trí" → chỉnh hợp.</li>
            <li>"Được chọn lại", "có thể trùng" → loại có lặp.</li>
            <li>n nhỏ (≤ 10–20) và cần duyệt mọi cách chọn để tính tổng, max, đếm theo điều kiện.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chia kẹo',
              level: 'dễ',
              statement: <p>Liệt kê mọi cách viết n ≤ 20 thành tổng các số nguyên dương không giảm.</p>,
              hints: [<>Giống tổ hợp lặp nhưng độ dài không cố định: dừng khi tổng bằng n.</>],
              solution: <p>gen(sum, last): thử v từ last tới n − sum. Số cách chính là số phân hoạch p(n).</p>,
            },
            {
              title: 'Nhóm có tổng chia hết',
              level: 'trung bình',
              statement: <p>n ≤ 20 số, đếm số cách chọn đúng k số có tổng chia hết cho m.</p>,
              hints: [<>Sinh tổ hợp chập k, mang theo tổng mod m.</>],
              solution: <p>Quay lui tổ hợp với cận trên; C(20, 10) ≈ 1,8·10^5 lá, chạy nhanh. (QHĐ nhóm E cho O(n · k · m).)</p>,
            },
            {
              title: 'Tổ hợp thứ r',
              level: 'khó',
              statement: <p>n ≤ 60, cho r. In tổ hợp chập k thứ r theo thứ tự từ điển.</p>,
              hints: [<>Số tổ hợp bắt đầu bằng v ở vị trí pos là C(n − v, k − pos − 1).</>],
              solution: <p>Đi một đường từ gốc: ở mỗi vị trí trừ dần r cho tới khi nhánh v chứa r. O(n · k) với bảng tổ hợp Pascal.</p>,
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
