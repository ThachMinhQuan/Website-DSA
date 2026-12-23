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
        <Problem name="Hàng đợi vòng" file={meta.problemFile}>
          <p>Cài một hàng đợi hai đầu chứa tối đa K số nguyên, ban đầu rỗng. Có q thao tác:</p>
          <ul>
            <li>
              <code>1 x</code>: thêm x vào cuối; <code>2 x</code>: thêm x vào đầu. Nếu đã đủ K phần tử, in <code>FULL</code> và bỏ qua.
            </li>
            <li>
              <code>3</code>: lấy phần tử đầu ra và in; <code>4</code>: lấy phần tử cuối ra và in. Nếu rỗng, in <code>EMPTY</code>.
            </li>
          </ul>
          <p>Sau cùng in số phần tử còn lại.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ K, q ≤ 2·10<sup>5</sup>, |x| ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Hàng đợi</b> như hàng người mua vé: vào ở cuối, ra ở đầu. <b>Hàng đợi hai đầu</b> cho vào, ra ở cả hai đầu. Giữ trong mảng thường thì lấy đầu ra phải dời cả mảng, hoặc để lại các ô trống
            ở đầu không bao giờ dùng lại.
          </p>
          <p>
            <b>Mảng vòng</b>: uốn mảng K ô thành vòng tròn, ô K − 1 nằm cạnh ô 0. Chỉ cần nhớ head (ô của phần tử đầu) và sz (số phần tử). Phần tử thứ t ở ô (head + t) mod K. Thêm, lấy ở hai đầu chỉ
            dịch head hoặc đổi sz, mỗi thao tác O(1).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'3 7\n1 5\n1 6\n2 4\n1 9\n3\n4\n3'} anchors={['them-sau', 'them-truoc', 'day', 'lay-truoc', 'lay-sau']} cols={['thao tác', 'head', 'sz', 'cuối']} caption="Ví dụ 1, K = 3" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> hàng gồm đúng sz phần tử, phần tử thứ t (từ 0) ở ô (head + t) mod K, và 0 ≤ sz ≤ K nên các ô này khác nhau.
          </p>
          <p>
            Thêm cuối ghi vào ô thứ sz rồi tăng sz; thêm đầu lùi head một ô, mọi phần tử cũ tăng chỉ số t thêm 1 mà ô không đổi; lấy đầu tiến head, lấy cuối giảm sz. Mỗi thao tác giữ nguyên bất biến.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi thao tác O(1), tổng O(q). Bộ nhớ O(K), cấp phát một lần.</p>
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
            Thư viện có sẵn: std::queue, std::deque trong C++; collections.deque trong Python. Mảng vòng là cách chúng (và bộ đệm bàn phím, bộ đệm âm thanh) được cài khi sức chứa cố định.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Modulo số âm trong C++"
          why={<p>head = 0 thì (head − 1) % K = −1, ghi ra ngoài mảng.</p>}
          wrong={'head = (head - 1) % K;'}
          right={'head = (head - 1 + K) % K;'}
        />
        <Mistake
          title="2. Lấy cuối tại ô head + sz"
          why={<p>head + sz là ô trống ngay sau phần tử cuối, và còn quên modulo.</p>}
          wrong={'cout << buf[head + sz];'}
          right={'cout << buf[(head + sz - 1) % K];'}
        />
        <Mistake
          title="3. Kiểm tra đầy/rỗng sau khi đã sửa"
          why={<p>Ghi đè phần tử đầu khi đã đầy, hoặc đọc rác khi rỗng.</p>}
          wrong={'buf[(head + sz) % K] = x; sz++;\nif (sz > K) cout << "FULL";'}
          right={'if (sz == K) { cout << "FULL\\n"; continue; }\nbuf[(head + sz) % K] = x; sz++;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Xử lý theo thứ tự đến (vào trước ra trước): mô phỏng hàng chờ, BFS.</li>
            <li>Cần thêm/lấy ở cả hai đầu: cửa sổ trượt, BFS 0-1, hàng đợi đơn điệu.</li>
            <li>Sức chứa cố định, không muốn cấp phát lại: mảng vòng.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Máy in',
              level: 'dễ',
              statement: <p>n tài liệu xếp hàng chờ in, mỗi tài liệu có độ ưu tiên. Máy lấy tài liệu đầu; nếu còn tài liệu ưu tiên cao hơn thì đưa nó xuống cuối. Tài liệu thứ k in lúc nào?</p>,
              hints: [<>Mô phỏng bằng hàng đợi; đếm ưu tiên còn lại bằng mảng đếm.</>],
              solution: <p>Mỗi lần lấy ra, so với ưu tiên lớn nhất còn lại; in hoặc đẩy xuống cuối.</p>,
            },
            {
              title: 'Xoay vòng',
              level: 'dễ',
              statement: <p>Dãy n số, q lệnh "xoay trái k bước" xen lẫn "in phần tử thứ i".</p>,
              hints: [<>Đừng xoay thật; chỉ dời head.</>],
              solution: <p>head = (head + k) mod n; phần tử thứ i ở ô (head + i) mod n.</p>,
            },
            {
              title: 'Trung bình trượt',
              level: 'dễ',
              statement: <p>Dòng dữ liệu liên tục, sau mỗi số in trung bình của K số gần nhất.</p>,
              hints: [<>Mảng vòng K ô, giữ tổng.</>],
              solution: <p>Số mới đè lên số cũ nhất: tổng += mới − cũ. O(1) mỗi số.</p>,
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
