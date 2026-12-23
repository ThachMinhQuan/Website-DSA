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
        <Problem name="Ghép việc" file={meta.problemFile}>
          <p>
            Có n bạn tình nguyện và k việc. Mỗi bạn chỉ làm được một số việc; mỗi bạn nhận tối đa một việc và mỗi việc giao cho tối đa một bạn. Hãy giao được nhiều việc nhất.
          </p>
          <p>Dòng đầu in số cặp lớn nhất. Dòng hai in n số: việc giao cho bạn 1, 2, …, n (0 nếu bạn không nhận việc). Nhiều cách thì in cách nào cũng được.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, k ≤ 1000; 0 ≤ m ≤ 5000 cặp (bạn, việc) khác nhau.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Giao tham lam (mỗi bạn lấy việc đầu tiên còn trống) có thể kẹt: ở ví dụ 1, bạn 1 lấy việc 1 thì bạn 2 hết việc. Cách sửa: cho phép <b>đòi lại</b>. Bạn 2 muốn việc 1, bạn 1 đang giữ thì bạn 1 đi
            tìm việc khác (việc 2). Được thì cả hai cùng có việc.
          </p>
          <ul>
            <li>Lần lượt từng bạn root. DFS từ root: thử từng việc v chưa xét trong lượt này.</li>
            <li>v trống: nhận. v có người w: đệ quy bắt w tìm việc khác; w tìm được thì root lấy v.</li>
            <li>
              Dãy root → v → w → v' → … → việc trống gọi là <b>đường tăng luân phiên</b>. Đảo đường đó, số cặp tăng 1.
            </li>
          </ul>
          <p>Định lý Berge: cặp ghép là lớn nhất khi và chỉ khi không còn đường tăng. Kuhn thử tìm đường tăng cho từng bạn đúng một lần.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['thu', 'tu-do', 'doi', 'that-bai', 'dao']} cols={['root', 'u', 'v', 'người giữ', 'số cặp']} caption="Ví dụ 1: bốn bạn, bốn việc" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Đảo một đường tăng luôn cho cặp ghép hợp lệ lớn hơn 1. Ngược lại, nếu ghép M chưa lớn nhất, so với ghép lớn nhất M* thì phần khác nhau gồm các đường và chu trình xen kẽ; vì M* nhiều cạnh hơn nên có
            ít nhất một đường bắt đầu và kết thúc bằng cạnh của M*, chính là một đường tăng cho M.
          </p>
          <p>
            Còn phải chắc bỏ qua bạn đã thất bại là an toàn: nếu lượt của u không tìm được đường tăng thì sau các lần đảo về sau cũng không có (tập việc với tới được từ u chỉ toàn việc đã có người, và các lần
            đảo không mở thêm lối ra). Nên mỗi bạn chỉ cần một lượt.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>n lượt, mỗi lượt mỗi việc được xét tối đa một lần, nên một lượt duyệt O(m) cạnh: tổng O(n · m). Bộ nhớ O(n + k + m).</p>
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
            Bản đệ quy rất ngắn: <code>bool tryKuhn(u)</code> duyệt v, đánh dấu, rồi <code>if (!mr[v] || tryKuhn(mr[v])) {'{'} mr[v] = u; return true; {'}'}</code>. Ở đây viết bằng ngăn xếp để chuỗi đòi việc
            dài không làm tràn ngăn xếp gọi hàm; dấu <code>seen[v] = root</code> đỡ phải xoá mảng mỗi lượt.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Không đánh dấu việc đã xét"
          why={<p>Hai bạn cứ đòi qua đòi lại cùng một việc: lặp vô hạn hoặc chạy mũ.</p>}
          wrong={'for (int v : adj[u])\n    if (!mr[v] || tryKuhn(mr[v])) ...'}
          right={'for (int v : adj[u]) {\n    if (seen[v] == root) continue;\n    seen[v] = root;\n    if (!mr[v] || tryKuhn(mr[v])) ...\n}'}
        />
        <Mistake
          title="2. Quên xoá dấu giữa các lượt"
          why={<p>Dùng mảng bool mà không xoá: lượt sau coi mọi việc là đã xét và bỏ lỡ đường tăng.</p>}
          wrong={'vector<bool> used(k + 1);  // dùng chung mọi lượt'}
          right={'seen[v] = root;  // so sánh với root: lượt mới tự khác'}
        />
        <Mistake
          title="3. Giành việc thay vì đòi"
          why={<p>Gán thẳng v cho u làm w mất việc: số cặp không tăng mà còn có thể giảm về sau.</p>}
          wrong={'if (mr[v]) { ml[mr[v]] = 0; mr[v] = u; }'}
          right={'if (!mr[v] || tryKuhn(mr[v])) { mr[v] = u; return true; }'}
        />
        <Mistake
          title="4. Chỉ cập nhật một phía"
          why={<p>Đảo đường phải sửa cả ml (bạn → việc) lẫn mr (việc → bạn) của mọi đỉnh trên đường.</p>}
          wrong={'mr[cur] = w;'}
          right={'ml[w] = cur;\nmr[cur] = w;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Hai nhóm đối tượng, mỗi đối tượng dùng tối đa một lần, cạnh "hợp nhau": ghép cặp hai phía.</li>
            <li>Lưới, bàn cờ (tô hai màu ô xen kẽ): đặt domino, đặt quân không tấn công nhau đều quy về ghép cặp.</li>
            <li>n, m vài nghìn thì Kuhn đủ; lớn hơn dùng Hopcroft-Karp (H14) hoặc luồng (H15–H16).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Domino',
              level: 'trung bình',
              statement: <p>Lưới có ô trống và ô cấm. Đặt nhiều domino 1×2 nhất vào các ô trống, không chồng nhau.</p>,
              hints: [<>Tô ô (i + j) chẵn/lẻ: mỗi domino phủ một ô mỗi màu.</>],
              solution: <p>Ô chẵn bên trái, ô lẻ bên phải, cạnh giữa hai ô kề nhau. Đáp án là cặp ghép lớn nhất.</p>,
            },
            {
              title: 'Ưu tiên thứ tự',
              level: 'dễ',
              statement: <p>Kết quả số cặp có phụ thuộc thứ tự xét các bạn không?</p>,
              hints: [<>Nghĩ về định lý Berge.</>],
              solution: <p>Không: thứ tự nào cũng ra số cặp lớn nhất, chỉ cách ghép cụ thể có thể khác.</p>,
            },
            {
              title: 'Xe và hàng',
              level: 'khó',
              statement: <p>Bàn cờ có ô cấm. Đặt nhiều quân xe nhất sao cho không hai xe nào cùng hàng hay cùng cột.</p>,
              hints: [<>Một quân xe dùng một hàng và một cột.</>],
              solution: <p>Hàng bên trái, cột bên phải, cạnh (i, j) khi ô (i, j) không cấm. Ghép cặp lớn nhất.</p>,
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
