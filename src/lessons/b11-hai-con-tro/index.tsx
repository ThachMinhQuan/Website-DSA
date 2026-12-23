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
        <Problem name="Cửa sổ ngân sách" file={meta.problemFile}>
          <p>
            Một cửa hàng ghi doanh thu <M>{'n'}</M> ngày liên tiếp, <M>{'a_0, a_1, \\dots, a_{n-1}'}</M> (đều không âm). Với ngưỡng <M>{'S'}</M>, hãy cho biết:
          </p>
          <ul className="list-disc pl-6">
            <li>độ dài lớn nhất của một đoạn ngày liên tiếp có tổng doanh thu không quá <M>{'S'}</M>;</li>
            <li>số đoạn ngày liên tiếp (khác rỗng) có tổng không quá <M>{'S'}</M>.</li>
          </ul>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n, S'}</M>; dòng 2 là <M>{'n'}</M> số <M>{'a_i'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> dòng 1 là độ dài lớn nhất (0 nếu không có đoạn nào), dòng 2 là số đoạn.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le a_i \\le 10^9'}</M>; <M>{'0 \\le S \\le 10^{15}'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử mọi đoạn <M>{'[l, r]'}</M> là <M>{'O(n^2)'}</M>, khoảng <M>{'2 \\cdot 10^{10}'}</M> phép với <M>{'n = 2 \\cdot 10^5'}</M>. Quá chậm.
          </p>
          <p>
            Quan sát then chốt: vì <M>{'a_i \\ge 0'}</M>, nếu đoạn <M>{'[l, r]'}</M> có tổng <M>{'\\le S'}</M> thì mọi đoạn con của nó cũng vậy. Gọi <M>{'L(r)'}</M> là chỉ số nhỏ nhất sao cho{' '}
            <M>{'[L(r), r]'}</M> có tổng <M>{'\\le S'}</M>. Khi r tăng, tổng chỉ có thể lớn thêm nên <M>{'L(r)'}</M> không bao giờ giảm.
          </p>
          <p>
            Vậy giữ một cửa sổ <M>{'[l, r]'}</M>: mỗi bước đẩy r sang phải, nếu tổng vượt S thì đẩy l sang phải tới khi hết vượt. Hai mép cửa sổ chỉ tiến, không lùi. Với mỗi r, có đúng{' '}
            <M>{'r - l + 1'}</M> đoạn kết thúc tại r có tổng <M>{'\\le S'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Ô gạch là cửa sổ hiện tại, ô xanh đậm là phần tử vừa thêm, ô chấm mờ là phần tử đã bị bỏ. Thanh ngang so tổng cửa sổ với S. Bộ "l phải chạy dài" cho thấy một lần while có thể chạy
          nhiều bước, nhưng cả bài l chỉ đi tối đa n bước.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ví dụ 1, a = 2 1 5 1 3 2 4, S = 9 (sinh từ mô phỏng, chỉ lấy các bước cập nhật):</p>
        <HandTrace def={sim} input={'7 9\n2 1 5 1 3 2 4'} anchors={['cap-nhat']} cols={['l', 'r', 'tổng', 'dài nhất', 'số đoạn']} caption="Trạng thái cửa sổ sau mỗi giá trị của r" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> sau vòng while, <M>{'l = L(r)'}</M>. Chứng minh bằng quy nạp. Giả sử trước khi thêm <M>{'a_r'}</M> ta có <M>{'l = L(r-1)'}</M>. Mọi <M>{'x < L(r-1)'}</M> có{' '}
            <M>{'\\text{tổng}[x, r-1] > S'}</M>, nên <M>{'\\text{tổng}[x, r] \\ge \\text{tổng}[x, r-1] > S'}</M>: không cần xét x nhỏ hơn l, tức <M>{'L(r) \\ge l'}</M>. While bỏ dần phần tử đầu và
            dừng ở chỉ số đầu tiên mà tổng <M>{'\\le S'}</M>, đó chính là <M>{'L(r)'}</M>.
          </p>
          <p>
            Từ bất biến: đoạn dài nhất kết thúc tại r là <M>{'[l, r]'}</M>, và các đoạn kết thúc tại r thỏa điều kiện là đúng <M>{'[x, r]'}</M> với <M>{'l \\le x \\le r'}</M>. Lấy max và cộng theo
            mọi r cho hai đáp án.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            r tiến n lần, l tiến tối đa n lần: <M>{'O(n)'}</M> thời gian, <M>{'O(n)'}</M> bộ nhớ cho dãy (thuật toán chỉ cần O(1) thêm).
          </p>
          <ul>
            <li>C++: tổng cửa sổ tới 2·10^14 và số đoạn tới n(n+1)/2 ≈ 2·10^10, cả hai dùng long long.</li>
            <li>Python: số nguyên không tràn, nhưng tránh đặt tên biến là sum (che hàm có sẵn).</li>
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
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Khung chung của cửa sổ trượt: <b>thêm phải → co trái tới khi hợp lệ → cập nhật đáp án</b>. Đổi điều kiện "tổng ≤ S" thành "không có ký tự lặp", "tối đa k số khác nhau"… là được
            nhiều bài khác, miễn điều kiện vẫn giữ tính chất: đoạn hợp lệ thì đoạn con cũng hợp lệ.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng cửa sổ trượt khi dãy có số âm"
          why={<p>Bỏ phần tử đầu có thể làm tổng tăng, L(r) không còn đơn điệu. Kiểm tra a_i ≥ 0 trước khi chọn cách này.</p>}
          wrong={'// a có số âm: 5 -10 4, S = 3\nwhile (sum > S) sum -= a[l++];'}
          right={'// có số âm: dùng mảng cộng dồn và tìm theo tổng (B9, B12)\n// hoặc chứng minh lại tính đơn điệu trước khi trượt'}
        />
        <Mistake
          title="2. Đặt lại l về 0 mỗi lần tăng r"
          why={<p>Mất toàn bộ lợi ích, quay lại O(n²).</p>}
          wrong={'for (int r = 0; r < n; r++) {\n    int l = 0; long long sum = 0;  // tính lại từ đầu\n    ...\n}'}
          right={'int l = 0; long long sum = 0;     // giữ qua mọi r\nfor (int r = 0; r < n; r++) { ... }'}
        />
        <Mistake
          title="3. Số đoạn đếm bằng int"
          why={<p>n = 2·10^5 thì số đoạn tới khoảng 2·10^10, tràn int.</p>}
          wrong={'int count = 0;'}
          right={'long long count = 0;'}
        />
        <Mistake
          title="4. Quên cửa sổ có thể rỗng"
          why={<p>Khi a[r] &gt; S, while bỏ cả a[r], l = r + 1. Độ dài r − l + 1 = 0 là đúng; nhưng nếu code đọc a[l] ngay sau đó thì có thể ra ngoài mảng.</p>}
          wrong={'while (sum > S) sum -= a[l++];\nint first = a[l];   // l có thể bằng n'}
          right={'while (sum > S) sum -= a[l++];\nif (l <= r) { int first = a[l]; ... }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tìm đoạn con liên tiếp dài nhất / ngắn nhất / đếm số đoạn thỏa một điều kiện.</li>
            <li>Điều kiện có tính "co lại vẫn đúng" (hoặc "mở rộng vẫn đúng"): tổng không âm ≤ S, số phần tử khác nhau ≤ k, không lặp ký tự.</li>
            <li>Dãy đã sắp xếp và tìm cặp có tổng / hiệu cho trước: hai con trỏ từ hai đầu.</li>
            <li>n tới 10^5–10^6 mà lời giải ngây thơ là O(n²) duyệt mọi đoạn.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đoạn ngắn nhất có tổng ≥ S',
              level: 'dễ',
              statement: <p>Dãy n ≤ 10^6 số dương. Tìm độ dài ngắn nhất của đoạn liên tiếp có tổng ≥ S.</p>,
              hints: [<>Thêm phải; khi tổng ≥ S thì vừa cập nhật đáp án vừa co trái.</>],
              solution: <p>Trong vòng while (sum ≥ S): best = min(best, r − l + 1); sum −= a[l++]. O(n).</p>,
            },
            {
              title: 'Xâu con dài nhất không lặp ký tự',
              level: 'trung bình',
              statement: <p>Xâu độ dài ≤ 10^6 gồm chữ thường. Tìm độ dài xâu con liên tiếp dài nhất mà không ký tự nào xuất hiện hai lần.</p>,
              hints: [<>Giữ mảng đếm 26 ô cho cửa sổ.</>, <>Khi ký tự vừa thêm có đếm 2, co trái tới khi về 1.</>],
              solution: <p>Cửa sổ trượt với cnt[26]: thêm s[r], while (cnt[s[r]] &gt; 1) cnt[s[l++]]−−; best = max(best, r − l + 1). O(n).</p>,
            },
            {
              title: 'Đoạn có đúng k số khác nhau',
              level: 'khó',
              statement: <p>Dãy n ≤ 2·10^5 số. Đếm số đoạn liên tiếp có đúng k giá trị khác nhau.</p>,
              hints: [<>"Đúng k" không có tính co lại vẫn đúng, nhưng "tối đa k" thì có.</>, <>Đúng k = (tối đa k) − (tối đa k − 1).</>],
              solution: <p>Viết hàm f(k) đếm đoạn có tối đa k giá trị khác nhau bằng cửa sổ trượt (đếm tần suất bằng map hoặc nén tọa độ B12). Đáp án f(k) − f(k − 1). O(n log n).</p>,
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
