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
        <Problem name="Dãy tăng có tổng lớn nhất" file={meta.problemFile}>
          <p>
            Cho dãy n số nguyên dương a<sub>1</sub>, ..., a<sub>n</sub>. Chọn một dãy con (giữ nguyên thứ tự, không cần liền nhau) <b>tăng ngặt</b> sao cho tổng các phần tử được chọn lớn nhất. In tổng
            đó.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 1 ≤ a<sub>i</sub> ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Gọi dp[i] là tổng lớn nhất của dãy tăng kết thúc tại vị trí i:</p>
          <p>
            <M>{'dp[i] = a_i + \\max\\{\\, dp[j] : j < i,\\ a_j < a_i \\,\\}'}</M> (max của tập rỗng là 0).
          </p>
          <p>
            Vòng lặp j làm tổng cộng O(n²), quá chậm với n = 2·10<sup>5</sup>. Nhìn kỹ, vòng lặp đó chỉ là một <b>truy vấn</b>: "max dp trong số các phần tử đã gặp có giá trị nhỏ hơn a<sub>i</sub>".
            Đưa dp vào một cây Fenwick đánh chỉ số theo <b>giá trị</b> (đã nén thành hạng 1..m), truy vấn đó là max tiền tố trên hạng 1..r−1, O(log n).
          </p>
          <p>Mẫu chung: khi công thức QHĐ có dạng "max/min/tổng của dp[j] với j thoả điều kiện trên một trục có thứ tự", thay vòng lặp trong bằng Fenwick hoặc cây phân đoạn trên trục đó.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Đổi chế độ "Vòng lặp j" để so số phép so sánh với cây Fenwick trên cùng dữ liệu.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6\n3 1 4 1 5 9'} anchors={['tinh']} cols={['i', 'a[i]', 'hạng', 'best', 'dp[i]']} caption="Dãy 3 1 4 1 5 9, các hạng 1:1, 3:2, 4:3, 5:4, 9:5" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Khi xử lý i, cây chứa đúng dp của các j &lt; i (ghi sau khi tính, duyệt từ trái sang). Hạng giữ nguyên thứ tự giá trị, nên a<sub>j</sub> &lt; a<sub>i</sub> tương đương hạng(j) &lt; hạng(i),
            tức hạng 1..r−1. Các giá trị bằng nhau có cùng hạng nên tự động bị loại, đúng yêu cầu tăng ngặt.
          </p>
          <p>
            Mỗi nút fw[r] giữ max dp của đoạn hạng (r − lowbit(r), r]. Truy vấn tiền tố 1..q chia thành các đoạn rời nhau bằng cách bỏ dần bit thấp nhất; cập nhật hạng r đi qua đúng các nút có đoạn
            chứa r. Max chỉ tăng nên ghi đè bằng max là đủ.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Nén giá trị O(n log n), mỗi phần tử một truy vấn và một cập nhật O(log n). Tổng O(n log n), bộ nhớ O(n).</p>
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
            Cây phân đoạn làm được việc tương tự và linh hoạt hơn (hỏi đoạn [l, r] bất kỳ, gán giá trị). Fenwick ngắn hơn, nhưng với max chỉ hỏi được tiền tố và chỉ cập nhật tăng. Bài này cần đúng như
            vậy.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Hỏi cả hạng của chính a[i]"
          why={<p>Hai giá trị bằng nhau sẽ được nối với nhau, dãy không còn tăng ngặt.</p>}
          wrong={'long long best = query(r);'}
          right={'long long best = query(r - 1);'}
        />
        <Mistake
          title="2. Dùng giá trị làm chỉ số mà không nén"
          why={<p>a_i tới 10⁹: mảng cỡ đó không đủ bộ nhớ.</p>}
          wrong={'fw.assign(1000000001, 0);\nupdate(a[i], dp);'}
          right={'// nén: r = hạng của a[i] trong vals đã sắp, bỏ trùng\nupdate(r, dp);'}
        />
        <Mistake
          title="3. Tổng tràn int"
          why={<p>Tổng có thể tới 2·10⁵ · 10⁹ = 2·10¹⁴.</p>}
          wrong={'vector<int> fw;'}
          right={'vector<long long> fw;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Công thức QHĐ có vòng lặp trong lấy max/min/tổng dp[j] với điều kiện kiểu a[j] &lt; a[i] hoặc j trong một đoạn.</li>
            <li>n tới 10⁵ – 10⁶: O(n²) không chạy kịp, cần O(n log n).</li>
            <li>Giá trị lớn nhưng chỉ cần so sánh: nén giá trị rồi dùng chỉ số là hạng.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm số dãy tăng',
              level: 'trung bình',
              statement: <p>Đếm số dãy con tăng ngặt (khác rỗng), modulo 10⁹ + 7.</p>,
              hints: [<>cnt[i] = 1 + tổng cnt[j] với j &lt; i, a[j] &lt; a[i]. Fenwick lưu tổng.</>],
              solution: <p>Giống bài này, thay max bằng tổng modulo. Đáp án là tổng mọi cnt[i].</p>,
            },
            {
              title: 'Nhảy có giới hạn',
              level: 'trung bình',
              statement: <p>dp[i] = a[i] + max dp[j] với i − k ≤ j &lt; i. Tính dp[n].</p>,
              hints: [<>Điều kiện là một đoạn chỉ số, không phải tiền tố.</>],
              solution: <p>Cây phân đoạn hỏi max đoạn [i − k, i − 1], O(n log n). (Hàng đợi đơn điệu cho O(n), xem bài sau.)</p>,
            },
            {
              title: 'Đếm số dãy tăng dài nhất',
              level: 'khó',
              statement: <p>Đếm số dãy con tăng ngặt có độ dài lớn nhất.</p>,
              hints: [<>Mỗi nút Fenwick lưu cặp (độ dài lớn nhất, số cách).</>],
              solution: <p>Gộp hai cặp: lấy độ dài lớn hơn; bằng nhau thì cộng số cách.</p>,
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
