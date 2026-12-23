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
        <Problem name="Ống nước" file={meta.problemFile}>
          <p>
            Mạng cấp nước có n nút và n − 1 ống, mỗi ống nối hai nút và có độ dài w; từ nút nào cũng tới được nút khác (mạng là một cây). Có q câu hỏi: tổng độ dài ống trên đường đi giữa hai nút u, v.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 5·10<sup>4</sup>; 1 ≤ w ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Đặt gốc 1, tính dist[v] là tổng độ dài từ gốc tới v. Đường u → v đi lên tới LCA rồi đi xuống, nên khoảng cách là dist[u] + dist[v] − 2·dist[LCA]. Phần khó là tìm LCA thật nhanh.
          </p>
          <p>
            <b>Dãy Euler:</b> DFS từ gốc, ghi đỉnh đang đứng mỗi khi vào một đỉnh và mỗi khi quay về từ một con (2n − 1 lần ghi). Gọi first[v] là lần ghi đầu của v. Giữa first[u] và first[v], DFS đi trong
            cây con của LCA và có đi qua LCA, nhưng không đi lên cao hơn: <b>LCA là đỉnh nông nhất trong đoạn đó</b>.
          </p>
          <p>
            Vậy LCA thành bài <b>min trên đoạn</b> của mảng không đổi: dùng bảng thưa (F12), mỗi câu hỏi O(1).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['vao', 'quay']} cols={['u', 'v', 'first[v]']} caption="Ví dụ 1: ghi dãy Euler 1 2 4 2 5 2 1 3 6 3 1" />
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['hoi', 'lay', 'in']} cols={['u', 'v', 'l', 'r', 'k', 'lca', 'kết quả']} caption="Ví dụ 1: trả lời câu hỏi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi L = LCA(u, v), giả sử first[u] ≤ first[v]. Lúc ghi first[u], DFS đang ở trong cây con của L; nó chỉ rời cây con L sau khi đi hết cây con L, tức là sau first[v]. Vậy mọi đỉnh trong đoạn đều
            thuộc cây con L, không có đỉnh nào nông hơn L.
          </p>
          <p>
            Nếu u = L thì u có trong đoạn. Nếu không, u và v nằm trong hai cây con khác nhau của các con của L; để đi từ cây con chứa u sang cây con chứa v, DFS phải quay về L và ghi L. Vậy L có trong đoạn,
            và là đỉnh nông nhất.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>DFS O(n). Bảng thưa trên 2n − 1 ô: O(n log n) thời gian và bộ nhớ. Mỗi câu hỏi O(1).</p>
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
            Bản Python lưu khoá dep · (n + 1) + đỉnh thay cho đỉnh: so sánh khoá là so độ sâu trước, và lập mỗi hàng bằng <code>map(min, ...)</code> chạy nhanh hơn nhiều so với vòng lặp tự viết. Lấy đỉnh
            lại bằng phép chia lấy dư cho n + 1.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ ghi đỉnh lúc vào"
          why={<p>Khi đó dãy chỉ dài n và LCA không còn nằm giữa first[u], first[v] (ví dụ u, v ở hai nhánh của gốc: gốc chỉ đứng ở ô 0).</p>}
          wrong={'tour.push_back(v);  // chỉ lúc vào'}
          right={'tour.push_back(v);              // lúc vào\n...\nif (!st.empty()) tour.push_back(st.back());  // lúc quay về'}
        />
        <Mistake
          title="2. Lấy min theo số hiệu đỉnh"
          why={<p>Cần đỉnh nông nhất, không phải đỉnh có số nhỏ nhất.</p>}
          wrong={'sp[k][i] = min(sp[k-1][i], sp[k-1][i + half]);'}
          right={'sp[k][i] = shallow(sp[k-1][i], sp[k-1][i + half]);  // so dep'}
        />
        <Mistake
          title="3. Khoảng cách tràn int"
          why={<p>Đường dài tới 5·10<sup>4</sup> ống, mỗi ống 10<sup>9</sup>.</p>}
          wrong={'vector<int> dist(n + 1);'}
          right={'vector<long long> dist(n + 1);'}
        />
        <Mistake
          title="4. Bảng log tính bằng log2 số thực"
          why={<p>Sai số làm tròn có thể cho k lệch ở độ dài đúng bằng lũy thừa 2. Lập sẵn mảng lg bằng số nguyên.</p>}
          wrong={'int k = (int)log2(r - l + 1);'}
          right={'for (int i = 2; i <= m; i++) lg[i] = lg[i / 2] + 1;\nint k = lg[r - l + 1];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Rất nhiều câu hỏi LCA hoặc khoảng cách, cây không đổi: dãy Euler + bảng thưa cho O(1) mỗi câu.</li>
            <li>Cần thêm "tổ tiên thứ k" hay gộp giá trị trên đường: dùng nhảy nhị phân (H2).</li>
            <li>Dãy Euler cũng dùng để đưa đường đi trên cây về đoạn trên mảng (kết hợp với H1).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Ba nút gặp nhau',
              level: 'trung bình',
              statement: <p>Cho ba nút a, b, c, tìm nút x sao cho tổng khoảng cách từ x tới ba nút nhỏ nhất.</p>,
              hints: [<>Xét ba LCA từng cặp; hai trong số chúng trùng nhau.</>],
              solution: <p>x là LCA "khác biệt" trong ba LCA từng cặp (cái sâu nhất). Tổng = (d(a,b) + d(b,c) + d(c,a)) / 2.</p>,
            },
            {
              title: 'Nút trên đường đi',
              level: 'trung bình',
              statement: <p>Hỏi nút x có nằm trên đường từ u tới v không.</p>,
              hints: [<>Dùng khoảng cách.</>],
              solution: <p>x nằm trên đường khi d(u, x) + d(x, v) = d(u, v) (với độ dài ống dương).</p>,
            },
            {
              title: 'LCA cho cả dãy',
              level: 'khó',
              statement: <p>Hỏi LCA của mọi nút có số hiệu từ l tới r.</p>,
              hints: [<>Chỉ cần nút có first nhỏ nhất và nút có first lớn nhất trong đoạn.</>],
              solution: <p>Dùng hai bảng thưa trên first[l..r] để lấy min và max first, rồi trả lời LCA của hai nút đó.</p>,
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
