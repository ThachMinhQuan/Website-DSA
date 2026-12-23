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
        <Problem name="Kho hàng" file={meta.problemFile}>
          <p>Kho ban đầu trống. Có q thao tác, mỗi thao tác là hai số t, x:</p>
          <ul>
            <li>
              <code>1 x</code>: nhập một thùng nặng x;
            </li>
            <li>
              <code>2 x</code>: xuất một thùng nặng x (nếu kho không có thùng nào nặng x thì bỏ qua);
            </li>
            <li>
              <code>3 x</code>: in khối lượng nhỏ nhất ≥ x trong số các thùng đang có, hoặc -1;
            </li>
            <li>
              <code>4 x</code>: in số thùng nặng đúng x.
            </li>
          </ul>
          <p>Cuối cùng in hai số: số khối lượng khác nhau còn trong kho và tổng số thùng.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 5·10<sup>4</sup>, 1 ≤ x ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thư viện C++ có sẵn cây tìm kiếm cân bằng (F9) dưới ba dạng. Chúng giữ phần tử <b>luôn sắp tăng</b> và mọi thao tác thêm, xoá, tìm đều O(log n):
          </p>
          <ul>
            <li>
              <code>set</code>: tập hợp, mỗi giá trị nhiều nhất một lần;
            </li>
            <li>
              <code>multiset</code>: cho phép trùng, như các thùng cùng khối lượng;
            </li>
            <li>
              <code>map&lt;khoá, giá trị&gt;</code>: mỗi khoá kèm một giá trị, như sổ ghi "khối lượng nào có mấy thùng".
            </li>
          </ul>
          <p>
            Bài này cần cả đếm (thao tác 4) lẫn thứ tự (thao tác 3). <code>map&lt;khối lượng, số thùng&gt;</code> làm được cả hai: đếm bằng giá trị, còn <code>lower_bound(x)</code> nhảy thẳng tới khoá
            nhỏ nhất ≥ x. Chỉ cần nhớ xoá hẳn khoá khi số thùng về 0.
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Cấu trúc</th>
                  <th>Trùng?</th>
                  <th>Có thứ tự, lower_bound?</th>
                  <th>Thêm / xoá / tìm</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>set</td>
                  <td>không</td>
                  <td>có</td>
                  <td>O(log n)</td>
                </tr>
                <tr>
                  <td>multiset</td>
                  <td>có</td>
                  <td>có</td>
                  <td>O(log n); count(x) tốn thêm O(số bản sao)</td>
                </tr>
                <tr>
                  <td>map</td>
                  <td>khoá không trùng</td>
                  <td>có</td>
                  <td>O(log n)</td>
                </tr>
                <tr>
                  <td>unordered_map</td>
                  <td>khoá không trùng</td>
                  <td>không</td>
                  <td>O(1) trung bình</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'10\n1 5\n1 3\n1 5\n3 4\n4 5\n2 5\n2 5\n3 4\n4 5\n2 9'} anchors={['them', 'bot', 'xoa', 'can-duoi', 'dem']} cols={['x', 'số thùng', 'cận dưới']} caption="Ví dụ 1: số thùng của từng khối lượng và các câu trả lời" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến: map chứa đúng những khối lượng đang có ít nhất một thùng, kèm số thùng chính xác. Nhập tăng 1 (tạo khoá nếu mới), xuất giảm 1 và xoá khoá khi về 0, nên bất biến giữ sau mỗi thao
            tác.
          </p>
          <p>
            Nhờ bất biến, khoá nhỏ nhất ≥ x trong map chính là khối lượng nhỏ nhất ≥ x trong kho, và số khoá là số khối lượng khác nhau. Nếu quên xoá khoá có 0 thùng, lower_bound có thể trả về một khối
            lượng đã hết hàng.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            C++: mỗi thao tác O(log q), tổng O(q log q). Python không có map có thứ tự trong thư viện chuẩn: lời giải dùng <code>dict</code> để đếm và danh sách khoá sắp tăng với <code>bisect</code>.
            Tìm cận dưới O(log q), nhưng chèn, xoá một khoá dịch cả danh sách, O(q). Vì vậy giới hạn chỉ là 5·10<sup>4</sup>.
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
            Các hàm hay dùng: <code>insert</code>, <code>erase(it)</code>, <code>find</code>, <code>count</code>, <code>lower_bound(x)</code> (≥ x), <code>upper_bound(x)</code> (&gt; x),{' '}
            <code>begin()</code> (nhỏ nhất), <code>prev(end())</code> hay <code>rbegin()</code> (lớn nhất). Duyệt <code>for (auto [k, v] : m)</code> đi theo khoá tăng dần.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. erase(giá trị) trên multiset xoá mọi bản sao"
          why={<p>Chỉ muốn bớt một thùng nặng 5 nhưng mất hết các thùng nặng 5.</p>}
          wrong={'ms.erase(x);'}
          right={'auto it = ms.find(x);\nif (it != ms.end()) ms.erase(it);'}
        />
        <Mistake
          title="2. Hỏi bằng toán tử [] làm phình map"
          why={<p>cnt[x] tạo khoá x với giá trị 0. Thao tác 4 với x chưa có sẽ thêm khoá rỗng: size() sai và lower_bound trả về khối lượng không có hàng.</p>}
          wrong={'cout << cnt[x] << \'\\n\';'}
          right={'auto it = cnt.find(x);\ncout << (it == cnt.end() ? 0 : it->second) << \'\\n\';'}
        />
        <Mistake
          title="3. Dùng lower_bound chung cho set/map"
          why={<p>Hàm std::lower_bound cần iterator truy cập ngẫu nhiên mới chạy O(log n); trên set nó phải bước từng phần tử, thành O(n).</p>}
          wrong={'auto it = lower_bound(s.begin(), s.end(), x);'}
          right={'auto it = s.lower_bound(x);'}
        />
        <Mistake
          title="4. Đọc it->first khi lower_bound trả về end()"
          why={<p>Không có khoá nào ≥ x thì iterator là end(); đọc nó là hành vi không xác định.</p>}
          wrong={'cout << cnt.lower_bound(x)->first;'}
          right={'auto it = cnt.lower_bound(x);\ncout << (it == cnt.end() ? -1 : it->first);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tập hợp thay đổi liên tục và cần hỏi theo thứ tự: nhỏ nhất, lớn nhất, kế tiếp, gần x nhất: set hoặc multiset.</li>
            <li>Đếm tần suất, gán giá trị cho khoá lớn (đến 10^9) hoặc là xâu: map; không cần thứ tự thì unordered_map.</li>
            <li>Nén giá trị: đưa mọi giá trị vào set, đánh số theo thứ tự.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Gần nhất',
              level: 'dễ',
              statement: <p>Thêm thao tác 5 x: in khối lượng gần x nhất trong kho (bằng nhau thì lấy số nhỏ hơn).</p>,
              hints: [<>Xét lower_bound(x) và phần tử ngay trước nó.</>],
              solution: <p>it = lower_bound(x); ứng viên là *it (nếu khác end) và *prev(it) (nếu it khác begin). So hai khoảng cách.</p>,
            },
            {
              title: 'Hiệu lớn nhất',
              level: 'dễ',
              statement: <p>Sau mỗi thao tác, in hiệu giữa thùng nặng nhất và nhẹ nhất.</p>,
              hints: [<>begin() và rbegin() của map.</>],
              solution: <p>prev(cnt.end())-&gt;first − cnt.begin()-&gt;first, O(1) mỗi lần (khi map khác rỗng).</p>,
            },
            {
              title: 'Trung vị động',
              level: 'trung bình',
              statement: <p>Dãy số được thêm dần; sau mỗi lần thêm in trung vị.</p>,
              hints: [<>Hai multiset: nửa nhỏ và nửa lớn, giữ cỡ chênh nhau không quá 1.</>],
              solution: <p>Thêm vào nửa phù hợp rồi chuyển phần tử biên sang nửa kia khi lệch. Trung vị là phần tử lớn nhất của nửa nhỏ.</p>,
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
