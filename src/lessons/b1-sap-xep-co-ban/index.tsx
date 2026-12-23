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
        <Problem name="Sắp xếp và đếm đổi chỗ" file={meta.problemFile}>
          <p>
            Cho dãy <M>{'a_1, \\dots, a_n'}</M>. In dãy sau khi sắp xếp tăng dần. Dòng thứ hai in hai số: số lần đổi chỗ mà sắp xếp nổi bọt thực hiện, và số lần đổi chỗ mà sắp xếp chọn
            thực hiện (theo đúng cách cài đặt trong phần Cài đặt: nổi bọt chỉ đổi khi phần tử trái lớn hơn hẳn; sắp xếp chọn lấy vị trí nhỏ nhất đầu tiên và chỉ đổi khi vị trí đó khác i).
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n'}</M>; dòng 2 gồm <M>{'n'}</M> số nguyên.
          </p>
          <p>
            <b>Kết quả ra:</b> dòng 1 là dãy đã sắp; dòng 2 là hai số đếm.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 1000'}</M>; <M>{'|a_i| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cả ba cách đều giữ một <b>phần đã sắp</b> và mỗi lượt nới nó thêm một phần tử. Khác nhau ở chỗ phần đó nằm ở đâu và nới bằng cách nào.
          </p>
          <ul>
            <li>
              <b>Nổi bọt.</b> Duyệt các cặp kề nhau, cặp nào ngược thứ tự thì đổi. Phần tử lớn nhất bị đẩy dần về cuối như bọt khí nổi lên. Sau lượt thứ i, i phần tử lớn nhất đã ở cuối.
            </li>
            <li>
              <b>Chọn.</b> Tìm phần tử nhỏ nhất của phần chưa sắp, đổi nó về đầu phần đó. Phần đầu dãy chứa các phần tử nhỏ nhất, đúng vị trí cuối cùng.
            </li>
            <li>
              <b>Chèn.</b> Giống xếp bài trên tay: cầm lá tiếp theo, dời các lá lớn hơn sang phải rồi đặt lá vào chỗ trống. Phần đầu đúng thứ tự với nhau nhưng còn có thể bị chen vào.
            </li>
          </ul>
          <p>
            <b>Nghịch thế</b> là cặp <M>{'i < j'}</M> với <M>{'a_i > a_j'}</M>. Dãy đã sắp khi không còn nghịch thế. Đổi chỗ hai phần tử kề nhau đang ngược thứ tự xóa đúng một nghịch thế, nên số
            lần đổi chỗ của nổi bọt (và số lần dời của sắp xếp chèn) bằng đúng số nghịch thế ban đầu.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Chọn thuật toán ở ô Thuật toán. Vùng có ngoặc phía trên là phần đã sắp; hai ô đang so sánh được tô, ô vừa đổi chỗ hoặc vừa dời được tô màu khác. Bộ đếm cho biết số phép so sánh và số
          lần đổi chỗ (hoặc dời).
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Nổi bọt trên 5 2 4 1 3, chỉ ghi các lần đổi chỗ (sinh từ mô phỏng):</p>
        <HandTrace def={sim} input={'5 2 4 1 3'} opts={{ mode: 'bubble' }} anchors={['b-doi']} cols={['i', 'j', 'a[j]', 'a[j+1]']} caption="Mỗi dòng là một lần đổi chỗ, giá trị sau khi đổi" />
        <p className="prose-ctq">7 lần đổi chỗ, đúng bằng 7 nghịch thế (5, 2), (5, 4), (5, 1), (5, 3), (2, 1), (4, 1), (4, 3).</p>
        <p className="prose-ctq">Sắp xếp chọn trên cùng dãy:</p>
        <HandTrace def={sim} input={'5 2 4 1 3'} opts={{ mode: 'selection' }} anchors={['s-doi']} cols={['i', 'best', 'a[best]']} caption="Mỗi lượt: vị trí nhỏ nhất best và giá trị ở đó sau khi đổi" />
        <p className="prose-ctq">Lượt i = 1 có best = i nên không đổi: tổng 3 lần đổi chỗ.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Nổi bọt.</b> Bất biến: sau lượt i (đếm từ 0), các ô <M>{'n - 1 - i, \\dots, n - 1'}</M> chứa <M>{'i + 1'}</M> phần tử lớn nhất theo đúng thứ tự. Trong một lượt, giá trị lớn nhất
            của phần chưa sắp, khi được gặp, luôn thắng mọi phép so sánh nên bị mang theo tới cuối phần đó. Nếu một lượt không đổi chỗ lần nào thì mọi cặp kề đều đúng thứ tự, dãy đã sắp.
          </p>
          <p>
            <b>Chọn.</b> Bất biến: sau lượt i, <M>{'a_0 \\le \\dots \\le a_i'}</M> là <M>{'i + 1'}</M> phần tử nhỏ nhất, không lớn hơn mọi phần tử phía sau.
            Lượt kế tiếp đưa phần tử nhỏ nhất còn lại vào ô <M>{'i + 1'}</M>, giữ bất biến.
          </p>
          <p>
            <b>Chèn.</b> Bất biến: trước khi xét i, <M>{'a_0, \\dots, a_{i-1}'}</M> là các phần tử ban đầu ở các ô đó, đã sắp. Dời các phần tử lớn hơn key sang phải một ô giữ được thứ tự của
            chúng; key đứng sau mọi phần tử không lớn hơn nó và trước mọi phần tử lớn hơn nó, nên <M>{'a_0, \\dots, a_i'}</M> đã sắp.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <table>
            <thead>
              <tr>
                <th>Thuật toán</th>
                <th>So sánh (xấu nhất)</th>
                <th>Đổi chỗ / dời</th>
                <th>Dãy đã sắp sẵn</th>
                <th>Ổn định</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Nổi bọt</td>
                <td>n(n − 1)/2</td>
                <td>số nghịch thế, tới n(n − 1)/2</td>
                <td>O(n) nhờ dừng sớm</td>
                <td>có</td>
              </tr>
              <tr>
                <td>Chọn</td>
                <td>luôn n(n − 1)/2</td>
                <td>tối đa n − 1</td>
                <td>vẫn O(n²)</td>
                <td>không</td>
              </tr>
              <tr>
                <td>Chèn</td>
                <td>n(n − 1)/2</td>
                <td>số nghịch thế</td>
                <td>O(n)</td>
                <td>có</td>
              </tr>
            </tbody>
          </table>
          <p>
            Bộ nhớ thêm <M>{'O(1)'}</M>. Với <M>{'n = 1000'}</M>, mỗi thuật toán khoảng <M>{'5 \\cdot 10^5'}</M> phép so sánh. C++ sắp được tới khoảng <M>{'n = 10^4'}</M> trong 1 giây;
            Python chậm hơn chừng 50 lần nên chỉ nên dùng O(n²) khi <M>{'n'}</M> khoảng vài nghìn trở xuống. Với n lớn hơn dùng sắp xếp trộn, sắp xếp nhanh (B2, B3) hoặc hàm có sẵn.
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Khi thi, sắp xếp thường dùng <code>sort(a.begin(), a.end())</code> trong C++ hoặc <code>a.sort()</code> trong Python, đều <M>{'O(n \\log n)'}</M>. Ba thuật toán ở đây đáng học vì ý
            tưởng của chúng (bất biến, nghịch thế, chèn vào dãy đã sắp) xuất hiện lại trong nhiều bài khác.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Vòng trong của nổi bọt chạy tới a[n]"
          why={<p>Với j = n − 1, a[j + 1] là a[n], nằm ngoài mảng. C++ không báo lỗi mà đọc rác.</p>}
          wrong={'for (int j = 0; j < n; j++)\n    if (a[j] > a[j + 1]) swap(a[j], a[j + 1]);'}
          right={'for (int j = 0; j + 1 < n - i; j++)\n    if (a[j] > a[j + 1]) swap(a[j], a[j + 1]);'}
        />
        <Mistake
          title="2. Sắp xếp chọn đổi chỗ ngay trong vòng tìm"
          why={<p>Đổi mỗi khi gặp phần tử nhỏ hơn vẫn sắp đúng, nhưng số lần đổi tăng lên tới O(n²), mất ưu điểm "ít đổi chỗ", và đếm sai số lần đổi của đề.</p>}
          wrong={'for (int j = i + 1; j < n; j++)\n    if (a[j] < a[i]) swap(a[i], a[j]);'}
          right={'int best = i;\nfor (int j = i + 1; j < n; j++)\n    if (a[j] < a[best]) best = j;\nif (best != i) swap(a[i], a[best]);'}
        />
        <Mistake
          title="3. Sắp xếp chèn ghi đè key trước khi lưu"
          why={<p>Phép dời đầu tiên ghi a[j] vào a[i], làm mất giá trị cần chèn. Phải cất a[i] vào key trước.</p>}
          wrong={'int j = i - 1;\nwhile (j >= 0 && a[j] > a[i]) { a[j + 1] = a[j]; j--; }\na[j + 1] = a[i];'}
          right={'long long key = a[i];\nint j = i - 1;\nwhile (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\na[j + 1] = key;'}
        />
        <Mistake
          title="4. Đếm số đổi chỗ bằng int khi n lớn"
          why={<p>Số nghịch thế tới n(n − 1)/2. Với n = 10^5 là khoảng 5·10^9, tràn int. Bài này n nhỏ, nhưng thói quen dùng long long cho bộ đếm tránh lỗi ở bài B2.</p>}
          wrong={'int swaps = 0;'}
          right={'long long swaps = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>n nhỏ (tới vài nghìn) và cần mô phỏng đúng quá trình sắp xếp: số lần đổi chỗ, trạng thái sau k lượt.</li>
            <li>Chỉ được đổi chỗ hai phần tử kề nhau: số bước tối thiểu là số nghịch thế.</li>
            <li>Dãy gần như đã sắp, hoặc thêm từng phần tử vào dãy đã sắp: sắp xếp chèn.</li>
            <li>Đổi chỗ rất tốn kém, so sánh rẻ: sắp xếp chọn (tối đa n − 1 lần đổi).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Sau k lượt nổi bọt',
              level: 'dễ',
              statement: <p>Cho dãy n ≤ 1000 phần tử và k. In dãy sau đúng k lượt nổi bọt (hoặc dãy đã sắp nếu dừng sớm trước đó).</p>,
              hints: [<>Cài đặt nguyên vòng ngoài, chỉ chạy i từ 0 đến k − 1.</>],
              solution: <p>Chạy vòng ngoài k lần (hoặc tới khi một lượt không đổi chỗ). O(nk).</p>,
            },
            {
              title: 'Xếp hàng theo chiều cao',
              level: 'trung bình',
              statement: <p>n ≤ 2000 học sinh đứng thành hàng, mỗi lần chỉ được đổi chỗ hai bạn đứng cạnh nhau. Cần ít nhất bao nhiêu lần đổi để hàng tăng dần theo chiều cao?</p>,
              hints: [<>Mỗi lần đổi hai bạn kề nhau làm số nghịch thế thay đổi đúng 1.</>],
              solution: <p>Đáp án là số nghịch thế: đếm cặp i &lt; j có h_i &gt; h_j bằng hai vòng lặp O(n²). Với n tới 10^5 dùng sắp xếp trộn (B2).</p>,
            },
            {
              title: 'Ít lần đổi chỗ bất kỳ nhất',
              level: 'khó',
              statement: <p>Dãy là một hoán vị của 1..n (n ≤ 10^5). Mỗi lần được đổi chỗ hai phần tử bất kỳ. Cần ít nhất bao nhiêu lần để dãy tăng dần?</p>,
              hints: [<>Nối i → a_i: hoán vị tách thành các chu trình.</>, <>Một chu trình dài L cần đúng L − 1 lần đổi.</>],
              solution: <p>Đáp án là n trừ số chu trình. Đếm chu trình bằng mảng đánh dấu, O(n).</p>,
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
