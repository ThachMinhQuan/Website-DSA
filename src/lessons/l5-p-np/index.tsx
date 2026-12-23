import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

const APPROACH: [string, string][] = [
  ['n rất nhỏ (≤ 20–25)', 'Vét cạn, quay lui, QHĐ bitmask (C3, C9, E-bitmask)'],
  ['n ≤ 40', 'Gặp nhau ở giữa: hai nửa, mỗi nửa 2^(n/2)'],
  ['Giá trị nhỏ (tổng ≤ 10^6–10^7)', 'QHĐ giả đa thức theo giá trị, bitset (E7, E9)'],
  ['Cấu trúc đặc biệt (cây, đồ thị hai phía, khoảng)', 'Bài có thể không còn NP-khó: QHĐ trên cây, luồng, tham lam đúng'],
  ['Không cần tối ưu tuyệt đối / bài chấm theo độ tốt', 'Tham lam, leo đồi, tôi luyện mô phỏng (C13), nhánh cận có giới hạn thời gian'],
];

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Chia quà" file={meta.problemFile}>
          <p>
            Hai lớp được tặng n món quà, món thứ i nặng a<sub>i</sub>. Cô muốn chia toàn bộ quà thành hai phần (mỗi món thuộc đúng một phần, một phần có thể rỗng) sao cho chênh lệch khối lượng hai phần nhỏ nhất.
          </p>
          <p>
            Một bạn đề xuất cách tham lam: xếp các món từ nặng đến nhẹ, lần lượt bỏ mỗi món vào phần đang nhẹ hơn (bằng nhau thì bỏ vào phần 1). Hãy in hai số: chênh lệch nhỏ nhất có thể, và chênh lệch theo cách của bạn
            đó.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n; dòng 2 là a<sub>1</sub>, …, a<sub>n</sub>. <b>Ràng buộc:</b> 1 ≤ n ≤ 20; 1 ≤ a<sub>i</sub> ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p className="text-sm text-muted">Ví dụ 1: chia 3 + 3 và 2 + 2 + 2 thì bằng nhau, nhưng tham lam cho 3 + 2 + 2 = 7 và 3 + 2 = 5.</p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>P:</b> các bài giải được trong thời gian đa thức theo độ dài dữ liệu (O(n), O(n log n), O(n³), …). <b>NP:</b> các bài mà một lời giải được đưa ra thì kiểm tra nhanh được. Ở đây: cho trước cách chia, cộng
              lại là biết chênh lệch.
            </li>
            <li>
              <b>NP-khó:</b> khó ít nhất như mọi bài trong NP. Bài chia hai nhóm (partition) là NP-khó: nếu giải nhanh được nó cho giá trị tuỳ ý lớn, ta giải nhanh được cả nghìn bài khác. Chưa ai làm được, và đa số tin là không
              thể (P ≠ NP).
            </li>
            <li>
              <b>Trong phòng thi:</b> nhận ra bài NP-khó không phải để bỏ cuộc, mà để thôi tìm thuật toán đa thức và nhìn vào ràng buộc: n nhỏ thì vét cạn, giá trị nhỏ thì QHĐ theo giá trị, còn lại thì gần đúng.
            </li>
          </ul>
          <table>
            <thead>
              <tr>
                <th>Dấu hiệu trong ràng buộc</th>
                <th>Cách tiếp cận</th>
              </tr>
            </thead>
            <tbody>
              {APPROACH.map(([a, b]) => (
                <tr key={a}>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['tham']} cols={['món', 'nhóm 1', 'nhóm 2']} caption="Ví dụ 1: tham lam từng bước (tối ưu là 0)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Vét cạn đúng:</b> mỗi cách chia ứng với một tập con làm nhóm A. Cố định món 1 trong A không làm mất phương án nào vì đổi tên A và B giữ nguyên chênh lệch. Sau khi xét món i, danh sách chứa đúng tổng của mọi
            tập con của {'{'}1..i{'}'} có chứa món 1, nên cuối cùng có đủ 2<sup>n−1</sup> phương án.
          </p>
          <p>
            <b>Tham lam không đúng:</b> ví dụ 1 là phản ví dụ. Tuy nhiên có thể chứng minh cách này luôn cho chênh lệch không quá món nặng nhất, và nhóm nặng hơn không vượt quá 7/6 lần nhóm nặng hơn của cách chia tối ưu:
            đủ tốt khi chỉ cần gần đúng.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Vét cạn: O(2<sup>n</sup>) thời gian và bộ nhớ, với n = 20 là khoảng 5·10<sup>5</sup> tổng. Mỗi món thêm vào làm gấp đôi: n = 40 đã là 5·10<sup>11</sup>. Tham lam: O(n log n).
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
            "Nhân đôi danh sách" là cách liệt kê tập con không cần đệ quy hay bitmask. Nó cũng là nửa đầu của kỹ thuật gặp nhau ở giữa: làm cho mỗi nửa, sắp xếp một bên rồi với mỗi tổng bên kia tìm tổng bù gần nhất.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Tin tham lam mà không thử phản ví dụ"
          why={<p>Tham lam chạy đúng các ví dụ trong đề, nộp và mất phần lớn số điểm. Với bài nghi NP-khó, luôn đối chiếu với vét cạn trên test nhỏ (L3).</p>}
          wrong={'// tham lam, nộp luôn'}
          right={'// viết vét cạn, sinh test nhỏ, so hai kết quả trước khi nộp'}
        />
        <Mistake
          title="2. Dùng int cho tổng"
          why={<p>20 món, mỗi món 10<sup>9</sup>: tổng 2·10<sup>10</sup> tràn int.</p>}
          wrong={'int total = 0;'}
          right={'long long total = 0;'}
        />
        <Mistake
          title="3. QHĐ theo giá trị khi giá trị lớn"
          why={<p>dp[tổng] với tổng tới 2·10<sup>10</sup> không cấp phát nổi. QHĐ giả đa thức chỉ dùng được khi tổng nhỏ.</p>}
          wrong={'vector<bool> dp(total + 1);  // total = 2e10'}
          right={'if (total <= 1e7) /* QHĐ bitset */ else /* vét cạn 2^n */'}
        />
        <Mistake
          title="4. Vét cạn với n vượt ngưỡng"
          why={<p>n = 30 nghĩa là 5·10<sup>8</sup> tổng: vượt thời gian và bộ nhớ. Dùng gặp nhau ở giữa hoặc giới hạn thời gian cho phương pháp gần đúng.</p>}
          wrong={'for (int mask = 0; mask < (1 << n); mask++)  // n = 30'}
          right={'// n ≤ 40: chia hai nửa, mỗi nửa ≤ 2^20 tổng'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Bài chọn tập con thoả ràng buộc tổng, xếp lịch nhiều máy, tô màu đồ thị, chu trình qua mọi đỉnh, cái túi với giá trị lớn: thường NP-khó.</li>
            <li>Ràng buộc n nhỏ bất thường (≤ 20, ≤ 40) đi kèm giá trị lớn là dấu hiệu người ra đề biết bài NP-khó.</li>
            <li>Đề chấm theo độ tốt của đáp án (càng gần tối ưu càng nhiều điểm): dùng heuristic.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chia quà, n ≤ 40',
              level: 'khó',
              statement: <p>Cùng bài nhưng n ≤ 40. Chỉ in chênh lệch nhỏ nhất.</p>,
              hints: [<>Gặp nhau ở giữa: liệt kê tổng hai nửa, sắp xếp một nửa.</>],
              solution: <p>Với mỗi tổng x của nửa trái, chặt nhị phân trên nửa phải tìm y gần nhất với tổng/2 − x. O(2^(n/2) · n).</p>,
            },
            {
              title: 'Chia quà, giá trị nhỏ',
              level: 'trung bình',
              statement: <p>n ≤ 1000, a_i ≤ 1000. In chênh lệch nhỏ nhất.</p>,
              hints: [<>Tổng ≤ 10<sup>6</sup>: dp[s] = có tạo được tổng s không.</>],
              solution: <p>bitset&lt;1000001&gt; b; b[0] = 1; với mỗi a: b |= b &lt;&lt; a. Tìm s ≤ tổng/2 lớn nhất có b[s]. O(n · tổng / 64).</p>,
            },
            {
              title: 'Ba nhóm',
              level: 'khó',
              statement: <p>Chia n ≤ 12 món thành ba nhóm, sao cho nhóm nặng nhất nhẹ nhất có thể.</p>,
              hints: [<>Có 3^n ≈ 5·10<sup>5</sup> cách chia.</>],
              solution: <p>Quay lui gán từng món cho một trong ba nhóm, cắt nhánh khi nhóm nào đó đã vượt kết quả tốt nhất. Đây cũng là bài NP-khó (xếp lịch máy).</p>,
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
