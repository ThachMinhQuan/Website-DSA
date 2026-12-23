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
        <Problem name="Cổ phiếu" file={meta.problemFile}>
          <p>
            Biết trước giá một cổ phiếu trong n ngày. Mỗi ngày được làm đúng một trong ba việc: mua một cổ phiếu, bán một cổ phiếu (nếu đang có), hoặc không làm gì. Ban đầu không có cổ phiếu nào;
            cuối cùng cổ phiếu còn giữ không có giá trị. Tìm lợi nhuận lớn nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>, <M>{'1 \\le p_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Tham lam đơn giản: đi qua từng ngày, nếu từng có ngày giá rẻ hơn hôm nay thì mua ở ngày rẻ nhất đó, bán hôm nay. Nhưng bán vội có thể sai: giá 1, 5, 10, 10 thì bán ở 5 ngay ngày 2 là
            phí, vì để tới ngày 3 bán được 10.
          </p>
          <p>
            Cách sửa: mỗi lần bán ở giá p, ta để lại một <b>vé hoàn tác</b> giá p trong heap. Sau này nếu gặp giá q &gt; p và vé này rẻ nhất, "dùng vé" nghĩa là lần bán ở ngày cũ được dời sang
            hôm nay: lời thêm q − p. Vì (p − a) + (q − p) = q − a, kết quả giống hệt như ngay từ đầu đã mua ở a và bán ở q.
          </p>
          <p>
            Ngoài ra, ngày nào cũng có thể là ngày mua cho một lần bán sau, nên giá hôm nay luôn được đưa vào heap thêm một lần (vé mua). Ngày đã bán thì có cả hai vé.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mỗi cột là giá một ngày, các cung đỏ nối ngày mua với ngày bán của từng giao dịch. Theo dõi một cung "dời chân" sang phải khi vé hoàn tác được dùng. Heap bên dưới ghi rõ loại vé.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['ban', 'mua']} cols={['ngày', 'giá', 'lợi nhuận']} caption="Ví dụ 2: giá 1, 5, 10, 10" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bài này có thể giải bằng quy hoạch động dp[ngày][số cổ phiếu đang giữ] trong O(n²). Cách heap cho cùng kết quả vì nó chính là một luồng cực đại chi phí: mỗi cặp (mua a, bán q) ghép
            được đều nằm trong heap dưới dạng vé, và vé hoàn tác là "cạnh ngược" cho phép hủy một ghép cặp cũ khi tìm được ghép tốt hơn.
          </p>
          <p>
            Trực quan hơn: tại mọi thời điểm, mỗi vé trong heap là một cách tăng lợi nhuận bằng đúng (giá hôm nay − giá vé). Lấy vé rẻ nhất là lựa chọn tốt nhất cho hôm nay, và nhờ vé hoàn tác,
            lựa chọn đó không bao giờ khóa chặt tương lai. Kiểm tra bằng code vét cạn quy hoạch động (brute.py) trên hàng trăm bộ ngẫu nhiên cho kết quả trùng khớp.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi ngày tối đa một lần lấy ra và hai lần đưa vào heap: O(n log n). Heap có tối đa 2n vé: bộ nhớ O(n). Quy hoạch động theo số cổ phiếu giữ thì O(n²), không chạy nổi với n = 2·10^5.</p>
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
            Code không cần phân biệt vé mua và vé hoàn tác: cả hai đều chỉ là một con số giá trong heap. Mô phỏng tách hai loại ra chỉ để các em thấy giao dịch thật sự thay đổi thế nào.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên vé hoàn tác"
          why={<p>Bán xong là chốt luôn: giá 1, 5, 10, 10 chỉ được 4 thay vì 14.</p>}
          wrong={'if (!pq.empty() && pq.top() < p) { profit += p - pq.top(); pq.pop(); }\npq.push(p);'}
          right={'if (!pq.empty() && pq.top() < p) { profit += p - pq.top(); pq.pop(); pq.push(p); }\npq.push(p);'}
        />
        <Mistake
          title="2. Bán ở ngày giá bằng"
          why={<p>top &lt;= p thì "bán lời 0" vẫn đưa thêm vé, không sai kết quả nhưng heap phình to vô ích; dùng &lt; cho gọn.</p>}
          wrong={'if (!pq.empty() && pq.top() <= p)'}
          right={'if (!pq.empty() && pq.top() < p)'}
        />
        <Mistake
          title="3. Mua ở giá thấp nhất toàn cục, bán ở giá cao nhất"
          why={<p>Đó là bài chỉ được một giao dịch. Ở đây được giao dịch nhiều lần, ngày mua phải trước ngày bán.</p>}
          wrong={'cout << *max_element(...) - *min_element(...);'}
          right={'// xét từng ngày, heap các vé đã gặp'}
        />
        <Mistake
          title="4. Lợi nhuận kiểu int"
          why={<p>Tới 10^5 giao dịch, mỗi giao dịch lời tới 10^9.</p>}
          wrong={'int profit = 0;'}
          right={'long long profit = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tham lam thông thường "chốt sớm" bị phản ví dụ, nhưng quyết định cũ có thể đổi được với chi phí tính sẵn: thêm phần tử hoàn tác vào heap.</li>
            <li>Phần tử hoàn tác có giá trị bằng đúng chênh lệch khi đổi ý.</li>
            <li>Cùng họ: chọn k phần tử không kề nhau có tổng lớn nhất (hoàn tác bằng nút gộp a[i−1] + a[i+1] − a[i]).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Một giao dịch',
              level: 'dễ',
              statement: <p>Chỉ được mua một lần và bán một lần. Lợi nhuận lớn nhất?</p>,
              hints: [<>Giữ giá nhỏ nhất đã gặp.</>],
              solution: <p>ans = max(ans, p − minSoFar); minSoFar = min(minSoFar, p). O(n).</p>,
            },
            {
              title: 'Giữ nhiều cổ phiếu tùy ý',
              level: 'trung bình',
              statement: <p>Mỗi ngày được mua hoặc bán bao nhiêu cổ phiếu cũng được (không bán khống). Lợi nhuận lớn nhất?</p>,
              hints: [<>Cộng mọi đoạn tăng giá liên tiếp.</>],
              solution: <p>ans += max(0, p[i] − p[i−1]). O(n).</p>,
            },
            {
              title: 'k phần tử không kề nhau',
              level: 'khó',
              statement: <p>Chọn đúng k phần tử đôi một không kề nhau trong mảng để tổng lớn nhất.</p>,
              hints: [<>Lấy phần tử lớn nhất x; thay nó và hai hàng xóm bằng một nút giá trị trái + phải − x (vé hoàn tác).</>],
              solution: <p>Heap lớn nhất + danh sách liên kết đôi để gộp nút, lặp k lần. O((n + k) log n).</p>,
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
