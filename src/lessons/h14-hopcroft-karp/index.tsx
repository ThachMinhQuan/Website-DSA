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
        <Problem name="Dọn rác" file={meta.problemFile}>
          <p>
            Sân trường là lưới R hàng, C cột; m ô có rác. Xe quét mỗi lượt dọn sạch toàn bộ một hàng hoặc toàn bộ một cột. Cần ít nhất bao nhiêu lượt để dọn hết rác, và quét những hàng, cột nào?
          </p>
          <p>Dòng 1 in số lượt ít nhất t. Dòng 2 in số hàng a rồi a hàng; dòng 3 in số cột b rồi b cột (a + b = t). Nhiều cách thì in cách nào cũng được.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ R, C ≤ 5·10<sup>4</sup>; 0 ≤ m ≤ 10<sup>5</sup>; các ô rác khác nhau.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Coi mỗi hàng, mỗi cột là một đỉnh; ô rác (r, c) là cạnh H<sub>r</sub>–C<sub>c</sub>. Chọn ít đỉnh nhất sao cho mọi cạnh có ít nhất một đầu được chọn: <b>phủ đỉnh nhỏ nhất</b> trên đồ thị hai phía.
          </p>
          <ul>
            <li>
              <b>Định lý König:</b> trên đồ thị hai phía, phủ đỉnh nhỏ nhất bằng cặp ghép lớn nhất. Hai ô rác không chung hàng, không chung cột thì cần hai lượt khác nhau, nên t ≥ số cặp ghép; König nói dấu bằng
              luôn đạt.
            </li>
            <li>
              Ghép bằng <b>Hopcroft-Karp</b>: thay vì tìm từng đường tăng như Kuhn (H13), mỗi pha BFS chia lớp từ mọi hàng trống cùng lúc rồi DFS theo lớp lấy nhiều đường tăng ngắn nhất. Chỉ cần O(√V) pha.
            </li>
            <li>Dựng phủ: Z = những đỉnh đi tới được từ hàng trống theo đường luân phiên. Quét hàng ngoài Z và cột trong Z.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['lop', 'bfs', 'tang', 'konig', 'phu']} cols={['pha', 'u', 'v', 'lớp', 'số cặp']} caption="Ví dụ 1: hàng 2 và 3 chỉ có rác ở cột 1" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Phủ hợp lệ:</b> xét cạnh H<sub>r</sub>–C<sub>c</sub>. Nếu H<sub>r</sub> ngoài Z thì đã chọn. Nếu H<sub>r</sub> trong Z: cạnh này không ghép thì từ H<sub>r</sub> đi tới C<sub>c</sub> được,
            C<sub>c</sub> trong Z; cạnh này ghép thì H<sub>r</sub> (không phải hàng trống) chỉ vào Z qua chính C<sub>c</sub>, nên C<sub>c</sub> trong Z. Cả hai trường hợp đều có một đầu được chọn.
          </p>
          <p>
            <b>Đủ nhỏ:</b> mỗi cột trong Z đều đã ghép (nếu không sẽ có đường tăng), và hàng ghép với nó cũng trong Z. Mỗi hàng ngoài Z đều đã ghép (hàng trống nằm trong Z). Vậy mỗi đỉnh được chọn ứng với
            một cạnh ghép khác nhau, tổng bằng số cặp ghép.
          </p>
          <p>
            <b>Số pha:</b> sau mỗi pha đường tăng ngắn nhất dài thêm ít nhất 2. Sau √V pha, các đường tăng còn lại dài hơn √V và rời nhau, nên còn tối đa √V đường: tổng O(√V) pha.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi pha BFS và DFS đều O(m) nhờ con trỏ it[u] và việc gán lớp vô cực. Tổng O(m √(R + C)). König thêm một BFS O(R + C + m).</p>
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
            Phần DFS giống Kuhn, chỉ khác điều kiện đi xuống: <code>dist[w] == dist[u] + 1</code> và con trỏ it[u] không đặt lại giữa các root trong cùng pha.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đặt lại con trỏ cho mỗi root"
          why={<p>Mỗi pha thành O(n · m) như Kuhn, mất lợi thế của Hopcroft-Karp.</p>}
          wrong={'for (root ...) { fill(it.begin(), it.end(), 0); ... }'}
          right={'fill(it.begin(), it.end(), 0);   // một lần mỗi pha\nfor (root ...) { ... }'}
        />
        <Mistake
          title="2. Không gán lớp vô cực khi thất bại"
          why={<p>Các root sau ghé lại những hàng đã biết là ngõ cụt, chạy chậm.</p>}
          wrong={'if (it[u] == adj[u].size()) { st.pop_back(); continue; }'}
          right={'if (it[u] == adj[u].size()) { dist[u] = INF; st.pop_back(); continue; }'}
        />
        <Mistake
          title="3. Lấy nhầm phía của Z"
          why={<p>Hàng trong Z cộng cột ngoài Z thường không phủ được hết cạnh.</p>}
          wrong={'if (zl[u]) rows.push_back(u);\nif (!zr[v]) cols.push_back(v);'}
          right={'if (!zl[u]) rows.push_back(u);\nif (zr[v]) cols.push_back(v);'}
        />
        <Mistake
          title="4. Đi từ cột về hàng bằng cạnh thường"
          why={<p>Z phải theo đường luân phiên: hàng → cột bằng cạnh bất kỳ (thực ra là cạnh không ghép), cột → hàng chỉ bằng cạnh ghép.</p>}
          wrong={'for (int w : radj[v]) if (!zl[w]) ...'}
          right={'int w = mr[v];\nif (w && !zl[w]) ...'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Chọn ít hàng/cột nhất phủ mọi điểm", "ít người gác nhất phủ mọi đường": phủ đỉnh trên đồ thị hai phía, dùng König.</li>
            <li>Tập độc lập lớn nhất trên đồ thị hai phía = số đỉnh − cặp ghép lớn nhất.</li>
            <li>Ghép cặp với V, m tới 10<sup>5</sup>: Kuhn có thể quá chậm, dùng Hopcroft-Karp.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tập độc lập',
              level: 'trung bình',
              statement: <p>(a) Chọn nhiều ô rác nhất, không hai ô nào cùng hàng hay cùng cột. (b) Chọn nhiều hàng và cột nhất sao cho không ô rác nào nằm ở giao của một hàng được chọn với một cột được chọn.</p>,
              hints: [<>Phần bù của một phủ đỉnh là một tập độc lập.</>],
              solution: <p>Câu 1 là cặp ghép lớn nhất. Câu 2 là R + C − cặp ghép lớn nhất.</p>,
            },
            {
              title: 'Đường đi phủ DAG',
              level: 'khó',
              statement: <p>DAG n đỉnh. Phủ mọi đỉnh bằng ít đường đi nhất (các đường không chung đỉnh).</p>,
              hints: [<>Tách mỗi đỉnh thành bản "ra" và bản "vào".</>],
              solution: <p>Cạnh u → v thành cạnh u_ra – v_vào. Số đường ít nhất = n − cặp ghép lớn nhất.</p>,
            },
            {
              title: 'Không đủ việc',
              level: 'dễ',
              statement: <p>Ghép hoàn hảo phía trái tồn tại khi nào? (Định lý Hall)</p>,
              hints: [<>Xét một tập S bạn và tập việc họ làm được N(S).</>],
              solution: <p>Khi và chỉ khi mọi tập S bên trái có |N(S)| ≥ |S|.</p>,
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
