import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

const TABLE: [string, string, string][] = [
  ['n ≤ 10–11', 'O(n!)', 'Duyệt hoán vị'],
  ['n ≤ 20–25', 'O(2^n), O(2^n·n)', 'Duyệt tập con, QHĐ bitmask'],
  ['n ≤ 100', 'O(n^4)', 'Bốn vòng lặp, QHĐ đoạn có thêm chiều'],
  ['n ≤ 500', 'O(n^3)', 'Floyd, QHĐ đoạn, ba vòng lặp'],
  ['n ≤ 5000–10^4', 'O(n^2)', 'QHĐ hai chiều, xét mọi cặp'],
  ['n ≤ 10^5', 'O(n√n)', 'Chia căn, thuật toán Mo'],
  ['n ≤ 10^6', 'O(n log n)', 'Sắp xếp, chặt nhị phân, cây phân đoạn'],
  ['n ≤ 10^7–10^8', 'O(n)', 'Hai con trỏ, sàng, một lần duyệt'],
  ['n ≤ 10^12–10^16', 'O(√n)', 'Duyệt ước, phân tích thừa số'],
  ['n ≤ 10^18', 'O(log n), O(1)', 'Lũy thừa nhanh, công thức, chặt nhị phân'],
];

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Kịp giờ" file={meta.problemFile}>
          <p>
            Máy chấm thực hiện khoảng 10<sup>8</sup> phép tính mỗi giây. Một bạn đang cân nhắc 10 lời giải có số phép tính lần lượt là n!, 2<sup>n</sup>, n<sup>4</sup>, n<sup>3</sup>, n<sup>2</sup>, n·sqrt(n), n·log(n), n,
            sqrt(n), log(n), xếp từ chậm tới nhanh. Ở đây sqrt(n) là phần nguyên căn bậc hai của n, log(n) là số chữ số của n khi viết ở hệ nhị phân.
          </p>
          <p>
            Với mỗi truy vấn gồm n và giới hạn T giây, hãy in tên lời giải <b>đầu tiên</b> trong danh sách trên có số phép tính không vượt quá T·10<sup>8</sup>, viết đúng như: <code>n!</code>, <code>2^n</code>,{' '}
            <code>n^4</code>, <code>n^3</code>, <code>n^2</code>, <code>n*sqrt(n)</code>, <code>n*log(n)</code>, <code>n</code>, <code>sqrt(n)</code>, <code>log(n)</code>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là q; q dòng sau mỗi dòng có n và T. <b>Kết quả ra:</b> q dòng, mỗi dòng một tên lời giải.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 10<sup>5</sup>; 1 ≤ n ≤ 10<sup>18</sup>; 1 ≤ T ≤ 10.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p className="text-sm text-muted">
            Ví dụ 1, truy vấn 1: 12! = 479 001 600 vượt 10<sup>8</sup>, còn 2<sup>12</sup> = 4096 thì kịp. Ví dụ 2: 10000<sup>2</sup> = 10<sup>8</sup> vừa đúng ngân sách, 10001<sup>2</sup> thì vượt.
          </p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Đọc ràng buộc trước khi nghĩ thuật toán:</b> giới hạn n trong đề gần như cho biết độ phức tạp người ra đề mong đợi. Thay n lớn nhất vào công thức, nếu khoảng 10<sup>8</sup> trở xuống thì kịp.
            </li>
            <li>
              <b>Thử từ chậm tới nhanh:</b> lời giải chậm hơn thường dễ viết và ít sai hơn. Chọn lời giải chậm nhất vẫn kịp giờ là cách tiết kiệm thời gian trong phòng thi.
            </li>
            <li>
              <b>Tính mà không tràn số:</b> n tới 10<sup>18</sup> thì n<sup>2</sup> đã tràn long long. Thay vì tính x·k rồi so với B, ta so x ≤ B / k (chia nguyên), hai điều kiện này tương đương với số dương.
            </li>
          </ul>
          <table>
            <thead>
              <tr>
                <th>Ràng buộc</th>
                <th>Độ phức tạp chấp nhận</th>
                <th>Thuật toán hay gặp</th>
              </tr>
            </thead>
            <tbody>
              {TABLE.map(([a, b, c]) => (
                <tr key={a}>
                  <td>{a}</td>
                  <td>{b}</td>
                  <td>{c}</td>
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
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['thu', 'chon']} cols={['n', 'B', 'lớp', 'phép tính']} caption="Ví dụ 1: các lớp đã thử cho từng truy vấn" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Phép thử không tràn:</b> với số nguyên dương x, k, B ta có x·k ≤ B khi và chỉ khi x ≤ ⌊B/k⌋. Phép nhân chỉ được thực hiện sau khi đã biết kết quả ≤ B ≤ 10<sup>9</sup>, nên mọi giá trị trung gian
            đều nhỏ, không bao giờ tràn.
          </p>
          <p>
            <b>Luôn có đáp án:</b> log(n) ≤ 60 không bao giờ vượt 10<sup>8</sup>, nên vòng thử luôn dừng trong 10 bước.
          </p>
          <p>
            <b>n! dừng sớm:</b> 13! đã vượt 10<sup>9</sup>, nên vòng nhân giai thừa không bao giờ chạy quá 13 lần dù n tới 10<sup>18</sup>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi truy vấn thử tối đa 10 lớp, mỗi lớp O(1) (giai thừa tối đa 13 phép nhân, căn bậc hai một lần sqrtl và vài lần chỉnh). Tổng O(q), bộ nhớ O(1).</p>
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
            Con số 10<sup>8</sup> chỉ là mốc tham khảo. Với Python, nên chia thêm khoảng 10–50 lần. Khi ước lượng sát ngưỡng (gấp đôi, gấp ba ngân sách), hãy sinh bộ lớn nhất và đo thời gian thật thay vì đoán.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Tính n * n rồi mới so"
          why={<p>Với n = 10<sup>18</sup>, n·n tràn long long, kết quả có thể âm hoặc nhỏ, và bị coi là kịp giờ.</p>}
          wrong={'return n * n <= B;'}
          right={'return n <= B / n;  // hoặc dùng vòng powFits'}
        />
        <Mistake
          title="2. Dùng sqrt(double) cho số lớn"
          why={<p>double chỉ có 53 bit, sqrt(10<sup>18</sup> − 1) có thể ra đúng 10<sup>9</sup>. Phải chỉnh lại bằng số nguyên.</p>}
          wrong={'long long s = sqrt(n);'}
          right={'long long s = sqrtl(n);\nwhile (s * s > n) s--;\nwhile ((s + 1) * (s + 1) <= n) s++;'}
        />
        <Mistake
          title="3. Tính giai thừa tới n"
          why={<p>Vòng for tới n = 10<sup>18</sup> không bao giờ kết thúc, và giai thừa tràn số từ 21!.</p>}
          wrong={'for (long long k = 2; k <= n; k++) x *= k;\nreturn x <= B;'}
          right={'for (long long k = 2; k <= n; k++) {\n    if (x > B / k) return false;\n    x *= k;\n}'}
        />
        <Mistake
          title="4. Quên nhân T"
          why={<p>Giới hạn 2 giây cho ngân sách gấp đôi. Viết cứng 10<sup>8</sup> làm sai mọi truy vấn có T &gt; 1 ở sát ngưỡng.</p>}
          wrong={'const long long B = 100000000;'}
          right={'long long B = T * 100000000LL;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Mọi đề bài: đọc dòng ràng buộc trước tiên, nhân thử n lớn nhất vào vài công thức.</li>
            <li>Ràng buộc nhỏ bất thường (n ≤ 20, n ≤ 100) là gợi ý vét cạn hoặc thuật toán bậc cao.</li>
            <li>Ràng buộc rất lớn (10<sup>12</sup> trở lên) là gợi ý công thức, chặt nhị phân, hoặc chỉ duyệt tới √n.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đoán ngược',
              level: 'dễ',
              statement: <p>Cho tên một lớp độ phức tạp và T. Tìm n lớn nhất để lớp đó còn kịp giờ.</p>,
              hints: [<>Hàm số phép tính tăng theo n: chặt nhị phân n trên [1, 10<sup>18</sup>].</>],
              solution: <p>Chặt nhị phân với chính hàm fits ở trên. Khoảng 60 lần thử mỗi truy vấn.</p>,
            },
            {
              title: 'Nhiều tham số',
              level: 'trung bình',
              statement: <p>Lời giải có độ phức tạp O(n·m + q·log n). Cho n, m, q, hỏi có kịp T giây không.</p>,
              hints: [<>Cộng từng phần, mỗi phép nhân đều kiểm tra trước để không tràn.</>],
              solution: <p>Tính từng số hạng với phép thử x ≤ B / k, cộng dồn và dừng khi vượt B. O(1).</p>,
            },
            {
              title: 'Chọn hằng số',
              level: 'trung bình',
              statement: <p>Hai lời giải: A cần 50·n phép tính, B cần n·log(n). Với mỗi n, in lời giải ít phép tính hơn.</p>,
              hints: [<>So 50 với log(n) theo định nghĩa trong đề.</>],
              solution: <p>B tốt hơn khi log(n) &lt; 50, tức n &lt; 2<sup>49</sup>. Bài học: O(n) chưa chắc nhanh hơn O(n log n) khi hằng số lớn.</p>,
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
