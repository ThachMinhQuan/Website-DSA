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
        <Problem name="Chặn dịch" file={meta.problemFile}>
          <p>
            Dịch bệnh xuất hiện ở thành phố 1. Có m tuyến xe một chiều; tuyến thứ i đi u<sub>i</sub> → v<sub>i</sub>, đóng nó tốn c<sub>i</sub>. Hãy đóng một số tuyến, tổng chi phí nhỏ nhất, để không còn
            cách nào đi từ thành phố 1 tới thủ đô n.
          </p>
          <p>Dòng 1 in chi phí nhỏ nhất. Dòng 2 in số tuyến cần đóng rồi chỉ số các tuyến đó (theo thứ tự nhập, đánh số từ 1). Nhiều cách thì in cách nào cũng được.</p>
          <p>
            <b>Ràng buộc:</b> 2 ≤ n ≤ 500; 0 ≤ m ≤ 5000; 1 ≤ c<sub>i</sub> ≤ 10<sup>9</sup>; có thể có nhiều tuyến nối cùng cặp thành phố.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Đóng một tập tuyến để 1 không tới được n nghĩa là có một cách chia thành phố thành hai phía: S chứa 1, T chứa n, và mọi tuyến S → T đều bị đóng. Chi phí ít nhất là <b>lát cắt nhỏ nhất</b>.
          </p>
          <ul>
            <li>
              <b>Định lý luồng cực đại – lát cắt cực tiểu:</b> giá trị lát cắt nhỏ nhất bằng luồng cực đại từ 1 tới n (coi chi phí là sức chứa).
            </li>
            <li>Chạy Dinic (H16) tới khi hết đường tăng.</li>
            <li>BFS trên đồ thị dư từ 1: đỉnh tới được là S. Mọi tuyến S → T đã đầy; đóng chúng, tổng đúng bằng luồng.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['day', 'het', 'phia', 'cat']} cols={['đẩy', 'tổng luồng', 'u', 'v', 'tuyến', 'chi phí']} caption="Ví dụ 1: đóng tuyến 4 và 5" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Luồng ≤ mọi lát cắt:</b> nước từ 1 tới n phải băng qua từ S sang T, nên tổng luồng không vượt tổng sức chứa các cạnh S → T.
          </p>
          <p>
            <b>Có lát cắt bằng luồng:</b> khi hết đường tăng, S (tới được trên đồ thị dư) không chứa n. Cạnh S → T còn dư thì BFS đã đi qua, vậy chúng đầy. Cạnh T → S mang luồng thì cạnh ngược còn dư, BFS
            cũng đã đi qua, vậy chúng rỗng. Luồng thực = (đi ra khỏi S) − (đi vào S) = tổng sức chứa S → T.
          </p>
          <p>Hai điều trên cho: lát cắt S tìm được là nhỏ nhất và luồng là lớn nhất.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Dinic O(n² · m), BFS cuối O(n + m), duyệt m tuyến để in: tổng O(n² · m). Bộ nhớ O(n + m).</p>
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
          <p>Phần Dinic giống hệt H16 (chỉ đổi sang cạnh có hướng: cạnh ngược bắt đầu bằng 0). Phần mới chỉ là hơn chục dòng cuối: BFS dư và lọc cạnh.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lấy các cạnh đầy làm lát cắt"
          why={<p>Có thể có cạnh đầy nằm hẳn bên trong S hoặc T; tổng sẽ lớn hơn luồng.</p>}
          wrong={'if (cap[2 * i] == 0) cut.push_back(i + 1);'}
          right={'if (inS[U[i]] && !inS[V[i]]) cut.push_back(i + 1);'}
        />
        <Mistake
          title="2. BFS trên đồ thị gốc thay vì đồ thị dư"
          why={<p>Phải đi theo cạnh còn sức chứa dư (kể cả cạnh ngược), không phải mọi tuyến.</p>}
          wrong={'for (int e : adj[u]) if (!(e & 1) && !inS[to[e]]) ...'}
          right={'for (int e : adj[u]) if (cap[e] > 0 && !inS[to[e]]) ...'}
        />
        <Mistake
          title="3. Tính cả cạnh T → S"
          why={<p>Với đồ thị có hướng, cạnh đi vào S không cần đóng.</p>}
          wrong={'if (inS[U[i]] != inS[V[i]]) ...'}
          right={'if (inS[U[i]] && !inS[V[i]]) ...'}
        />
        <Mistake
          title="4. Đọc lát cắt trước khi luồng xong"
          why={<p>Còn đường tăng thì BFS dư tới được n; "lát cắt" không tách được 1 khỏi n.</p>}
          wrong={'// BFS dư ngay sau pha đầu tiên'}
          right={'// chỉ BFS dư sau khi level[t] < 0'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Tốn ít nhất để tách / chặn / cô lập A khỏi B": lát cắt nhỏ nhất.</li>
            <li>Chọn mỗi phần tử thuộc một trong hai nhóm, có phạt khi hai phần tử liên quan khác nhóm: lát cắt (mỗi nhóm là một phía).</li>
            <li>Chọn tập con có lợi nhuận, mỗi việc cần một số công cụ (bài toán đóng tối đa): tổng lợi nhuận dương trừ lát cắt nhỏ nhất.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chặn bằng đỉnh',
              level: 'trung bình',
              statement: <p>Thay vì đóng tuyến, phong toả thành phố v tốn d[v] (không phong toả được 1 và n).</p>,
              hints: [<>Tách mỗi thành phố thành hai.</>],
              solution: <p>v_vào → v_ra sức chứa d[v], mỗi tuyến u → v thành u_ra → v_vào sức chứa vô hạn. Lát cắt nhỏ nhất.</p>,
            },
            {
              title: 'Dự án và máy móc',
              level: 'khó',
              statement: <p>Dự án i lãi p[i] nhưng cần một số máy; máy j giá q[j], mua một lần dùng chung. Chọn dự án để lãi nhiều nhất.</p>,
              hints: [<>Nguồn → dự án (p[i]), dự án → máy (∞), máy → đích (q[j]).</>],
              solution: <p>Đáp án = tổng p[i] − lát cắt nhỏ nhất. Dự án ở phía S là dự án được chọn.</p>,
            },
            {
              title: 'Phân ảnh',
              level: 'khó',
              statement: <p>Mỗi điểm ảnh gán nền hoặc vật, có chi phí cho mỗi lựa chọn, và phạt w khi hai điểm kề khác nhãn. Tổng chi phí nhỏ nhất?</p>,
              hints: [<>Phía S là "vật", phía T là "nền".</>],
              solution: <p>Nguồn → điểm (chi phí gán nền), điểm → đích (chi phí gán vật), hai điểm kề nối hai chiều sức chứa w. Lát cắt nhỏ nhất.</p>,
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
