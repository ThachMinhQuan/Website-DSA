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
        <Problem name="Mạng cáp" file={meta.problemFile}>
          <p>
            Mạng có n máy đánh số 1..n nối bởi m sợi cáp hai chiều. Một máy là <b>điểm yếu</b> nếu khi nó hỏng, số nhóm máy còn liên lạc được với nhau tăng lên. Một sợi cáp là <b>cáp yếu</b> nếu khi nó đứt,
            số nhóm tăng lên.
          </p>
          <p>
            Dòng 1 in số điểm yếu c rồi c máy đó theo thứ tự tăng (cùng một dòng). Dòng 2 in số cáp yếu b. b dòng sau, mỗi dòng một cáp yếu "u v" với u &lt; v, sắp theo u tăng rồi v tăng.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>, 0 ≤ m ≤ 10<sup>5</sup>; không có cáp nối một máy với chính nó, không có hai cáp nối cùng một cặp máy. Mạng có thể không liên thông.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử bỏ từng đỉnh/cạnh rồi đếm thành phần mất O(n · (n + m)). Ta làm một lần DFS. Trong đồ thị vô hướng, DFS chỉ tạo cạnh cây và cạnh ngược (nối tới tổ tiên). Với mỗi đỉnh lưu:
          </p>
          <ul>
            <li>
              <b>num[u]</b>: thứ tự thăm.
            </li>
            <li>
              <b>low[u]</b>: num nhỏ nhất mà cây con của u với tới được khi đi xuống trong cây rồi dùng <i>một</i> cạnh ngược.
            </li>
          </ul>
          <p>
            Xét con u của p. Nếu low[u] ≥ num[p] thì cây con u không có đường nào lên trên p trừ qua p: p là khớp (nếu p không phải gốc). Nếu low[u] &gt; num[p] thì còn không có đường tới chính p trừ cạnh p – u:
            cạnh đó là cầu.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'7 8\n1 2\n2 3\n3 1\n3 4\n4 5\n5 6\n6 4\n6 7'} anchors={['goc', 'cay', 'nguoc', 'cap-nhat', 'cau', 'khop', 'goc-khop']} cols={['u', 'v', 'p', 'num[v]', 'low[u]', 'num[p]']} caption="Ví dụ 1: hai vòng nối qua cầu 3 – 4, thêm cầu 6 – 7" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Khớp (p không phải gốc):</b> bỏ p thì phần còn lại của cây chia thành phần "trên p" và các cây con của p. Cây con u nối lại được với phần trên chỉ bằng một cạnh ngược từ trong cây con u tới
            tổ tiên thật sự của p, tức num nhỏ hơn num[p]. Không có cạnh chéo trong DFS vô hướng, nên đó là đường duy nhất. Vậy p là khớp ⇔ có con u với low[u] ≥ num[p].
          </p>
          <p>
            <b>Gốc:</b> không có phần trên; các cây con của gốc không có cạnh nối nhau. Gốc là khớp ⇔ có ≥ 2 con.
          </p>
          <p>
            <b>Cầu:</b> cạnh ngược không bao giờ là cầu (nó nằm trên vòng). Cạnh cây p – u là cầu ⇔ không cạnh ngược nào từ cây con u tới p hoặc cao hơn ⇔ low[u] &gt; num[p].
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Một lần DFS: O(n + m). Sắp xếp danh sách cầu thêm O(b log b).</p>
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
            Bản khử đệ quy cập nhật low của cha <b>khi lấy con ra khỏi ngăn xếp</b>: lúc đó cha chính là phần tử ở đỉnh ngăn xếp. Danh sách kề lưu kèm chỉ số cạnh để bỏ qua đúng cạnh vừa đi xuống.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng low[v] thay cho num[v] ở cạnh ngược"
          why={<p>Với cầu thì vẫn đúng, nhưng với khớp thì sai: low[v] có thể đi qua một vòng khác nằm phía trên v, làm low[u] nhỏ hơn thật và bỏ sót khớp v.</p>}
          wrong={'low[u] = min(low[u], low[v]);   // v đã thăm'}
          right={'low[u] = min(low[u], num[v]);   // v đã thăm'}
        />
        <Mistake
          title="2. Áp điều kiện khớp cho cả gốc"
          why={<p>Với gốc thì low[u] ≥ num[gốc] luôn đúng, gốc lá nào cũng thành khớp.</p>}
          wrong={'if (low[u] >= num[p]) cut[p] = 1;'}
          right={'if (p != s && low[u] >= num[p]) cut[p] = 1;\n// sau DFS: if (child[s] >= 2) cut[s] = 1;'}
        />
        <Mistake
          title="3. Nhầm ≥ và > giữa khớp và cầu"
          why={<p>Cầu cần &gt; (không có cạnh ngược về chính p). Khớp cần ≥ (được phép về p, vì bỏ p thì cạnh đó cũng mất).</p>}
          wrong={'if (low[u] >= num[p]) bridges.push_back({p, u});'}
          right={'if (low[u] > num[p]) bridges.push_back({p, u});'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Hỏng một máy / đứt một đường thì có còn liên lạc không", "điểm xung yếu", "đường độc đạo".</li>
            <li>Đếm số cặp bị mất liên lạc khi bỏ một đỉnh: dùng kích thước cây con kèm điều kiện khớp.</li>
            <li>Thành phần song liên thông cạnh: xoá các cầu rồi đếm thành phần; co lại được một cây (cây cầu).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Thêm ít cáp nhất',
              level: 'khó',
              statement: <p>Mạng liên thông. Thêm ít nhất bao nhiêu cáp để không còn cáp yếu nào?</p>,
              hints: [<>Co mỗi thành phần không có cầu thành một đỉnh: được một cây. Đếm số lá L.</>],
              solution: <p>Đáp án ⌈L / 2⌉ (với cây có ≥ 2 đỉnh), nối các lá theo cặp.</p>,
            },
            {
              title: 'Mất liên lạc bao nhiêu cặp',
              level: 'trung bình',
              statement: <p>Với mỗi máy, nếu nó hỏng thì có bao nhiêu cặp máy còn lại mất liên lạc với nhau (đồ thị liên thông)?</p>,
              hints: [<>Khi DFS tính size cây con; mỗi con u với low[u] ≥ num[p] tạo một mảnh tách riêng.</>],
              solution: <p>Các mảnh tách: size[u] của các con thoả điều kiện, cộng phần còn lại n − 1 − tổng. Số cặp = (tổng các tích đôi một) tính bằng (S² − Σ size²) / 2.</p>,
            },
            {
              title: 'Đường một chiều',
              level: 'trung bình',
              statement: <p>Có thể định hướng mọi đường hai chiều sao cho từ đâu cũng đi tới mọi nơi?</p>,
              hints: [<>Được khi và chỉ khi liên thông và không có cầu (định lý Robbins).</>],
              solution: <p>Định hướng cạnh cây xuống, cạnh ngược lên theo DFS.</p>,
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
