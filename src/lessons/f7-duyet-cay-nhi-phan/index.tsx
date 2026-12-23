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
        <Problem name="Duyệt cây" file={meta.problemFile}>
          <p>
            Cây nhị phân có n nút đánh số 1..n, gốc là nút 1. Với mỗi nút cho biết con trái và con phải (0 nếu không có). In bốn dòng: thứ tự duyệt <b>trước</b> (gốc, trái, phải), <b>giữa</b> (trái, gốc,
            phải), <b>sau</b> (trái, phải, gốc) và <b>theo mức</b> (từng tầng từ trên xuống, mỗi tầng từ trái sang phải).
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>4</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Hãy hình dung đi một vòng quanh cây, sát mép ngoài, bắt đầu từ bên trái gốc. Mỗi nút được đi ngang qua ba lần: lần đầu khi mới tới (bên trái nó), lần hai khi từ cây con trái đi lên (bên dưới
            nó), lần ba khi từ cây con phải đi lên (bên phải nó). Ghi nút ở lần một, hai hay ba chính là thứ tự <b>trước, giữa, sau</b>.
          </p>
          <p>Một hàm đệ quy duy nhất làm điều đó: ba dòng ghi đặt ở ba chỗ khác nhau quanh hai lời gọi đệ quy.</p>
          <p>
            <b>Theo mức</b> thì khác: đọc cây như đọc sách, hết dòng trên tới dòng dưới. Dùng hàng đợi: lấy nút ra, đẩy các con vào cuối, nên con cháu luôn xếp sau cả tầng hiện tại.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6\n2 3\n4 0\n5 6\n0 0\n0 0\n0 0'} anchors={['truoc', 'giua', 'sau']} cols={['trước', 'giữa', 'sau']} caption="Ví dụ 1: ba thứ tự lớn dần theo từng lần đi qua nút" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Theo quy nạp trên cây con: lời gọi dfs(u) ghi đúng thứ tự trước/giữa/sau của cây con gốc u, vì nó ghi u ở đúng chỗ so với hai lời gọi dfs(L[u]), dfs(R[u]), và hai lời gọi đó (theo giả thiết
            quy nạp) ghi đúng cây con trái và phải. Cây rỗng (u = 0) không ghi gì.
          </p>
          <p>
            Theo mức: nếu hàng đợi lúc nào cũng chứa các nút có tầng không giảm, thì lấy u (tầng d) ra và đẩy con (tầng d + 1) vào cuối vẫn giữ tính chất đó. Thứ tự trong cùng tầng là trái sang phải vì
            con trái được đẩy trước con phải, và cha bên trái được lấy ra trước.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi nút được vào đúng một lần ở mỗi cách duyệt: O(n). Bộ nhớ O(n); riêng đệ quy sâu bằng chiều cao cây, có thể tới n khi cây lệch.</p>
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
            Cây lệch thành một nhánh dài làm đệ quy sâu bằng n. Python cần nâng giới hạn đệ quy (setrecursionlimit). Với n rất lớn (10<sup>6</sup>), cài DFS bằng ngăn xếp tự quản như phần mô phỏng ở trên
            để khỏi tràn ngăn xếp.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên điểm dừng"
          why={<p>Gọi tiếp vào con 0 thì đọc L[0], R[0] và lặp vô hạn ở nút 0.</p>}
          wrong={'void dfs(int u) {\n    pre.push_back(u);\n    dfs(L[u]);'}
          right={'void dfs(int u) {\n    if (u == 0) return;\n    pre.push_back(u);\n    dfs(L[u]);'}
        />
        <Mistake
          title="2. Đặt dòng ghi sai chỗ"
          why={<p>Ghi trước cả hai lời gọi là thứ tự trước, không phải giữa.</p>}
          wrong={'in.push_back(u);\ndfs(L[u]);\ndfs(R[u]);'}
          right={'dfs(L[u]);\nin.push_back(u);\ndfs(R[u]);'}
        />
        <Mistake
          title="3. Duyệt theo mức bằng ngăn xếp"
          why={<p>Ngăn xếp lấy nút vào sau ra trước: đi sâu xuống một nhánh chứ không theo tầng.</p>}
          wrong={'stack<int> st; st.push(1);'}
          right={'queue<int> q; q.push(1);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cần thông tin của cả cây con trước khi xử lý nút (cỡ cây con, chiều cao, QHĐ trên cây): thứ tự sau.</li>
            <li>Cần truyền thông tin từ gốc xuống (độ sâu, đường đi): thứ tự trước.</li>
            <li>Cây tìm kiếm nhị phân, biểu thức trung tố: thứ tự giữa. Khoảng cách theo số cạnh, từng tầng: theo mức.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chiều cao và đường kính',
              level: 'dễ',
              statement: <p>Tính chiều cao cây và số cạnh trên đường đi dài nhất giữa hai nút.</p>,
              hints: [<>Thứ tự sau: biết chiều cao hai cây con thì biết của nút.</>],
              solution: <p>h(u) = 1 + max(h(L), h(R)); đường dài nhất qua u dài h(L) + h(R) (số cạnh, với h(0) = 0).</p>,
            },
            {
              title: 'Dựng lại cây',
              level: 'trung bình',
              statement: <p>Cho thứ tự trước và thứ tự giữa (nhãn khác nhau), in thứ tự sau.</p>,
              hints: [<>Phần tử đầu thứ tự trước là gốc; tìm nó trong thứ tự giữa.</>],
              solution: <p>Đệ quy trên hai đoạn; tra vị trí trong thứ tự giữa bằng mảng để được O(n).</p>,
            },
            {
              title: 'Nhìn từ bên phải',
              level: 'dễ',
              statement: <p>In nút phải nhất của mỗi tầng.</p>,
              hints: [<>Duyệt theo mức, xử lý từng tầng một.</>],
              solution: <p>Mỗi tầng, nút cuối cùng lấy ra khỏi hàng đợi là nút nhìn thấy.</p>,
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
