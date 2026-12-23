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
        <Problem name="Chở hàng" file={meta.problemFile}>
          <p>
            Có n gói hàng xếp hàng theo thứ tự, gói i nặng a<sub>i</sub>. Xe chở các gói theo từng chuyến, mỗi chuyến chở một đoạn gói liên tiếp. Chuyến có tổng khối lượng S tốn S² + C (C là phí cố
            định mỗi chuyến). Tính tổng chi phí nhỏ nhất để chở hết.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 1 ≤ C ≤ 10<sup>9</sup>, 1 ≤ a<sub>i</sub> ≤ 100.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Với P là tổng tiền tố, chuyến cuối chở gói j + 1..i:</p>
          <p>
            <M>{'dp[i] = \\min_{0 \\le j < i} \\; dp[j] + (P_i - P_j)^2 + C = P_i^2 + C + \\min_{j} \\big( \\underbrace{-2P_j}_{m_j} \\cdot P_i + \\underbrace{dp[j] + P_j^2}_{b_j} \\big)'}</M>
          </p>
          <p>
            Mỗi j sinh một <b>đường thẳng</b> y = m<sub>j</sub>·x + b<sub>j</sub>. Tính dp[i] là hỏi: tại x = P<sub>i</sub>, đường nào thấp nhất? Đáp án luôn nằm trên <b>bao dưới</b> của họ đường
            thẳng; đường nào không bao giờ chạm bao dưới thì bỏ.
          </p>
          <p>
            Ở bài này a<sub>i</sub> ≥ 1 nên hệ số góc −2P<sub>j</sub> giảm ngặt khi thêm, và x = P<sub>i</sub> tăng ngặt khi hỏi. Bao dưới giữ trong deque như bài E22: bỏ ở đầu khi đường đầu bị vượt,
            bỏ ở cuối khi đường mới che mất đường cuối.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 20\n3 1 4 1 5'} anchors={['tinh']} cols={['i', 'x = P[i]', 'bao (đầu → cuối)', 'dp[i]']} caption="Ví dụ 1, C = 20" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bỏ ở cuối.</b> Ba đường l1, l2, l3 với hệ số góc giảm dần. Bao dưới đi từ l1 sang l2 tại giao điểm x<sub>12</sub>, rồi sang l3. Nếu l3 cắt l1 tại x<sub>13</sub> ≤ x<sub>12</sub> thì trước
            x<sub>12</sub> đã có l3 thấp hơn l2, sau x<sub>12</sub> l3 vẫn thấp hơn (dốc hơn): l2 không bao giờ thấp nhất. Điều kiện viết bằng nhân chéo để khỏi chia:
          </p>
          <p>
            <M>{'(b_3 - b_1)(m_1 - m_2) \\le (b_2 - b_1)(m_1 - m_3)'}</M>
          </p>
          <p>
            <b>Bỏ ở đầu.</b> Nếu tại x, l2 ≤ l1 với m2 &lt; m1 thì với mọi x' ≥ x cũng vậy. Các truy vấn sau đều có x lớn hơn nên l1 vô dụng.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đường vào deque một lần, ra nhiều nhất một lần: O(n). So với QHĐ thẳng O(n²) = 4·10<sup>10</sup>.</p>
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
            <b>Cây Li Chao</b> dùng khi hệ số góc và x đều không đơn điệu. Dựng cây phân đoạn trên miền x; mỗi nút giữ một đường. Thêm đường mới: so hai đường tại điểm giữa nút, giữ đường thấp hơn, đẩy
            đường kia xuống nửa trái hoặc nửa phải (nửa mà nó còn thấp hơn ở một đầu). Hỏi tại x: đi từ gốc tới lá, lấy min các đường gặp trên đường đi. Cả hai thao tác O(log miền x).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. So giao điểm bằng phép chia số thực"
          why={<p>Sai số làm bỏ nhầm đường. Nhân chéo với số nguyên là chính xác.</p>}
          wrong={'double x12 = (double)(l2.b - l1.b) / (l1.m - l2.m);\ndouble x13 = (double)(l3.b - l1.b) / (l1.m - l3.m);\nreturn x13 <= x12;'}
          right={'return (__int128)(l3.b - l1.b) * (l1.m - l2.m)\n    <= (__int128)(l2.b - l1.b) * (l1.m - l3.m);'}
        />
        <Mistake
          title="2. Tràn số trong tích chéo"
          why={<p>b tới 10¹⁵, hiệu hệ số góc tới 4·10⁷: tích tới 4·10²², vượt long long.</p>}
          wrong={'return (l3.b - l1.b) * (l1.m - l2.m) <= ...;'}
          right={'return (__int128)(l3.b - l1.b) * (l1.m - l2.m) <= ...;'}
        />
        <Mistake
          title="3. Quên đường j = 0"
          why={<p>Chuyến đầu tiên chở từ gói 1: cần đường của j = 0 (m = 0, b = 0) có sẵn trong bao.</p>}
          wrong={'deque<Line> hull;  // rỗng'}
          right={'deque<Line> hull;\nhull.push_back({0, 0});'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Công thức dp[i] = min/max theo j của một biểu thức tách được thành f(j)·g(i) + h(j) + k(i).</li>
            <li>Chi phí bình phương của tổng đoạn, tích (tiền tố × hệ số), thời gian × khối lượng.</li>
            <li>n tới 10⁵ – 10⁶, QHĐ thẳng O(n²).</li>
            <li>Hệ số góc và x đơn điệu: deque O(n). Chỉ một trong hai đơn điệu: chặt nhị phân. Không đơn điệu: cây Li Chao.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Kho hàng có chi phí riêng',
              level: 'trung bình',
              statement: <p>Chuyến chở gói j + 1..i tốn c<sub>i</sub> + (P<sub>i</sub> − P<sub>j</sub>)². c<sub>i</sub> tuỳ ý.</p>,
              hints: [<>Phần phụ thuộc i chỉ cộng thêm, đường của j không đổi.</>],
              solution: <p>Y hệt bài này, thay C bằng c<sub>i</sub> ở bước tính dp.</p>,
            },
            {
              title: 'Hỏi theo thứ tự bất kỳ',
              level: 'khó',
              statement: <p>Có các đường y = m·x + b được thêm theo thứ tự bất kỳ, xen kẽ truy vấn min tại x bất kỳ (|x| ≤ 10⁶).</p>,
              hints: [<>Cây Li Chao trên miền x nguyên [−10⁶, 10⁶].</>],
              solution: <p>Mỗi nút giữ đường thắng tại điểm giữa. Thêm và hỏi đều O(log 2·10⁶).</p>,
            },
            {
              title: 'Chia k đoạn',
              level: 'khó',
              statement: <p>Như bài này nhưng không có C, và phải chia đúng k chuyến (k ≤ 100).</p>,
              hints: [<>dp[t][i] theo số chuyến t; mỗi tầng t là một lần bao lồi trên dp[t − 1].</>],
              solution: <p>O(k·n). Một cách khác là chặt nhị phân trên phí phạt C (kỹ thuật Aliens), đưa về đúng bài này.</p>,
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
