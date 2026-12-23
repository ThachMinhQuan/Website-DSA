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
        <Problem name="Vườn cây" file={meta.problemFile}>
          <p>
            Một khu vườn có hình đa giác đơn (không tự cắt) n đỉnh, mọi đỉnh có toạ độ nguyên, cho theo thứ tự đi vòng quanh biên (có thể theo chiều bất kỳ). Người ta trồng cây tại mọi điểm có toạ độ nguyên thuộc vườn.
            Hãy in diện tích khu vườn, số cây trên hàng rào (điểm nguyên trên biên) và số cây bên trong.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n; n dòng sau là toạ độ các đỉnh. <b>Kết quả ra:</b> dòng 1 là diện tích (số nguyên, hoặc phần nguyên kèm <code>.5</code>); dòng 2 là B và I.
          </p>
          <p>
            <b>Ràng buộc:</b> 3 ≤ n ≤ 10<sup>5</sup>; |toạ độ| ≤ 10<sup>6</sup>; hai đỉnh liền nhau khác nhau; đa giác đơn, diện tích dương.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Công thức dây giày (shoelace):</b> với mỗi cạnh P<sub>i</sub>P<sub>i+1</sub>, OP<sub>i</sub> × OP<sub>i+1</sub> là 2 lần diện tích có dấu của tam giác O·P<sub>i</sub>·P<sub>i+1</sub> (O là gốc toạ độ). Cộng
              mọi cạnh: phần nằm trong đa giác được tính đúng một lần, phần nằm ngoài được cộng rồi trừ.
            </li>
            <li>
              <b>Điểm nguyên trên cạnh:</b> đoạn có hiệu (dx, dy) chứa gcd(|dx|, |dy|) + 1 điểm nguyên. Mỗi cạnh tính gcd điểm (bỏ một đầu) để không đếm trùng đỉnh.
            </li>
            <li>
              <b>Định lý Pick:</b> với đa giác đơn đỉnh nguyên, S = I + B/2 − 1. Biết S và B thì I = (2S − B + 2)/2, không cần duyệt từng điểm.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['canh', 'bien']} cols={['cạnh', 'số hạng', '2S (dồn)', 'gcd', 'B']} caption="Ví dụ 1: mỗi cạnh hai dòng, số hạng shoelace rồi số điểm nguyên" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Shoelace:</b> xét một điểm Q bất kỳ không nằm trên biên. Đi vòng quanh biên, các tam giác O·P<sub>i</sub>·P<sub>i+1</sub> có dấu phủ Q một số lần (dương trừ âm) đúng bằng số vòng biên quấn quanh Q: 1 nếu Q trong
            đa giác (đi ngược chiều kim đồng hồ), 0 nếu ngoài. Tích phân trên mặt phẳng cho tổng có dấu bằng diện tích đa giác.
          </p>
          <p>
            <b>Điểm trên cạnh:</b> điểm nguyên trên đoạn là (x1, y1) + k·(dx/g, dy/g) với g = gcd(|dx|, |dy|), k = 0..g: không bước nhỏ hơn nào cho toạ độ nguyên vì dx/g, dy/g nguyên tố cùng nhau.
          </p>
          <p>
            <b>Pick:</b> đúng với tam giác cơ bản (S = 1/2, B = 3, I = 0); khi ghép hai đa giác dọc một cạnh chung, cả hai vế cộng tính được; mọi đa giác đơn đỉnh nguyên chia được thành các tam giác cơ bản.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi cạnh: một tích có hướng O(1) và một gcd O(log C). Tổng O(n log C) thời gian, O(n) bộ nhớ.</p>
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
            Dấu của tổng shoelace còn cho biết chiều đi của các đỉnh: dương là ngược chiều kim đồng hồ. Nhiều thuật toán (điểm trong đa giác lồi, bao lồi) cần chuẩn hoá về một chiều trước, dùng đúng phép tính này.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên cạnh khép kín cuối cùng"
          why={<p>Cạnh từ P<sub>n</sub> về P<sub>1</sub> cũng là một cạnh. Dừng vòng lặp ở n − 1 làm thiếu một số hạng và một đoạn biên.</p>}
          wrong={'for (int i = 0; i + 1 < n; i++) s2 += x[i] * y[i + 1] - x[i + 1] * y[i];'}
          right={'for (int i = 0; i < n; i++) { int j = (i + 1) % n; s2 += x[i] * y[j] - x[j] * y[i]; }'}
        />
        <Mistake
          title="2. Chia đôi bằng số thực"
          why={<p>2S tới khoảng 8·10<sup>12</sup>, nhưng in double với cout mặc định chỉ có 6 chữ số có nghĩa: 662817615996.5 thành 6.62818e+11.</p>}
          wrong={'cout << s2 / 2.0;'}
          right={'cout << s2 / 2 << (s2 % 2 ? ".5" : "");'}
        />
        <Mistake
          title="3. Đếm B bằng số đỉnh"
          why={<p>Cạnh dài có thể chứa nhiều điểm nguyên ở giữa. B phải là tổng gcd chứ không phải n.</p>}
          wrong={'long long B = n;'}
          right={'for (...) B += __gcd(llabs(dx), llabs(dy));'}
        />
        <Mistake
          title="4. Không lấy trị tuyệt đối"
          why={<p>Đỉnh cho theo chiều kim đồng hồ thì tổng âm. Diện tích âm và Pick ra I âm.</p>}
          wrong={'long long I = (s2 - B + 2) / 2;'}
          right={'s2 = llabs(s2);\nlong long I = (s2 - B + 2) / 2;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề cho đa giác bằng danh sách đỉnh và hỏi diện tích, hay chiều đi của các đỉnh.</li>
            <li>Hỏi số điểm nguyên bên trong / trên biên của đa giác đỉnh nguyên: Pick + gcd.</li>
            <li>Kết quả "chính xác tới 0,5": dấu hiệu nên tính 2S bằng số nguyên.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chiều đi của đỉnh',
              level: 'dễ',
              statement: <p>Cho đa giác đơn. In CCW nếu đỉnh cho theo chiều ngược kim đồng hồ, CW nếu ngược lại.</p>,
              hints: [<>Dấu của tổng shoelace.</>],
              solution: <p>Tổng dương là CCW, âm là CW. O(n).</p>,
            },
            {
              title: 'Tam giác đẹp',
              level: 'trung bình',
              statement: <p>Cho n ≤ 300 điểm nguyên. Đếm số tam giác (ba điểm không thẳng hàng) không chứa điểm nguyên nào bên trong.</p>,
              hints: [<>Với mỗi bộ ba, I = (2S − B + 2)/2 tính trong O(log C).</>],
              solution: <p>O(n³ log C) bộ ba, mỗi bộ dùng Pick: 2S từ tích có hướng, B từ ba gcd.</p>,
            },
            {
              title: 'Diện tích hợp hai đa giác',
              level: 'khó',
              statement: <p>Cho hai đa giác lồi. Tính diện tích phần chung.</p>,
              hints: [<>Phần chung của hai đa giác lồi là đa giác lồi; cắt đa giác này bằng từng cạnh của đa giác kia (Sutherland–Hodgman).</>],
              solution: <p>Mỗi lần cắt bằng một nửa mặt phẳng giữ các đỉnh bên trái và thêm giao điểm; cuối cùng shoelace. O(n·m).</p>,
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
