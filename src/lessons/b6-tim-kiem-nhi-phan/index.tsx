import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import cppLib from './code_lib.cpp?raw';
import py from './code.py?raw';
import pyLib from './code_lib.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';


function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Tìm kiếm trong dãy đã sắp" file={meta.problemFile}>
          <p>
            Cho dãy <M>{'n'}</M> số nguyên không giảm <M>{'a_1 \\le a_2 \\le \\dots \\le a_n'}</M> và <M>{'q'}</M> truy vấn. Mỗi truy vấn cho một số <M>{'x'}</M>.
            Với mỗi truy vấn, in hai số: vị trí <M>{'i'}</M> nhỏ nhất có <M>{'a_i \\ge x'}</M> (in <M>{'n+1'}</M> nếu không có), và số phần tử của dãy bằng <M>{'x'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 gồm <M>{'n, q'}</M>; dòng 2 gồm <M>{'a_1, \\dots, a_n'}</M>; dòng 3 gồm <M>{'q'}</M> số <M>{'x'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng, mỗi dòng hai số cách nhau một dấu cách.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n, q \\le 2 \\cdot 10^5'}</M>; <M>{'|a_i|, |x| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>
            Ví dụ 1: với <M>{'x = 7'}</M>, phần tử đầu tiên <M>{'\\ge 7'}</M> là <M>{'a_5'}</M>, và có ba số 7. Với <M>{'x = 4'}</M>, phần tử đầu tiên <M>{'\\ge 4'}</M> là <M>{'a_4 = 5'}</M>,
            không có số 4 nào. Với <M>{'x = 10'}</M>, không có phần tử nào đủ lớn nên in <M>{'n + 1 = 9'}</M>.
          </p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cách đơn giản nhất: với mỗi truy vấn, đi từ đầu dãy đến khi gặp phần tử <M>{'\\ge x'}</M>, rồi đếm tiếp các phần tử bằng <M>{'x'}</M>. Mỗi truy vấn tốn tới{' '}
            <M>{'n'}</M> bước. Với <M>{'n = q = 2 \\cdot 10^5'}</M>, tổng cộng khoảng <M>{'4 \\cdot 10^{10}'}</M> bước, quá xa giới hạn 1 giây.
          </p>
          <p>
            Cách này bỏ phí một thông tin của đề: dãy đã sắp xếp. Chọn một phần tử ở giữa và so với <M>{'x'}</M>:
          </p>
          <ul>
            <li>
              Nếu <M>{'a_{mid} < x'}</M> thì mọi phần tử bên trái <M>{'mid'}</M> còn nhỏ hơn nữa. Cả nửa trái, kể cả <M>{'mid'}</M>, không thể là đáp án.
            </li>
            <li>
              Nếu <M>{'a_{mid} \\ge x'}</M> thì mọi phần tử bên phải cũng <M>{'\\ge x'}</M>. Đáp án là <M>{'mid'}</M> hoặc nằm bên trái.
            </li>
          </ul>
          <p>
            Một phép so sánh loại được một nửa. Sau khoảng <M>{'\\log_2 n \\approx 18'}</M> lần, vùng cần xét chỉ còn một vị trí. Vị trí đó gọi là <b>cận dưới</b> (lower bound) của{' '}
            <M>{'x'}</M>.
          </p>
          <p>
            Câu hỏi thứ hai được giải bằng cùng ý tưởng. Gọi <b>cận trên</b> (upper bound) là vị trí đầu tiên có <M>{'a_i > x'}</M>. Các phần tử bằng <M>{'x'}</M> đứng liền nhau, từ cận
            dưới đến ngay trước cận trên, nên số lượng của chúng là hiệu hai vị trí.
          </p>
          <p>
            Bài toán quen thuộc "có <M>{'x'}</M> trong dãy không" là trường hợp riêng: tìm cận dưới <M>{'p'}</M> rồi kiểm tra <M>{'p < n'}</M> và <M>{'a_p = x'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Chọn thuật toán ở ô bên trái. Hai ngoặc phía trên mảng là hai vùng đã biết chắc: bên trái <span className="font-mono">lo</span> và từ{' '}
          <span className="font-mono">hi</span> trở đi. Bật "Đoán trước" để tự dự đoán mỗi lần so sánh sẽ thu hẹp khoảng về phía nào.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Tìm cận dưới và cận trên của x = 7 trong dãy 1 3 3 5 7 7 7 9 (chỉ số từ 0). Hai bảng dưới được sinh từ chính mô phỏng ở trên.</p>
        <HandTrace
          def={sim}
          input={'1 3 3 5 7 7 7 9\n7'}
          opts={{ mode: 'lower' }}
          anchors={['khoi-tao', 'giua', 'lo-tang', 'hi-giam', 'vong-lap', 'tra-ve']}
          cols={['lo', 'hi', 'mid', 'a[mid]']}
          caption="Cận dưới: vị trí đầu tiên có a[i] ≥ 7"
        />
        <HandTrace
          def={sim}
          input={'1 3 3 5 7 7 7 9\n7'}
          opts={{ mode: 'upper' }}
          anchors={['ub-khoi-tao', 'ub-giua', 'ub-lo-tang', 'ub-hi-giam', 'ub-vong-lap', 'ub-tra-ve']}
          cols={['lo', 'hi', 'mid', 'a[mid]']}
          caption="Cận trên: vị trí đầu tiên có a[i] > 7"
        />
        <p className="prose-ctq">Số lần xuất hiện của 7 là 7 − 4 = 3. Đề đánh số từ 1 nên in "5 3".</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>Với cận dưới, vòng lặp giữ hai bất biến (invariant) sau ở đầu mỗi lượt:</p>
          <MB>{'\\text{(I) } a_i < x \\text{ với mọi } i < lo \\qquad \\text{(II) } a_i \\ge x \\text{ với mọi } i \\ge hi'}</MB>
          <ul>
            <li>
              <b>Lúc đầu</b> <M>{'lo = 0, hi = n'}</M>: không có chỉ số nào bé hơn 0 hay từ <M>{'n'}</M> trở đi, nên cả hai điều đúng.
            </li>
            <li>
              <b>Nếu</b> <M>{'a_{mid} < x'}</M>: với mọi <M>{'i \\le mid'}</M> có <M>{'a_i \\le a_{mid} < x'}</M>. Gán <M>{'lo = mid + 1'}</M> vẫn giữ (I).
            </li>
            <li>
              <b>Nếu</b> <M>{'a_{mid} \\ge x'}</M>: với mọi <M>{'i \\ge mid'}</M> có <M>{'a_i \\ge a_{mid} \\ge x'}</M>. Gán <M>{'hi = mid'}</M> vẫn giữ (II).
            </li>
            <li>
              <b>Vòng lặp dừng</b>: vì <M>{'lo \\le mid < hi'}</M>, mỗi lượt <M>{'hi - lo'}</M> giảm ít nhất 1.
            </li>
            <li>
              <b>Khi dừng</b> <M>{'lo = hi'}</M>: theo (I) mọi phần tử trước <M>{'lo'}</M> đều <M>{'< x'}</M>, theo (II) <M>{'a_{lo} \\ge x'}</M> nếu <M>{'lo < n'}</M>. Vậy <M>{'lo'}</M>{' '}
              là vị trí đầu tiên <M>{'\\ge x'}</M>.
            </li>
          </ul>
          <p>
            Cận trên chứng minh y hệt, chỉ thay <M>{'<'}</M> bằng <M>{'\\le'}</M> và <M>{'\\ge'}</M> bằng <M>{'>'}</M>. Vì dãy không giảm, các phần tử bằng <M>{'x'}</M> chiếm đúng đoạn{' '}
            <M>{'[\\text{cận dưới}, \\text{cận trên})'}</M>, nên số lượng bằng hiệu hai cận.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Sau mỗi lượt, độ dài vùng chưa xét <M>{'hi - lo'}</M> còn không quá một nửa (làm tròn lên). Sau <M>{'k'}</M> lượt còn không quá <M>{'\\lceil n / 2^k \\rceil'}</M>, nên số
            lượt không quá <M>{'\\lfloor \\log_2 n \\rfloor + 1'}</M>. Mỗi truy vấn tốn <M>{'O(\\log n)'}</M>, cả bài tốn <M>{'O(n + q \\log n)'}</M> thời gian và <M>{'O(n)'}</M> bộ nhớ
            để giữ dãy.
          </p>
          <p>Ước lượng cỡ dữ liệu chạy kịp trong 1 giây:</p>
          <ul>
            <li>
              C++: khoảng <M>{'10^8'}</M> phép tính đơn giản mỗi giây. Với <M>{'q \\log n'}</M>, <M>{'q'}</M> tới vài triệu vẫn kịp; giới hạn thật thường nằm ở việc đọc dữ liệu.
            </li>
            <li>
              Python: vòng lặp viết tay chậm hơn C++ nhiều lần. <M>{'q = 2 \\cdot 10^5'}</M> truy vấn tự cài cần khoảng 7 triệu lượt lặp, sát 1 giây. Bản dùng <code>bisect</code> chạy bằng
              C bên trong nên nhanh hơn hẳn; khi đi thi bằng Python nên dùng bản này.
            </li>
          </ul>
          <Timing />
        </div>
      </Sec>

      <Sec id="cai-dat">
        <p className="prose-ctq mb-3">
          Bản tự cài để hiểu từng bước; bản thư viện để đi thi. Hai bản cho cùng kết quả trên mọi bộ kiểm thử.
        </p>
        <CodePanel
          files={[
            { id: 'cpp', label: 'C++ tự cài', lang: 'cpp', src: cpp },
            { id: 'py', label: 'Python tự cài', lang: 'python', src: py },
            { id: 'cpp-lib', label: 'C++ thư viện', lang: 'cpp', src: cppLib },
            { id: 'py-lib', label: 'Python thư viện', lang: 'python', src: pyLib },
          ]}
          lineNotes={lineNotes}
          maxHeight="34rem"
        />
        <Callout>
          <p>
            Trong C++, <code>lower_bound(a.begin(), a.end(), x)</code> trả về iterator; trừ đi <code>a.begin()</code> để ra chỉ số. Trong Python, <code>bisect_left</code> và{' '}
            <code>bisect_right</code> lần lượt là cận dưới và cận trên.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Vòng lặp không dừng vì gán lo = mid"
          why={<p>Khi hi = lo + 1 thì mid = lo. Nếu a[mid] &lt; x, lệnh lo = mid không làm thay đổi gì và vòng lặp chạy mãi.</p>}
          wrong={'while (lo < hi) {\n    int mid = (lo + hi) / 2;\n    if (a[mid] < x) lo = mid;\n    else hi = mid;\n}'}
          right={'while (lo < hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] < x) lo = mid + 1;  // mid chắc chắn không phải đáp án\n    else hi = mid;\n}'}
        />
        <Mistake
          title="2. Tràn số khi tính mid"
          why={
            <p>
              Khi tìm nhị phân trên giá trị (bài B7), lo và hi có thể tới 2·10^9. Tổng lo + hi vượt giới hạn int (khoảng 2,1·10^9) và thành số âm.
            </p>
          }
          wrong={'int lo = 0, hi = 2000000000;\nint mid = (lo + hi) / 2;   // lo + hi tràn int'}
          right={'int lo = 0, hi = 2000000000;\nint mid = lo + (hi - lo) / 2;   // hi - lo không tràn'}
        />
        <Mistake
          title="3. Đọc a[pos] khi pos = n"
          why={<p>Cận dưới trả về n khi không có phần tử nào ≥ x. Truy cập a[n] là đọc ngoài mảng: chương trình có thể in rác hoặc dừng đột ngột.</p>}
          wrong={'int pos = lowerBound(a, x);\nif (a[pos] == x) cout << "CO";'}
          right={'int pos = lowerBound(a, x);\nif (pos < n && a[pos] == x) cout << "CO";'}
        />
        <Mistake
          title="4. Tìm nhị phân trên mảng chưa sắp xếp"
          why={<p>Lập luận "bỏ nửa trái" chỉ đúng khi dãy không giảm. Với dãy lộn xộn, lower_bound vẫn trả về một số nhưng số đó vô nghĩa.</p>}
          wrong={'vector<int> a = {5, 1, 9, 3};\nint pos = lower_bound(a.begin(), a.end(), 3) - a.begin();'}
          right={'vector<int> a = {5, 1, 9, 3};\nsort(a.begin(), a.end());   // 1 3 5 9\nint pos = lower_bound(a.begin(), a.end(), 3) - a.begin();'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <p>Nghĩ đến tìm kiếm nhị phân khi:</p>
          <ul>
            <li>Dãy đã sắp xếp, hoặc được phép sắp xếp mà không làm mất thông tin cần hỏi.</li>
            <li>Có nhiều truy vấn dạng "phần tử đầu tiên ≥ x", "bao nhiêu phần tử ≤ x", "bao nhiêu phần tử trong [L, R]". Câu cuối bằng cận trên của R trừ cận dưới của L.</li>
            <li>Có một tính chất đơn điệu: từ một vị trí nào đó trở đi điều kiện luôn đúng. Đây là cửa vào bài B7 (tìm kiếm nhị phân theo kết quả).</li>
          </ul>
          <p>Không dùng được, hoặc không đáng dùng, khi:</p>
          <ul>
            <li>Chỉ có một truy vấn trên dãy chưa sắp: tìm tuần tự O(n) nhanh hơn sắp xếp O(n log n).</li>
            <li>Dãy bị chèn, xóa xen giữa các truy vấn: dùng set, multiset (bài F10) hoặc cây Fenwick (bài F13).</li>
            <li>Điều kiện không đơn điệu, ví dụ tìm đỉnh của một hàm tăng rồi giảm: dùng tìm kiếm tam phân (bài B8).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm trong đoạn',
              level: 'dễ',
              statement: <p>Cho dãy n số nguyên (chưa sắp xếp) và q truy vấn L R. Với mỗi truy vấn, đếm số phần tử có giá trị nằm trong [L, R]. n, q ≤ 2·10^5.</p>,
              hints: [<>Thứ tự ban đầu của dãy có ảnh hưởng đến câu trả lời không?</>, <>Sau khi sắp xếp, số phần tử ≤ R là cận trên của R.</>],
              solution: (
                <p>
                  Sắp xếp dãy. Đáp án mỗi truy vấn là upper_bound(R) − lower_bound(L). Độ phức tạp O((n + q) log n).
                </p>
              ),
            },
            {
              title: 'Xếp hạng',
              level: 'dễ',
              statement: <p>Lớp có n bạn với điểm số cho trước. Có q câu hỏi: nếu một bạn được x điểm thì có bao nhiêu bạn điểm cao hơn hẳn x?</p>,
              hints: [<>Số bạn có điểm ≤ x là bao nhiêu sau khi sắp xếp?</>],
              solution: <p>Sắp xếp điểm. Đáp án là n − upper_bound(x).</p>,
            },
            {
              title: 'Cặp có tổng không quá K',
              level: 'trung bình',
              statement: <p>Cho dãy n số nguyên và số K. Đếm số cặp chỉ số i &lt; j sao cho a_i + a_j ≤ K. n ≤ 2·10^5, kết quả có thể vượt int.</p>,
              hints: [
                <>Đếm cặp không phụ thuộc thứ tự ban đầu, nên có thể sắp xếp.</>,
                <>Cố định i. Các j &gt; i hợp lệ là các j có a_j ≤ K − a_i, tạo thành một đoạn liền.</>,
              ],
              solution: (
                <p>
                  Sắp xếp. Với mỗi i, gọi p = upper_bound(K − a_i) trên toàn dãy; số j hợp lệ là max(0, p − (i + 1)). Cộng dồn bằng long long. O(n log n). Bài này còn giải được bằng hai con
                  trỏ (bài B11).
                </p>
              ),
            },
            {
              title: 'Dãy bị xoay vòng',
              level: 'khó',
              statement: (
                <p>
                  Một dãy tăng ngặt gồm n phần tử phân biệt bị cắt ở một chỗ và đổi chỗ hai phần, ví dụ 7 9 12 1 3 5. Tìm vị trí phần tử nhỏ nhất bằng O(log n) phép so sánh.
                </p>
              ),
              hints: [
                <>So mỗi phần tử với phần tử cuối a[n−1]. Những phần tử nào lớn hơn a[n−1]?</>,
                <>Điều kiện "a[i] ≤ a[n−1]" sai ở phần đầu và đúng ở phần sau: một tính chất đơn điệu.</>,
              ],
              solution: (
                <p>
                  Tìm vị trí đầu tiên có a[i] ≤ a[n−1] bằng đúng khung cận dưới, chỉ thay phép so sánh: nếu a[mid] &gt; a[n−1] thì lo = mid + 1, ngược lại hi = mid. Vị trí tìm được là phần tử
                  nhỏ nhất.
                </p>
              ),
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
