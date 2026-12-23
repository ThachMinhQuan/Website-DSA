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
        <Problem name="Sổ đăng ký" file={meta.problemFile}>
          <p>
            Một sổ đăng ký ban đầu rỗng chứa các mã số (số nguyên từ 0 tới <M>{'10^9'}</M>, không trùng nhau). Thực hiện <M>{'q'}</M> thao tác:
          </p>
          <ul className="list-disc pl-6">
            <li>
              <code>1 x</code>: thêm mã x (nếu đã có thì bỏ qua);
            </li>
            <li>
              <code>2 x</code>: xóa mã x (nếu không có thì bỏ qua);
            </li>
            <li>
              <code>3 x</code>: in 1 nếu mã x đang có trong sổ, ngược lại in 0.
            </li>
          </ul>
          <p>
            Yêu cầu: <b>tự cài đặt bảng băm</b>, không dùng set, map hay unordered_set.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le q \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le x \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Mảng đánh dấu <code>co[x]</code> cần <M>{'10^9'}</M> ô: quá lớn. Danh sách thường thì mỗi lần hỏi dò <M>{'O(q)'}</M>, tổng <M>{'4 \\cdot 10^{10}'}</M>.
          </p>
          <p>
            Ý tưởng băm: chia khóa vào <M>{'M'}</M> "ngăn kéo" theo <M>{'h(x) = x \\bmod M'}</M>. Muốn tìm x thì chỉ mở ngăn <M>{'h(x)'}</M>. Hai khóa khác nhau rơi vào cùng ngăn gọi là{' '}
            <b>va chạm</b>; mỗi ngăn giữ một <b>chuỗi</b> (danh sách nhỏ) các khóa của nó và ta dò tuần tự chuỗi đó.
          </p>
          <p>
            Chọn <M>{'M'}</M> cùng cỡ với số khóa (ở đây <M>{'M = 200003'}</M>, số nguyên tố). Nếu khóa trải đều, mỗi chuỗi trung bình chỉ dài khoảng <M>{'q / M \\approx 1'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Mỗi hàng là một ô, các khóa của ô nối thành chuỗi. Ô viền đậm là ô vừa băm tới, khóa viền gạch là khóa đang so sánh. Mô phỏng dùng M nhỏ để thấy va chạm; chọn M = 1 để thấy ca xấu
          nhất: mọi khóa chung một chuỗi.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Bộ "Có va chạm" với M = 7: 12, 5, 19 đều có phần dư 5 nên chung ô 5; 30 vào ô 2.</p>
        <HandTrace def={sim} input={'8\n1 12\n1 5\n1 19\n1 30\n3 19\n2 5\n3 5\n3 12'} anchors={['bam', 'them', 'xoa', 'hoi']} cols={['thao tác', 'h', 'in']} caption="Mỗi thao tác: băm, rồi xử lý trên chuỗi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đúng:</b> khóa x chỉ có thể nằm ở ô <M>{'h(x)'}</M> (vì lúc thêm ta đặt nó đúng vào đó và không bao giờ dời sang ô khác). Do đó dò hết chuỗi ô <M>{'h(x)'}</M> là đủ để biết x có
            hay không. Thêm chỉ khi chưa có nên mỗi chuỗi không chứa khóa trùng.
          </p>
          <p>
            <b>Nhanh (trung bình):</b> nếu q khóa trải đều vào M ô, tổng độ dài các chuỗi là q, trung bình mỗi chuỗi <M>{'\\alpha = q / M'}</M> (hệ số tải). Mỗi thao tác tốn{' '}
            <M>{'O(1 + \\alpha)'}</M>. Với <M>{'M \\approx q'}</M> thì <M>{'\\alpha \\le 1'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Trung bình <M>{'O(1)'}</M> mỗi thao tác, tổng <M>{'O(q)'}</M>; ca xấu (mọi khóa cùng ô) <M>{'O(q)'}</M> mỗi thao tác. Bộ nhớ <M>{'O(M + q)'}</M>.
          </p>
          <ul>
            <li>C++: khai báo bảng ngoài main (biến toàn cục) để không tràn ngăn xếp.</li>
            <li>Python: tạo 200 003 danh sách rỗng tốn một ít thời gian lúc đầu; trong thực tế dùng set có sẵn nhanh hơn nhiều.</li>
          </ul>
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
            Ngoài chuỗi móc nối còn cách <b>địa chỉ mở</b> (open addressing): mọi khóa nằm ngay trong mảng M ô, va chạm thì thử ô kế tiếp. Ít cấp phát bộ nhớ hơn nhưng xóa phức tạp hơn. Với
            khóa là xâu, băm bằng đa thức (bài nhóm H).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chọn M có ước chung với dữ liệu"
          why={<p>Khóa là bội của 1000 mà M = 1000 thì mọi khóa vào ô 0. Dùng M nguyên tố, xa các lũy thừa của 2 và 10.</p>}
          wrong={'const int M = 1000;'}
          right={'const int M = 200003;  // số nguyên tố'}
        />
        <Mistake
          title="2. Thêm mà không kiểm tra đã có"
          why={<p>Thêm trùng làm chuỗi dài ra; xóa một lần chỉ bỏ một bản, lần hỏi sau vẫn thấy khóa đã "xóa".</p>}
          wrong={'if (type == 1) b.push_back(x);'}
          right={'if (type == 1) { if (pos < 0) b.push_back(x); }'}
        />
        <Mistake
          title="3. Khóa âm với phép %"
          why={<p>Trong C++, −3 % 7 = −3: chỉ số âm, ra ngoài mảng. (Python thì luôn trả về số không âm.)</p>}
          wrong={'int h = x % M;'}
          right={'int h = ((x % M) + M) % M;'}
        />
        <Mistake
          title="4. Bảng lớn khai báo trong main"
          why={<p>200 003 vector trong main có thể tràn ngăn xếp trên một số trình chấm.</p>}
          wrong={'int main() {\n    vector<int> bucket[200003];'}
          right={'vector<int> bucket[200003];  // ngoài main\nint main() {'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cần hỏi "đã gặp x chưa?", đếm tần suất, ánh xạ khóa → giá trị, mà khóa quá lớn cho mảng đánh dấu.</li>
            <li>Không cần thứ tự giữa các khóa (cần thứ tự, lower_bound thì dùng cây: set/map).</li>
            <li>Tìm cặp có tổng bằng K, đếm đoạn con có tổng bằng K (kết hợp mảng cộng dồn B9).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Hai số có tổng K',
              level: 'dễ',
              statement: <p>Dãy n ≤ 2·10^5 số tới 10^9. Có tồn tại i &lt; j với a_i + a_j = K không?</p>,
              hints: [<>Duyệt j, hỏi bảng băm đã có K − a_j chưa, rồi mới thêm a_j.</>],
              solution: <p>Một lần duyệt với bảng băm. O(n) trung bình.</p>,
            },
            {
              title: 'Tần suất lớn nhất',
              level: 'trung bình',
              statement: <p>Dãy n ≤ 2·10^5 số tới 10^9. Tìm giá trị xuất hiện nhiều lần nhất.</p>,
              hints: [<>Mỗi phần tử trong chuỗi lưu cặp (khóa, số lần).</>],
              solution: <p>Bảng băm khóa → đếm. Hoặc sắp xếp rồi đếm đoạn bằng nhau (O(n log n)) hoặc nén tọa độ (B12).</p>,
            },
            {
              title: 'Chống bộ test phá băm',
              level: 'khó',
              statement: <p>Đề biết trước M của em và cố tình cho mọi khóa là bội của M. Sửa hàm băm sao cho bộ test cố định không phá được.</p>,
              hints: [<>Trộn khóa với một số ngẫu nhiên chọn lúc chạy chương trình.</>, <>Ví dụ h(x) = ((x ^ R) * A) &gt;&gt; s với R, A lẻ ngẫu nhiên.</>],
              solution: <p>Dùng hàm trộn bit (kiểu splitmix64) với hạt giống lấy từ đồng hồ. Người ra đề không biết hạt giống nên không dựng được va chạm.</p>,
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
