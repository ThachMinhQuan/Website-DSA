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
        <Problem name="Ruộng bậc thang" file={meta.problemFile}>
          <p>Có n thửa ruộng bậc thang, thửa i đang có sản lượng a<sub>i</sub>. Có q thao tác:</p>
          <ul>
            <li>
              <code>1 l r x</code>: mọi thửa từ l đến r tăng sản lượng thêm x (x âm là giảm);
            </li>
            <li>
              <code>2 l r</code>: in tổng sản lượng các thửa từ l đến r.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 5·10<sup>4</sup>; |a<sub>i</sub>| ≤ 10<sup>9</sup>; |x| ≤ 10<sup>4</sup>; có ít nhất một thao tác loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cây phân đoạn (F15) hỏi tổng đoạn O(log n), nhưng cộng vào cả đoạn dài k thì phải sửa k lá: O(k log n). Mảng hiệu (B10) cộng đoạn O(1) nhưng hỏi tổng lại chậm.
          </p>
          <p>
            Hãy làm như một tổ trưởng bận rộn: khi cấp trên báo "cả tổ được cộng x", tổ trưởng ghi ngay vào sổ tổng của tổ (tăng x nhân số người) và <b>ghi nợ</b> "chưa báo cho các nhóm con". Chỉ khi có
            việc phải hỏi riêng một nhóm con thì mới báo xuống (push).
          </p>
          <ul>
            <li>Cập nhật: nút nằm trọn trong đoạn thì sửa tổng, cộng nợ, dừng. Nút giao một phần thì trả nợ cho hai con, đi xuống, rồi tính lại tổng.</li>
            <li>Câu hỏi: như F15, chỉ thêm bước trả nợ trước khi đi xuống.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6 5\n1 2 3 4 5 6\n1 2 5 10\n2 1 6\n1 1 3 -1\n2 3 4\n2 6 6'} anchors={['up-phu', 'day', 'q-phu', 'hoi']} cols={['nút', 'nợ', 'tổng']} caption="Ví dụ 1: chỗ ghi nợ, chỗ trả nợ và các nút được lấy nguyên tổng" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến: <b>tổng của mỗi nút bằng tổng thật của đoạn nó quản lý, trừ phần nợ mà các tổ tiên của nó còn giữ</b>. Nói cách khác, nợ ở một nút áp dụng cho mọi nút con cháu, còn tổng của chính
            nút đó đã cộng xong.
          </p>
          <ul>
            <li>Ghi nợ ở nút phủ trọn giữ bất biến: tổng nút được cộng x·độ dài ngay.</li>
            <li>push chuyển nợ xuống đúng một tầng và cộng vào tổng hai con: bất biến vẫn giữ.</li>
            <li>Ta chỉ đọc tổng của nút khi mọi tổ tiên trên đường đi đã trả nợ (đã push), nên tổng đó là tổng thật.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Giống F15, mỗi tầng chỉ có tối đa 4 nút được thăm, mỗi nút O(1) việc kể cả push: O(log n) mỗi thao tác, tổng O(n + q log n). Bản Python đệ quy chạy chậm (xem bảng thời gian); khi thi bằng
            Python nên cân nhắc giới hạn.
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
            Nút lá cũng có thể nhận nợ (khi nó nằm trọn trong đoạn cập nhật) nhưng không bao giờ push vì không đi xuống từ lá. Mảng lz cỡ 4n như mảng tổng là đủ.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Ghi nợ mà không sửa tổng của nút"
          why={<p>Câu hỏi phủ trọn nút sẽ lấy tổng cũ, thiếu phần vừa cộng.</p>}
          wrong={'lz[node] += x;'}
          right={'sum[node] += x * (r - l + 1);\nlz[node] += x;'}
        />
        <Mistake
          title="2. Quên push trong câu hỏi"
          why={<p>Đi xuống con mà con chưa nhận nợ của cha: tổng con còn cũ.</p>}
          wrong={'int mid = (l + r) / 2;\nreturn query(2 * node, ...) + query(2 * node + 1, ...);'}
          right={'push(node, l, r);\nint mid = (l + r) / 2;\nreturn query(2 * node, ...) + query(2 * node + 1, ...);'}
        />
        <Mistake
          title="3. Đẩy nợ mà không xoá nợ của cha"
          why={<p>Lần push sau, các con lại nhận thêm một lần nữa.</p>}
          wrong={'apply(2 * node, l, mid, lz[node]);\napply(2 * node + 1, mid + 1, r, lz[node]);'}
          right={'apply(2 * node, l, mid, lz[node]);\napply(2 * node + 1, mid + 1, r, lz[node]);\nlz[node] = 0;'}
        />
        <Mistake
          title="4. Nhân x với độ dài bằng int"
          why={<p>x·(r − l + 1) với x kiểu int có thể tràn trước khi cộng vào long long.</p>}
          wrong={'int x;  // sum[node] += x * (r - l + 1);'}
          right={'long long x;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cập nhật cả đoạn (cộng, gán, đảo bit) xen kẽ với hỏi theo đoạn (tổng, min, max).</li>
            <li>Chỉ cộng đoạn và hỏi một điểm: mảng hiệu + Fenwick (F13) là đủ, ngắn hơn.</li>
            <li>Nhiều loại nợ cùng lúc (gán và cộng): định nghĩa thứ tự hợp nợ cẩn thận.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Gán đoạn, hỏi tổng',
              level: 'trung bình',
              statement: <p>Thao tác 1 đổi thành gán mọi phần tử đoạn bằng x.</p>,
              hints: [<>Nợ là "gán x" (cần cờ có/không), nợ mới ghi đè nợ cũ.</>],
              solution: <p>apply: sum = x·độ dài, tag = x, có = true. push chuyển tag cho hai con rồi xoá cờ.</p>,
            },
            {
              title: 'Cộng đoạn, hỏi min',
              level: 'dễ',
              statement: <p>Cộng x vào đoạn, hỏi giá trị nhỏ nhất trên đoạn.</p>,
              hints: [<>Cộng x vào mọi phần tử thì min cũng tăng đúng x.</>],
              solution: <p>apply: mn[node] += x, lz += x; gộp bằng min. Không cần nhân độ dài.</p>,
            },
            {
              title: 'Bật tắt đèn',
              level: 'trung bình',
              statement: <p>Dãy đèn 0/1. Thao tác đảo trạng thái cả đoạn; hỏi số đèn sáng trên đoạn.</p>,
              hints: [<>Đảo cả đoạn: số đèn sáng thành độ dài − số cũ. Nợ là cờ đảo, hai lần đảo triệt tiêu.</>],
              solution: <p>apply: on = len − on, flip ^= 1. push khi flip = 1.</p>,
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
