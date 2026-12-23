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
        <Problem name="Đường mòn" file={meta.problemFile}>
          <p>
            Một đường mòn có n mốc, mốc i ở độ cao a<sub>i</sub>. Có q câu hỏi, mỗi câu cho l, r: in độ cao thấp nhất trong các mốc l, l + 1, ..., r. Đường mòn không thay đổi.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 2·10<sup>5</sup>, 0 ≤ a<sub>i</sub> ≤ 10<sup>9</sup>, 1 ≤ l ≤ r ≤ n.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Duyệt từng đoạn tốn O(n) mỗi câu, tổng 4·10<sup>10</sup>: quá chậm. Mảng cộng dồn (B9) không giúp được, vì min không "trừ ra" được như tổng.
          </p>
          <p>
            Ý tưởng: tính sẵn min của mọi đoạn có độ dài là <b>lũy thừa của 2</b>. Gọi st[j][i] là min của 2<sup>j</sup> mốc bắt đầu tại i. Tầng 0 là chính mảng; tầng j ghép hai khối tầng j − 1 đặt liền
            nhau.
          </p>
          <p>
            Trả lời [l, r]: lấy k lớn nhất có 2<sup>k</sup> ≤ độ dài. Một khối 2<sup>k</sup> bắt đầu ở l, một khối kết thúc ở r. Hai khối có thể chồng nhau, nhưng giống như hai người cùng khảo sát một đoạn
            đường rồi báo điểm thấp nhất: khảo sát trùng một khúc không làm sai kết quả.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'8 3\n5 2 7 3 9 1 6 4\n2 5\n1 8\n3 3'} anchors={['hoi']} cols={['l', 'r', 'k', 'min']} caption="Ví dụ 1: mỗi câu hỏi dùng hai ô ở tầng k" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bảng đúng:</b> đoạn [i, i + 2<sup>j</sup> − 1] chia đôi thành [i, i + 2<sup>j−1</sup> − 1] và [i + 2<sup>j−1</sup>, i + 2<sup>j</sup> − 1], min của cả đoạn là min của hai nửa.
          </p>
          <p>
            <b>Câu hỏi đúng:</b> với len = r − l + 1 và k = ⌊log<sub>2</sub> len⌋ thì 2<sup>k</sup> ≤ len &lt; 2<sup>k+1</sup>. Khối trái [l, l + 2<sup>k</sup> − 1] và khối phải [r − 2<sup>k</sup> + 1, r]
            đều nằm trong [l, r], và tổng độ dài 2<sup>k+1</sup> &gt; len nên không chừa ô nào. Hợp của chúng đúng bằng [l, r], và min(A ∪ B) = min(min A, min B) dù A, B giao nhau.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Dựng bảng: ⌊log<sub>2</sub> n⌋ + 1 tầng, mỗi tầng O(n): O(n log n) thời gian và bộ nhớ. Mỗi câu hỏi O(1). Tổng O(n log n + q).</p>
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
            <code>__lg(x)</code> (C++) và <code>x.bit_length() - 1</code> (Python) cho ⌊log<sub>2</sub> x⌋ bằng phép toán bit, không dùng <code>log2</code> số thực (dễ sai khi x là lũy thừa của 2 do làm
            tròn). Bản Python dựng mỗi tầng bằng <code>map(min, ...)</code> chạy trong C, nhanh hơn nhiều so với vòng lặp.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng log2 số thực"
          why={<p>log2(8) có thể ra 2.9999999 và bị cắt thành 2: khối quá ngắn, không phủ kín đoạn.</p>}
          wrong={'int k = (int)log2(r - l + 1);'}
          right={'int k = __lg(r - l + 1);'}
        />
        <Mistake
          title="2. Khối phải bắt đầu sai chỗ"
          why={<p>Khối phải phải kết thúc đúng ở r, tức bắt đầu ở r − 2^k + 1. Bắt đầu ở r − 2^k thì khối kết thúc ở r − 1: bỏ sót mốc r, và khi đoạn dài đúng 2^k thì còn lấn sang mốc l − 1.</p>}
          wrong={'min(st[k][l], st[k][r - (1 << k)])'}
          right={'min(st[k][l], st[k][r - (1 << k) + 1])'}
        />
        <Mistake
          title="3. Dựng tầng tràn ra ngoài mảng"
          why={<p>Ô st[j][i] chỉ tồn tại khi i + 2^j ≤ n; vòng lặp tới n đọc st[j−1] ngoài biên.</p>}
          wrong={'for (int i = 0; i < n; i++)'}
          right={'for (int i = 0; i + (1 << j) <= n; i++)'}
        />
        <Mistake
          title="4. Dùng cho tổng trên đoạn"
          why={<p>Hai khối chồng nhau làm phần giao được cộng hai lần.</p>}
          wrong={'st[k][l] + st[k][r - (1 << k) + 1]  // tổng sai'}
          right={'pre[r + 1] - pre[l]  // tổng: dùng mảng cộng dồn'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Mảng không đổi, rất nhiều câu hỏi min, max, gcd trên đoạn.</li>
            <li>Là bước con của bài khác: tổ tiên chung gần nhất (LCA) qua chuỗi Euler, so sánh xâu bằng mảng hậu tố.</li>
            <li>Mảng có cập nhật thì chuyển sang cây phân đoạn (F15).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chênh lệch độ cao',
              level: 'dễ',
              statement: <p>Mỗi câu hỏi in hiệu giữa mốc cao nhất và thấp nhất trên đoạn.</p>,
              hints: [<>Hai bảng: một cho min, một cho max.</>],
              solution: <p>Dựng song song stMax và stMin, mỗi câu hai lần tra O(1).</p>,
            },
            {
              title: 'ƯCLN trên đoạn',
              level: 'trung bình',
              statement: <p>Đếm số đoạn con có ƯCLN bằng 1.</p>,
              hints: [<>gcd cũng chịu được chồng khối. Với mỗi l, gcd(l..r) giảm dần theo r: tìm nhị phân r nhỏ nhất có gcd = 1.</>],
              solution: <p>Bảng thưa gcd + tìm kiếm nhị phân cho mỗi l: O(n log n · log A).</p>,
            },
            {
              title: 'Đoạn dài nhất',
              level: 'trung bình',
              statement: <p>Tìm đoạn dài nhất có max − min ≤ D.</p>,
              hints: [<>Hai con trỏ: đoạn hợp lệ thì đoạn con cũng hợp lệ.</>],
              solution: <p>Với mỗi l, đẩy r tới khi max − min &gt; D, kiểm tra bằng hai bảng thưa O(1). Tổng O(n log n).</p>,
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
