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
        <Problem name="Họp nhóm" file={meta.problemFile}>
          <p>
            Đất nước có n thành phố nối bởi n − 1 con đường dài 1 thành một cây. Có q câu hỏi, mỗi câu cho k thành phố khác nhau; hãy tính <b>tổng khoảng cách của mọi cặp</b> trong k thành phố đó.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 5·10<sup>4</sup>; tổng các k không quá 10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Với một câu hỏi, QHĐ trên cả cây cho ngay đáp án: cạnh có c đỉnh khoá phía dưới góp c · (k − c). Nhưng làm lại trên cả cây cho mỗi câu thì tốn O(n · q). Ta nén cây lại chỉ còn những đỉnh
            "quan trọng" với câu hỏi: <b>cây ảo</b>.
          </p>
          <ol>
            <li>Sắp k đỉnh khoá theo tin (thứ tự DFS).</li>
            <li>Thêm LCA của mỗi cặp kề nhau: đó là mọi chỗ rẽ nhánh. Sắp lại theo tin, bỏ trùng: ≤ 2k − 1 đỉnh.</li>
            <li>Cha ảo của mỗi đỉnh là LCA của nó với đỉnh liền trước; cạnh ảo dài bằng hiệu độ sâu.</li>
            <li>QHĐ trên cây ảo (duyệt tin giảm dần, con trước cha): cạnh ảo dài L với c đỉnh khoá phía dưới góp L · c · (k − c).</li>
          </ol>
          <p>LCA tính O(1) bằng dãy Euler + bảng thưa (H3).</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'12 1\n1 2\n1 3\n2 4\n2 5\n4 6\n4 7\n5 8\n3 9\n9 10\n9 11\n11 12\n3 6 8 12'} anchors={['sx', 'lca', 'cha', 'dem', 'in']} cols={['k', 'v', 'cha ảo', 'c', 'tổng', 'kết quả']} caption="Câu hỏi 1 của ví dụ 1: đỉnh khoá 6, 8, 12" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đủ chỗ rẽ:</b> với tin(a) &lt; tin(b), LCA(a, b) là đỉnh nông nhất trong dãy Euler giữa chúng, cũng là đỉnh nông nhất trong các LCA(x<sub>i</sub>, x<sub>i+1</sub>) của các đỉnh khoá liên
            tiếp giữa a và b. Vậy tập "đỉnh khoá + LCA cặp kề" đóng với phép LCA.
          </p>
          <p>
            <b>Cha ảo đúng:</b> các đỉnh của cây ảo sắp theo tin là thứ tự DFS của cây ảo. Đỉnh liền trước nodes[i−1] hoặc là cha ảo của nodes[i], hoặc nằm trong cây con của một anh em trước đó; cả hai
            trường hợp LCA của chúng đều là cha ảo của nodes[i] (nhờ tính đóng với LCA).
          </p>
          <p>
            <b>Đếm đúng:</b> đường giữa hai đỉnh khoá đi qua đúng các cạnh ảo nằm giữa chúng; cạnh ảo dài L thay cho L cạnh thật, mỗi cạnh thật có cùng số đỉnh khoá phía dưới.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Chuẩn bị O(n log n) (dãy Euler + bảng thưa). Mỗi câu: sắp O(k log k), LCA O(1) mỗi lần, QHĐ O(k). Tổng O(n log n + Σk log k).</p>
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
            Các mảng isKey, cnt, vpar cấp một lần cỡ n và chỉ dọn ở những đỉnh vừa dùng (O(k)), không cấp lại hay xoá cả mảng mỗi câu hỏi: nếu không tổng thời gian lại thành O(n · q).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Xoá cả mảng mỗi câu hỏi"
          why={<p>q = 10<sup>5</sup> câu, mỗi lần xoá n = 5·10<sup>4</sup> ô: 5·10<sup>9</sup> thao tác.</p>}
          wrong={'fill(cnt.begin(), cnt.end(), 0);  // mỗi câu'}
          right={'for (int v : nodes) isKey[v] = cnt[v] = 0;'}
        />
        <Mistake
          title="2. Quên sắp lại sau khi thêm LCA"
          why={<p>Cha ảo = LCA với đỉnh liền trước chỉ đúng khi toàn bộ đỉnh ảo đã sắp theo tin và bỏ trùng.</p>}
          wrong={'nodes = keys + lcas;\nfor (i...) vpar[nodes[i]] = lca(nodes[i-1], nodes[i]);'}
          right={'sort(nodes by tin); unique;\nfor (i...) vpar[nodes[i]] = lca(nodes[i-1], nodes[i]);'}
        />
        <Mistake
          title="3. Đếm cả đỉnh LCA như đỉnh khoá"
          why={<p>LCA được thêm vào chỉ để giữ hình dạng cây; nó không tham gia cặp nào (trừ khi chính nó là đỉnh khoá).</p>}
          wrong={'cnt[v] += 1;  // mọi đỉnh ảo'}
          right={'cnt[v] += isKey[v];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều câu hỏi, mỗi câu chỉ liên quan một tập nhỏ đỉnh, tổng cỡ các tập bị chặn: dựng cây ảo rồi QHĐ trên cây ảo.</li>
            <li>Đề nói "tổng k ≤ 10^5" hoặc "tổng số đỉnh trong các câu hỏi": gần như chắc chắn là cây ảo.</li>
            <li>Bài QHĐ trên cây làm được với một tập đỉnh (E15) mà phải lặp lại nhiều lần.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Cây con nối các thành phố',
              level: 'trung bình',
              statement: <p>Mỗi câu hỏi: số cạnh ít nhất của một tập cạnh nối liền k thành phố.</p>,
              hints: [<>Tổng độ dài các cạnh ảo.</>],
              solution: <p>Bằng tổng (dep[v] − dep[cha ảo]) trên cây ảo; hoặc (tổng khoảng cách các cặp kề theo tin, vòng tròn) / 2.</p>,
            },
            {
              title: 'Cắt đứt',
              level: 'rất khó',
              statement: <p>Mỗi câu hỏi: xoá ít đỉnh thường nhất (không xoá đỉnh khoá) để không còn hai đỉnh khoá nào thông nhau; in −1 nếu không thể.</p>,
              hints: [<>QHĐ trên cây ảo: mỗi đỉnh trả về "còn nối với một đỉnh khoá phía dưới" hay không.</>],
              solution: <p>Không thể khi hai đỉnh khoá kề nhau thật. Đỉnh khoá: cắt mọi con còn nối. Đỉnh LCA thường: nếu ≥ 2 con còn nối thì xoá nó (+1), nếu 1 thì truyền lên.</p>,
            },
            {
              title: 'Khoảng cách gần nhất',
              level: 'khó',
              statement: <p>Mỗi câu hỏi: khoảng cách nhỏ nhất giữa hai đỉnh khoá.</p>,
              hints: [<>QHĐ: d1[v] = khoảng cách tới đỉnh khoá gần nhất phía dưới.</>],
              solution: <p>Trên cây ảo, tại mỗi đỉnh ghép hai con có d1 nhỏ nhất (cộng độ dài cạnh ảo), hoặc chính nó nếu là khoá.</p>,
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
