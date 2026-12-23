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
        <Problem name="Sổ lãi lỗ" file={meta.problemFile}>
          <p>Một cửa hàng ghi lãi (có thể âm) của n ngày. Có q thao tác:</p>
          <ul>
            <li>
              <code>1 i x</code>: sửa lãi ngày i thành x;
            </li>
            <li>
              <code>2 l r</code>: in tổng lãi lớn nhất của một chuỗi ngày liên tiếp (ít nhất một ngày) nằm trong các ngày l..r.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 5·10<sup>4</sup>; lãi mỗi ngày trong [−10<sup>9</sup>, 10<sup>9</sup>]; có ít nhất một thao tác loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Một câu hỏi làm bằng Kadane (E3) tốn O(n); q câu hỏi là O(n·q). Muốn dùng cây phân đoạn (F15), mỗi nút phải giữ đủ thông tin để <b>ghép hai đoạn liền nhau</b> mà không nhìn lại từng phần
            tử.
          </p>
          <p>Đoạn tốt nhất trong đoạn ghép A|B hoặc nằm gọn trong A, hoặc gọn trong B, hoặc vắt qua chỗ nối. Phần vắt qua là một hậu tố của A nối một tiền tố của B. Vậy mỗi nút giữ bốn số:</p>
          <ul>
            <li>
              <b>tổng</b>, <b>tiền tố lớn nhất</b>, <b>hậu tố lớn nhất</b>, <b>đoạn con lớn nhất</b>.
            </li>
            <li>tiền tố(A|B) = max(A.tiền tố, A.tổng + B.tiền tố); hậu tố tương tự đối xứng;</li>
            <li>tốt nhất(A|B) = max(A.tốt nhất, B.tốt nhất, A.hậu tố + B.tiền tố).</li>
          </ul>
          <p>
            Bài này dùng cây dựng <b>từ dưới lên</b>: lá ở size + i − 1, nút k có hai con 2k và 2k + 1. Câu hỏi đi từ hai biên vào giữa, gom các nút biên trái vào L và biên phải vào R.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6 4\n3 -5 4 -1 2 -8\n2 1 6\n2 1 2\n1 2 6\n2 1 4'} anchors={['lay-trai', 'lay-phai', 'hoi']} cols={['nút', 'L.tốt nhất', 'R.tốt nhất', 'đáp án']} caption="Ví dụ 1: các nút được gom vào L, R trong mỗi câu hỏi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Công thức ghép đúng:</b> mọi đoạn con không rỗng của A|B thuộc đúng một trong ba loại (trong A, trong B, vắt qua). Đoạn vắt qua = (hậu tố không rỗng của A) + (tiền tố không rỗng của B),
            hai phần chọn độc lập, nên lớn nhất là A.hậu tố + B.tiền tố. Tiền tố, hậu tố lập luận tương tự.
          </p>
          <p>
            <b>Câu hỏi đúng:</b> các nút được gom phủ đúng [l, r], không chồng (như mọi cây phân đoạn). Nút vào L lần lượt từ trái sang phải, nút vào R lần lượt từ phải sang trái và được ghép vào đầu R,
            nên L|R đúng thứ tự gốc.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Dựng O(n). Sửa: log n lần ghép. Hỏi: tối đa 2 log n lần ghép. Mỗi lần ghép O(1). Tổng O(n + q log n), bộ nhớ 2·size ≤ 4n nút.</p>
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
            Các lá thừa (từ n + 1 tới size) mang giá trị đoạn rỗng nên không làm sai phép ghép. "Âm vô cùng" chọn −10<sup>18</sup>: đủ nhỏ hơn mọi tổng thật (cỡ 5·10<sup>13</sup>), và cộng hai lần vẫn
            không tràn long long.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đoạn rỗng có tiền tố bằng 0"
          why={<p>Với dãy toàn số âm, ghép với "tiền tố 0" cho đáp án 0, tức là chọn chuỗi rỗng, trái đề bài.</p>}
          wrong={'const Info EMPTY = {0, 0, 0, 0};'}
          right={'const Info EMPTY = {0, NEG, NEG, NEG};'}
        />
        <Mistake
          title="2. Ghép R sai thứ tự"
          why={<p>Nút lấy từ biên phải nằm bên trái các nút đã có trong R.</p>}
          wrong={'if (b & 1) R = merge(R, t[--b]);'}
          right={'if (b & 1) R = merge(t[--b], R);'}
        />
        <Mistake
          title="3. Tiền tố quên trường hợp lấy trọn A"
          why={<p>Tiền tố tốt nhất có thể đi xuyên qua A sang B.</p>}
          wrong={'C.pre = max(A.pre, B.pre);'}
          right={'C.pre = max(A.pre, A.sum + B.pre);'}
        />
        <Mistake
          title="4. Sửa lá mà không đi lên"
          why={<p>Các tổ tiên vẫn giữ thông tin cũ.</p>}
          wrong={'t[size + i - 1] = leaf(x);'}
          right={'int k = size + i - 1;\nt[k] = leaf(x);\nfor (k >>= 1; k >= 1; k >>= 1) t[k] = merge(t[2 * k], t[2 * k + 1]);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Câu hỏi trên đoạn về một đại lượng không cộng dồn được trực tiếp (đoạn con tốt nhất, chuỗi ngoặc đúng dài nhất, số đoạn tăng...).</li>
            <li>Tự hỏi: "biết thông tin của hai nửa, ghép được thông tin của cả đoạn không?" Nếu thiếu, thêm trường cho tới khi ghép được.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Ngoặc đúng dài nhất',
              level: 'khó',
              statement: <p>Xâu ngoặc, hỏi trên đoạn số cặp ngoặc ghép được.</p>,
              hints: [<>Mỗi nút giữ: số cặp đã ghép, số ( thừa, số ) thừa.</>],
              solution: <p>Ghép: m = min(A.mở thừa, B.đóng thừa); cặp = A.cặp + B.cặp + m; thừa trừ đi m.</p>,
            },
            {
              title: 'Đoạn tăng dài nhất',
              level: 'trung bình',
              statement: <p>Sửa điểm, hỏi đoạn con tăng ngặt liên tiếp dài nhất trên [l, r].</p>,
              hints: [<>Giữ: độ dài, tiền tố tăng, hậu tố tăng, tốt nhất, phần tử đầu và cuối.</>],
              solution: <p>Vắt qua được khi A.cuối &lt; B.đầu; tiền tố lấy trọn A nếu A tăng toàn bộ.</p>,
            },
            {
              title: 'Lãi lớn nhất có độ dài ≥ 2',
              level: 'trung bình',
              statement: <p>Như bài chính nhưng chuỗi phải dài ít nhất 2 ngày.</p>,
              hints: [<>Thêm các trường cho đoạn dài ≥ 2, ví dụ tiền tố/hậu tố dài ≥ 1 và ≥ 2.</>],
              solution: <p>Vắt qua luôn dài ≥ 2; trong một nửa thì dùng trường "tốt nhất dài ≥ 2" của nửa đó.</p>,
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
