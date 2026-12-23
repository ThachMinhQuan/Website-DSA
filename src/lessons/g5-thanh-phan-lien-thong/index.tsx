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
        <Problem name="Quần đảo" file={meta.problemFile}>
          <p>
            Một quần đảo có n hòn đảo đánh số 1..n và m cây cầu hai chiều. Hai đảo thuộc cùng một <b>cụm</b> nếu đi được từ đảo này sang đảo kia qua các cây cầu. Đánh số các cụm 1, 2, 3, … theo thứ tự
            tăng dần của đảo có số nhỏ nhất trong cụm.
          </p>
          <p>In ba dòng: số cụm k; k số là số đảo của từng cụm theo thứ tự đánh số; n số, số thứ v là số hiệu cụm chứa đảo v.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>; 0 ≤ m ≤ 2·10<sup>5</sup>; không có cầu nối một đảo với chính nó, không có hai cầu trùng nhau.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Mỗi cụm là một <b>thành phần liên thông</b>: tập đỉnh lớn nhất mà hai đỉnh bất kỳ đi được tới nhau. Ý tưởng như tô màu bản đồ: cầm bút màu mới, chấm vào một đảo chưa tô, rồi tô lan sang mọi đảo
            có cầu nối, cho tới khi không lan được nữa. Hết một màu thì tìm đảo chưa tô kế tiếp và đổi bút.
          </p>
          <p>
            Duyệt s = 1, 2, …, n theo thứ tự tăng dần nên đảo đầu tiên của mỗi màu chính là đảo nhỏ nhất của cụm: số hiệu màu đúng như đề yêu cầu. Việc "tô lan" dùng DFS bằng ngăn xếp (G2) hay BFS (G3) đều
            được.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'7 5\n1 2\n2 5\n3 6\n6 7\n7 3'} anchors={['mau-moi', 'to', 'xong']} cols={['s', 'v', 'màu', 'cỡ']} caption="Ví dụ 1: mở màu, tô lan và kích thước từng cụm" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Một lần loang từ s tô đúng các đỉnh tới được từ s, tức đúng thành phần của s. Đỉnh đã tô không mở màu mới nữa, đỉnh chưa tô sau khi loang xong thì không tới được s (nếu không đã bị tô). Vậy mỗi
            thành phần nhận đúng một màu và hai thành phần khác nhau nhận hai màu khác nhau.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đỉnh vào ngăn xếp một lần, mỗi cạnh được xét từ hai đầu: O(n + m) thời gian và bộ nhớ.</p>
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
          <p>Mảng color vừa là đánh dấu đã thăm (khác 0), vừa là đáp án. Một mảng làm hai việc giúp code gọn và khó sai.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Tăng màu cho mọi đỉnh"
          why={<p>Màu chỉ được mở khi gặp đỉnh chưa tô ở vòng ngoài; tăng ở vòng trong làm mỗi đỉnh một màu.</p>}
          wrong={'for (int v : adj[u]) if (!color[v]) { color[v] = ++k; ... }'}
          right={'color[s] = ++k;  // chỉ ở vòng ngoài\n...\nif (!color[v]) { color[v] = k; ... }'}
        />
        <Mistake
          title="2. Quên đỉnh cô lập"
          why={<p>Chỉ duyệt các đỉnh có trong danh sách cạnh thì đỉnh không có cầu nào bị bỏ sót.</p>}
          wrong={'for (auto [u, v] : edges) if (!color[u]) ...'}
          right={'for (int s = 1; s <= n; s++) if (!color[s]) ...'}
        />
        <Mistake
          title="3. DFS đệ quy trên đồ thị lớn"
          why={<p>Một cụm dạng đường 2·10^5 đỉnh làm đệ quy sâu 2·10^5 tầng, dễ tràn ngăn xếp.</p>}
          wrong={'void dfs(int u) { for (int v : adj[u]) if (!color[v]) { color[v] = k; dfs(v); } }'}
          right={'// ngăn xếp tự quản lý như code mẫu'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Hỏi số nhóm, số vùng, có đi được từ a tới b, cần thêm bao nhiêu đường để thông nhau.</li>
            <li>Đồ thị cố định: loang. Cạnh được thêm dần và hỏi xen kẽ: DSU (F11).</li>
            <li>Đồ thị có hướng mà hỏi "đi qua lại được": thành phần liên thông mạnh (G10).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Xây cầu tối thiểu',
              level: 'dễ',
              statement: <p>In số cầu ít nhất cần xây để mọi đảo thông nhau, và một cách xây.</p>,
              hints: [<>Nối đỉnh đại diện của cụm 1 với đại diện của từng cụm khác.</>],
              solution: <p>k − 1 cầu: (s₁, s₂), (s₁, s₃), …, với s_i là đảo nhỏ nhất của cụm i.</p>,
            },
            {
              title: 'Cụm lớn nhất sau khi phá một cầu',
              level: 'khó',
              statement: <p>Phá đúng một cầu; cụm lớn nhất còn lại nhỏ nhất có thể là bao nhiêu?</p>,
              hints: [<>Chỉ cầu là "cầu" (G9) mới tách được cụm; dùng kích thước cây con DFS.</>],
              solution: <p>Với mỗi cầu u – v trên cây DFS, phá nó tách cụm thành sz[v] và S − sz[v]. Lấy min qua mọi cầu của max các cụm.</p>,
            },
            {
              title: 'Cặp không thông nhau',
              level: 'dễ',
              statement: <p>Đếm số cặp đảo (a, b), a &lt; b, không đi được tới nhau.</p>,
              hints: [<>Tổng số cặp trừ số cặp cùng cụm.</>],
              solution: <p>n(n − 1)/2 − Σ c_i(c_i − 1)/2 với c_i là cỡ các cụm. Dùng long long.</p>,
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
