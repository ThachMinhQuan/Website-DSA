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
        <Problem name="Bộ sưu tập tem" file={meta.problemFile}>
          <p>
            Một dãy <M>{'n'}</M> con tem, con thứ i thuộc mẫu <M>{'a_i'}</M>. Với mỗi câu hỏi <M>{'(l, r)'}</M>, cho biết các tem từ l tới r gồm bao nhiêu mẫu khác nhau.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n, q'}</M>; dòng 2 là dãy a; <M>{'q'}</M> dòng tiếp, mỗi dòng <M>{'l\\ r'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'q'}</M> dòng, đáp án theo đúng thứ tự câu hỏi.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n, q \\le 3 \\cdot 10^4'}</M>; <M>{'0 \\le a_i \\le 10^6'}</M>. (C++ chạy được tới <M>{'10^5'}</M>; giới hạn chọn để Python cũng kịp.)
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Mỗi câu hỏi đếm bằng mảng đánh dấu tốn <M>{'O(n)'}</M>, tổng <M>{'O(nq) = 9 \\cdot 10^8'}</M>. Nhưng nếu đã có đáp án của <M>{'[l, r]'}</M>, đáp án của <M>{'[l, r+1]'}</M> có ngay:
            thêm <M>{'a_{r+1}'}</M> vào mảng đếm, nếu đếm của nó từ 0 thành 1 thì có thêm một mẫu.
          </p>
          <p>
            Vậy giữ một cửa sổ <M>{'[\\text{curL}, \\text{curR}]'}</M> cùng mảng đếm, và trượt hai mép tới từng câu hỏi. Chi phí là tổng quãng đường hai mép đi. Nếu xử lý theo thứ tự đề, quãng
            đường có thể là <M>{'O(nq)'}</M> (mép chạy qua chạy lại).
          </p>
          <p>
            <b>Mo:</b> đọc hết câu hỏi rồi <b>sắp xếp lại</b>: chia chỉ số thành khối dài <M>{'B'}</M>, xếp theo khối của l, trong cùng khối xếp theo r. Trong một khối, r chỉ đi một chiều (≤ n
            bước), còn l chỉ dao động trong khối (≤ B bước mỗi câu). Tổng <M>{'O(n \\cdot n/B + q \\cdot B)'}</M>, chọn <M>{'B = n / \\sqrt{q}'}</M> được <M>{'O(n\\sqrt{q})'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Hàng trên liệt kê các câu hỏi theo thứ tự xử lý. Ô viền dày là phần tử vừa thêm, ô chấm mờ là phần tử vừa bỏ; mảng đếm bên dưới cập nhật theo. So hai bộ "Đề xếp xấu" để thấy số bước di
          chuyển khi sắp theo Mo và khi giữ thứ tự đề.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ví dụ 1: n = 8, q = 4, B = ⌊8 / √4⌋ = 4. Khối của l: [1,4] → 0, [3,6] → 0, [2,8] → 0, [5,5] → 1. Khối 0 xếp theo r tăng: #1, #2, #3, rồi tới #4.</p>
        <HandTrace def={sim} input={'8 4\n1 2 1 3 2 2 4 1\n1 4\n3 6\n2 8\n5 5'} anchors={['ghi']} cols={['curL', 'curR', 'khác nhau', 'số bước']} caption="Trạng thái lúc ghi đáp án từng câu hỏi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đúng:</b> bất biến là cnt[x] bằng số lần x xuất hiện trong <M>{'a[\\text{curL}..\\text{curR}]'}</M> và distinctNow là số x có cnt[x] &gt; 0. Mỗi bước thêm/bớt giữ bất biến. Khi
            curL = l, curR = r thì distinctNow chính là đáp án; thứ tự xử lý không ảnh hưởng đáp án, chỉ ảnh hưởng thời gian.
          </p>
          <p>
            <b>Số bước:</b> có <M>{'\\lceil n/B \\rceil'}</M> khối. Trong mỗi khối r đơn điệu nên đi ≤ n bước, cộng ≤ n bước khi sang khối mới: tổng <M>{'O(n^2/B)'}</M>. Giữa hai câu hỏi liên
            tiếp cùng khối, l đi ≤ B; sang khối mới ≤ 2B: tổng <M>{'O(qB)'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Sắp xếp <M>{'O(q \\log q)'}</M>, di chuyển <M>{'O(n\\sqrt{q})'}</M>, bộ nhớ <M>{'O(n + q + V)'}</M> với V là giá trị lớn nhất (mảng đếm). n = q = 3·10^4: khoảng 10^7 bước.
          </p>
          <ul>
            <li>C++: mảng đếm cỡ 10^6 + 1 khai báo toàn cục. Mẹo "khối lẻ xếp r giảm dần" giảm khoảng một nửa bước của r.</li>
            <li>Python: viết thêm/bớt thẳng trong vòng lặp, không gọi hàm, vì mỗi lời gọi hàm rất đắt khi lặp hàng triệu lần.</li>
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
            Khung Mo dùng lại được cho mọi bài có thao tác add/remove nhanh: đếm cặp bằng nhau trong đoạn, tổng bình phương tần suất, mode… Chỉ cần thay hai hàm thêm và bớt.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Thu hẹp trước khi mở rộng"
          why={<p>Hai câu hỏi rời nhau: thu hẹp trước có thể đẩy curL vượt quá curR + 1, bỏ phần tử không có trong cửa sổ, cnt âm.</p>}
          wrong={'while (curL < l) removeOne(a[curL++]);\nwhile (curR < r) add(a[++curR]);'}
          right={'while (curR < r) add(a[++curR]);\nwhile (curL > l) add(a[--curL]);\nwhile (curR > r) removeOne(a[curR--]);\nwhile (curL < l) removeOne(a[curL++]);'}
        />
        <Mistake
          title="2. In đáp án theo thứ tự đã sắp"
          why={<p>Đề hỏi theo thứ tự gốc. Phải lưu chỉ số gốc của mỗi câu hỏi và ghi ans[id].</p>}
          wrong={'for (int id : order) { ...; cout << distinctNow << "\\n"; }'}
          right={'for (int id : order) { ...; ans[id] = distinctNow; }\nfor (int i = 0; i < q; i++) cout << ans[i] << "\\n";'}
        />
        <Mistake
          title="3. Sắp chỉ theo l"
          why={<p>Trong cùng khoảng l, r nhảy lung tung: quay về O(nq).</p>}
          wrong={'sort(..., [&](int x, int y) { return L[x] < L[y]; });'}
          right={'sort(..., [&](int x, int y) {\n    if (L[x] / B != L[y] / B) return L[x] / B < L[y] / B;\n    return R[x] < R[y];\n});'}
        />
        <Mistake
          title="4. Khởi tạo cửa sổ curL = curR = 0"
          why={<p>Cửa sổ [0, 0] đã chứa a[0] nhưng cnt chưa đếm nó. Cửa sổ rỗng là curL = 0, curR = −1.</p>}
          wrong={'int curL = 0, curR = 0;'}
          right={'int curL = 0, curR = -1;  // cửa sổ rỗng'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều truy vấn đoạn, không có cập nhật (hoặc có, với Mo có cập nhật), đề cho đọc hết trước.</li>
            <li>Đại lượng khó gộp hai nửa (số giá trị khác nhau, tần suất lớn nhất) nhưng thêm/bớt một phần tử thì dễ.</li>
            <li>n, q cỡ 10^5 và O(n√n) chấp nhận được.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Số cặp bằng nhau',
              level: 'dễ',
              statement: <p>Với mỗi đoạn [l, r], đếm số cặp i &lt; j trong đoạn mà a_i = a_j.</p>,
              hints: [<>Thêm x: số cặp tăng thêm cnt[x] (trước khi tăng).</>],
              solution: <p>add: pairs += cnt[x]++; remove: pairs −= −−cnt[x]. Khung Mo như bài mẫu.</p>,
            },
            {
              title: 'Tổng sức mạnh đoạn',
              level: 'trung bình',
              statement: <p>Với mỗi đoạn, tính Σ cnt[x]² · x trên mọi giá trị x xuất hiện trong đoạn.</p>,
              hints: [<>cnt từ c thành c + 1 thì tổng đổi (2c + 1) · x.</>],
              solution: <p>add/remove cập nhật tổng theo hiệu bình phương, O(1). Tổng O(n√q). Nhớ long long.</p>,
            },
            {
              title: 'Giá trị xuất hiện nhiều nhất',
              level: 'khó',
              statement: <p>Với mỗi đoạn, in số lần xuất hiện lớn nhất của một giá trị.</p>,
              hints: [<>Giữ thêm mảng f[c] = số giá trị có đúng c lần xuất hiện.</>, <>Bỏ phần tử: nếu f[best] về 0 thì best giảm 1.</>],
              solution: <p>add: f[cnt[x]]−−, cnt[x]++, f[cnt[x]]++, best = max(best, cnt[x]). remove ngược lại, và nếu f[best] = 0 thì best−−. O(1) mỗi bước.</p>,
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
