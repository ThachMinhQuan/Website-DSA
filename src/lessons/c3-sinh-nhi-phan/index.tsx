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
        <Problem name="Dãy đèn an toàn" file={meta.problemFile}>
          <p>
            Một dãy <M>{'n'}</M> bóng đèn, mỗi bóng bật (1) hoặc tắt (0). Để tránh quá tải, không được có hai bóng <b>liền nhau</b> cùng bật. Liệt kê mọi cách bật đèn hợp lệ theo thứ tự từ
            điển.
          </p>
          <p>
            <b>Kết quả ra:</b> dòng đầu là số cách; mỗi dòng sau là một dãy n ký tự 0/1.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 20'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Một dãy độ dài n là n lần lựa chọn liên tiếp, mỗi lần chọn 0 hoặc 1. Vẽ mọi khả năng thành <b>cây lựa chọn</b>: gốc là dãy rỗng, mỗi tầng chọn thêm một bit, lá ở tầng n là một dãy
            đầy đủ. Liệt kê = đi hết cây theo chiều sâu, đó chính là đệ quy:
          </p>
          <p className="font-mono text-sm">gen(pos): nếu pos = n thì in; ngược lại đặt cur[pos] = 0, gen(pos+1); đặt cur[pos] = 1, gen(pos+1).</p>
          <p>
            Không có ràng buộc thì đây là sinh mọi tập con của n phần tử (bit 1 = chọn). Có ràng buộc "không có 11" thì <b>cắt nhánh</b>: khi bit trước là 1, không thử bit 1 nữa. Thử 0 trước 1
            nên các dãy ra đúng thứ tự từ điển.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Hàng trên là dãy đang dựng, con trỏ pos là vị trí đang chọn. Cây lựa chọn lớn dần theo thứ tự duyệt: nút viền đậm đang xét, lá viền dày là dãy được in, nút chấm mờ là nhánh bị cắt.
          Chọn "Mọi dãy" để thấy cây đầy đủ 2^n lá của bài sinh tập con.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">n = 3, theo thứ tự các bước:</p>
        <HandTrace def={sim} input="3" opts={{ mode: 'strict' }} anchors={['chon-0', 'chon-1', 'cat', 'in-day']} cols={['pos', 'dãy hiện tại', 'đã in']} caption="Duyệt cây lựa chọn với n = 3" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Không sót, không trùng:</b> mỗi dãy hợp lệ ứng với đúng một đường đi từ gốc xuống lá (bit thứ k quyết định nhánh ở tầng k). Đệ quy đi qua mọi nhánh chưa bị cắt, và chỉ cắt nhánh
            chọn 1 ngay sau một bit 1, tức là mọi lá dưới nhánh đó đều chứa "11". Vậy mọi lá được in đều hợp lệ và mọi dãy hợp lệ đều được in.
          </p>
          <p>
            <b>Thứ tự từ điển:</b> ở mỗi nút, cây con nhánh 0 được duyệt hết trước nhánh 1, nên mọi dãy bắt đầu bằng tiền tố "…0" ra trước "…1".
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Số dãy in ra là <M>{'F(n+2)'}</M> (Fibonacci), mỗi dãy tốn <M>{'O(n)'}</M> để in: <M>{'O(n \\cdot F(n+2))'}</M>. Số nút của cây (có cắt) cũng cỡ <M>{'O(F(n+2))'}</M>. Không cắt thì là{' '}
            <M>{'2^{n+1} - 1'}</M> nút. Ngăn xếp sâu <M>{'O(n)'}</M>.
          </p>
          <ul>
            <li>C++: n = 20 có 17 711 dãy; gom vào một string rồi in.</li>
            <li>Python: dùng một list ký tự cur chung cho mọi lời gọi, chỉ "".join khi in.</li>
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
            Sinh tập con còn có cách không đệ quy: duyệt mask từ 0 tới 2^n − 1, bit i của mask cho biết có chọn phần tử i không (bài A12). Cách đệ quy linh hoạt hơn khi cần cắt nhánh sớm.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Kiểm tra ràng buộc khi đã in"
          why={<p>Sinh hết 2^n dãy rồi mới lọc: đúng nhưng chậm, mất ý nghĩa cắt nhánh.</p>}
          wrong={'if (pos == n) { if (cur.find("11") == string::npos) out += cur + "\\n"; return; }'}
          right={'if (pos > 0 && cur[pos - 1] == \'1\') return;  // trước khi đặt bit 1'}
        />
        <Mistake
          title="2. Thử 1 trước 0"
          why={<p>Kết quả ra theo thứ tự ngược, sai yêu cầu thứ tự từ điển.</p>}
          wrong={"cur[pos] = '1'; gen(pos + 1);\ncur[pos] = '0'; gen(pos + 1);"}
          right={"cur[pos] = '0'; gen(pos + 1);\ncur[pos] = '1'; gen(pos + 1);"}
        />
        <Mistake
          title="3. Truyền string theo giá trị mỗi lời gọi"
          why={<p>Mỗi lời gọi chép lại cả xâu: thêm O(n) mỗi nút. Dùng một biến chung và ghi đè từng vị trí.</p>}
          wrong={'void gen(string cur, int pos) { ... gen(cur + "0", pos + 1); ... }'}
          right={"string cur;  // chung\nvoid gen(int pos) { cur[pos] = '0'; gen(pos + 1); ... }"}
        />
        <Mistake
          title="4. Kiểm tra cur[pos − 1] khi pos = 0"
          why={<p>Đọc cur[−1]: ngoài mảng.</p>}
          wrong={"if (cur[pos - 1] == '1') return;"}
          right={"if (pos > 0 && cur[pos - 1] == '1') return;"}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Liệt kê tất cả", "in mọi cấu hình", n nhỏ (≤ 20).</li>
            <li>Mỗi phần tử có hai trạng thái (chọn/không, bật/tắt, trái/phải).</li>
            <li>Ràng buộc kiểm tra được dần dần khi mới có một phần cấu hình: cắt nhánh sớm (quay lui, C6–C9).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tập con có tổng S',
              level: 'dễ',
              statement: <p>n ≤ 20 số dương. In mọi tập con có tổng đúng bằng S.</p>,
              hints: [<>Cây lựa chọn chọn/không chọn từng số; mang theo tổng hiện tại.</>, <>Cắt khi tổng đã vượt S.</>],
              solution: <p>gen(i, sum): nếu sum &gt; S cắt; nếu i = n và sum = S thì in. O(2^n) xấu nhất.</p>,
            },
            {
              title: 'Xâu ABC không có hai ký tự giống nhau liền nhau',
              level: 'trung bình',
              statement: <p>Liệt kê mọi xâu độ dài n ≤ 12 gồm A, B, C mà không có hai ký tự liền nhau giống nhau.</p>,
              hints: [<>Cây lựa chọn 3 nhánh; cắt nhánh trùng ký tự trước.</>],
              solution: <p>Mỗi tầng (trừ tầng đầu) chỉ còn 2 nhánh: 3 · 2^(n−1) xâu.</p>,
            },
            {
              title: 'Dãy nhị phân thứ k',
              level: 'khó',
              statement: <p>n ≤ 80. In dãy không có "11" thứ k (theo thứ tự từ điển) mà không sinh cả danh sách.</p>,
              hints: [<>Biết số dãy hợp lệ của phần còn lại (Fibonacci) là biết nhánh 0 có bao nhiêu lá.</>, <>k ≤ số lá nhánh 0 thì đi nhánh 0, ngược lại trừ đi và đi nhánh 1.</>],
              solution: <p>Đi một đường từ gốc xuống lá, mỗi tầng tra bảng đếm: O(n).</p>,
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
