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
        <Problem name="Hậu trên bàn cờ lớn" file={meta.problemFile}>
          <p>
            Đặt n quân hậu lên bàn <M>{'n \\times n'}</M> sao cho không hai quân nào cùng hàng, cùng cột hay cùng đường chéo. In một cách đặt bất kỳ: số thứ i là cột của hậu ở hàng i. Không có
            cách đặt thì in -1.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2000'}</M>. Có nhiều đáp án thì in đáp án nào cũng được.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Quay lui (bài C6) chạy tốt tới n khoảng 30 rồi chậm hẳn. Khi chỉ cần <b>một</b> lời giải, <b>tìm kiếm cục bộ</b> làm khác: bắt đầu từ một cách đặt đầy đủ nhưng còn xung đột, rồi sửa
            dần. Mỗi bước chỉ đổi một chút (dời một hậu trong hàng của nó) sao cho số xung đột giảm.
          </p>
          <ul>
            <li>
              <b>Leo đồi</b> (hill climbing): luôn chọn nước đi tốt nhất trong lân cận. Có thể kẹt ở <b>cực tiểu địa phương</b>: mọi nước đi đều không tốt hơn mà chưa phải lời giải.
            </li>
            <li>
              <b>Ngẫu nhiên hóa</b> giúp thoát kẹt: chọn ngẫu nhiên hậu để sửa, khi hòa thì chọn ngẫu nhiên (cho phép "đi ngang"), quá lâu thì làm lại từ điểm xuất phát ngẫu nhiên khác.
            </li>
            <li>
              <b>Tôi luyện mô phỏng</b> (simulated annealing): nhận cả nước đi tệ hơn Δ với xác suất <M>{'e^{-\\Delta / T}'}</M>. Nhiệt độ T giảm dần, nên lúc đầu đi lung tung để khám phá, về sau
              chỉ còn leo xuống.
            </li>
          </ul>
          <p>
            Code dùng cách thứ hai, gọi là <b>min-conflicts</b>: chọn ngẫu nhiên một hậu đang bị tấn công, dời nó tới cột có ít xung đột nhất. Với N quân hậu, cách này giải được n rất lớn sau số
            bước gần tỉ lệ với n.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Đồ thị dưới bàn cờ ghi số cặp hậu tấn công nhau sau mỗi bước. So ba cách tìm: leo đồi chặt hay đứng yên và phải làm lại; tôi luyện có lúc đi lên rồi mới xuống.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input="6" anchors={['khoi-tao', 'doi-cho', 'xong']} cols={['bước', 'hậu bị tấn công', 'cặp tấn công nhau']} caption="n = 6" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Khi dừng, kết quả đúng:</b> vòng lặp chỉ thoát khi không hậu nào bị tấn công, kiểm tra bằng ba mảng đếm (cột, hai đường chéo) luôn khớp với bàn cờ.
          </p>
          <p>
            <b>Có dừng không?</b> Không có chứng minh chặt: đây là thuật toán <b>heuristic</b>. Lập luận của bài dựa vào thực nghiệm: với hạt cố định trong code, mọi n từ 4 tới 2000 đều xong
            nhanh. Vì vậy code phải tự xử lý n = 2, 3 (vô nghiệm, đã biết từ vét cạn): tìm kiếm cục bộ không bao giờ chứng minh được "không có lời giải".
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi bước tốn O(n): tìm các hậu bị tấn công và đếm xung đột n ô trong một hàng, mỗi ô O(1) nhờ mảng đếm. Số bước đo được cỡ vài phần n, nên thực tế khoảng <M>{'O(n^2)'}</M>.
          </p>
          <MB>{'\\text{nhận nước xấu } \\Delta > 0 \\text{ với xác suất } e^{-\\Delta/T},\\quad T \\leftarrow 0{,}995\\,T'}</MB>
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
            Bộ sinh xorshift32 tự viết cho cùng dãy số ở C++ và Python, nên hai bản in cùng đáp án. Chọn đều ngẫu nhiên giữa các cột hòa bằng mẹo "reservoir": gặp cột hòa thứ k thì nhận nó với
            xác suất 1/k.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Luôn chọn cột hòa đầu tiên"
          why={<p>Không ngẫu nhiên khi hòa thì dễ lặp: hậu A dời sang, hậu B dời lại, mãi một vòng. Đó là kiểu kẹt mà leo đồi chặt gặp trong mô phỏng.</p>}
          wrong={'if (v < best) best = v, choice = c;'}
          right={'if (v < best) best = v, choice = c, ties = 1;\nelse if (v == best && rnd(++ties) == 0) choice = c;'}
        />
        <Mistake
          title="2. Không nhấc hậu lên trước khi đếm"
          why={<p>Hậu vẫn nằm ở cột cũ thì cột cũ bị đếm thêm 3 (chính nó trên cột và hai đường chéo), các cột khác cũng đếm sai đường chéo đi qua nó.</p>}
          wrong={'for (int c = 0; c < n; c++) v = conflicts(r, c);'}
          right={'put(r, col[r], -1);\nfor (int c = 0; c < n; c++) v = conflicts(r, c);'}
        />
        <Mistake
          title="3. Không xử lý n = 2, 3"
          why={<p>Tìm kiếm cục bộ chỉ tìm, không chứng minh vô nghiệm: với n = 2, 3 vòng lặp chạy mãi (làm lại liên tục).</p>}
          wrong={'cin >> n;\nrandomStart();'}
          right={'cin >> n;\nif (n == 2 || n == 3) { cout << -1; return 0; }'}
        />
        <Mistake
          title="4. Tính lại toàn bộ xung đột mỗi bước"
          why={<p>Đếm xung đột của một ô bằng cách duyệt n hậu tốn O(n), cả hàng thành O(n²) mỗi bước. Ba mảng đếm cho O(1) mỗi ô.</p>}
          wrong={'for (int q = 0; q < n; q++) if (attack(q, r, c)) v++;'}
          right={'v = colCnt[c] + d1[r + c] + d2[r - c + n - 1];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Chỉ cần một lời giải thỏa ràng buộc, hoặc một lời giải "đủ tốt", với kích thước quá lớn để quay lui.</li>
            <li>Bài chấm điểm theo chất lượng (đề "output only", bài tối ưu xấp xỉ): leo đồi và tôi luyện cho điểm cao với ít công sức.</li>
            <li>Không nên dùng khi cần đáp án tối ưu chắc chắn, hoặc cần chứng minh vô nghiệm.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tô màu đồ thị',
              level: 'trung bình',
              statement: <p>Đồ thị 1000 đỉnh, biết có cách tô 3 màu. Tìm một cách tô 3 màu sao cho hai đỉnh kề khác màu.</p>,
              hints: [<>Min-conflicts: chọn ngẫu nhiên một đỉnh bị trùng màu với hàng xóm, đổi sang màu ít trùng nhất.</>],
              solution: <p>Mỗi bước O(bậc). Kẹt lâu thì đổi ngẫu nhiên vài đỉnh hoặc làm lại. Bài gốc NP-khó nên không có bảo đảm, nhưng dữ liệu thường giải được.</p>,
            },
            {
              title: 'Người du lịch xấp xỉ',
              level: 'khó',
              statement: <p>2000 điểm trên mặt phẳng. Tìm một hành trình đi qua mọi điểm, càng ngắn càng tốt.</p>,
              hints: [<>Bắt đầu từ hành trình "gần nhất trước", cải tiến bằng 2-opt: đảo ngược một đoạn nếu làm hành trình ngắn đi.</>],
              solution: <p>2-opt là leo đồi; thêm tôi luyện (nhận đảo đoạn làm dài thêm với xác suất e^(−Δ/T)) để thoát cực tiểu địa phương.</p>,
            },
            {
              title: 'Kiểm tra bằng ngẫu nhiên',
              level: 'khó',
              statement: <p>Cho ba ma trận n × n (n ≤ 1000) A, B, C. Kiểm tra A · B = C nhanh hơn O(n³).</p>,
              hints: [<>Nhân cả hai vế với một vectơ ngẫu nhiên x: so A(Bx) với Cx, O(n²).</>],
              solution: <p>Thuật toán Freivalds: nếu A · B ≠ C thì mỗi lần thử phát hiện với xác suất ≥ 1/2; lặp 20 lần, sai sót nhỏ hơn một phần triệu.</p>,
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
