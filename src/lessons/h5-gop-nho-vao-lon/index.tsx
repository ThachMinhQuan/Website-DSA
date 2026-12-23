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
        <Problem name="Sắc màu" file={meta.problemFile}>
          <p>Cây n đỉnh, gốc 1, đỉnh v được tô màu c<sub>v</sub>. Với mỗi đỉnh v, hãy đếm số màu khác nhau trong cây con của v (gồm v và mọi hậu duệ).</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>; 1 ≤ c<sub>v</sub> ≤ 10<sup>9</sup>. In n số trên một dòng.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nếu mỗi đỉnh giữ tập màu của cây con mình thì tập của v = {'{'}c<sub>v</sub>{'}'} hợp với tập của các con. Làm thẳng: đổ tập của con vào tập của cha. Nhưng cây là một đường dài thì tập ngày càng
            to bị chép lại ở mỗi tầng: O(n²).
          </p>
          <p>
            Mẹo <b>gộp nhỏ vào lớn</b>: khi gộp hai tập, luôn chép tập <b>nhỏ hơn</b> sang tập lớn hơn (nếu tập của con lớn hơn thì đổi chỗ hai tập trước, tốn O(1)). Một màu mỗi lần bị chép lại rơi vào tập
            to ít nhất gấp đôi, nên chỉ bị chép tối đa log₂ n lần. Tổng số lần chép O(n log n).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['dem', 'do']} cols={['v', 'p', 'ans[v]', 'số lần chuyển']} caption="Ví dụ 1: con trước cha, đổ tập lên cha" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đúng:</b> thứ tự BFS ngược xử lý mọi con trước cha. Khi tới v, các con đã đổ hết tập vào v nên tập của v là hợp các màu trong cả cây con. Đổi chỗ hai tập không làm sai vì hợp có tính giao
            hoán: sau khi gộp, đỉnh cha giữ đúng hợp của hai tập.
          </p>
          <p>
            <b>Nhanh:</b> xét một màu x. Mỗi lần x bị chép, nó nằm trong tập nhỏ cỡ a và sang tập cỡ ≥ a; tập mới có cỡ ≥ 2a. Cỡ tập không vượt n, nên x bị chép tối đa log₂ n lần.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            O(n log n) lần chèn. Với std::set mỗi lần chèn O(log n): tổng O(n log² n). Với set băm của Python (hay unordered_set): O(n log n) trung bình. Bộ nhớ O(n) vì mỗi màu chỉ nằm trong một tập
            tại mỗi thời điểm.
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Tính đáp án của v <b>trước</b> khi đổ tập của v lên cha: sau đó tập của v bị xoá (hoặc đã đổi chỗ, giữ tập khác). Xoá tập đã đổ (<code>clear()</code>, gán None) giúp giải phóng bộ nhớ sớm.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Luôn đổ tập con vào cha"
          why={<p>Đường dài 10<sup>5</sup> đỉnh, màu khác nhau: tổng số lần chép 1 + 2 + ... + n ≈ 5·10<sup>9</sup>.</p>}
          wrong={'for (int c : S[v]) S[p].insert(c);'}
          right={'if (S[v].size() > S[p].size()) swap(S[v], S[p]);\nfor (int c : S[v]) S[p].insert(c);'}
        />
        <Mistake
          title="2. Đổi chỗ bằng phép gán"
          why={<p>Gán vector/set là chép cả vùng chứa, O(cỡ), mất hết lợi ích.</p>}
          wrong={'set<int> tmp = S[v]; S[v] = S[p]; S[p] = tmp;'}
          right={'swap(S[v], S[p]);  // O(1)'}
        />
        <Mistake
          title="3. Đếm đáp án sau khi đã đổ đi"
          why={<p>Sau khi đổi chỗ, S[v] có thể đang giữ tập cũ của cha; đếm lúc đó cho kết quả sai.</p>}
          wrong={'swap...; gộp...;\nans[v] = S[v].size();'}
          right={'ans[v] = S[v].size();\nswap...; gộp...;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Mỗi đỉnh cần một thống kê trên cả cây con (số giá trị khác nhau, giá trị xuất hiện nhiều nhất, ...), không có cập nhật: gộp nhỏ vào lớn.</li>
            <li>Cũng dùng khi gộp các nhóm (DSU lưu danh sách thành viên): chuyển danh sách nhỏ sang lớn.</li>
            <li>Biến thể "giữ con nặng" (sack, DSU on tree): giữ lại dữ liệu của con có cây con lớn nhất, chỉ thêm lại các con nhẹ.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Màu áp đảo',
              level: 'trung bình',
              statement: <p>Với mỗi đỉnh, in tổng các màu xuất hiện nhiều lần nhất trong cây con.</p>,
              hints: [<>Mỗi đỉnh giữ map màu → số lần, cùng (số lần lớn nhất, tổng màu đạt).</>],
              solution: <p>Gộp map nhỏ vào map lớn; mỗi lần tăng số lần của một màu thì cập nhật giá trị lớn nhất và tổng. O(n log² n).</p>,
            },
            {
              title: 'Gộp nhóm bạn',
              level: 'dễ',
              statement: <p>n người, q lệnh "gộp nhóm của a và b"; sau mỗi lệnh in danh sách nhóm của a.</p>,
              hints: [<>DSU lưu danh sách thành viên ở gốc.</>],
              solution: <p>Gộp danh sách nhỏ vào danh sách lớn, mỗi người chuyển nhóm tối đa log n lần.</p>,
            },
            {
              title: 'Độ sâu phổ biến nhất',
              level: 'khó',
              statement: <p>Với mỗi đỉnh v, tìm độ sâu (tính từ v) có nhiều đỉnh nhất trong cây con v.</p>,
              hints: [<>Giữ mảng đếm theo độ sâu, gộp theo con sâu nhất.</>],
              solution: <p>Gộp theo chiều sâu (long path decomposition): giữ mảng của con sâu nhất, chèn các con khác vào; tổng O(n).</p>,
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
