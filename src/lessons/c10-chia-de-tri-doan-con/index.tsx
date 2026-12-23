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
        <Problem name="Chuỗi ngày lãi nhất" file={meta.problemFile}>
          <p>
            Một cửa hàng ghi lãi (hoặc lỗ, số âm) của n ngày liên tiếp: <M>{'a_1, \\dots, a_n'}</M>. Tìm tổng lớn nhất của một đoạn ngày liên tiếp, có ít nhất một ngày.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng đầu n, dòng sau n số nguyên. <b>Kết quả ra:</b> tổng lớn nhất. <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>,{' '}
            <M>{'|a_i| \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Chia để trị</b> (divide and conquer) gồm ba bước: <b>chia</b> bài toán thành các phần nhỏ cùng dạng, <b>trị</b> từng phần bằng đệ quy, <b>gộp</b> kết quả. Với đoạn [l, r] và
            điểm giữa m, mọi đoạn con rơi vào đúng một trong ba trường hợp:
          </p>
          <ul>
            <li>nằm hẳn trong nửa trái [l, m]: đệ quy;</li>
            <li>nằm hẳn trong nửa phải [m + 1, r]: đệ quy;</li>
            <li>vắt qua giữa, tức chứa cả a[m] và a[m + 1]: tính trực tiếp trong O(r − l).</li>
          </ul>
          <p>
            Đoạn vắt qua giữa [i, j] gồm hậu tố [i, m] của nửa trái nối với tiền tố [m + 1, j] của nửa phải. Hai phần độc lập nên tối đa riêng từng phần: cộng dồn từ m lùi về l lấy max, cộng
            dồn từ m + 1 tiến tới r lấy max.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Cây phía dưới vẽ sẵn mọi lời gọi; nút sáng dần khi được giải. Bộ "Đáp án vắt qua giữa" cho thấy trường hợp thứ ba quyết định kết quả.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'4\n2 -3 4 -1'} anchors={['co-so', 'phai-giua', 'gop']} cols={['đoạn', 'trái', 'phải', 'vắt qua giữa', 'kết quả']} caption="Mảng 2 −3 4 −1" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>Quy nạp theo độ dài đoạn. Đoạn một phần tử: đúng hiển nhiên. Đoạn dài hơn: giả sử hai lời gọi con trả đúng. Gọi [i, j] là đoạn tốt nhất của [l, r].</p>
          <ul>
            <li>Nếu j ≤ m hoặc i &gt; m, nó nằm trong một nửa và đã được tính bởi lời gọi con.</li>
            <li>
              Nếu i ≤ m &lt; j, tổng của nó = tổng [i, m] + tổng [m + 1, j] ≤ sufL + preR. Mà sufL + preR chính là tổng của một đoạn vắt qua giữa có thật, nên bằng đáp án.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <MB>{'T(n) = 2\\,T(n/2) + O(n) \\Rightarrow T(n) = O(n \\log n)'}</MB>
          <p>
            Mỗi tầng của cây đệ quy quét tổng cộng n phần tử, cây có <M>{'\\lceil \\log_2 n \\rceil'}</M> tầng. Bộ nhớ thêm chỉ là độ sâu đệ quy O(log n). Bài này còn có lời giải O(n) bằng
            quy hoạch động (thuật toán Kadane, bài E3); học chia để trị ở đây vì cùng khuôn "trái, phải, vắt qua giữa" dùng được cho nhiều bài khác, như đếm nghịch thế hay cặp điểm gần nhất.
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
            Bản Python dùng itertools.accumulate để cộng dồn: vòng lặp chạy trong C nên nhanh hơn for thuần khoảng 3 lần. max(accumulate(reversed(a[l:m + 1]))) đúng là hậu tố lớn nhất của
            nửa trái.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Khởi tạo max bằng 0"
          why={<p>Với mảng toàn số âm, đáp án là số lớn nhất (âm), nhưng khởi tạo 0 làm kết quả thành 0, tức chọn đoạn rỗng mà đề không cho.</p>}
          wrong={'long long s = 0, sufL = 0;'}
          right={'long long s = 0, sufL = LLONG_MIN;'}
        />
        <Mistake
          title="2. Vòng quét bên trái không bắt đầu tại m"
          why={
            <p>
              Bắt đầu từ m − 1 thì [i, m − 1] nối [m + 1, j] bỏ mất a[m]: không còn là đoạn liên tiếp, kết quả có thể lớn sai. Khi l = m vòng còn không chạy, sufL giữ LLONG_MIN và sufL + preR
              bị tràn.
            </p>
          }
          wrong={'for (int i = m - 1; i >= l; i--) ...'}
          right={'for (int i = m; i >= l; i--) ...'}
        />
        <Mistake
          title="3. Chia sai làm đệ quy vô hạn"
          why={<p>Dùng m = (l + r + 1) / 2 với nửa trái [l, m] thì đoạn hai phần tử [l, l + 1] có m = l + 1 = r: lời gọi best(l, r) gọi lại chính nó.</p>}
          wrong={'int m = (l + r + 1) / 2;\nbest(l, m); best(m + 1, r);'}
          right={'int m = (l + r) / 2;\nbest(l, m); best(m + 1, r);'}
        />
        <Mistake
          title="4. Dùng int cho tổng"
          why={<p>2·10^5 số, mỗi số tới 10^9: tổng tới 2·10^14, tràn int.</p>}
          wrong={'int s = 0;'}
          right={'long long s = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đại lượng của cả đoạn được ghép từ hai nửa cộng phần "vắt qua giữa" tính được nhanh.</li>
            <li>Đếm cặp (i, j) thỏa điều kiện: chia đôi, cặp nằm hẳn một nửa đệ quy, cặp vắt qua giữa đếm bằng hai con trỏ sau khi sắp xếp (đếm nghịch thế, B2).</li>
            <li>Bài có cấu trúc đệ quy tự nhiên: mảng chia đôi, cây, hình học (cặp điểm gần nhất).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'In cả đoạn',
              level: 'dễ',
              statement: <p>In thêm vị trí đầu, cuối của một đoạn đạt tổng lớn nhất.</p>,
              hints: [<>Hàm trả về bộ (tổng, i, j) thay vì chỉ tổng; vòng quét giữa nhớ vị trí đạt max.</>],
              solution: <p>Mỗi trường hợp trả kèm vị trí. Khi bằng nhau, quy định rõ ưu tiên (ví dụ đoạn trái nhất) để kết quả xác định.</p>,
            },
            {
              title: 'Gộp O(1) để được O(n)',
              level: 'trung bình',
              statement: <p>Cho hàm trả về 4 giá trị của đoạn: tổng, tiền tố lớn nhất, hậu tố lớn nhất, đáp án. Viết công thức gộp hai nửa trong O(1).</p>,
              hints: [<>tiền tố = max(tiền tố trái, tổng trái + tiền tố phải).</>],
              solution: <p>Đáp án = max(đáp án trái, đáp án phải, hậu tố trái + tiền tố phải). Tổng thời gian T(n) = 2T(n/2) + O(1) = O(n). Đây chính là nút của cây phân đoạn cho truy vấn đoạn con lớn nhất (bài F17).</p>,
            },
            {
              title: 'Tổng lớn nhất trên vòng tròn',
              level: 'khó',
              statement: <p>Các ngày xếp thành vòng: đoạn có thể đi qua ngày n rồi sang ngày 1. Tìm tổng lớn nhất.</p>,
              hints: [<>Đoạn đi vòng qua cuối = tổng cả mảng trừ một đoạn không vòng có tổng nhỏ nhất.</>],
              solution: <p>Đáp án = max(đáp án thường, tổng − đoạn nhỏ nhất), trừ khi mọi số âm (khi đó trường hợp hai cho đoạn rỗng, phải bỏ).</p>,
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
