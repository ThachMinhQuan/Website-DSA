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
        <Problem name="Mã khoá" file={meta.problemFile}>
          <p>
            Một hệ thống mã hoá lưu một kho các khoá là số nguyên. Độ an toàn khi ghép mã x với khoá y là x XOR y. Có q thao tác, mỗi thao tác là hai số t, x:
          </p>
          <ul>
            <li>
              <code>1 x</code>: thêm khoá x vào kho;
            </li>
            <li>
              <code>2 x</code>: in độ an toàn lớn nhất x XOR y với y là một khoá trong kho; nếu kho rỗng in -1.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 10<sup>5</sup>; 0 ≤ x &lt; 2<sup>30</sup>; có ít nhất một thao tác loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Viết mỗi số thành 30 bit, từ bit 29 xuống bit 0, rồi thêm vào một Trie có hai loại cạnh: 0 và 1. Câu hỏi giống trò "đoán số" bằng các câu có/không: ở mỗi tầng ta muốn bit của y{' '}
            <b>khác</b> bit của x, vì khi đó bit ấy của x XOR y bằng 1.
          </p>
          <p>
            Bit 29 có giá trị 2<sup>29</sup>, lớn hơn tổng tất cả các bit thấp hơn. Vì vậy, nếu có số nào cho bit 29 của XOR bằng 1 thì đáp án chắc chắn nằm trong nhóm số đó: đi nhánh ngược nếu có, không
            có mới đi nhánh cùng bit. Làm lần lượt 30 tầng là tới một lá, đó chính là y tốt nhất.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6\n2 5\n1 3\n1 10\n2 5\n1 12\n2 9'} anchors={['rong', 'nguoc', 'cung', 'hoi']} cols={['x', 'bit', 'kết quả', 'đáp án']} caption="Ví dụ 1 (vẽ trên 4 bit): từng quyết định khi trả lời câu hỏi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi S là tập các số trong cây con của nút đang đứng (ban đầu là cả kho). Mọi số trong S có cùng các bit cao đã đi qua, nên phần XOR ở các bit đó đã cố định. Xét bit i: nếu S có số mang bit ngược
            với x, mọi số như vậy cho XOR ≥ (phần đã cố định) + 2<sup>i</sup>, còn mọi số mang bit cùng chỉ đạt tối đa (phần đã cố định) + 2<sup>i</sup> − 1. Do đó thu hẹp S về nhánh ngược không làm mất
            đáp án. Lặp lại tới bit 0 thì S chỉ còn các số bằng nhau, và giá trị res tích luỹ đúng bằng x XOR y.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi thao tác đi đúng 30 tầng: O(30) thời gian. Tổng O(30q) ≈ 3·10<sup>6</sup> bước. Bộ nhớ: nhiều nhất 1 + 30q ≈ 3·10<sup>6</sup> nút, mỗi nút 2 số nguyên, khoảng 24 MB.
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
            Bản Python gói hai con của mỗi nút vào một mảng phẳng <code>nx[2u + b]</code> thay cho danh sách các cặp: ít đối tượng hơn nên nhanh hơn rõ rệt.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Duyệt bit từ thấp lên cao"
          why={<p>Quyết định tham lam chỉ đúng khi bit đang chọn có giá trị lớn hơn mọi bit còn lại; từ thấp lên thì ngược lại.</p>}
          wrong={'for (int i = 0; i < B; i++) { ... }'}
          right={'for (int i = B - 1; i >= 0; i--) { ... }'}
        />
        <Mistake
          title="2. Không đủ số bit"
          why={<p>Nếu chỉ dùng số bit của x thì số y lớn hơn bị cắt mất bit cao, Trie không còn đúng thứ tự.</p>}
          wrong={'int B = __lg(x) + 1;  // mỗi số một độ dài khác nhau'}
          right={'const int B = 30;  // cố định cho mọi số < 2^30'}
        />
        <Mistake
          title="3. Hỏi khi kho rỗng"
          why={<p>Gốc chưa có con nào, vòng lặp đi vào nút 0 rồi in 0 thay vì -1.</p>}
          wrong={'int res = 0;\nfor (...) { ... }\ncout << res;'}
          right={'if (empty) { cout << -1 << \'\\n\'; continue; }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề hỏi giá trị XOR lớn nhất (hoặc nhỏ nhất) giữa một số với một tập số.</li>
            <li>XOR của đoạn con lớn nhất: dùng tiền tố XOR, đưa về cặp p[i] XOR p[j] lớn nhất.</li>
            <li>Đếm số y có x XOR y &lt; k: đi trên Trie theo bit của k, cộng số lượng ở các nhánh "chắc chắn nhỏ hơn".</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Cặp XOR lớn nhất',
              level: 'dễ',
              statement: <p>Cho mảng n số, tìm max a[i] XOR a[j] với i &lt; j.</p>,
              hints: [<>Duyệt j, hỏi trước rồi mới thêm a[j].</>],
              solution: <p>Với mỗi j ≥ 2 hỏi a[j] trên Trie đang chứa a[1..j−1], cập nhật đáp án, rồi thêm a[j]. O(30n).</p>,
            },
            {
              title: 'Đoạn con XOR lớn nhất',
              level: 'trung bình',
              statement: <p>Tìm đoạn con liên tiếp có XOR các phần tử lớn nhất.</p>,
              hints: [<>XOR của a[l..r] là p[r] XOR p[l−1] với p là mảng tiền tố XOR.</>],
              solution: <p>Thêm p[0] = 0 vào Trie, rồi với r = 1..n hỏi p[r], cập nhật đáp án, thêm p[r].</p>,
            },
            {
              title: 'Có xoá khoá',
              level: 'trung bình',
              statement: <p>Bổ sung thao tác xoá một khoá đã có khỏi kho.</p>,
              hints: [<>Mỗi nút đếm số khoá đi qua; khi hỏi chỉ đi vào nhánh có đếm &gt; 0.</>],
              solution: <p>Thêm: tăng đếm trên đường đi; xoá: giảm. Khi hỏi, coi nhánh có đếm 0 như không tồn tại.</p>,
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
