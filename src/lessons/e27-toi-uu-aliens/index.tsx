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
        <Problem name="Quầy hàng" file={meta.problemFile}>
          <p>
            Một con phố có n vị trí liên tiếp; mở quầy ở vị trí i thu được lợi a[i]. Ban quản lý cho mở không quá K quầy, và không được mở hai quầy ở hai vị trí kề nhau. Hãy tính tổng lợi lớn nhất.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n, K; dòng 2 là a[1..n]. <b>Kết quả ra:</b> tổng lợi lớn nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>, 0 ≤ K ≤ n, 0 ≤ a[i] ≤ 10<sup>6</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            QHĐ có thêm chiều "đã mở bao nhiêu quầy" tốn O(n·K), tới 2,5·10<sup>9</sup> khi n = 10<sup>5</sup>. Chiều số quầy là thứ ta muốn bỏ.
          </p>
          <ul>
            <li>
              <b>Đường cong f(k):</b> lợi lớn nhất khi mở đúng k quầy. f lõm: mỗi quầy thêm vào lời ít hơn quầy trước (độ chênh giảm dần).
            </li>
            <li>
              <b>Đổi ràng buộc thành phí:</b> mỗi quầy phải nộp λ. Không giới hạn số quầy nữa, QHĐ chỉ còn hai trạng thái, O(n), cho g(λ) = max(f(k) − λk) và số quầy c(λ) đạt max.
            </li>
            <li>
              <b>Hình học:</b> g(λ) là chỗ đường thẳng độ dốc λ, đẩy từ trên xuống, chạm đường cong lõm f. λ lớn chạm ở k nhỏ, λ nhỏ chạm ở k lớn.
            </li>
            <li>
              <b>Chặt λ</b> để điểm chạm là K: λ nhỏ nhất có c(λ) ≤ K. Khi đó f(K) = g(λ) + λK.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['qhd']} cols={['λ', 'g', 'c']} caption="Ví dụ 1: mỗi dòng là một lần thử λ trong lúc chặt nhị phân" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>f lõm:</b> chọn các vị trí không kề nhau trên đường thẳng tương đương chọn các cạnh không chung đỉnh (cặp ghép) trên một đường đi, một đồ thị hai phía. Ghép cặp trọng số lớn nhất với đúng k cạnh
            tăng dần theo đường tăng luồng, và giá trị tăng thêm mỗi bước không tăng: f(k + 1) − f(k) giảm dần.
          </p>
          <p>
            <b>Điểm chạm:</b> với f lõm, g(λ) = max(f(k) − λk) đạt tại những k mà độ chênh trái ≥ λ ≥ độ chênh phải. Lấy λ nhỏ nhất có c(λ) ≤ K (c là k nhỏ nhất đạt max): khi đó K nằm giữa c(λ) và k lớn nhất
            đạt max, nên f(K) − λK = g(λ). Vì a[i] ≥ 0 nên độ chênh đầu tiên ≤ max a, λ chỉ cần chạy trong [0, max a + 1]. Nếu c(0) ≤ K thì giới hạn không ràng buộc, λ = 0 và đáp án là g(0).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi lần thử λ là một QHĐ O(n). Chặt nhị phân trên [0, max a + 1] mất log₂(10<sup>6</sup>) ≈ 20 lần: O(n log A) thời gian, O(n) bộ nhớ cho mảng a.</p>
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
            Kiểm tra tính lõm trước khi dùng: chạy QHĐ O(n·K) trên dữ liệu nhỏ, in f(k) và xem độ chênh có giảm dần không. Nếu không lõm, Aliens cho kết quả sai mà không báo lỗi.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cộng lại λ·c thay vì λ·K"
          why={<p>Ở λ tìm được, c(λ) có thể nhỏ hơn K (K nằm giữa đoạn phẳng). g + λ·c chỉ là f(c), nhỏ hơn đáp án.</p>}
          wrong={'cout << g + lo * c;'}
          right={'cout << g + lo * K;'}
        />
        <Mistake
          title="2. Không phá hoà theo số quầy"
          why={<p>Cùng giá trị mà lúc lấy ít quầy, lúc lấy nhiều: c(λ) không còn đơn điệu, chặt nhị phân dừng sai chỗ.</p>}
          wrong={'if (x.first >= y.first) return x;'}
          right={'if (x.first != y.first) return x.first > y.first ? x : y;\nreturn x.second < y.second ? x : y;'}
        />
        <Mistake
          title="3. Khoảng λ quá hẹp"
          why={<p>Nếu hi ≤ max a thì có thể không λ nào trong khoảng làm c(λ) ≤ K (ví dụ K = 0).</p>}
          wrong={'long long lo = 0, hi = maxA;'}
          right={'long long lo = 0, hi = maxA + 1;  // λ = maxA + 1: không mở quầy nào'}
        />
        <Mistake
          title="4. Dùng cho hàm không lõm"
          why={<p>Nhiều bài có "đúng K" nhưng f không lõm. Khi đó có những k không bao giờ là điểm chạm của đường thẳng nào, và Aliens trả lời sai mà không báo lỗi.</p>}
          wrong={'// áp dụng Aliens ngay khi thấy "đúng K"'}
          right={'// chứng minh f lõm, hoặc kiểm tra f(k+1)−f(k) giảm dần trên bộ nhỏ'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề có "đúng K" hoặc "không quá K" (đoạn, nhóm, quầy, lần cắt…) và QHĐ có chiều K là chậm.</li>
            <li>Bỏ chiều K thì bài còn lại giải nhanh (O(n), O(n log n), bao lồi…).</li>
            <li>Đáp án theo K lõm hoặc lồi: thường gặp ở chia dãy thành K đoạn với chi phí lồi, chọn K phần tử có ràng buộc ghép cặp.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đúng K quầy',
              level: 'trung bình',
              statement: <p>Như bài chính nhưng phải mở đúng K quầy (K ≤ ⌈n/2⌉), a[i] có thể âm.</p>,
              hints: [<>f vẫn lõm, nhưng độ dốc có thể âm: λ phải được phép âm.</>],
              solution: <p>Chặt λ trên [−n·maxA, maxA + 1], cùng điều kiện c(λ) ≤ K, đáp án g + λK.</p>,
            },
            {
              title: 'K đoạn con tổng lớn nhất',
              level: 'khó',
              statement: <p>Chọn không quá K đoạn con rời nhau, tổng các phần tử được chọn lớn nhất.</p>,
              hints: [<>Bỏ K: mỗi đoạn trừ phí λ, QHĐ hai trạng thái (đang trong đoạn hay không).</>],
              solution: <p>Giống bài chính: f lõm theo số đoạn; mỗi λ chạy O(n), chặt λ. O(n log A).</p>,
            },
            {
              title: 'Chia K nhóm chi phí bình phương',
              level: 'khó',
              statement: <p>Chia dãy thành K đoạn liên tiếp, chi phí mỗi đoạn là (tổng đoạn)². Cực tiểu tổng chi phí.</p>,
              hints: [<>Bỏ K, QHĐ một chiều có phí λ mỗi đoạn; tối ưu bằng bao lồi (E23).</>],
              solution: <p>Chi phí lồi theo K. Mỗi λ: QHĐ O(n) với bao lồi; chặt λ. O(n log A).</p>,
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
