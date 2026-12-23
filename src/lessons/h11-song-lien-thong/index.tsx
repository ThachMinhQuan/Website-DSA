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
        <Problem name="Cụm bền" file={meta.problemFile}>
          <p>
            Mạng có n máy và m dây nối hai chiều. Một <b>cụm bền</b> là một nhóm máy, càng lớn càng tốt, sao cho các máy trong nhóm nối được với nhau chỉ qua dây giữa chúng, và gỡ bỏ <b>bất kỳ một máy nào</b>{' '}
            trong nhóm thì các máy còn lại vẫn thông nhau. Hai máy nối bằng một dây (không thuộc nhóm nào lớn hơn) cũng là một cụm; máy không có dây là cụm một máy.
          </p>
          <p>
            In số cụm và số máy của cụm lớn nhất trên dòng đầu. Dòng hai in n số: số cụm chứa máy 1, 2, …, n. Máy thuộc từ 2 cụm trở lên là điểm yếu của mạng.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>; 0 ≤ m ≤ 10<sup>5</sup>; không có dây lặp hay dây nối máy với chính nó; mạng có thể không liên thông.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cụm bền chính là <b>thành phần song liên thông đỉnh</b> (khối). Ở G9 ta đã biết: chạy DFS, xong con u của p mà low[u] ≥ num[p] thì bỏ p đi cây con u rời ra. Nghĩa là cây con u (trừ những phần
            đã cắt trước đó) cùng với p tạo thành một khối.
          </p>
          <ul>
            <li>
              Giữ thêm ngăn xếp đỉnh <b>vs</b>: mỗi lần thăm đỉnh mới thì đẩy vào.
            </li>
            <li>
              Khi điều kiện đúng: lấy khỏi vs các đỉnh cho tới u, cộng thêm p, được một khối. Không lấy p ra, vì p còn thuộc khối phía trên.
            </li>
            <li>Các khối con sâu hơn đã được cắt trước (DFS xong con trước cha), nên những gì còn trên vs phía trên u đúng là phần còn lại của khối.</li>
          </ul>
          <p>
            Mỗi máy được đếm thêm 1 khi rơi vào một khối. Máy thuộc ≥ 2 khối là đỉnh khớp. Nối mỗi khớp với các khối chứa nó được <b>cây khối khớp</b>: cấu trúc cây giúp trả lời "đi từ a tới b bắt buộc qua
            những máy nào".
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['cay', 'nguoc', 'tach', 'khoi', 'in']} cols={['u', 'v', 'p', 'low[u]', 'số cụm']} caption="Ví dụ 2: hình vuông có đường chéo và một máy treo" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Xét lần đầu tiên điều kiện low[u] ≥ num[p] xảy ra. Mọi đỉnh trên vs từ u trở lên là cây con của u. Không có cạnh nào từ cây con này nhảy lên trên p, nên một khối chứa cả trong lẫn ngoài cây con
            phải đi qua p, gỡ p là đứt: khối không vượt ra ngoài cây con u cộng p. Ngược lại, trong cây con u không có chỗ nào khác thoả điều kiện (đây là lần đầu), nên mỗi đỉnh con w trong đó đều vòng được
            lên trên cha của nó: gỡ một đỉnh bất kỳ vẫn còn đường vòng. Vậy cây con u cộng p là một khối. Cắt khối này đi rồi lập luận lại với phần còn lại.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đỉnh vào và ra vs đúng một lần, mỗi cạnh được duyệt hai lần: O(n + m) thời gian và bộ nhớ.</p>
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
            Code giữ nguyên khung num/low không đệ quy của G9, chỉ thêm vs và đoạn cắt khối. Muốn lấy danh sách cạnh của từng khối thì đẩy <b>cạnh</b> vào ngăn xếp thay cho đỉnh.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lấy cả p ra khỏi vs"
          why={<p>p là đỉnh khớp còn thuộc khối phía trên; lấy ra rồi thì khối đó thiếu p.</p>}
          wrong={'while (true) { x = vs.back(); vs.pop_back(); ... if (x == p) break; }'}
          right={'while (true) { x = vs.back(); vs.pop_back(); ... if (x == u) break; }\ncnt[p]++;'}
        />
        <Mistake
          title="2. Dùng điều kiện cầu low[u] > num[p]"
          why={<p>Với dấu &gt; chỉ tách được ở cầu; hình vuông chung một đỉnh với tam giác sẽ bị gộp thành một khối.</p>}
          wrong={'if (low[u] > num[p]) ...'}
          right={'if (low[u] >= num[p]) ...'}
        />
        <Mistake
          title="3. Xét gốc như ở bài đỉnh khớp"
          why={<p>Ở G9 gốc cần ≥ 2 con mới là khớp. Ở đây mỗi con của gốc đều khép một khối; bỏ qua sẽ mất khối cuối.</p>}
          wrong={'if (p != s && low[u] >= num[p]) ...'}
          right={'if (low[u] >= num[p]) ...'}
        />
        <Mistake
          title="4. Quên máy không có dây"
          why={<p>DFS từ máy lẻ loi không có con nào nên không khép được khối; phải đếm riêng.</p>}
          wrong={'// chỉ đếm khối khi cắt'}
          right={'if (adj[s].empty()) { cnt[s]++; blocks++; continue; }'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Gỡ một máy/trạm bất kỳ vẫn thông", "những đỉnh bắt buộc phải đi qua giữa a và b": khối và cây khối khớp.</li>
            <li>Gỡ một <b>cạnh</b> thay vì một đỉnh: thành phần song liên thông cạnh (bỏ các cầu ở G9 rồi tìm thành phần liên thông).</li>
            <li>Đếm số thành phần sau khi xoá từng đỉnh: dựa vào số khối chứa đỉnh đó.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Xoá một máy',
              level: 'trung bình',
              statement: <p>Mạng liên thông. Với mỗi máy v, gỡ v thì mạng tách thành bao nhiêu phần?</p>,
              hints: [<>Liên hệ với số cụm chứa v.</>],
              solution: <p>Đáp án là cnt[v] (số khối chứa v); máy không phải khớp cho 1 phần.</p>,
            },
            {
              title: 'Khối cạnh',
              level: 'trung bình',
              statement: <p>Tìm các nhóm máy mà gỡ một dây bất kỳ vẫn thông.</p>,
              hints: [<>Tìm các cầu như G9.</>],
              solution: <p>Bỏ hết cầu, mỗi thành phần liên thông còn lại là một khối song liên thông cạnh.</p>,
            },
            {
              title: 'Trạm bắt buộc',
              level: 'khó',
              statement: <p>q truy vấn (a, b): có bao nhiêu máy (khác a, b) mà mọi đường từ a tới b đều đi qua?</p>,
              hints: [<>Dựng cây khối khớp, rồi dùng LCA (H2).</>],
              solution: <p>Đó là số đỉnh khớp trên đường giữa a và b trong cây khối khớp, tính bằng tổng tiền tố trên cây và LCA.</p>,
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
