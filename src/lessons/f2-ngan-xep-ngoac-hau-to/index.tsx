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
        <Problem name="Dãy ngoặc" file={meta.problemFile}>
          <p>
            Cho xâu s độ dài n chỉ gồm các ký tự <code>( ) [ ] {'{ }'}</code>. Xâu là dãy ngoặc đúng nếu mỗi ngoặc mở được đóng bởi một ngoặc đóng cùng loại, và các cặp lồng nhau chứ không cắt nhau.
          </p>
          <p>
            Đọc xâu từ trái sang. Nếu xâu đúng, in <code>DUNG</code>. Nếu gặp một ngoặc đóng không thể khớp (không có ngoặc mở chờ, hoặc khác loại), in vị trí của nó (đánh số từ 1). Nếu đọc hết mà còn
            ngoặc mở chưa đóng, in n + 1.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>6</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Ngăn xếp như chồng đĩa: chỉ đặt lên và lấy ra ở đỉnh, cái vào sau ra trước. Trong dãy ngoặc, ngoặc đóng luôn đóng <b>ngoặc mở gần nhất chưa được đóng</b>. Vậy cất các ngoặc mở vào ngăn
            xếp; gặp ngoặc đóng thì so với đỉnh: khớp thì lấy ra, không khớp là lỗi ngay.
          </p>
          <p>
            Cùng ý đó tính được <b>biểu thức hậu tố</b> (ký pháp Ba Lan ngược), ví dụ <code>3 4 + 2 *</code>: gặp số thì đẩy vào, gặp phép toán thì lấy hai số ở đỉnh ra, tính, đẩy kết quả vào. Hết biểu
            thức, ngăn xếp còn đúng một số là đáp án. Không cần ngoặc hay thứ tự ưu tiên.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'{[()]}()'} anchors={['mo', 'khop']} cols={['i', 'ký tự', 'đỉnh', 'cỡ ngăn xếp']} caption="Ví dụ 1 (cột đỉnh là sau khi xử lý ký tự)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> sau khi đọc tiền tố s[1..i] mà chưa lỗi, ngăn xếp chứa đúng các ngoặc mở chưa được đóng, theo thứ tự xuất hiện; phần còn lại đã ghép thành các cặp lồng nhau đúng.
          </p>
          <p>
            Ngoặc đóng tiếp theo, nếu xâu đúng, phải ghép với ngoặc mở chưa đóng gần nhất (ghép với ngoặc xa hơn thì cặp đó cắt ngang cặp của ngoặc gần hơn). Đó chính là đỉnh. Nên lỗi tại vị trí phát
            hiện là lỗi thật, không thể sửa bằng các ký tự phía sau.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi ký tự được đẩy và lấy nhiều nhất một lần: O(n). Bộ nhớ O(n) khi toàn ngoặc mở.</p>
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
            Dùng vector làm ngăn xếp (push_back, back, pop_back) tiện bằng std::stack và còn duyệt được toàn bộ. Trong Python, list với append, pop, [-1] là ngăn xếp.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Gọi top khi ngăn xếp rỗng"
          why={<p>Xâu bắt đầu bằng ngoặc đóng: đọc đỉnh của ngăn xếp rỗng là lỗi chạy.</p>}
          wrong={'if (st.back() != openOf(c)) ...'}
          right={'if (st.empty() || st.back() != openOf(c)) ...'}
        />
        <Mistake
          title="2. Quên kiểm tra cuối xâu"
          why={<p>Xâu "((" không gặp lỗi nào khi đọc nhưng vẫn sai.</p>}
          wrong={'cout << "DUNG";'}
          right={'if (!st.empty()) { cout << n + 1; return 0; }\ncout << "DUNG";'}
        />
        <Mistake
          title="3. Chỉ đếm số lượng mỗi loại"
          why={<p>"([)]" có số mở bằng số đóng từng loại nhưng các cặp cắt nhau.</p>}
          wrong={'// đếm ( và ), [ và ], { và } rồi so'}
          right={'// ngăn xếp: ngoặc đóng phải khớp với đỉnh'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cấu trúc lồng nhau: ngoặc, thẻ HTML mở/đóng, lời gọi hàm, thư mục.</li>
            <li>"Cái vào sau ra trước", "hoàn tác thao tác gần nhất".</li>
            <li>Tính biểu thức: hậu tố trực tiếp bằng ngăn xếp số; trung tố thì chuyển sang hậu tố bằng thêm một ngăn xếp phép toán.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tính hậu tố',
              level: 'dễ',
              statement: <p>Tính biểu thức hậu tố gồm số nguyên và + − *, các số cách nhau bởi dấu cách.</p>,
              hints: [<>Lấy ra hai số: số lấy ra trước là toán hạng phải.</>],
              solution: <p>b = pop, a = pop, push(a op b). Cuối cùng ngăn xếp còn đúng một số.</p>,
            },
            {
              title: 'Độ sâu lồng',
              level: 'dễ',
              statement: <p>Dãy ngoặc tròn đúng. Tìm độ sâu lồng lớn nhất.</p>,
              hints: [<>Cỡ ngăn xếp lớn nhất trong quá trình đọc.</>],
              solution: <p>Một biến đếm: +1 khi mở, −1 khi đóng, lấy max.</p>,
            },
            {
              title: 'Dãy con đúng dài nhất',
              level: 'trung bình',
              statement: <p>Xâu ngoặc tròn bất kỳ. Tìm độ dài đoạn con liên tiếp dài nhất là dãy ngoặc đúng.</p>,
              hints: [<>Ngăn xếp lưu vị trí; đặt sẵn −1 ở đáy làm mốc.</>],
              solution: <p>Gặp ")" thì pop; nếu rỗng đẩy vị trí hiện tại làm mốc mới, ngược lại cập nhật i − đỉnh.</p>,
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
