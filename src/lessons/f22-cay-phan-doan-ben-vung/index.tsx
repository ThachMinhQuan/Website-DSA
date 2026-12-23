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
        <Problem name="Sổ điểm nhiều phiên bản" file={meta.problemFile}>
          <p>
            Sổ điểm của một lớp có n ô, ô i ghi số a[i]. Mỗi lần sửa điểm, nhà trường không ghi đè mà lưu một <b>phiên bản mới</b>, để sau này còn tra lại. Phiên bản ban đầu đánh số 0, các phiên bản
            tạo ra sau đánh số 1, 2, 3, … theo thứ tự tạo. Có q thao tác:
          </p>
          <ul>
            <li>
              <code>1 v i x</code>: tạo phiên bản mới giống hệt phiên bản v, chỉ khác a[i] = x;
            </li>
            <li>
              <code>2 v l r</code>: in tổng a[l] + … + a[r] của phiên bản v.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 5·10<sup>4</sup>; |a[i]|, |x| ≤ 10<sup>9</sup>; v luôn là phiên bản đã có; 1 ≤ l ≤ r ≤ n; có ít nhất một thao tác loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cách thẳng thắn là chép cả mảng (hoặc cả cây phân đoạn) cho mỗi phiên bản: O(n) bộ nhớ mỗi lần sửa, quá nhiều. Nhưng hai phiên bản liền nhau chỉ khác đúng một ô, và trong cây phân đoạn, một ô
            chỉ ảnh hưởng tới các nút trên đường từ gốc xuống lá của nó: khoảng log₂ n + 1 nút.
          </p>
          <p>
            Giống như khi sửa một trang sách của bản in mới, nhà in chỉ in lại trang đó và đóng chung với các trang cũ. Ta <b>sao</b> các nút trên đường đi thành nút mới; nút mới trỏ xuống nút mới ở nhánh
            chứa ô i, còn nhánh kia trỏ thẳng vào nút cũ. Gốc mới chính là phiên bản mới. Không nút cũ nào bị sửa, nên mọi phiên bản cũ vẫn nguyên vẹn.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'3 5\n5 5 5\n1 0 2 7\n1 1 2 9\n1 2 2 5\n2 3 1 3\n2 2 2 2'} anchors={['lech', 'sao', 'noi', 'ban-moi', 'hoi']} cols={['chênh', 'nút mới', 'tổng', 'phiên bản', 'đáp án']} caption="Ví dụ 2: ba lần sửa cùng một ô, mỗi lần chỉ thêm 3 nút" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>Hai điều cần đúng:</p>
          <ul>
            <li>
              <b>Phiên bản mới đúng.</b> Các nút trên đường đi là những nút có đoạn chứa i; tổng của chúng đổi đúng một lượng delta = x − a[i] cũ. Các nút khác có đoạn không chứa i nên giá trị không đổi,
              dùng lại được. Cây từ gốc mới có cấu trúc giống hệt và mọi tổng đều đúng.
            </li>
            <li>
              <b>Phiên bản cũ không bị ảnh hưởng.</b> Ta chỉ thêm nút, không gán vào nút đã có (trừ con trỏ của nút vừa tạo). Mọi nút đi được từ gốc cũ đều giữ nguyên.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Dựng O(n). Mỗi lần sửa đi một đường và tạo log₂ n + 1 nút: O(log n) thời gian và bộ nhớ. Mỗi câu hỏi là hai lần đi tiền tố, mỗi lần một đường: O(log n). Tổng thời gian O((n + q) log n), bộ nhớ
            O(n + q log n), khoảng 10<sup>5</sup> + 5·10<sup>4</sup> · 17 ≈ 10<sup>6</sup> nút.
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
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Câu hỏi tổng đoạn được đổi thành hiệu hai tổng tiền tố: mỗi tổng tiền tố chỉ đi đúng một đường từ gốc, không cần đệ quy. Bản Python vì thế chạy nhanh hơn nhiều so với hàm hỏi đệ quy.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Sửa tại chỗ nút cũ"
          why={<p>Nút cũ thuộc về các phiên bản trước; sửa nó là âm thầm thay đổi lịch sử.</p>}
          wrong={'S[u] += delta;  // u là nút của phiên bản v'}
          right={'int w = S.size();\nL.push_back(L[u]); R.push_back(R[u]);\nS.push_back(S[u] + delta);'}
        />
        <Mistake
          title="2. Giữ tham chiếu vào vector rồi push_back"
          why={<p>push_back có thể cấp phát lại, tham chiếu cũ trỏ vào vùng nhớ đã giải phóng.</p>}
          wrong={'int &child = L[w - 1];\nS.push_back(...); L.push_back(...);\nchild = w;'}
          right={'L.push_back(...);\n// sau khi thêm xong mới gán qua chỉ số\nL[w - 1] = w;'}
        />
        <Mistake
          title="3. Đánh số phiên bản theo thứ tự thao tác"
          why={<p>Câu hỏi không tạo phiên bản; dùng chỉ số thao tác làm số phiên bản sẽ lệch.</p>}
          wrong={'root[opIndex] = base;'}
          right={'root.push_back(base);  // bản mới = root.size() - 1'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề nói tới "phiên bản", "lịch sử", "quay về trạng thái sau thao tác thứ k" và hỏi trên trạng thái cũ.</li>
            <li>
              Đếm/tìm phần tử nhỏ thứ k trong đoạn [l, r]: dựng phiên bản thứ i bằng cách thêm a[i] vào cây đếm theo giá trị, rồi lấy hiệu hai phiên bản r và l − 1.
            </li>
            <li>Hỏi trên một đoạn tiền tố của thời gian: mỗi thời điểm là một phiên bản.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm nhỏ hơn hoặc bằng k trong đoạn',
              level: 'trung bình',
              statement: <p>Mảng tĩnh, mỗi câu hỏi l r k: đếm số a[i] ≤ k với l ≤ i ≤ r (làm online).</p>,
              hints: [<>Phiên bản i = phiên bản i − 1 thêm 1 vào vị trí giá trị a[i] (đã nén).</>],
              solution: <p>Đáp án là tiền tố k trên phiên bản r trừ tiền tố k trên phiên bản l − 1. O((n + q) log n).</p>,
            },
            {
              title: 'Nhỏ thứ k trong đoạn',
              level: 'khó',
              statement: <p>Như trên nhưng hỏi phần tử nhỏ thứ k của a[l..r].</p>,
              hints: [<>Đi đồng thời hai cây r và l − 1; hiệu số đếm ở con trái cho biết nên rẽ trái hay phải.</>],
              solution: <p>Ở mỗi nút, c = đếm trái(r) − đếm trái(l − 1). Nếu k ≤ c đi trái, ngược lại k −= c và đi phải. Tới lá là giá trị cần tìm.</p>,
            },
            {
              title: 'Mảng có quay về',
              level: 'dễ',
              statement: <p>Thao tác: gán a[i] = x trên bản mới nhất; quay về phiên bản sau thao tác thứ k; hỏi tổng đoạn trên bản hiện tại.</p>,
              hints: [<>Quay về chỉ là đổi biến "gốc hiện tại".</>],
              solution: <p>Giữ mảng root theo thao tác; quay về: cur = root[k]. Mọi thao tác khác giống bài mẫu.</p>,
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
