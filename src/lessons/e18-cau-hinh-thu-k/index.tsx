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
        <Problem name="Xâu thứ k" file={meta.problemFile}>
          <p>
            Một xâu nhị phân là "tốt" nếu không có hai chữ số 1 đứng liền nhau. Cho n và k, in số xâu tốt độ dài n, và xâu tốt thứ k (đếm từ 1) theo thứ tự từ điển. Nếu không có xâu thứ k thì dòng hai
            in −1.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 85, 1 ≤ k ≤ 10<sup>18</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Đếm</b>: gọi c[m] là số xâu tốt dài m. Xâu bắt đầu bằng 0 hoặc bằng "10", nên <M>{'c[m] = c[m-1] + c[m-2]'}</M>, c[0] = 1, c[1] = 2.
          </p>
          <p>
            <b>Tìm thứ k</b>: không liệt kê. Đứng ở vị trí pos, các xâu bắt đầu bằng tiền tố hiện tại chia làm hai nhóm: thêm 0 (đứng trước theo thứ tự từ điển) và thêm 1. Nhóm 0 có c[n − pos − 1]
            xâu. Nếu k ≤ số đó, đi vào nhóm 0. Nếu không, trừ k đi số đó và đi vào nhóm 1. Ngay sau chữ số 1 chỉ có nhóm 0.
          </p>
          <p>Kỹ thuật này dùng cho mọi loại cấu hình đếm được: hoán vị thứ k, tổ hợp thứ k, dãy ngoặc thứ k...</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Pha đầu tính bảng c. Pha sau đi xuống cây quyết định, mỗi tầng so k với số xâu của nhánh 0.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'4 5'} anchors={['ep-0', 'chon-0', 'chon-1']} cols={['k', 'xâu']} caption="n = 4, k = 5" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Theo thứ tự từ điển, mọi xâu có tiền tố P0 đứng trước mọi xâu có tiền tố P1. Nên nếu nhóm P0 có z xâu, xâu thứ k (trong nhóm P) nằm trong P0 khi k ≤ z, và là xâu thứ k − z trong nhóm P1
            khi k &gt; z. Lặp lại n lần là xác định hết các chữ số. Số xâu của nhóm P0 chỉ phụ thuộc số chỗ còn lại (chữ số trước là 0 nên không ràng buộc), chính là c[n − pos − 1].
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            O(n) cho bảng c và O(n) cho việc xây xâu. Số xâu tốt dài 85 khoảng 6,8·10<sup>17</sup>, liệt kê là không thể.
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
          maxHeight="30rem"
        />
        <Callout>
          <p>Nếu số cấu hình có thể vượt long long, có thể "chặn trên" khi đếm: c[m] = min(c[m − 1] + c[m − 2], 2·10^18). Vì k ≤ 10^18, mọi so sánh vẫn đúng.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đếm k từ 0 hay từ 1"
          why={<p>Đề đếm từ 1. Dùng k &lt; zero (kiểu đếm từ 0) sẽ lệch một xâu.</p>}
          wrong={'if (k < zero) s += \'0\';'}
          right={'if (k <= zero) s += \'0\';'}
        />
        <Mistake
          title="2. Quên trừ k khi đi nhánh 1"
          why={<p>k vẫn là thứ tự trong cả nhóm, không phải trong nhánh 1.</p>}
          wrong={'else s += \'1\';'}
          right={'else { k -= zero; s += \'1\'; }'}
        />
        <Mistake
          title="3. Không kiểm tra k vượt số cấu hình"
          why={<p>Thuật toán vẫn chạy và in ra một xâu sai thay vì −1.</p>}
          wrong={'// xây xâu ngay'}
          right={'if (k > c[n]) { cout << -1; return 0; }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Cấu hình thứ k theo thứ tự từ điển", "thứ tự của cấu hình X": đếm theo nhánh, trừ dần.</li>
            <li>Cần một hàm đếm "có bao nhiêu cấu hình bắt đầu bằng tiền tố P", thường là QHĐ.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Hoán vị thứ k',
              level: 'dễ',
              statement: <p>Hoán vị thứ k của 1..n theo thứ tự từ điển (n ≤ 20).</p>,
              hints: [<>Mỗi lựa chọn phần tử đầu ứng với (n − 1)! hoán vị.</>],
              solution: <p>Chỉ số phần tử đầu = (k − 1) / (n − 1)! trong các số chưa dùng; k = (k − 1) mod (n − 1)! + 1; lặp.</p>,
            },
            {
              title: 'Thứ tự của xâu',
              level: 'trung bình',
              statement: <p>Cho một xâu tốt, in thứ tự của nó.</p>,
              hints: [<>Mỗi chữ số 1 ở vị trí pos (không bị ép) vượt qua c[n − pos − 1] xâu.</>],
              solution: <p>rank = 1 + Σ c[n − pos − 1] trên các vị trí có chữ số 1.</p>,
            },
            {
              title: 'Dãy ngoặc thứ k',
              level: 'khó',
              statement: <p>Dãy ngoặc đúng thứ k độ dài 2n, với '(' &lt; ')'.</p>,
              hints: [<>Đếm số cách hoàn thành từ (vị trí, độ cân bằng).</>],
              solution: <p>QHĐ f[còn lại][cân bằng], rồi trừ dần như bài này, chỉ cho phép ')' khi cân bằng &gt; 0.</p>,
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
