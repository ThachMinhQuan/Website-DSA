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
        <Problem name="Tổng chữ số" file={meta.problemFile}>
          <p>Đếm số số nguyên x với A ≤ x ≤ B mà tổng các chữ số của x chia hết cho K.</p>
          <p>
            <b>Ràng buộc:</b> 0 ≤ A ≤ B ≤ 10<sup>18</sup>, 1 ≤ K ≤ 200.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Không thể duyệt 10<sup>18</sup> số. Nhưng tính chất chỉ phụ thuộc vào tổng chữ số mod K, nên ta xây số x <b>từng chữ số một</b>, từ trái sang, và chỉ nhớ số dư của tổng.
          </p>
          <p>
            Đếm trong [A, B] = dem(B) − dem(A − 1), với dem(N) là số x trong [0, N] (viết x với cùng số chữ số như N, thêm 0 ở đầu). Khi so sánh x với N từ trái sang, tiền tố của x ở một trong hai
            trạng thái:
          </p>
          <ul>
            <li>
              <b>bám chặn trên</b>: bằng đúng tiền tố của N. Chữ số tiếp theo chỉ được từ 0 tới chữ số của N. Chỉ có một tiền tố như vậy.
            </li>
            <li>
              <b>tự do</b>: đã nhỏ hơn hẳn. Chữ số tiếp theo chọn 0..9 tùy ý. fr[r] đếm các tiền tố tự do có tổng dư r.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Mỗi hàng của bảng là một độ dài tiền tố. Chạy hai lần: dem(B) rồi dem(A − 1).</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'0 25 3'} anchors={['roi-chan', 'bam-chan', 'dem']} cols={['N', 'chữ số']} caption="Đếm trong [0, 25] với K = 3" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mỗi x trong [0, N] (viết đủ chữ số) hoặc bằng N, hoặc có một vị trí đầu tiên mà chữ số của x nhỏ hơn của N. Vị trí đó là lúc x "rời chặn trên", đúng một lần, ở bước roi-chan. Sau đó các
            chữ số còn lại tùy ý, đúng như nhánh tự do. Vậy mỗi x được đếm đúng một lần, và chỉ số dư của tổng là đủ để biết cuối cùng có chia hết cho K không.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>19 chữ số × K số dư × 10 chữ số: khoảng 4·10<sup>4</sup> phép với K = 200, gọi hai lần. Bộ nhớ O(K).</p>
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
            Nhiều tài liệu viết QHĐ chữ số bằng đệ quy có nhớ: <code>go(vị trí, số dư, tight)</code>, chỉ nhớ khi tight = false. Cách lặp ở đây làm đúng việc đó theo chiều xuôi: mảng fr là các trạng
            thái tight = false, biến tight là nhánh duy nhất còn bám.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Trừ dem(A) thay vì dem(A − 1)"
          why={<p>Làm mất chính số A nếu A thỏa mãn.</p>}
          wrong={'cout << dem(B) - dem(A);'}
          right={'cout << dem(B) - dem(A - 1);'}
        />
        <Mistake
          title="2. Quên đếm chính N"
          why={<p>Nhánh tự do chỉ chứa các số nhỏ hơn hẳn N. N là tiền tố bám đi tới cuối.</p>}
          wrong={'return fr[0];'}
          right={'return fr[0] + (tight == 0 ? 1 : 0);'}
        />
        <Mistake
          title="3. Nhánh bám được chọn cả chữ số bằng lim khi rời chặn"
          why={<p>Chọn d = lim vẫn bằng tiền tố của N, chưa được tự do. Đếm nó ở cả hai nhánh sẽ đếm trùng.</p>}
          wrong={'for (int d = 0; d <= lim; d++) nf[(tight + d) % K] += 1;'}
          right={'for (int d = 0; d < lim; d++) nf[(tight + d) % K] += 1;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đếm số trong đoạn rất lớn (tới 10^18) thỏa một tính chất về các chữ số: QHĐ chữ số.</li>
            <li>Tính chất cần nhớ được bằng ít thông tin (số dư, chữ số trước, đã có chữ số 0 chưa...): đó là trạng thái.</li>
            <li>Cần thêm điều kiện về số 0 ở đầu (ví dụ chữ số kề nhau khác nhau): thêm cờ "đã bắt đầu".</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm chữ số 7',
              level: 'dễ',
              statement: <p>Đếm số trong [A, B] có ít nhất một chữ số 7.</p>,
              hints: [<>Đếm phần bù: không có chữ số 7 nào.</>],
              solution: <p>Trạng thái chỉ còn tight; nhánh tự do nhân 9 mỗi chữ số. Đáp án (B − A + 1) − số không chứa 7.</p>,
            },
            {
              title: 'Chia hết cho chính tổng',
              level: 'trung bình',
              statement: <p>Đếm số trong [1, 10^18] chia hết cho tổng chữ số của nó.</p>,
              hints: [<>Cố định tổng s (≤ 162), QHĐ trên (tổng hiện tại, số dư của x mod s).</>],
              solution: <p>Với mỗi s chạy QHĐ chữ số với trạng thái (tổng, x mod s), lấy tổng = s và dư 0.</p>,
            },
            {
              title: 'Không có hai chữ số kề bằng nhau',
              level: 'khó',
              statement: <p>Đếm số trong [A, B] mà hai chữ số kề nhau luôn khác nhau.</p>,
              hints: [<>Nhớ chữ số cuối và cờ "đã bắt đầu" (chưa có chữ số khác 0 thì 0 đứng đầu không tính).</>],
              solution: <p>Trạng thái (chữ số cuối, đã bắt đầu, tight). Chữ số mới phải khác chữ số cuối nếu đã bắt đầu.</p>,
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
