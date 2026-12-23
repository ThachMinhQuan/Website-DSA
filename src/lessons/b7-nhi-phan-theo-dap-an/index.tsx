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
        <Problem name="Cắt gỗ" file={meta.problemFile}>
          <p>
            Có <M>{'n'}</M> khúc gỗ dài <M>{'a_1, \\dots, a_n'}</M>. Cần cắt ra ít nhất <M>{'m'}</M> khúc có cùng độ dài nguyên <M>{'L'}</M> (không được nối các khúc, phần thừa bỏ đi). Tìm{' '}
            <M>{'L'}</M> lớn nhất. Nếu không thể (kể cả với <M>{'L = 1'}</M>), in 0.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n'}</M> và <M>{'m'}</M>; dòng 2 gồm <M>{'n'}</M> số <M>{'a_i'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> <M>{'L'}</M> lớn nhất, hoặc 0.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 10^5'}</M>; <M>{'1 \\le m \\le 2 \\cdot 10^9'}</M>; <M>{'1 \\le a_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử mọi L từ <M>{'\\max a_i'}</M> xuống 1, mỗi lần đếm <M>{'O(n)'}</M>: tới <M>{'10^9 \\cdot 10^5'}</M> phép tính. Nhưng với một L cho trước thì kiểm tra rất dễ:
          </p>
          <MB>{'\\text{cnt}(L) = \\sum_{i} \\left\\lfloor \\frac{a_i}{L} \\right\\rfloor \\ \\ge\\ m \\ ?'}</MB>
          <p>
            Và <M>{'\\text{cnt}(L)'}</M> giảm khi L tăng. Vậy trục đáp án chia làm hai đoạn liền: <M>{'1, \\dots, \\text{ans}'}</M> đều đạt, từ <M>{'\\text{ans} + 1'}</M> trở đi đều không
            đạt. Tìm ranh giới đó bằng tìm kiếm nhị phân (bài B6), chỉ khác là thay vì tìm trong mảng, ta tìm trên trục giá trị của đáp án.
          </p>
          <p>Công thức chung: "tìm giá trị lớn nhất (nhỏ nhất) sao cho điều kiện đúng" + điều kiện đơn điệu + kiểm tra được nhanh = tìm nhị phân theo đáp án.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Hàng trên là trục đáp án L: sau mỗi lần thử, phần chắc chắn đạt (bên trái lo) và chắc chắn không đạt (bên phải hi) lớn dần. Hàng dưới cắt thật các khúc gỗ với L = mid: mỗi khúc tô
          màu là một khúc dùng được, phần nhạt ở cuối là phần thừa.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">m = 10, các khúc 25 37 18 40 (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'10\n25 37 18 40'} anchors={['kiem-tra']} cols={['lo', 'hi', 'mid', 'số khúc']} caption="Mỗi lần gọi hàm kiểm tra" />
        <p className="prose-ctq">Chỉ cần khoảng log₂ 40 ≈ 6 lần kiểm tra thay vì 40 lần.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đơn điệu.</b> Nếu <M>{'L < L\''}</M> thì <M>{'\\lfloor a/L \\rfloor \\ge \\lfloor a/L\' \\rfloor'}</M> với mọi a, nên <M>{'\\text{cnt}(L) \\ge \\text{cnt}(L\')'}</M>. Vậy
            nếu L' đạt thì L đạt.
          </p>
          <p>
            <b>Bất biến.</b> Mọi L &lt; lo đều đạt (và ans là lớn nhất trong số đã thử đạt, hoặc 0), mọi L &gt; hi đều không đạt. Khi mid đạt: mọi L ≤ mid đạt, đặt lo = mid + 1 giữ bất biến.
            Khi mid không đạt: mọi L ≥ mid không đạt, đặt hi = mid − 1. Khoảng [lo, hi] ngắn đi ít nhất 1 mỗi vòng nên vòng lặp dừng.
          </p>
          <p>
            <b>Kết thúc.</b> Khi lo = hi + 1, mọi L ≤ hi đạt và mọi L ≥ lo không đạt. Lần thử đạt cuối cùng chính là L = hi (nếu hi ≥ 1), đúng là giá trị ans đang giữ.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            <M>{'\\log_2 (\\max a_i) \\le 30'}</M> lần kiểm tra, mỗi lần <M>{'O(n)'}</M>: tổng <M>{'O(n \\log A)'}</M> ≈ <M>{'3 \\cdot 10^6'}</M> phép chia. Bộ nhớ <M>{'O(n)'}</M>.
          </p>
          <ul>
            <li>C++: tổng số khúc với L = 1 tới 10^14, cần long long.</li>
            <li>Python: sum với generator cho mỗi lần kiểm tra; 30 lần trên 10^5 số vẫn nhanh (xem số đo).</li>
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
          maxHeight="32rem"
        />
        <Callout>
          <p>
            Tìm giá trị nhỏ nhất thỏa điều kiện thì làm đối xứng: đạt thì ans = mid, hi = mid − 1; không đạt thì lo = mid + 1. Đáp án là số thực (ví dụ cắt gỗ độ dài thực): lặp cố định
            khoảng 100 lần với lo, hi kiểu double thay cho điều kiện lo ≤ hi.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Tổng số khúc bị tràn int"
          why={<p>L = 1 thì tổng là tổng mọi a_i, tới 10^14. Tràn int làm hàm kiểm tra trả lời sai.</p>}
          wrong={'int cnt = 0;\nfor (long long x : a) cnt += x / L;'}
          right={'long long cnt = 0;\nfor (long long x : a) cnt += x / L;'}
        />
        <Mistake
          title="2. Bắt đầu lo = 0"
          why={<p>mid có thể bằng 0, chia cho 0 làm chương trình dừng đột ngột. Độ dài nhỏ nhất có nghĩa là 1.</p>}
          wrong={'long long lo = 0, hi = maxA;'}
          right={'long long lo = 1, hi = maxA, ans = 0;'}
        />
        <Mistake
          title="3. Cập nhật lo = mid"
          why={<p>Với while (lo ≤ hi), khi lo = hi và mid đạt, lo không đổi: lặp vô hạn.</p>}
          wrong={'if (countPieces(a, mid) >= m) lo = mid;'}
          right={'if (countPieces(a, mid) >= m) { ans = mid; lo = mid + 1; }'}
        />
        <Mistake
          title="4. Kiểm tra sai chiều đơn điệu"
          why={<p>Tìm L lớn nhất mà khi đạt lại thu hẹp sang trái (hi = mid − 1): tìm ra L nhỏ nhất đạt, luôn là 1.</p>}
          wrong={'if (countPieces(a, mid) >= m) { ans = mid; hi = mid - 1; }\nelse lo = mid + 1;'}
          right={'if (countPieces(a, mid) >= m) { ans = mid; lo = mid + 1; }\nelse hi = mid - 1;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề hỏi "giá trị lớn nhất nhỏ nhất có thể" hoặc "nhỏ nhất lớn nhất có thể" (minimax, maximin).</li>
            <li>Biết đáp án X thì kiểm tra "có làm được với X không" dễ hơn nhiều so với tìm X trực tiếp.</li>
            <li>Kiểm tra có tính đơn điệu: làm được với X thì làm được với mọi giá trị dễ hơn X.</li>
            <li>Miền đáp án lớn (10^9 đến 10^18) nhưng mỗi lần kiểm tra chỉ O(n) hoặc O(n log n).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chia dãy',
              level: 'trung bình',
              statement: <p>Chia dãy n ≤ 10^5 số dương thành k đoạn liên tiếp sao cho tổng lớn nhất trong các đoạn là nhỏ nhất.</p>,
              hints: [<>Đoán đáp án S: có chia được thành ≤ k đoạn, mỗi đoạn tổng ≤ S không?</>, <>Kiểm tra bằng tham lam: kéo dài đoạn hiện tại tới khi vượt S.</>],
              solution: <p>Tìm nhị phân S trên [max a, tổng a]. Kiểm tra tham lam O(n). Tổng O(n log(tổng)).</p>,
            },
            {
              title: 'Đặt bò vào chuồng',
              level: 'trung bình',
              statement: <p>n ≤ 10^5 chuồng ở các tọa độ x_i, đặt c con bò vào c chuồng khác nhau sao cho khoảng cách nhỏ nhất giữa hai con bò là lớn nhất.</p>,
              hints: [<>Sắp các tọa độ. Đoán khoảng cách D.</>, <>Tham lam: đặt con đầu ở chuồng đầu, con sau ở chuồng đầu tiên cách con trước ≥ D.</>],
              solution: <p>Tìm nhị phân D lớn nhất mà tham lam đặt được ≥ c con. O(n log n + n log X).</p>,
            },
            {
              title: 'Trung bình lớn nhất',
              level: 'khó',
              statement: <p>Tìm đoạn con có độ dài ít nhất k với trung bình cộng lớn nhất, n ≤ 10^5 (in với sai số 10^−6).</p>,
              hints: [<>Đoán trung bình T: có đoạn dài ≥ k với tổng (a_i − T) ≥ 0 không?</>, <>Dùng mảng cộng dồn của a_i − T và giữ min tiền tố.</>],
              solution: <p>Tìm nhị phân số thực T khoảng 60 lần; mỗi lần kiểm tra O(n) bằng cộng dồn và min của tiền tố cách ít nhất k vị trí.</p>,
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
