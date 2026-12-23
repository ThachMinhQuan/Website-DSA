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
        <Problem name="Sudoku" file={meta.problemFile}>
          <p>
            Bảng <M>{'n \\times n'}</M> (n = 4 hoặc 9) chia thành các khối <M>{'\\sqrt n \\times \\sqrt n'}</M>. Một số ô đã có số, ô còn lại ghi 0. Hãy điền các số 1..n sao cho mỗi hàng,
            mỗi cột, mỗi khối chứa mỗi số đúng một lần.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng đầu n, sau đó n dòng, mỗi dòng n số. <b>Kết quả ra:</b> bảng đã điền (nhiều đáp án thì in một đáp án bất kỳ), hoặc -1 nếu không điền được.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Quay lui như mã đi tuần: chọn một ô trống, thử từng số hợp lệ, gọi đệ quy cho phần còn lại, gỡ số khi thất bại. Hai cải tiến làm bài chạy nhanh:</p>
          <ul>
            <li>
              <b>Bitmask cho hàng, cột, khối.</b> rowM[r] bật bit v nếu hàng r đã có số v. Tập số điền được vào ô (r, c) là phần bù của <M>{'rowM[r] \\mid colM[c] \\mid boxM[k]'}</M>, tính
              bằng một phép OR thay vì quét 3n ô.
            </li>
            <li>
              <b>Chọn ô ít ứng viên nhất</b> (cùng ý tưởng Warnsdorff ở bài C7). Ô chỉ có 1 số thì điền luôn, không phải đoán; ô có 0 số báo bế tắc ngay ở lời gọi kế tiếp, thay vì chỉ lộ ra
              sau nhiều tầng.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Ở bước chọn ô, mọi ô trống hiện số ứng viên ·k. So sánh hai cách chọn ô với đề "9 × 9 chỉ 24 ô cho sẵn".</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['chon-o', 'dat']} cols={['ô', 'ứng viên', 'đã điền', 'quay lui']} caption="Ví dụ 1 (4 × 4)" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bảng in ra hợp lệ:</b> mỗi số được điền chỉ khi bit của nó còn tắt ở hàng, cột, khối, và các bit luôn phản ánh đúng bảng (bật khi điền, tắt khi gỡ). Khi không còn ô trống,
            mọi hàng, cột, khối có n số khác nhau.
          </p>
          <p>
            <b>Không bỏ sót:</b> mọi lời giải đều phải điền ô đang xét bằng một trong các số ứng viên, và vòng for thử hết các số đó. Chọn ô nào trước chỉ đổi hình dạng cây, không bỏ lời giải
            nào. Vì vậy -1 nghĩa là thật sự vô nghiệm.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi lời gọi quét <M>{'n^2'}</M> ô, mỗi ô O(1) nhờ bitmask. Số lời gọi về lý thuyết là hàm mũ theo số ô trống, nhưng với đề có nghiệm duy nhất, chọn ô ít ứng viên thường chỉ cần
            vài trăm tới vài nghìn lời gọi. Bộ nhớ O(n²).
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
            Số khối của ô (r, c) là (r / b) · b + c / b. __builtin_popcount đếm bit bật trong C++; Python dùng bin(m).count("1") (Python 3.10 trở lên có m.bit_count()).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Không kiểm tra mâu thuẫn trong đề"
          why={<p>Đề cho hai số 1 cùng hàng mà không kiểm, bitmask bị XOR hai lần thành tắt: code coi như hàng chưa có 1 và in một bảng sai.</p>}
          wrong={'if (v != 0) place(r, c, v);'}
          right={'if ((rowM[r] | colM[c] | boxM[k]) >> v & 1) ok = false;\nelse place(r, c, v);'}
        />
        <Mistake
          title="2. Tính sai số khối"
          why={<p>r / b + c / b cho cùng một số với các khối khác nhau (ví dụ khối (0, 1) và (1, 0)).</p>}
          wrong={'int k = r / b + c / b;'}
          right={'int k = (r / b) * b + c / b;'}
        />
        <Mistake
          title="3. Quên gỡ bit khi quay lui"
          why={<p>Chỉ đặt g[r][c] = 0 mà không tắt bit, các ô khác coi như v vẫn còn trong hàng: bỏ sót lời giải.</p>}
          wrong={'g[br][bc] = 0;'}
          right={'unplace(br, bc, v);  // vừa xóa ô vừa tắt bit'}
        />
        <Mistake
          title="4. Bỏ qua ô có 0 ứng viên"
          why={<p>Nếu chỉ chọn trong các ô có ít nhất 1 ứng viên, code bỏ qua ô đã chết và tiếp tục điền vô ích. Ô 0 ứng viên phải được chọn để báo bế tắc ngay.</p>}
          wrong={'if (k > 0 && k < best) ...'}
          right={'if (k < best) ...  // k = 0 cũng được chọn'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Điền ô theo ràng buộc hàng/cột/vùng: Sudoku, Kakuro, xếp lịch nhỏ.</li>
            <li>Mỗi biến có miền giá trị nhỏ, ràng buộc kiểm tra nhanh: lưu miền bằng bitmask.</li>
            <li>Chọn biến có miền nhỏ nhất trước: thường giảm cây tìm kiếm rất nhiều.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm lời giải',
              level: 'dễ',
              statement: <p>In số cách điền (dừng đếm khi đã quá 2), để biết đề có nghiệm duy nhất không.</p>,
              hints: [<>Bỏ return true; khi hết ô trống thì tăng biến đếm.</>],
              solution: <p>Đây chính là cách gen.py của bài này sinh đề tối giản: xóa dần ô miễn còn đúng một nghiệm.</p>,
            },
            {
              title: 'Sudoku chéo',
              level: 'trung bình',
              statement: <p>Thêm ràng buộc: hai đường chéo chính cũng chứa mỗi số đúng một lần.</p>,
              hints: [<>Thêm hai mask diag1, diag2; ô trên đường chéo phải OR thêm mask tương ứng.</>],
              solution: <p>Ô (r, c) thuộc chéo chính nếu r = c, chéo phụ nếu r + c = n − 1. Phần còn lại giữ nguyên.</p>,
            },
            {
              title: 'Điền tất định trước khi đoán',
              level: 'khó',
              statement: <p>Trước mỗi lần đoán, lặp lại: ô nào chỉ còn 1 ứng viên thì điền luôn. Đo số lời gọi giảm bao nhiêu.</p>,
              hints: [<>Phải ghi lại các ô điền tất định để gỡ khi quay lui.</>],
              solution: <p>Dùng một ngăn xếp các ô đã điền trong lời gọi, quay lui thì gỡ hết. Kết hợp thêm "số v chỉ đặt được ở một ô trong hàng" sẽ giải đa số đề không cần đoán.</p>,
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
