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
        <Problem name="Đuổi mục tiêu" file={meta.problemFile}>
          <p>
            Một camera chạy trên đường ray thẳng, theo dõi một mục tiêu trong n phút. Phút thứ i mục tiêu ở toạ độ a[i]; nếu camera đang ở b[i] thì tốn |b[i] − a[i]| điểm phạt. Mỗi phút camera dời được không quá d đơn
            vị: |b[i] − b[i−1]| ≤ d. Vị trí ban đầu b[1] tuỳ chọn. Hãy tính tổng điểm phạt nhỏ nhất.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n, d; dòng 2 là a[1..n]. <b>Kết quả ra:</b> tổng điểm phạt nhỏ nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 0 ≤ d ≤ 10<sup>9</sup>, 0 ≤ a[i] ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            QHĐ tự nhiên: f<sub>i</sub>(x) = phạt nhỏ nhất của i phút đầu khi camera đang ở x. Toạ độ tới 10<sup>9</sup> nên không thể lập bảng theo x. Nhưng f<sub>i</sub> luôn là hàm <b>lồi, tuyến tính từng khúc</b>{' '}
            với độ dốc nguyên, và hàm như vậy chỉ cần vài số để mô tả.
          </p>
          <ul>
            <li>
              <b>Lưu hàm bằng điểm gãy:</b> giá trị nhỏ nhất ans, cộng tập điểm gãy. Mỗi điểm gãy làm độ dốc đổi đúng 1 (trùng nhau thì lặp lại). Điểm gãy bên trái đáy vào heap max L, bên phải vào heap min R. Đáy
              là đoạn [đỉnh L, đỉnh R].
            </li>
            <li>
              <b>Dời camera:</b> f(x) ← min f(y) với |y − x| ≤ d. Nhánh đi xuống dời trái d, nhánh đi lên dời phải d. Cả heap dời cùng lượng nên chỉ cần biến cộng lười addL, addR.
            </li>
            <li>
              <b>Cộng |x − a|:</b> nếu a nằm trong đáy, ans không đổi, thêm a vào mỗi heap. Nếu a nằm trái đáy, ans tăng (đỉnh L − a), đỉnh L chuyển sang R, a vào L hai lần. Bên phải đối xứng.
            </li>
            <li>Đáp án là ans sau phút cuối.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['trai', 'phai', 'giua']} cols={['phút', 'a', 'ans']} caption="Ví dụ 1: mỗi dòng là một phút, sau khi cộng |x − a[i]|" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>f luôn lồi:</b> |x − a| lồi; tổng hai hàm lồi là hàm lồi; min trên cửa sổ trượt [x − d, x + d] của hàm lồi vẫn lồi. Độ dốc mỗi khúc là số nguyên trong [−i, i].
          </p>
          <p>
            <b>Dời:</b> gọi đáy là [l, r]. Với x &lt; l, y tốt nhất trong cửa sổ là y = min(x + d, l), nên f mới(x) = f(x + d): nhánh trái dời sang trái d. Với x &gt; r tương tự dời phải d. Với x trong [l − d, r + d]
            cửa sổ chứa một điểm của đáy, f mới = ans. Vậy chỉ điểm gãy đổi chỗ, ans giữ nguyên.
          </p>
          <p>
            <b>Cộng |x − a| khi a &lt; l:</b> trên (−∞, a) độ dốc giảm 1, trên (a, +∞) tăng 1. Khúc ngay trái l có độ dốc −1, cộng thêm +1 thành 0: đáy mới là [max(a, đỉnh L thứ hai), l]. Giá trị tại l là ans + (l − a).
            l giờ là chỗ độ dốc từ 0 sang +1 nên thuộc R; a là chỗ độ dốc đổi thêm 2 nên vào L hai lần (một lần thay cho l vừa rút).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi phút: dời O(1), cộng |x − a| tốn hằng số thao tác heap, mỗi thao tác O(log n). Tổng O(n log n) thời gian, O(n) bộ nhớ cho hai heap.</p>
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
            Heap lưu giá trị <i>trừ đi</i> lượng cộng lười hiện tại: khi đẩy v vào L thì đẩy v − addL, khi đọc đỉnh thì cộng lại addL. Điểm chuyển từ heap này sang heap kia phải đổi gốc lười theo heap đích.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chuyển đỉnh sang heap kia mà quên đổi gốc lười"
          why={<p>Giá trị trong L lưu theo addL, trong R theo addR. Đẩy thẳng số đã lưu của L sang R là cộng nhầm addR, điểm gãy lệch đi (addR − addL).</p>}
          wrong={'R.push(L.top());'}
          right={'long long lt = L.top() + addL;\nR.push(lt - addR);'}
        />
        <Mistake
          title="2. Chỉ đẩy a một lần khi a ở ngoài đáy"
          why={<p>|x − a| đổi độ dốc 2 tại a. Đẩy một lần thì mỗi phút hàm mất một điểm gãy, độ dốc sai dần và ans của các phút sau bị thiếu.</p>}
          wrong={'L.pop(); R.push(lt - addR);\nL.push(a - addL);'}
          right={'L.pop(); R.push(lt - addR);\nL.push(a - addL); L.push(a - addL);'}
        />
        <Mistake
          title="3. Dời cả hai heap cùng chiều"
          why={<p>Cửa sổ min mở rộng đáy về cả hai phía. Cộng d cho cả hai là tịnh tiến hàm, không phải lấy min, đáp án sai khi mục tiêu đổi chiều.</p>}
          wrong={'addL += d; addR += d;'}
          right={'addL -= d; addR += d;'}
        />
        <Mistake
          title="4. Dùng int cho ans"
          why={<p>Mỗi phút phạt tới 10<sup>9</sup>, n tới 2·10<sup>5</sup>: tổng tới 2·10<sup>14</sup>, tràn int.</p>}
          wrong={'int ans = 0;'}
          right={'long long ans = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>QHĐ dạng dp[i][x] với x là giá trị (toạ độ, độ cao) rất lớn, chuyển trạng thái chỉ gồm "cộng hàm lồi đơn giản" và "lấy min tiền tố / cửa sổ".</li>
            <li>Chi phí là |x − a|, max(0, x − a), max(0, a − x): mỗi hàm thêm đúng một hoặc hai điểm gãy.</li>
            <li>Các bài "biến dãy thành không giảm / có hiệu kề ≤ d với tổng chỉnh sửa nhỏ nhất".</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Dãy không giảm',
              level: 'trung bình',
              statement: <p>Cho a[1..n]. Mỗi thao tác tăng hoặc giảm một phần tử đi 1. Tìm số thao tác ít nhất để dãy không giảm.</p>,
              hints: [<>f<sub>i</sub>(x) = chi phí khi b[i] = x; điều kiện b[i] ≥ b[i−1] là lấy min tiền tố: xoá toàn bộ heap phải.</>],
              solution: <p>Chỉ cần heap trái L. Mỗi phần tử: đẩy a; nếu đỉnh L &gt; a thì ans += đỉnh − a, rút đỉnh, đẩy a thêm lần nữa. O(n log n).</p>,
            },
            {
              title: 'Dãy tăng ngặt',
              level: 'trung bình',
              statement: <p>Như bài trên nhưng dãy kết quả phải tăng ngặt.</p>,
              hints: [<>b[i] &gt; b[i−1] với số nguyên tương đương b[i] − i ≥ b[i−1] − (i − 1).</>],
              solution: <p>Thay a[i] bởi a[i] − i rồi giải bài dãy không giảm.</p>,
            },
            {
              title: 'Hai camera dời có hạn',
              level: 'khó',
              statement: <p>Như bài chính, nhưng phút i camera được dời tối đa d[i] (khác nhau từng phút) và vị trí cuối b[n] bắt buộc là 0.</p>,
              hints: [<>addL −= d[i], addR += d[i]; cuối cùng tính f(0) bằng cách cộng phần dốc từ đáy tới 0.</>],
              solution: <p>Sau phút n, f(0) = ans + Σ max(0, l − 0) qua mọi l trong L + Σ max(0, 0 − r) qua mọi r trong R. Rút hết hai heap để tính. O(n log n).</p>,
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
