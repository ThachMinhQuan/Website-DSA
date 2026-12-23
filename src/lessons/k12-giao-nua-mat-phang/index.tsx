import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Vùng an toàn" file={meta.problemFile}>
          <p>
            Bản đồ khu bảo tồn là hình vuông |x| ≤ L, |y| ≤ L. Ban quản lý kẻ n đường thẳng có hướng: đường thứ i đi từ (x1, y1) tới (x2, y2), và chỉ phần mặt phẳng nằm <b>bên trái</b> đường (kể cả trên đường)
            được phép. Vùng an toàn là phần bản đồ được mọi đường cho phép.
          </p>
          <p>
            Nếu vùng an toàn có diện tích bằng 0 (rỗng, một điểm hay một đoạn), in 0. Ngược lại vùng là đa giác lồi: in số cạnh k, rồi chỉ số đường chứa từng cạnh theo chiều ngược kim đồng hồ, bắt đầu từ chỉ số nhỏ
            nhất. Bốn cạnh bản đồ mang chỉ số n+1 (phải), n+2 (trên), n+3 (trái), n+4 (dưới). Nếu nhiều đường cùng chứa một cạnh thì dùng chỉ số nhỏ nhất.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n và L; n dòng sau là x1 y1 x2 y2 (hai điểm khác nhau). <b>Kết quả ra:</b> 0, hoặc k trên dòng 1 và k chỉ số trên dòng 2.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>4</sup>; 1 ≤ L ≤ 10<sup>4</sup>; mọi toạ độ có trị tuyệt đối ≤ L.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p className="text-sm text-muted">
            Ví dụ 1: đường 1 và 2 trùng nhau (cùng hướng), giữ chỉ số 1. Bốn cạnh là đường 1, 3, 4 và cạnh trái của bản đồ (số 7). Ví dụ 2: hai đường đầu ngược chiều nhau trên cùng đường y = 1, vùng chỉ là một đoạn
            thẳng.
          </p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Cắt dần:</b> cách dễ hiểu nhất là lấy hình vuông bản đồ rồi lần lượt cắt bằng từng đường, mỗi lần bỏ phần bên phải. Mỗi lần cắt tốn O(số đỉnh), tổng O(n²): quá chậm với n = 10<sup>4</sup> nếu miền có
              nhiều cạnh.
            </li>
            <li>
              <b>Sắp theo góc:</b> coi 4 cạnh bản đồ cũng là nửa mặt phẳng, rồi sắp mọi đường theo góc của vectơ hướng (K8). Cùng hướng thì chỉ giữ đường chặt nhất. Khi đi vòng theo góc, các cạnh của đa giác lồi xuất
              hiện đúng thứ tự ngược kim đồng hồ.
            </li>
            <li>
              <b>Hàng đợi hai đầu:</b> giữ các đường đang góp cạnh trong deque. Đường mới đến thì kiểm tra đỉnh cuối (giao hai đường cuối): nếu đỉnh đó không nằm hẳn bên trái đường mới, đường cuối bị "che" hoàn toàn, bỏ
              nó. Giống ngăn xếp của bao lồi (K7), cộng thêm việc bỏ ở đầu vì đường mới có thể quay gần hết một vòng.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['sap-xep', 'bo-cuoi', 'bo-dau', 'them', 'don', 'in']} cols={['đường mới', 'deque']} caption="Ví dụ 1: deque sau từng thao tác (đường 5, 6, 7, 8 là cạnh bản đồ)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Mỗi đường góp nhiều nhất một cạnh:</b> giao các nửa mặt phẳng là tập lồi, và một đường thẳng cắt tập lồi theo nhiều nhất một đoạn. Đi vòng quanh đa giác lồi ngược kim đồng hồ, hướng các cạnh tăng dần, nên
            thứ tự các cạnh chính là thứ tự góc của đường chứa chúng.
          </p>
          <p>
            <b>Bỏ ở cuối là an toàn:</b> giả sử deque kết thúc bằng hai đường a, b (góc a &lt; góc b) với đỉnh giao P, và đường mới c có góc lớn hơn b. Phần đường b còn góp cạnh nằm từ P trở về phía hướng của b. Nếu P không
            nằm hẳn bên trái c, thì vì c quay nhiều hơn b, cả nửa đường đó nằm ngoài nửa mặt phẳng của c. Vậy b không còn góp cạnh dương nào, bỏ đi không đổi miền. Lập luận đối xứng cho đầu deque.
          </p>
          <p>
            <b>Dọn vòng:</b> trong lúc duyệt, các đỉnh cuối chưa được thử với đường đầu (và ngược lại). Khi khép vòng, áp dụng đúng phép thử đó cho tới khi ổn định. Cuối cùng còn ít hơn 3 đường nghĩa là không khép được đa
            giác có diện tích dương.
          </p>
          <p>
            <b>Chính xác tuyệt đối:</b> đỉnh giao được lưu dưới dạng (X/D, Y/D) với X, Y, D nguyên. Phép thử "nằm hẳn bên trái" nhân chéo với D nên không có sai số làm tròn. Với toạ độ ≤ 10<sup>4</sup>, |X| ≤ 2,4·10
            <sup>13</sup> và tích trong phép thử ≤ 1,3·10<sup>18</sup>, vừa đủ cho long long.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Sắp xếp O(n log n). Mỗi đường vào deque đúng một lần và ra nhiều nhất một lần, mỗi phép thử O(1): phần duyệt O(n). Tổng O(n log n), bộ nhớ O(n).</p>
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
            Phép thử dùng "nằm hẳn bên trái" (&gt; 0). Nhờ vậy đỉnh nằm đúng trên đường mới cũng bị bỏ, ba đường đồng quy không sinh ra cạnh độ dài 0, và miền chỉ còn một điểm hay một đoạn sẽ rút còn dưới 3 đường.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên hộp bao"
          why={<p>Miền giao có thể không bị chặn (ví dụ chỉ có hai đường). Deque khi đó không khép được vòng, các đỉnh giao "nối vòng" là điểm sai ở phía sau, và chương trình in đa giác không tồn tại.</p>}
          wrong={'sort(h.begin(), h.end(), before);  // chỉ có n đường của đề'}
          right={'h.push_back({L, -L, 0, 2 * L, n + 1});  // ... đủ 4 cạnh hộp\nsort(h.begin(), h.end(), before);'}
        />
        <Mistake
          title="2. Giữ cả hai đường cùng hướng"
          why={<p>Giao của hai đường song song cùng chiều là phép chia cho 0 (D = 0), đỉnh sinh ra vô nghĩa và phép thử trả kết quả tuỳ ý.</p>}
          wrong={'for (auto &x : h) u.push_back(x);'}
          right={'for (auto &x : h)\n    if (u.empty() || !sameDir(u.back(), x)) u.push_back(x);  // đường chặt hơn đã đứng trước'}
        />
        <Mistake
          title="3. Chỉ bỏ ở cuối, quên bỏ ở đầu"
          why={<p>Đường mới gần như quay ngược với đường đầu có thể cắt mất đỉnh đầu deque. Không bỏ thì đỉnh sai còn lại và miền in ra rộng hơn thực tế.</p>}
          wrong={'while (b - f >= 2 && !inside(x, inter(dq[b-2], dq[b-1]))) b--;\ndq[b++] = x;'}
          right={'while (b - f >= 2 && !inside(x, inter(dq[b-2], dq[b-1]))) b--;\nwhile (b - f >= 2 && !inside(x, inter(dq[f], dq[f+1]))) f++;\ndq[b++] = x;'}
        />
        <Mistake
          title="4. Tính giao điểm bằng số thực rồi so với 0"
          why={<p>Với ba đường đồng quy, giao điểm thực bị làm tròn lệch một chút sang trái hoặc phải, khiến có lúc giữ một cạnh độ dài 0, có lúc không. Kết quả (số cạnh) sai ở các test suy biến.</p>}
          wrong={'double t = cross(...) / cross(...);\nif (cross(d, p - a) > 0) ...'}
          right={'// giữ (X, Y, D) nguyên, so sánh cross(d, (X - ax*D, Y - ay*D)) > 0'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều ràng buộc tuyến tính dạng a·x + b·y ≤ c, hỏi miền thoả mãn (có rỗng không, diện tích, đỉnh).</li>
            <li>Nhân của đa giác (vùng nhìn thấy mọi cạnh), giao nhiều đa giác lồi, điểm xa biên nhất trong đa giác lồi (kết hợp chặt nhị phân).</li>
            <li>Quy hoạch tuyến tính hai biến với nhiều ràng buộc.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Diện tích vùng an toàn',
              level: 'trung bình',
              statement: <p>Cùng dữ liệu, in hai lần diện tích vùng an toàn dưới dạng phân số tối giản.</p>,
              hints: [<>Lấy các đỉnh giao liên tiếp của deque (kể cả cặp cuối–đầu) rồi áp công thức shoelace (K5) trên phân số.</>],
              solution: <p>Mỗi đỉnh là (X/D, Y/D). Cộng các tích chéo với mẫu chung D_i·D_(i+1), giữ phân số bằng số nguyên lớn hoặc __int128. O(n log n).</p>,
            },
            {
              title: 'Nhân của đa giác',
              level: 'khó',
              statement: <p>Cho đa giác đơn n đỉnh theo chiều ngược kim đồng hồ. Có tồn tại điểm nhìn thấy toàn bộ bên trong đa giác không?</p>,
              hints: [<>Mỗi cạnh đa giác cho một nửa mặt phẳng bên trái của nó.</>],
              solution: <p>Nhân của đa giác là giao n nửa mặt phẳng đó. Có điểm nhìn thấy hết khi và chỉ khi giao khác rỗng. O(n log n).</p>,
            },
            {
              title: 'Trạm xa biên nhất',
              level: 'khó',
              statement: <p>Cho đa giác lồi. Tìm bán kính lớn nhất của hình tròn đặt lọt trong đa giác (sai số 10<sup>−6</sup>).</p>,
              hints: [<>Chặt nhị phân r: đẩy mỗi cạnh vào trong một đoạn r rồi hỏi giao có khác rỗng không.</>],
              solution: <p>Với r cố định, tịnh tiến mỗi đường theo pháp tuyến trái một khoảng r, chạy giao nửa mặt phẳng (số thực, có epsilon). O(n log n · số lần chặt).</p>,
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
