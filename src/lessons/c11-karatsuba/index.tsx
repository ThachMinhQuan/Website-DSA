import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Nhân số lớn" file={meta.problemFile}>
          <p>Cho hai số nguyên không âm X, Y, mỗi số có tới <M>{'10^4'}</M> chữ số. In tích X · Y.</p>
          <p>
            <b>Dữ liệu vào:</b> hai dòng, mỗi dòng một số (không có chữ số 0 thừa ở đầu). <b>Kết quả ra:</b> tích, không có chữ số 0 thừa ở đầu.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nhân tay (bài A11) tốn <M>{'n^2'}</M> phép nhân chữ số: <M>{'10^8'}</M> với n = <M>{'10^4'}</M>, quá chậm với Python. Chia mỗi số làm hai nửa theo <M>{'10^k'}</M>:
          </p>
          <MB>{'a = a_1 \\cdot 10^k + a_0,\\quad b = b_1 \\cdot 10^k + b_0,\\quad ab = a_1 b_1 \\cdot 10^{2k} + (a_0 b_1 + a_1 b_0)\\cdot 10^k + a_0 b_0'}</MB>
          <p>
            Làm thẳng cần bốn phép nhân nửa kích thước, và <M>{'T(n) = 4T(n/2) + O(n) = O(n^2)'}</M>: không lợi gì. Mẹo của Karatsuba là phần giữa lấy được từ <b>một</b> phép nhân:
          </p>
          <MB>{'a_0 b_1 + a_1 b_0 = (a_0 + a_1)(b_0 + b_1) - a_0 b_0 - a_1 b_1'}</MB>
          <p>
            Hai tích <M>{'z_0 = a_0 b_0'}</M>, <M>{'z_2 = a_1 b_1'}</M> vốn phải tính, nên tổng cộng chỉ còn <b>ba</b> phép nhân con. Code làm trên mảng hệ số (đa thức theo 10), không xử lý nhớ
            trong lúc đệ quy; cuối cùng mới đổi hệ số thành chữ số.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mô phỏng chia tới một chữ số để thấy cả cây. Đổi sang "Chia thường, 4 phép con" với cùng hai số để so số phép nhân một chữ số: 9 so với 16 cho 4 chữ số.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input="12 34" anchors={['chia', 'co-so', 'tru', 'gop']} cols={['lời gọi', 'z0', 'z1', 'z2', 'kết quả']} caption="12 × 34" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Hai đa thức nhân ra đa thức; khai triển <M>{'(a_0 + a_1)(b_0 + b_1)'}</M> rồi trừ <M>{'z_0, z_2'}</M> cho đúng hệ số của <M>{'10^k'}</M>. Đẳng thức đúng với mọi đa thức, kể cả khi hệ
            số lớn hơn 9 (sau khi cộng hai nửa), nên đệ quy trên các tổng vẫn đúng. Bước nhớ cuối cùng không làm đổi giá trị <M>{'\\sum c_i 10^i'}</M>, chỉ đưa mỗi hệ số về 0..9.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <MB>{'T(n) = 3\\,T(n/2) + O(n) \\Rightarrow T(n) = O(n^{\\log_2 3}) \\approx O(n^{1.585})'}</MB>
          <p>
            Cây có <M>{'\\log_2 n'}</M> tầng, tầng i có <M>{'3^i'}</M> nút, lá có <M>{'3^{\\log_2 n} = n^{\\log_2 3}'}</M>. Với n = <M>{'10^4'}</M>: khoảng <M>{'2 \\cdot 10^6'}</M> so với{' '}
            <M>{'10^8'}</M> của nhân tay. Bộ nhớ O(n) vì mỗi tầng dùng mảng nửa kích thước. Nhanh hơn nữa có nhân bằng FFT, O(n log n).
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
            Python có sẵn số nguyên lớn: int(x) * int(y) dùng chính Karatsuba bên trong. Từ Python 3.11 phải gọi sys.set_int_max_str_digits(0) để đổi số hơn 4300 chữ số sang xâu. Bài này
            tự cài đặt để hiểu thuật toán; đi thi dùng int của Python là hợp lệ.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Nửa cao và nửa thấp lệch độ dài"
          why={<p>Với n lẻ, a1 dài hơn a0. Tính a0 + a1 phải trên độ dài của a1, nếu không mất hệ số cao nhất.</p>}
          wrong={'poly sa(k);\nfor (int i = 0; i < k; i++) sa[i] = a0[i] + a1[i];'}
          right={'poly sa = a1;  // dài n − k ≥ k\nfor (int i = 0; i < k; i++) sa[i] += a0[i];'}
        />
        <Mistake
          title="2. Dịch z2 đi 2·(n/2) nhưng tách theo k khác"
          why={<p>Vị trí ghép phải dùng đúng k đã tách: z1 dịch k, z2 dịch 2k. Dùng n thay cho 2k sai khi n lẻ.</p>}
          wrong={'c[i + n] += z2[i];'}
          right={'c[i + 2 * k] += z2[i];'}
        />
        <Mistake
          title="3. Xử lý nhớ dừng sớm"
          why={<p>Hệ số cuối có thể ≥ 10, nhớ còn lại phải được thêm thành chữ số mới.</p>}
          wrong={'for (size_t i = 0; i < c.size(); i++) ...'}
          right={'for (size_t i = 0; i < c.size() || carry; i++) ...'}
        />
        <Mistake
          title="4. Quên bỏ số 0 ở đầu, hoặc bỏ hết khi tích bằng 0"
          why={<p>Mảng hệ số dài 2n − 1 nên kết quả thường có 0 thừa ở đầu. Nhưng 0 · 5 phải in "0", không phải xâu rỗng.</p>}
          wrong={'while (res.back() == \'0\') res.pop_back();'}
          right={'while (res.size() > 1 && res.back() == \'0\') res.pop_back();'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhân số lớn hoặc nhân đa thức với n tới khoảng 10^4–10^5 (nhân tay O(n²) không kịp, chưa cần FFT).</li>
            <li>Một phép tính lặp lại ở mỗi tầng chia đôi có thể viết lại để bớt một lời gọi con: bớt từ a xuống a − 1 lời gọi đổi số mũ log₂ a.</li>
            <li>Ý tưởng tương tự: nhân ma trận Strassen (7 phép nhân con thay cho 8).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Bình phương số lớn',
              level: 'dễ',
              statement: <p>Tính X² với X có tới 10^4 chữ số.</p>,
              hints: [<>Gọi karatsuba(a, a).</>],
              solution: <p>Có thể tối ưu: z1 = (a0 + a1)² − z0 − z2, mọi phép con đều là bình phương.</p>,
            },
            {
              title: 'Nhân đa thức',
              level: 'trung bình',
              statement: <p>Cho hai đa thức bậc n ≤ 10^4, hệ số nguyên |c| ≤ 1000. In hệ số của tích.</p>,
              hints: [<>Chính là hàm karatsuba, bỏ bước xử lý nhớ.</>],
              solution: <p>Hệ số tích tới 10^4 · 10^6 = 10^10: dùng long long. Không cần nhớ vì đề hỏi hệ số.</p>,
            },
            {
              title: 'Cơ số lớn hơn',
              level: 'khó',
              statement: <p>Đổi cơ số từ 10 sang 10^4 (mỗi phần tử giữ 4 chữ số). Số phép nhân giảm bao nhiêu lần, cần chú ý gì về tràn số?</p>,
              hints: [<>n giảm 4 lần nên thời gian giảm khoảng 4^1.585 ≈ 9 lần.</>],
              solution: <p>Hệ số tích tới (n/4) · (2·10^4)² ≈ 10^12: vẫn vừa long long. Khi in, các khối 4 chữ số (trừ khối đầu) phải in đủ 4 chữ số kể cả số 0 đầu.</p>,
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
