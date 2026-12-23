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
        <Problem name="Điểm thi" file={meta.problemFile}>
          <p>
            n thí sinh xếp theo số báo danh 1..n, thí sinh i được a<sub>i</sub> điểm. Có q câu hỏi, mỗi câu cho l, r, k: có bao nhiêu thí sinh có số báo danh trong [l, r] và điểm ≤ k? Điểm không thay
            đổi.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 5·10<sup>4</sup>; 0 ≤ a<sub>i</sub>, k ≤ 10<sup>9</sup>; 1 ≤ l ≤ r ≤ n.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nếu cả đoạn [l, r] đã được sắp xếp, đếm số ≤ k chỉ cần một lần tìm nhị phân. Nhưng không thể sắp sẵn mọi đoạn (có n²/2 đoạn).
          </p>
          <p>
            Cây phân đoạn cho cách thoả hiệp: mỗi nút giữ <b>dãy đã sắp</b> của đoạn nó quản lý. Dãy của cha là hai dãy của con trộn lại, đúng như các tầng của sắp xếp trộn (B2), nên dựng cây chính là chạy
            sắp xếp trộn và giữ lại mọi tầng.
          </p>
          <p>Câu hỏi: tách [l, r] thành O(log n) nút như cây phân đoạn thường, tìm nhị phân trong từng nút rồi cộng các số đếm.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'7 3\n5 8 3 9 6 2 7\n2 6 6\n1 7 1\n3 5 9'} anchors={['lay-trai', 'lay-phai', 'hoi']} cols={['nút', 'đếm', 'tổng']} caption="Ví dụ 1: các nút phủ đoạn và số đếm từng nút" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Các nút được chọn phủ [l, r] không chồng nhau, nên mỗi thí sinh trong đoạn được đếm đúng một lần, ở nút duy nhất chứa nó. Trong mỗi nút, dãy đã sắp nên các số ≤ k đứng liền nhau ở đầu dãy, và
            upper_bound(k) cho đúng số lượng của chúng.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Dựng: mỗi tầng trộn tổng cộng n phần tử, có log n tầng: O(n log n) thời gian và bộ nhớ. Câu hỏi: O(log n) nút × O(log n) tìm nhị phân = O(log² n). Tổng O(n log n + q log² n).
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
            C++ dùng <code>std::merge</code> trộn hai dãy trong O(độ dài). Trong Python, <code>sorted(x + y)</code> với x, y đã sắp cũng chạy tuyến tính vì Timsort nhận ra hai đoạn đã sắp có sẵn.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng lower_bound khi cần đếm ≤ k"
          why={<p>lower_bound(k) dừng ở phần tử đầu tiên ≥ k, nên bỏ sót các phần tử bằng k.</p>}
          wrong={'lower_bound(v.begin(), v.end(), k) - v.begin()'}
          right={'upper_bound(v.begin(), v.end(), k) - v.begin()'}
        />
        <Mistake
          title="2. Sắp xếp lại từ đầu ở mỗi nút"
          why={<p>sort mỗi nút tốn O(m log m), tổng O(n log² n): vẫn qua được nhưng chậm hơn không cần thiết; trộn chỉ O(m).</p>}
          wrong={'t[k] = t[2k] + t[2k+1]; sort(t[k].begin(), t[k].end());'}
          right={'merge(t[2k].begin(), t[2k].end(), t[2k+1].begin(), t[2k+1].end(), t[k].begin());'}
        />
        <Mistake
          title="3. Duyệt cả dãy của nút thay vì tìm nhị phân"
          why={<p>Nút gần gốc dài O(n); đếm tuyến tính làm câu hỏi thành O(n).</p>}
          wrong={'for (int x : t[a]) cnt += (x <= k);'}
          right={'cnt += upper_bound(t[a].begin(), t[a].end(), k) - t[a].begin();'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Mảng tĩnh, câu hỏi dạng "trong đoạn [l, r], bao nhiêu phần tử ≤ k / trong [x, y]".</li>
            <li>Cần trả lời trực tuyến (câu sau phụ thuộc câu trước) nên không sắp xếp câu hỏi để xử lý ngoại tuyến được.</li>
            <li>Tìm phần tử nhỏ thứ k trên đoạn: chặt nhị phân giá trị + cây trộn, O(log³ n); hoặc cây phân đoạn bền vững (F22).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Điểm trong khoảng',
              level: 'dễ',
              statement: <p>Đếm thí sinh trong [l, r] có điểm thuộc [x, y].</p>,
              hints: [<>Hiệu hai lần đếm.</>],
              solution: <p>đếm(≤ y) − đếm(≤ x − 1), mỗi lần O(log² n).</p>,
            },
            {
              title: 'Thứ hạng trong đoạn',
              level: 'trung bình',
              statement: <p>In điểm nhỏ thứ k trong đoạn [l, r].</p>,
              hints: [<>Đếm(≤ v) tăng theo v: chặt nhị phân v trên các giá trị đã sắp của gốc.</>],
              solution: <p>Tìm v nhỏ nhất có đếm(≤ v) ≥ k, chặt trên dãy t[1]: O(log³ n).</p>,
            },
            {
              title: 'Làm ngoại tuyến',
              level: 'trung bình',
              statement: <p>Giải bài chính không dùng cây trộn, biết trước mọi câu hỏi.</p>,
              hints: [<>Sắp câu hỏi theo k, sắp thí sinh theo điểm; thêm dần thí sinh vào Fenwick theo số báo danh.</>],
              solution: <p>Với mỗi câu hỏi theo k tăng: thêm mọi thí sinh có điểm ≤ k, đáp án là tổng Fenwick trên [l, r]. O((n + q) log n).</p>,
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
