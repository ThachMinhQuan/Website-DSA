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
            Có n hòn đảo đánh số 1..n, ban đầu chưa có cây cầu nào nên mỗi đảo là một nhóm riêng. Hai đảo cùng nhóm nếu đi được từ đảo này sang đảo kia qua các cây cầu. Có q thao tác:
          </p>
          <ul>
            <li>
              <code>1 u v</code>: xây cầu nối đảo u và đảo v;
            </li>
            <li>
              <code>2 u v</code>: in YES nếu u và v cùng nhóm, ngược lại in NO.
            </li>
          </ul>
          <p>Cuối cùng in số nhóm và số đảo của nhóm đông nhất.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 2·10<sup>5</sup>; u có thể bằng v.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Mỗi nhóm cử một <b>đại diện</b>. Hỏi hai đảo có cùng nhóm là hỏi hai đại diện có trùng nhau. Nối hai nhóm là cho đại diện của nhóm này "nhận" đại diện nhóm kia làm cấp trên.
          </p>
          <p>
            Lưu mỗi nhóm thành một cây, mỗi đảo nhớ <code>par[u]</code> là cấp trên trực tiếp; gốc tự trỏ vào mình và là đại diện. <code>find(u)</code> đi theo par lên tới gốc.{' '}
            <code>unite</code> chỉ cần đổi par của một gốc: O(1).
          </p>
          <p>Cây có thể bị cao (thử chế độ ngây thơ với bộ "Nối dây"). Hai cải tiến giữ cây thấp:</p>
          <ul>
            <li>
              <b>Nối theo cỡ</b>: treo cây nhỏ dưới cây lớn.
            </li>
            <li>
              <b>Nén đường</b>: sau khi tìm được gốc, cho mọi nút trên đường đi trỏ thẳng vào gốc.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 7\n2 1 2\n1 1 2\n1 3 4\n2 2 1\n1 2 4\n2 1 3\n2 5 1'} anchors={['noi', 'hoi']} cols={['a', 'b', 'cỡ']} caption="Ví dụ 1: mỗi lần nối và mỗi câu hỏi, a và b là hai gốc" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến: hai đảo cùng nhóm khi và chỉ khi cùng gốc. Ban đầu đúng (mỗi đảo là gốc của chính nó). Nối u, v với hai gốc a ≠ b: sau khi par[b] = a, mọi nút cây b có gốc a, đúng bằng việc hai
            nhóm hợp lại. Nén đường chỉ đổi cha của một nút sang tổ tiên của nó trong cùng cây, nên gốc của mọi nút không đổi.
          </p>
          <p>
            Số nhóm giảm đúng 1 khi nối hai gốc khác nhau; nối hai đảo đã cùng nhóm thì không đổi gì.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Chỉ nối theo cỡ: cây cao ≤ log<sub>2</sub> n, mỗi find O(log n). Thêm nén đường: tổng q thao tác là O(q·α(n)), α là hàm Ackermann ngược, không quá 4 với mọi n thực tế. Bộ nhớ O(n).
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
          maxHeight="34rem"
        />
        <Callout>
          <p>
            find viết bằng vòng lặp (đi lên, rồi đi lại lần hai để nén) để không bị tràn ngăn xếp khi cây còn sâu. Bản đệ quy ngắn{' '}
            <code>return par[u] == u ? u : par[u] = find(par[u]);</code> vẫn an toàn khi đã nối theo cỡ, vì cây không cao quá log n.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Nối hai đảo thay vì hai gốc"
          why={<p>par[u] = v chỉ đổi cha của u: các đảo khác trong nhóm của u vẫn ở cây cũ, và cây cũ có thể mất liên kết.</p>}
          wrong={'par[u] = v;'}
          right={'int a = find(u), b = find(v);\nif (a != b) par[b] = a;'}
        />
        <Mistake
          title="2. So par thay vì so gốc"
          why={<p>Hai đảo cùng nhóm có thể có cha trực tiếp khác nhau.</p>}
          wrong={'if (par[u] == par[v]) cout << "YES";'}
          right={'if (find(u) == find(v)) cout << "YES";'}
        />
        <Mistake
          title="3. Giảm số nhóm cả khi đã cùng nhóm"
          why={<p>Xây cầu giữa hai đảo đã liên thông không gộp nhóm nào; đếm trừ đi là sai.</p>}
          wrong={'par[b] = a;\ngroups--;'}
          right={'if (a == b) continue;\npar[b] = a;\ngroups--;'}
        />
        <Mistake
          title="4. Cộng cỡ vào nhầm gốc"
          why={<p>Sau khi đổi chỗ a, b để a là cây lớn, cỡ mới phải cộng vào a; sz[b] không còn dùng.</p>}
          wrong={'par[b] = a;\nsz[b] += sz[a];'}
          right={'par[b] = a;\nsz[a] += sz[b];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Chỉ có thêm liên kết (không xoá), hỏi hai phần tử có cùng nhóm, đếm số nhóm, cỡ nhóm.</li>
            <li>Cây khung nhỏ nhất Kruskal: thêm cạnh theo trọng số tăng, bỏ cạnh nối hai đỉnh đã cùng nhóm.</li>
            <li>Bài có xoá cạnh: đảo ngược thời gian (thêm cạnh theo thứ tự ngược) để chỉ còn thêm.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Cầu thừa',
              level: 'dễ',
              statement: <p>Cho m cây cầu theo thứ tự xây. Đếm số cây cầu không làm giảm số nhóm.</p>,
              hints: [<>Cầu thừa khi hai đầu đã cùng gốc lúc xây.</>],
              solution: <p>Mỗi cầu: nếu find(u) == find(v) thì đếm, ngược lại nối. O(m·α(n)).</p>,
            },
            {
              title: 'Tổng tài nguyên nhóm',
              level: 'dễ',
              statement: <p>Mỗi đảo có lượng gỗ w[i]. Sau mỗi lần xây cầu, in tổng gỗ của nhóm vừa được gộp.</p>,
              hints: [<>Lưu tổng ở gốc như cỡ.</>],
              solution: <p>sum[a] += sum[b] khi treo b dưới a; in sum[a].</p>,
            },
            {
              title: 'Bão phá cầu',
              level: 'trung bình',
              statement: <p>Các cây cầu lần lượt bị phá theo thứ tự cho trước; sau mỗi lần in số nhóm.</p>,
              hints: [<>Xét ngược thời gian: bắt đầu từ trạng thái cuối, thêm cầu theo thứ tự ngược.</>],
              solution: <p>Ghi số nhóm sau mỗi lần thêm (theo thứ tự ngược) rồi in đảo lại. O(m·α(n)).</p>,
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
