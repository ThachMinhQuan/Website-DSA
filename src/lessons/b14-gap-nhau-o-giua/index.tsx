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
        <Problem name="Chọn quà trong ngân sách" file={meta.problemFile}>
          <p>
            Có <M>{'n'}</M> món quà, món thứ i giá <M>{'a_i'}</M>. Với ngân sách <M>{'S'}</M>, đếm số cách chọn một tập các món (có thể không chọn món nào) sao cho tổng giá không vượt{' '}
            <M>{'S'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n, S'}</M>; dòng 2 là <M>{'n'}</M> số <M>{'a_i'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> số cách chọn.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 36'}</M>; <M>{'1 \\le a_i \\le 10^9'}</M>; <M>{'0 \\le S \\le 4 \\cdot 10^{10}'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Duyệt mọi tập con (bài C3) là <M>{'2^{36} \\approx 6{,}9 \\cdot 10^{10}'}</M>: quá chậm. QHĐ cái túi theo tổng cũng không được vì <M>{'S'}</M> tới <M>{'4 \\cdot 10^{10}'}</M>.
          </p>
          <p>
            <b>Chia đôi:</b> mỗi tập con của cả dãy là một tập con của nửa trái ghép với một tập con của nửa phải. Sinh riêng mọi tổng của nửa trái (danh sách A) và nửa phải (danh sách B), mỗi
            danh sách chỉ <M>{'2^{18} \\approx 2{,}6 \\cdot 10^5'}</M> phần tử.
          </p>
          <p>
            Cần đếm số cặp <M>{'(x, y) \\in A \\times B'}</M> với <M>{'x + y \\le S'}</M>. Sắp xếp cả hai; duyệt x tăng dần thì ngưỡng <M>{'S - x'}</M> giảm, nên con trỏ j trên B chỉ lùi (hai
            con trỏ, bài B11). Hai nửa "gặp nhau ở giữa".
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Pha sinh: mỗi phần tử làm danh sách dài gấp đôi (ô viền dày là các tổng mới). Nhãn dưới mỗi ô là tập con dạng bit. Pha ghép: i đi trên A, j lùi trên B; các ô viền gạch của B là những
          tổng ghép được với A[i].
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ví dụ 1: nửa trái {'{3, 5}'} cho A = 0, 3, 5, 8; nửa phải {'{6, 2}'} cho B = 0, 2, 6, 8 sau khi sắp xếp. S = 10.</p>
        <HandTrace def={sim} input={'4 10\n3 5 6 2'} anchors={['lui-j', 'ghep']} cols={['i', 'A[i]', 'j', 'đếm']} caption="Pha ghép bằng hai con trỏ" />
        <p className="prose-ctq">4 + 3 + 2 + 2 = 11 tập con.</p>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Song ánh.</b> Mỗi tập con T của cả dãy ứng với đúng một cặp (T ∩ trái, T ∩ phải), và tổng của T bằng tổng hai phần. Vậy số tập con có tổng ≤ S bằng số cặp (x, y) ∈ A × B với x + y ≤
            S, trong đó A, B được tính có lặp (hai tập con khác nhau cùng tổng vẫn là hai phần tử).
          </p>
          <p>
            <b>Hai con trỏ.</b> Với x cố định, các y hợp lệ là một đoạn đầu B[0..j−1] vì B tăng. Khi x tăng, <M>{'S - x'}</M> giảm nên j mới không lớn hơn j cũ: không cần quay lại, chỉ lùi tiếp.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Sinh <M>{'O(2^{n/2})'}</M>, sắp xếp <M>{'O(2^{n/2} \\cdot n/2)'}</M>, ghép <M>{'O(2^{n/2})'}</M>. Với n = 36: khoảng <M>{'2{,}6 \\cdot 10^5 \\cdot 18 \\approx 5 \\cdot 10^6'}</M>{' '}
            phép. Bộ nhớ <M>{'O(2^{n/2})'}</M>.
          </p>
          <ul>
            <li>C++: tổng tới 36 · 10^9 và số cách tới 2^36, đều cần long long.</li>
            <li>Python: sinh bằng list comprehension (s += [t + x for t in s]) nhanh hơn vòng for append.</li>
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
            Có thể sinh danh sách tổng đã sắp xếp sẵn bằng cách trộn (như bài B2): khi thêm x, trộn s và s + x, cả hai đều đã tăng dần. Khi đó bỏ được bước sort, còn <M>{'O(2^{n/2})'}</M>.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Duyệt trên s trong khi đang push_back vào s"
          why={<p>Dùng s.size() làm điều kiện lặp thì vòng lặp chạy mãi vì s cứ dài ra. Phải chốt kích thước trước.</p>}
          wrong={'for (int i = 0; i < (int)s.size(); i++) s.push_back(s[i] + x);'}
          right={'int sz = s.size();\nfor (int i = 0; i < sz; i++) s.push_back(s[i] + x);'}
        />
        <Mistake
          title="2. Khử trùng các tổng"
          why={<p>Hai tập con khác nhau có cùng tổng là hai cách chọn khác nhau. Gọi unique sẽ đếm thiếu.</p>}
          wrong={'sort(B.begin(), B.end());\nB.erase(unique(B.begin(), B.end()), B.end());'}
          right={'sort(B.begin(), B.end());  // giữ nguyên các tổng trùng'}
        />
        <Mistake
          title="3. Đặt lại j cho mỗi phần tử của A"
          why={<p>Mất tính chất hai con trỏ, thành O(|A| · |B|) = 2^n.</p>}
          wrong={'for (long long x : A) {\n    int j = B.size();\n    while (j > 0 && x + B[j - 1] > S) j--;'}
          right={'int j = B.size();\nfor (long long x : A) {\n    while (j > 0 && x + B[j - 1] > S) j--;'}
        />
        <Mistake
          title="4. Đếm bằng int"
          why={<p>Số tập con tới 2^36 ≈ 6,9·10^10, vượt int.</p>}
          wrong={'int count = 0;'}
          right={'long long count = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>n khoảng 30–45: 2^n quá lớn nhưng 2^(n/2) vừa sức.</li>
            <li>Giá trị lớn (10^9) nên không QHĐ theo tổng được.</li>
            <li>Lời giải tách được thành hai phần độc lập rồi ghép bằng điều kiện đơn giản (tổng, xor, so sánh).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tổng đúng bằng S',
              level: 'dễ',
              statement: <p>n ≤ 40 số nguyên dương tới 10^9. Đếm số tập con có tổng đúng bằng S.</p>,
              hints: [<>Với mỗi x trong A, đếm số lần S − x xuất hiện trong B: equal_range trên B đã sắp.</>],
              solution: <p>count += upper_bound(S − x) − lower_bound(S − x). O(2^(n/2) · n).</p>,
            },
            {
              title: 'Tổng gần S nhất',
              level: 'trung bình',
              statement: <p>n ≤ 40 số nguyên (có thể âm). Tìm tổng tập con khác rỗng gần S nhất (|tổng − S| nhỏ nhất).</p>,
              hints: [<>Với mỗi x, chỉ cần xét phần tử của B ngay trước và ngay sau S − x.</>, <>Cẩn thận tập rỗng ở cả hai nửa cùng lúc.</>],
              solution: <p>lower_bound(S − x) và phần tử trước nó; loại cặp (rỗng, rỗng) bằng cách đánh dấu tổng 0 của tập rỗng. O(2^(n/2) · n).</p>,
            },
            {
              title: 'Chia hai đội đều sức',
              level: 'khó',
              statement: <p>n ≤ 36 người, sức mạnh tới 10^9. Chia thành hai đội có số người bằng nhau (n chẵn) sao cho chênh lệch tổng sức nhỏ nhất.</p>,
              hints: [<>Mỗi người vào đội 1 (+a_i) hoặc đội 2 (−a_i); cần tổng gần 0 và số "+" bằng n/2.</>, <>Nhóm danh sách theo số người chọn "+": nửa trái có k người "+" ghép với nửa phải có n/2 − k.</>],
              solution: <p>Với mỗi k, sắp xếp các nhóm rồi ghép bằng tìm nhị phân hoặc hai con trỏ. O(2^(n/2) · n).</p>,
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
