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
        <Problem name="Loan tin" file={meta.problemFile}>
          <p>
            Có n người đánh số 1..n và m quan hệ "u v": nếu u biết tin thì u sẽ báo cho v (chiều ngược lại không chắc). Hai người thuộc cùng một <b>nhóm thân</b> nếu tin từ người này luôn tới được người kia
            và ngược lại.
          </p>
          <p>
            Dòng 1 in số nhóm k. Dòng 2 in n số: nhóm của từng người, trong đó các nhóm được đánh số 1..k theo thứ tự người có số nhỏ nhất của nhóm (nhóm chứa người 1 là nhóm 1, …). Dòng 3 in số người ít nhất
            cần báo tin ban đầu để cuối cùng ai cũng biết.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>, 0 ≤ m ≤ 10<sup>5</sup>; u ≠ v; không có cặp (u, v) nào lặp lại.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nhóm thân chính là <b>thành phần liên thông mạnh</b> (TPLTM). Co mỗi thành phần thành một đỉnh, ta được một DAG. Báo cho một người của thành phần nào thì cả thành phần biết. Thành phần không có
            cạnh vào (nguồn) thì không ai báo tới được, nên mỗi nguồn cần một người. Báo cho mỗi nguồn một người là đủ, vì trong DAG mọi đỉnh đều đi ngược về được một nguồn.
          </p>
          <p>
            <b>Tarjan</b> làm một lần DFS với num/low như bài cầu khớp, thêm một ngăn xếp stk giữ các đỉnh chưa được xếp vào thành phần nào. Khi một đỉnh u xong mà low[u] = num[u], cây con của u không nhảy
            được lên trên u: u là đỉnh đầu tiên được thăm của một thành phần, và thành phần đó gồm các đỉnh trong stk từ u trở lên.
          </p>
          <p>
            <b>Kosaraju</b> (cách khác, cũng O(n + m)): DFS lần 1 ghi thứ tự ra; đảo chiều mọi cạnh; DFS lần 2 trên đồ thị đảo, lấy đỉnh theo thứ tự ra giảm dần, mỗi lần DFS mới là một thành phần.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'8 10\n1 2\n2 3\n3 1\n3 4\n4 5\n5 4\n6 5\n6 7\n7 6\n8 7'} anchors={['goc', 'cay', 'nguoc', 'xet', 'cap-nhat', 'goc-tp', 'co']} cols={['u', 'v', 'p', 'num[v]', 'low[u]', 'thành phần', 'nguồn']} caption="Ví dụ 1: bốn thành phần, hai nguồn" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi đỉnh được thăm sớm nhất của một thành phần C là gốc r. Mọi đỉnh của C đi tới được từ r và lúc r vào thì còn chưa thăm, nên chúng đều thành hậu duệ của r và ở trong stk khi r xong.
          </p>
          <p>
            <b>Vì sao low[r] = num[r]:</b> nếu cây con r có cạnh tới một đỉnh w còn trong stk với num[w] &lt; num[r] thì w đi tới r (w còn trong stk nghĩa là w là tổ tiên hoặc cùng nhóm với tổ tiên của r), và r
            đi tới w, nên w ∈ C, trái với r là đỉnh thăm sớm nhất.
          </p>
          <p>
            <b>Vì sao đỉnh không phải gốc có low &lt; num:</b> đỉnh x ≠ r của C đi tới được r. Đường đó phải rời cây con của x bằng một cạnh tới đỉnh còn trong stk có num nhỏ hơn num[x].
          </p>
          <p>Các thành phần nằm dưới r đã được tách trước, nên đúng các đỉnh còn lại trong stk từ r trở lên là C.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đỉnh vào/ra mỗi ngăn xếp một lần, mỗi cạnh xét một lần: O(n + m). Đánh số lại và đếm nguồn thêm O(n + m).</p>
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
            Có hai ngăn xếp: <code>st</code> thay cho đệ quy (đường DFS hiện tại), <code>stk</code> của Tarjan (đỉnh chưa có thành phần). Một đỉnh có thể đã rời <code>st</code> nhưng vẫn còn trong{' '}
            <code>stk</code>, chờ gốc của nó.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lấy min với mọi đỉnh đã thăm"
          why={<p>Đỉnh đã thuộc thành phần xong không quay lại được; lấy min với nó làm hai thành phần bị gộp nhầm.</p>}
          wrong={'else low[u] = min(low[u], num[v]);'}
          right={'else if (onStk[v]) low[u] = min(low[u], num[v]);'}
        />
        <Mistake
          title="2. Quên tắt onStk khi tách"
          why={<p>Đỉnh đã có thành phần vẫn bị coi là đang trong stk, gây gộp nhầm như lỗi 1.</p>}
          wrong={'int x = stk.back(); stk.pop_back();\ncomp[x] = cnt;'}
          right={'int x = stk.back(); stk.pop_back();\nonStk[x] = 0;\ncomp[x] = cnt;'}
        />
        <Mistake
          title="3. Đếm nguồn là đỉnh có bậc vào 0"
          why={<p>Phải xét trên đồ thị co. Một vòng 1 → 2 → 3 → 1 không có đỉnh bậc vào 0 nhưng vẫn cần một người.</p>}
          wrong={'for (int v = 1; v <= n; v++) if (indeg[v] == 0) sources++;'}
          right={'// chỉ đếm cạnh nối hai thành phần khác nhau\nif (comp[u] != comp[v]) hasIn[comp[v]] = 1;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Đi được qua lại", "nhóm mà ai cũng tới được nhau" trên quan hệ một chiều.</li>
            <li>Đồ thị có hướng có vòng mà muốn QHĐ: co TPLTM thành DAG rồi QHĐ theo thứ tự tô pô.</li>
            <li>2-SAT: mỗi biến hai đỉnh x, ¬x; vô nghiệm khi x và ¬x cùng một thành phần.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Thêm ít cạnh để liên thông mạnh',
              level: 'khó',
              statement: <p>Thêm ít nhất bao nhiêu cạnh có hướng để cả đồ thị liên thông mạnh?</p>,
              hints: [<>Đếm số nguồn a và số bồn b của đồ thị co.</>],
              solution: <p>Nếu chỉ có 1 thành phần: 0. Ngược lại max(a, b).</p>,
            },
            {
              title: 'Đường đi nhặt nhiều xu nhất',
              level: 'khó',
              statement: <p>Mỗi đỉnh có số xu, đi theo cạnh được đi lại nhiều lần nhưng mỗi đỉnh chỉ nhặt một lần. Nhặt được nhiều nhất bao nhiêu?</p>,
              hints: [<>Trong một thành phần, vào được là nhặt hết. Co lại rồi QHĐ đường dài nhất trên DAG.</>],
              solution: <p>Trọng số thành phần = tổng xu. dp theo thứ tự tô pô (ngược thứ tự Tarjan tách). O(n + m).</p>,
            },
            {
              title: 'Kosaraju',
              level: 'trung bình',
              statement: <p>Cài đặt lại bài mẫu bằng Kosaraju và so sánh kết quả.</p>,
              hints: [<>Lần 1 ghi thứ tự ra; lần 2 trên đồ thị đảo theo thứ tự ra giảm dần.</>],
              solution: <p>Hai lần DFS không đệ quy, mỗi lần O(n + m). Nhãn cuối cùng đánh số lại theo đỉnh nhỏ nhất nên kết quả trùng khớp.</p>,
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
