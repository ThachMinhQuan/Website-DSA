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
        <Problem name="Tung xúc xắc" file={meta.problemFile}>
          <p>
            Một xúc xắc có k mặt ghi 1, 2, ..., k, mỗi mặt xuất hiện với xác suất như nhau. Bắt đầu với tổng 0, tung liên tiếp và cộng số ra được vào tổng, dừng khi tổng ≥ n. Tính kỳ vọng (trung bình)
            số lần tung.
          </p>
          <p>
            Đáp án là một phân số P/Q. In P · Q<sup>−1</sup> mod (10<sup>9</sup> + 7), trong đó Q<sup>−1</sup> là nghịch đảo của Q theo modulo.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>6</sup>, 1 ≤ k ≤ 100.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Vẽ cây mọi khả năng: từ tổng 0 có k nhánh, mỗi nhánh lại k nhánh... Cây rất lớn, nhưng các nút cùng tổng s có tương lai giống hệt nhau, nên <b>gộp chúng về một ô</b> E[s]: số lần tung
            trung bình còn phải tung khi tổng đang là s.
          </p>
          <p>
            <M>{'E[s] = 0 \\ (s \\ge n), \\qquad E[s] = 1 + \\frac{1}{k}\\sum_{d=1}^{k} E[s+d]'}</M>
          </p>
          <p>
            Tính s từ n − 1 về 0. Tổng k ô liền nhau là một <b>cửa sổ trượt</b>, cập nhật O(1) mỗi bước. Phép chia cho k thực hiện bằng nhân với nghịch đảo k<sup>MOD−2</sup>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Bảng hiện giá trị thực để dễ hình dung; chương trình thật tính song song dạng modulo (xem biến "E[s] mod").</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'3 2'} anchors={['cua-so', 'ky-vong']} cols={['s', 'cửa sổ ≈', 'E[s] ≈', 'E[s] mod']} caption="Đồng xu mặt 1, 2; n = 3" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi T là số lần tung còn lại khi tổng đang là s &lt; n. Chia theo kết quả d của lần tung kế tiếp (xác suất 1/k mỗi d): T = 1 + T', với T' là số lần còn lại từ tổng s + d. Lấy kỳ vọng hai
            vế, dùng tính tuyến tính và công thức xác suất toàn phần, được đúng công thức trên. Tổng luôn tăng nên không có vòng lặp giữa các trạng thái.
          </p>
          <p>
            Phép modulo: mọi phép cộng, nhân, chia trên phân số đều chuyển được sang modulo số nguyên tố, miễn mẫu không chia hết cho MOD (ở đây mẫu là lũy thừa của k ≤ 100).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            O(log MOD) cho nghịch đảo, O(n) cho bảng nhờ cửa sổ trượt (cộng thẳng k ô sẽ là O(n·k) = 10<sup>8</sup>). Bộ nhớ O(n + k).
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
          <p>
            Vì sao không in số thực? Làm tròn số thực có thể khác nhau giữa các ngôn ngữ và trình chấm. Dạng modulo cho một số nguyên duy nhất, so sánh chính xác được. Muốn xem giá trị gần đúng thì tính
            song song bằng double, như mô phỏng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chia nguyên trong modulo"
          why={<p>win / k với số đã lấy modulo không phải phép chia phân số.</p>}
          wrong={'E[s] = (1 + win / k) % MOD;'}
          right={'E[s] = (1 + invk * win) % MOD;'}
        />
        <Mistake
          title="2. Trừ modulo ra số âm"
          why={<p>Trong C++, (a − b) % MOD âm khi a &lt; b.</p>}
          wrong={'win = (win + E[s + 1] - E[s + k + 1]) % MOD;'}
          right={'win = (win + E[s + 1] - E[s + k + 1] + MOD) % MOD;'}
        />
        <Mistake
          title="3. Mảng quá ngắn"
          why={<p>E[s + k + 1] với s = n − 1 cần chỉ số n + k.</p>}
          wrong={'vector<long long> E(n + 1, 0);'}
          right={'vector<long long> E(n + k + 2, 0);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Xác suất", "kỳ vọng", "trung bình số bước": QHĐ trên trạng thái, chia theo kết quả của bước kế tiếp.</li>
            <li>Kỳ vọng thường tính ngược từ trạng thái kết thúc; xác suất tới một trạng thái thường tính xuôi từ trạng thái đầu.</li>
            <li>"In P · Q⁻¹ mod 10⁹ + 7": làm toàn bộ bằng số học modulo, chia bằng nghịch đảo.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Xác suất đúng bằng n',
              level: 'dễ',
              statement: <p>Xác suất tổng có lúc đúng bằng n.</p>,
              hints: [<>Tính xuôi: P[0] = 1, P[s] = (P[s−1] + ... + P[s−k]) / k.</>],
              solution: <p>Cửa sổ trượt như bài này nhưng theo chiều tăng. Đáp án P[n].</p>,
            },
            {
              title: 'Thu thập phiếu',
              level: 'trung bình',
              statement: <p>Có n loại phiếu, mỗi lần nhận ngẫu nhiên một loại. Kỳ vọng số lần để có đủ n loại?</p>,
              hints: [<>Trạng thái: số loại đã có.</>],
              solution: <p>Đang có i loại, cần trung bình n / (n − i) lần để có loại mới. Đáp án n · (1 + 1/2 + ... + 1/n).</p>,
            },
            {
              title: 'Có thể quay lui',
              level: 'khó',
              statement: <p>Mặt k của xúc xắc là "về 0". Kỳ vọng số lần tung?</p>,
              hints: [<>Giờ trạng thái phụ thuộc vòng: E[s] chứa E[0].</>],
              solution: <p>Viết E[s] = a[s] + b[s]·E[0] rồi tính a, b từ cao xuống thấp; cuối cùng giải E[0] = a[0] + b[0]·E[0].</p>,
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
