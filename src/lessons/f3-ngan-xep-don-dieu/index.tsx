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
        <Problem name="Biểu đồ cột" file={meta.problemFile}>
          <p>
            Biểu đồ có n cột liền nhau, mỗi cột rộng 1, cột i cao h<sub>i</sub>. Tìm diện tích lớn nhất của một hình chữ nhật có cạnh song song với trục, nằm trọn trong phần được tô của biểu đồ (đáy nằm
            trên trục ngang).
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 5·10<sup>5</sup>, 0 ≤ h<sub>i</sub> ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Hình chữ nhật tốt nhất cao đúng bằng một cột k nào đó, và kéo sang hai bên tới khi gặp cột <b>thấp hơn</b>. Vậy với mỗi cột cần biết cột thấp hơn gần nhất bên trái và bên phải. Duyệt O(n)
            cho mỗi cột thì tổng O(n²).
          </p>
          <p>
            <b>Ngăn xếp đơn điệu</b> lấy cả hai trong một lượt: giữ các cột có chiều cao tăng dần. Khi gặp cột i thấp hơn đỉnh, đỉnh vừa tìm được chặn phải (là i), chặn trái của nó chính là cột ngay dưới
            nó trong ngăn xếp. Tính diện tích rồi bỏ nó đi: cột này không còn kéo sang phải được nữa.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'7\n2 1 5 6 2 3 1'} anchors={['lay']} cols={['i', 'h[i]', 'ngăn xếp', 'best']} caption="Ví dụ 1: mỗi dòng là một lần lấy cột ra (ngăn xếp sau khi lấy)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> các cột trong ngăn xếp có chiều cao tăng ngặt từ đáy lên; giữa hai cột liền nhau trong ngăn xếp, mọi cột đã bị lấy ra đều cao hơn hoặc bằng cột phía trên.
          </p>
          <p>
            Khi lấy cột top ra lúc xét i: mọi cột giữa top và i đã bị lấy trước đó, tức cao ≥ h[top]; h[i] ≤ h[top] chặn phải. Cột left ngay dưới top có h[left] &lt; h[top], và các cột giữa left và top
            cao ≥ h[top]: chặn trái. Hình chữ nhật [left + 1, i − 1] cao h[top] là rộng nhất. Mỗi cột được lấy ra đúng một lần nên mọi ứng viên được xét.
          </p>
          <p>
            Khi có cột bằng nhau, cột lấy ra trước có thể tính thiếu bề rộng, nhưng cột bằng nó lấy ra sau sẽ tính đủ: đáp án vẫn đúng.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi cột vào và ra ngăn xếp một lần: O(n) dù có vòng while lồng. Bộ nhớ O(n).</p>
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
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Cùng một vòng lặp, ghi lại "ai đẩy tôi ra" (chặn phải) và "ai nằm dưới tôi" (chặn trái) cho mọi phần tử, là lời giải chung của dạng "phần tử nhỏ hơn/lớn hơn gần nhất".
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Tính bề rộng từ top thay vì từ cột bên dưới"
          why={<p>Các cột đã bị lấy ra ở giữa (cao hơn top) vẫn thuộc hình chữ nhật.</p>}
          wrong={'long long width = i - top;'}
          right={'long long width = st.empty() ? i : i - st.back() - 1;'}
        />
        <Mistake
          title="2. Quên cột giả cuối"
          why={<p>Dãy tăng dần: không cột nào bị lấy ra, đáp án thành 0.</p>}
          wrong={'for (int i = 0; i < n; i++)'}
          right={'h[n] = 0;\nfor (int i = 0; i <= n; i++)'}
        />
        <Mistake
          title="3. Tràn int"
          why={<p>Diện tích tới 5·10⁵ · 10⁹.</p>}
          wrong={'int best = 0;\nbest = max(best, h[top] * width);'}
          right={'long long best = 0;\nbest = max(best, h[top] * width);  // h, width là long long'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Phần tử nhỏ hơn (lớn hơn) gần nhất bên trái/phải" cho mọi phần tử.</li>
            <li>Đoạn mà một phần tử là min/max: kéo tới khi gặp phần tử nhỏ hơn/lớn hơn.</li>
            <li>Hình chữ nhật toàn số 1 lớn nhất trong ma trận: mỗi hàng là một biểu đồ cột.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nhiệt độ ấm hơn',
              level: 'dễ',
              statement: <p>Với mỗi ngày, bao nhiêu ngày nữa thì có ngày nóng hơn?</p>,
              hints: [<>Ngăn xếp giảm dần; ngày i đẩy ra các ngày lạnh hơn.</>],
              solution: <p>Khi i đẩy j ra, đáp án của j là i − j. Còn lại trong ngăn xếp: 0.</p>,
            },
            {
              title: 'Ma trận 0/1',
              level: 'trung bình',
              statement: <p>Ma trận m×n gồm 0 và 1, tìm hình chữ nhật toàn số 1 lớn nhất.</p>,
              hints: [<>Với mỗi hàng, h[j] = số ô 1 liên tiếp kết thúc ở hàng này trong cột j.</>],
              solution: <p>Mỗi hàng giải bài biểu đồ cột: O(m·n).</p>,
            },
            {
              title: 'Tổng min các đoạn con',
              level: 'khó',
              statement: <p>Tính tổng min của mọi đoạn con.</p>,
              hints: [<>a[k] là min của bao nhiêu đoạn? Đếm (k − L)·(R − k).</>],
              solution: <p>L, R là phần tử nhỏ hơn gần nhất hai bên (một bên dùng ≤ để không đếm trùng khi bằng nhau).</p>,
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
