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
        <Problem name="Họ hàng" file={meta.problemFile}>
          <p>
            Cây gia phả có n người, người 1 là cụ tổ; với v = 2..n, p<sub>v</sub> là cha của người v. Có q câu hỏi, mỗi câu cho hai người u, v: in <b>tổ tiên chung gần nhất</b> của họ, tức người sâu
            nhất (xa cụ tổ nhất) là tổ tiên của cả u và v. Mỗi người được coi là tổ tiên của chính mình.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 10<sup>5</sup>; dữ liệu cha tạo thành cây gốc 1 (cha không nhất thiết có số nhỏ hơn con).
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cách đơn giản: đưa u, v về cùng độ sâu rồi cùng đi lên từng bậc tới khi gặp nhau. Mỗi câu hỏi có thể tốn O(n) khi cây là một đường dài. Ta tăng tốc bằng <b>bước nhảy lũy thừa hai</b>: lập
            sẵn up[k][v] là tổ tiên cách v đúng 2<sup>k</sup> bậc.
          </p>
          <ol>
            <li>
              <b>Lập bảng:</b> up[0][v] là cha; up[k][v] = up[k−1][up[k−1][v]].
            </li>
            <li>
              <b>Nâng:</b> cho u sâu hơn, hiệu độ sâu d viết dạng nhị phân; mỗi bit 1 thứ k là một lần nhảy 2<sup>k</sup>. Nếu u trùng v thì v là đáp án.
            </li>
            <li>
              <b>Nhảy đôi:</b> với k từ lớn tới nhỏ, nếu up[k][u] ≠ up[k][v] thì nhảy cả hai. Hết vòng, u và v là hai con khác nhau của LCA: đáp án là cha của u.
            </li>
          </ol>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'15 1\n1 2 3 4 5 6 7 8 9 10 11 12 13 14\n15 8'} anchors={['hoi', 'nang', 'in']} cols={['u', 'v', 'diff', 'k', 'lca']} caption="Đường thẳng 15 đỉnh: nâng 15 lên 7 bậc = 4 + 2 + 1" />
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['hoi', 'so', 'nhay', 'cha']} cols={['u', 'v', 'k', 'lca']} caption="Ví dụ 1: pha nhảy đôi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Sau bước nâng, u và v cùng độ sâu; gọi L là LCA, cách chúng t bậc. Tổ tiên cách j bậc của u và v trùng nhau khi và chỉ khi j ≥ t. Ta muốn nhảy đúng t − 1 bậc (tới ngay dưới L), tức tìm số lớn
            nhất mà hai đích còn khác nhau. Thử k từ lớn tới nhỏ, nhảy khi đích khác nhau, giống như dựng các bit của t − 1 từ cao xuống thấp (tìm kiếm nhị phân theo bit).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Lập bảng O(n log n) thời gian và bộ nhớ. Mỗi câu hỏi O(log n): nâng tối đa log n lần, nhảy đôi đúng LOG lần thử.</p>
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
            Độ sâu tính bằng BFS từ gốc theo danh sách con, vì cha không chắc có số nhỏ hơn con (không thể duyệt v = 2..n rồi lấy depth[cha] + 1). Python để mỗi hàng của bảng là một danh sách và lập bằng
            biểu thức danh sách cho nhanh.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Nhảy khi hai đích bằng nhau"
          why={<p>Đích chung có thể là tổ tiên chung nhưng cao hơn LCA; nhảy vào đó là mất đáp án đúng.</p>}
          wrong={'if (up[k][u] == up[k][v]) { u = up[k][u]; v = up[k][v]; }'}
          right={'if (up[k][u] != up[k][v]) { u = up[k][u]; v = up[k][v]; }\n// hết vòng: đáp án up[0][u]'}
        />
        <Mistake
          title="2. Quên kiểm tra u == v sau khi nâng"
          why={<p>Khi v là tổ tiên của u, sau bước nâng u = v. Vòng nhảy không làm gì, rồi lấy cha của u: sai, đáp án phải là chính v.</p>}
          wrong={'for (...) nâng u;\nfor (k...) if (...) nhảy;\nu = up[0][u];'}
          right={'for (...) nâng u;\nif (u != v) {\n    for (k...) if (...) nhảy;\n    u = up[0][u];\n}'}
        />
        <Mistake
          title="3. Cha của gốc là 0"
          why={<p>up[0][1] = 0 thì up[1][v] có thể đọc up[0][0], rác hoặc 0, và so sánh hai đích bằng 0 làm hỏng logic.</p>}
          wrong={'up[0][1] = 0;'}
          right={'up[0][1] = 1;  // gốc nhảy lên chính nó'}
        />
        <Mistake
          title="4. LOG quá nhỏ"
          why={<p>Độ sâu có thể tới n − 1. Cần 2^LOG &gt; n − 1, nếu không không nâng hết được hiệu độ sâu.</p>}
          wrong={'const int LOG = 10;  // n tới 10^5'}
          right={'int LOG = 1;\nwhile ((1 << LOG) < n) LOG++;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Khoảng cách hai đỉnh trên cây: depth[u] + depth[v] − 2 · depth[LCA].</li>
            <li>"Tổ tiên thứ k của v": chỉ dùng pha nâng.</li>
            <li>Min, max, tổng trên đường đi (không cập nhật): lưu thêm giá trị gộp mn[k][v] song song với up[k][v].</li>
            <li>Cần O(1) mỗi câu hỏi: dùng dãy Euler và bảng thưa (bài H3).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Khoảng cách trong cây',
              level: 'trung bình',
              statement: <p>q câu hỏi: số cạnh trên đường đi giữa u và v.</p>,
              hints: [<>Đi từ u lên LCA rồi xuống v.</>],
              solution: <p>depth[u] + depth[v] − 2 · depth[lca(u, v)].</p>,
            },
            {
              title: 'Cạnh yếu nhất',
              level: 'khó',
              statement: <p>Mỗi cạnh có sức chịu tải; hỏi sức chịu tải nhỏ nhất trên đường giữa u và v.</p>,
              hints: [<>mn[k][v] = min sức tải trên 2^k cạnh đi lên từ v.</>],
              solution: <p>mn[k][v] = min(mn[k−1][v], mn[k−1][up[k−1][v]]). Mỗi lần nhảy (cả lúc nâng và nhảy đôi, và cạnh cuối lên LCA) lấy min.</p>,
            },
            {
              title: 'Tổ tiên thứ k',
              level: 'dễ',
              statement: <p>Hỏi tổ tiên cách v đúng k bậc, hoặc −1 nếu k &gt; depth[v].</p>,
              hints: [<>Chỉ cần pha nâng.</>],
              solution: <p>Kiểm tra k ≤ depth[v], rồi nhảy theo các bit 1 của k.</p>,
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
