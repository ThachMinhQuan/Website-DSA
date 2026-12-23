import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Đếm nghịch thế" file={meta.problemFile}>
          <p>
            Cho dãy <M>{'a_1, \\dots, a_n'}</M>. Đếm số cặp chỉ số <M>{'i < j'}</M> mà <M>{'a_i > a_j'}</M> (các cặp như vậy gọi là <b>nghịch thế</b>).
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n'}</M>; dòng 2 gồm <M>{'n'}</M> số nguyên.
          </p>
          <p>
            <b>Kết quả ra:</b> số nghịch thế.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>; <M>{'|a_i| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Xét mọi cặp tốn <M>{'n(n-1)/2 \\approx 2 \\cdot 10^{10}'}</M> phép so sánh: quá chậm. Nổi bọt (bài B1) đếm đúng nhưng cũng <M>{'O(n^2)'}</M>.
          </p>
          <p>
            <b>Chia để trị.</b> Cắt dãy làm đôi. Mỗi nghịch thế hoặc nằm gọn trong nửa trái, hoặc gọn trong nửa phải, hoặc có một phần tử ở mỗi nửa. Hai loại đầu đếm bằng đệ quy. Loại thứ ba
            là phần khó, nhưng dễ đếm nếu cả hai nửa đã được sắp xếp: không cần biết thứ tự bên trong mỗi nửa, chỉ cần biết phần tử nào ở nửa nào.
          </p>
          <p>
            <b>Trộn hai dãy đã sắp.</b> Hai con trỏ <M>{'i'}</M> (nửa trái) và <M>{'j'}</M> (nửa phải); mỗi bước lấy phần tử nhỏ hơn đưa vào mảng tạm. Khi lấy <M>{'a_j'}</M> bên phải vì nó
            nhỏ hơn <M>{'a_i'}</M>, thì nó cũng nhỏ hơn mọi phần tử còn lại bên trái <M>{'a_i, \\dots, a_{m-1}'}</M> (vì nửa trái tăng dần). Vậy cộng ngay <M>{'m - i'}</M> nghịch thế.
          </p>
          <MB>{'\\text{inv}(l, r) = \\text{inv}(l, m) + \\text{inv}(m, r) + \\sum_{\\text{lấy } a_j \\text{ bên phải}} (m - i)'}</MB>
          <p>Kết quả phụ: cả dãy được sắp xếp. Đây chính là sắp xếp trộn (merge sort).</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Dòng trên cùng là ngăn xếp đệ quy, các đoạn [l, r) từ ngoài vào trong. Khi trộn, mảng a có ngoặc đánh dấu hai nửa và hai con trỏ i, j; mảng tạm bên dưới lớn dần. Bật chế độ đoán
          trước để tự quyết định lấy bên nào và cộng bao nhiêu nghịch thế.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Dãy 3 7 1 8 2 6 4 5, chỉ ghi các lần lấy phần tử bên phải (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'3 7 1 8 2 6 4 5'} anchors={['lay-phai']} cols={['l', 'r', 'i', 'j', 'nghịch thế']} caption="Mỗi lần lấy bên phải cộng m − i nghịch thế; i, j là vị trí sau khi lấy" />
        <p className="prose-ctq">Tổng cuối cùng là 13, khớp với ví dụ 1.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Trộn đúng.</b> Bất biến: tmp[l..k) chứa k − l phần tử nhỏ nhất của hai nửa, đã sắp. Mỗi bước lấy phần tử nhỏ nhất trong hai phần tử đầu, mà đó là phần tử nhỏ nhất còn lại vì
            hai nửa tăng dần.
          </p>
          <p>
            <b>Đếm đúng, không trùng, không sót.</b> Một cặp (x ở trái, y ở phải) là nghịch thế khi x &gt; y. Cặp đó được đếm đúng một lần: lúc y được lấy ra, x còn nằm trong a[i..m) (vì x
            &gt; y nên x chưa được lấy, nhờ dấu ≤ các x bằng y đã được lấy trước). Ngược lại, mọi x còn lại trong a[i..m) lúc đó đều ≥ a[i] &gt; y. Vậy m − i đúng bằng số x tạo nghịch thế với y.
          </p>
          <p>
            Đếm trên dãy đã sắp không làm sai: việc sắp lại hai nửa chỉ đổi thứ tự bên trong mỗi nửa, không đổi việc phần tử nào thuộc nửa nào.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Cây đệ quy có <M>{'\\log_2 n'}</M> tầng, mỗi tầng trộn tổng cộng <M>{'n'}</M> phần tử: <M>{'T(n) = 2T(n/2) + O(n) = O(n \\log n)'}</M>. Với <M>{'n = 2 \\cdot 10^5'}</M> là
            khoảng <M>{'3{,}6 \\cdot 10^6'}</M> bước. Bộ nhớ <M>{'O(n)'}</M> cho mảng tạm.
          </p>
          <ul>
            <li>C++: nhanh, cấp phát tmp một lần ở main để dùng chung.</li>
            <li>Python: cắt mảng (slice) để chép phần còn lại nhanh hơn vòng while; vẫn chậm hơn C++ nhiều lần (xem số đo).</li>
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
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Cách khác: duyệt từ trái sang phải, đếm số phần tử đã gặp lớn hơn a[j] bằng cây Fenwick (bài F13) trên giá trị đã nén (B12). Cũng <M>{'O(n \\log n)'}</M>, và dùng được cả khi cần
            đếm trực tuyến.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng int cho số nghịch thế"
          why={<p>Dãy giảm dần 2·10^5 phần tử có khoảng 2·10^10 nghịch thế, vượt int (khoảng 2,1·10^9).</p>}
          wrong={'int inv = mergeCount(a, tmp, 0, n);'}
          right={'long long inv = mergeCount(a, tmp, 0, n);'}
        />
        <Mistake
          title="2. Dùng < thay cho ≤ khi so sánh"
          why={<p>Hai số bằng nhau thì lấy bên phải trước và cộng m − i, đếm cả các cặp bằng nhau là nghịch thế. Với dãy 1 1, kết quả ra 1 thay vì 0.</p>}
          wrong={'if (a[i] < a[j]) tmp[k++] = a[i++];'}
          right={'if (a[i] <= a[j]) tmp[k++] = a[i++];'}
        />
        <Mistake
          title="3. Cộng 1 thay vì m − i"
          why={<p>a[j] nhỏ hơn mọi phần tử còn lại bên trái, không chỉ a[i]. Cộng 1 chỉ đếm cặp (a[i], a[j]).</p>}
          wrong={'else { inv += 1; tmp[k++] = a[j++]; }'}
          right={'else { inv += m - i; tmp[k++] = a[j++]; }'}
        />
        <Mistake
          title="4. Quên chép tmp về a"
          why={<p>Lời gọi cha cần hai nửa đã sắp trong a. Thiếu bước chép, cha trộn hai nửa chưa sắp và đếm sai.</p>}
          wrong={'while (j < r) tmp[k++] = a[j++];\nreturn inv;'}
          right={'while (j < r) tmp[k++] = a[j++];\nfor (int t = l; t < r; t++) a[t] = tmp[t];\nreturn inv;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đếm cặp (i &lt; j) thỏa một điều kiện so sánh giữa a_i và a_j, n tới 10^5 hoặc 10^6.</li>
            <li>Số lần đổi chỗ hai phần tử kề nhau ít nhất để sắp dãy: chính là số nghịch thế.</li>
            <li>Cần sắp ổn định, hoặc sắp danh sách liên kết, hoặc dữ liệu quá lớn phải trộn từng phần.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm cặp a_i > 2·a_j',
              level: 'trung bình',
              statement: <p>Đếm cặp i &lt; j với a_i &gt; 2·a_j, n ≤ 2·10^5.</p>,
              hints: [<>Trước khi trộn, dùng thêm một vòng hai con trỏ trên hai nửa đã sắp để đếm.</>],
              solution: <p>Với mỗi j bên phải, con trỏ i bên trái tiến tới phần tử đầu tiên có a_i &gt; 2a_j; cộng m − i. Hai con trỏ chỉ tiến nên thêm O(n) mỗi tầng. Tổng O(n log n).</p>,
            },
            {
              title: 'Xếp hàng theo chiều cao, n lớn',
              level: 'dễ',
              statement: <p>Như bài luyện tập của B1 nhưng n ≤ 2·10^5: số lần đổi chỗ hai bạn đứng cạnh nhau ít nhất để hàng tăng dần.</p>,
              hints: [<>Đáp án là số nghịch thế.</>],
              solution: <p>Dùng đúng code của bài này, O(n log n).</p>,
            },
            {
              title: 'Tổng nghịch thế có trọng số',
              level: 'khó',
              statement: <p>Tính tổng (a_i − a_j) trên mọi nghịch thế (i &lt; j, a_i &gt; a_j), n ≤ 2·10^5.</p>,
              hints: [<>Khi lấy a_j bên phải, các phần tử a[i..m) đều tạo nghịch thế với nó.</>, <>Cần tổng của a[i..m): dùng tổng hậu tố của nửa trái.</>],
              solution: <p>Khi lấy a_j bên phải, cộng (tổng a[i..m)) − (m − i)·a_j. Tổng a[i..m) tính bằng mảng cộng dồn của nửa trái đã sắp (B9). Vẫn O(n log n).</p>,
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
