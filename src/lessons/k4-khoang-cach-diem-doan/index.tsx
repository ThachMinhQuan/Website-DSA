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
        <Problem name="Phát sóng" file={meta.problemFile}>
          <p>
            Một trạm phát sóng đặt tại P, gần một đoạn dây cáp AB. Kỹ sư cần biết: chân đường vuông góc hạ từ P xuống đường thẳng AB nằm trong đoạn (<code>TRONG</code>, kể cả trùng A hoặc B) hay ngoài đoạn (
            <code>NGOAI</code>); bình phương khoảng cách từ P tới <i>đường thẳng</i> AB; bình phương khoảng cách từ P tới <i>đoạn</i> AB.
          </p>
          <p>
            Hai bình phương khoảng cách in dạng phân số tối giản <code>p/q</code> (q &gt; 0); nếu q = 1 thì chỉ in p.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là q; q dòng sau, mỗi dòng xP yP xA yA xB yB. <b>Kết quả ra:</b> q dòng, mỗi dòng vị trí và hai phân số.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 10<sup>5</sup>; |toạ độ| ≤ 10<sup>4</sup>; A ≠ B.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Hình chiếu:</b> mọi điểm trên đường AB có dạng A + t·AB. Chân vuông góc H ứng với t = AP·AB / |AB|². t &lt; 0: H trước A; t &gt; 1: H sau B; còn lại H thuộc đoạn. So AP·AB với 0 và |AB|² là đủ,
              không cần chia.
            </li>
            <li>
              <b>Tới đường thẳng:</b> |AB × AP| là diện tích hình bình hành dựng trên AB, AP; chia đáy |AB| ra chiều cao PH. Bình phương: (AB × AP)² / |AB|², là phân số.
            </li>
            <li>
              <b>Tới đoạn:</b> nếu H thuộc đoạn thì bằng PH. Nếu không, điểm gần nhất là đầu mút cùng phía với H: |PA| hoặc |PB|.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['in']} cols={['vị trí', 'd² đường', 'd² đoạn']} caption="Ví dụ 1: mỗi dòng là một truy vấn" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Hình chiếu:</b> H = A + t·u (u = AB) là chân vuông góc khi PH ⊥ u, tức (w − t·u)·u = 0 với w = AP. Giải ra t = w·u / u·u.
          </p>
          <p>
            <b>Đoạn:</b> bình phương khoảng cách từ P tới A + s·u là f(s) = |w − s·u|², một parabol theo s với đỉnh tại s = t. Trên đoạn s ∈ [0, 1], cực tiểu đạt tại đỉnh nếu t ∈ [0, 1], nếu không thì tại đầu mút gần t
            hơn. Đó chính là "kẹp t vào [0, 1]".
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi truy vấn O(1) phép tính cộng một lần UCLN O(log), tổng O(q log C).</p>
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
            Khi đề cho phép sai số (in số thực), vẫn nên tính t, cr bằng số nguyên, chỉ lấy <code>sqrt</code> ở bước cuối. Làm phép chia sớm rồi mới so sánh <code>t &lt; 0</code> dễ sai ở ca biên (P đúng trên đường
            vuông góc qua A).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng khoảng cách tới đường cho đoạn"
          why={<p>Khi hình chiếu rơi ngoài đoạn, khoảng cách tới đường nhỏ hơn khoảng cách thật. Ví dụ P(6, 2), đoạn (0, 0)–(4, 0): tới đường là 2 nhưng tới đoạn là √8.</p>}
          wrong={'seg = line;'}
          right={'if (t < 0) seg = |AP|²; else if (t > L) seg = |BP|²; else seg = line;'}
        />
        <Mistake
          title="2. Chỉ kiểm tra t ≥ 0"
          why={<p>Quên phía B: hình chiếu vượt quá B vẫn có t ≥ 0.</p>}
          wrong={'if (t < 0) ... else seg = line;'}
          right={'if (t < 0) ... else if (t > L) ... else seg = line;'}
        />
        <Mistake
          title="3. Quên tối giản phân số"
          why={<p>16/10 và 8/5 cùng giá trị nhưng khác chuỗi in ra: chấm sai.</p>}
          wrong={'cout << cr * cr << "/" << L;'}
          right={'long long g = __gcd(cr * cr, L);\ncout << cr * cr / g << "/" << L / g;'}
        />
        <Mistake
          title="4. Tràn khi bình phương tích có hướng"
          why={<p>cr tới 8·10<sup>8</sup> nên cr² tới 6,4·10<sup>17</sup>: vượt int, vừa long long. Với toạ độ 10<sup>9</sup> thì cr² vượt cả long long, phải dùng __int128 hoặc số thực.</p>}
          wrong={'int cr = ux * wy - uy * wx;'}
          right={'long long cr = ux * wy - uy * wx;  // cr * cr ≤ 6,4·10^17'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Khoảng cách nhỏ nhất từ điểm tới đường ống, bờ tường, cạnh đa giác".</li>
            <li>Khoảng cách giữa hai đoạn không cắt nhau: min của bốn khoảng cách điểm–đoạn (đầu mút mỗi đoạn tới đoạn kia).</li>
            <li>Đề cần so sánh khoảng cách mà không được sai số: so sánh bình phương, giữ phân số.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Khoảng cách hai đoạn',
              level: 'trung bình',
              statement: <p>Cho hai đoạn AB, CD. In khoảng cách nhỏ nhất giữa chúng (sai số 10<sup>−6</sup>).</p>,
              hints: [<>Nếu cắt nhau (K3) thì là 0.</>],
              solution: <p>Không cắt thì bằng min khoảng cách từ A, B tới CD và từ C, D tới AB. O(1).</p>,
            },
            {
              title: 'Cạnh gần nhất',
              level: 'trung bình',
              statement: <p>Cho đa giác n đỉnh và q điểm. Với mỗi điểm, in bình phương khoảng cách tới cạnh gần nhất (phân số).</p>,
              hints: [<>So sánh hai phân số a/b &lt; c/d bằng a·d &lt; c·b (chú ý tràn: dùng __int128).</>],
              solution: <p>Duyệt mọi cạnh, giữ phân số nhỏ nhất. O(n·q).</p>,
            },
            {
              title: 'Hành lang an toàn',
              level: 'khó',
              statement: <p>Có n trạm và một đường ống AB. Đếm số trạm cách đường ống (đoạn) không quá R (R nguyên).</p>,
              hints: [<>So sánh bình phương: cr²/L ≤ R² tương đương cr² ≤ R²·L.</>],
              solution: <p>Mọi so sánh bằng số nguyên: ngoài đoạn so |PA|² hoặc |PB|² với R², trong đoạn so cr² với R²·L. O(n).</p>,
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
