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
        <Problem name="Tuần tra" file={meta.problemFile}>
          <p>
            n trạm gác nối bởi n − 1 lối đi thành một cây. Trạm v có mức nguy hiểm a<sub>v</sub>. Xử lý q yêu cầu:
          </p>
          <ul>
            <li>
              <code>1 u x</code>: mức nguy hiểm của trạm u đổi thành x;
            </li>
            <li>
              <code>2 u v</code>: in mức nguy hiểm lớn nhất trong các trạm trên đường đi từ u tới v (kể cả hai đầu).
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 5·10<sup>4</sup>; |a<sub>v</sub>|, |x| ≤ 10<sup>9</sup>; có ít nhất một yêu cầu loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nếu cây là một đường thẳng, bài toán là max trên đoạn có cập nhật: cây phân đoạn. HLD cắt cây thành các <b>đường thẳng</b> (chuỗi) sao cho đường đi nào cũng chỉ qua ít chuỗi.
          </p>
          <ol>
            <li>
              Mỗi đỉnh chọn <b>con nặng</b> là con có cây con lớn nhất. Cạnh tới con nặng là <b>cạnh nặng</b>; các cạnh nặng nối thành <b>chuỗi</b>.
            </li>
            <li>Đánh số pos sao cho mỗi chuỗi chiếm một đoạn liên tiếp, dựng cây phân đoạn trên mảng theo pos.</li>
            <li>
              Hỏi đường u–v: chừng nào u, v còn khác chuỗi, lấy đỉnh có <b>đầu chuỗi sâu hơn</b>, hỏi max đoạn từ đầu chuỗi tới nó, rồi nhảy lên cha của đầu chuỗi. Khi cùng chuỗi, hỏi đoạn giữa hai đỉnh.
            </li>
          </ol>
          <p>Mỗi lần đi lên qua cạnh nhẹ thì cỡ cây con ít nhất gấp đôi, nên chỉ qua O(log n) chuỗi.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['chuoi']} cols={['u', 'head', 'pos']} caption="Ví dụ 1: đánh số pos theo chuỗi" />
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['sua', 'doan', 'cuoi', 'in']} cols={['u', 'v', 'res', 'kết quả']} caption="Ví dụ 1: trả lời các yêu cầu" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đúng:</b> nếu head[u] ≠ head[v] và đầu chuỗi của u sâu hơn (hoặc bằng) đầu chuỗi của v, thì LCA không nằm trên đoạn head[u]..u (nếu có, v phải nằm trong cây con của head[u], kéo theo
            đầu chuỗi của v sâu hơn hoặc cùng chuỗi). Vậy cả đoạn head[u]..u nằm trên đường u–v, lấy xong thì đi lên cha của head[u] vẫn đúng đường.
          </p>
          <p>
            <b>Nhanh:</b> cạnh nhẹ (p, v) có sz[v] ≤ sz[p]/2. Đi lên qua cạnh nhẹ thì cỡ cây con gấp đôi, nên từ một đỉnh lên gốc qua ≤ log₂ n cạnh nhẹ, tức ≤ log₂ n + 1 chuỗi.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Dựng O(n). Cập nhật O(log n). Câu hỏi O(log n) đoạn × O(log n) mỗi đoạn = O(log² n). Bộ nhớ O(n).</p>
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
            Cả bài không có đệ quy: cỡ cây con tính bằng thứ tự BFS ngược, chuỗi được đánh số bằng cách duyệt thứ tự BFS và đi theo con nặng. Cây phân đoạn viết kiểu từ dưới lên (lá ở n + i) cho gọn và
            nhanh.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. So độ sâu của u, v thay vì của đầu chuỗi"
          why={<p>u sâu hơn nhưng đầu chuỗi của u có thể nông hơn: nhảy u lên cha của đầu chuỗi sẽ vượt qua LCA, lấy thừa đỉnh.</p>}
          wrong={'if (dep[u] < dep[v]) swap(u, v);'}
          right={'if (dep[head[u]] < dep[head[v]]) swap(u, v);'}
        />
        <Mistake
          title="2. Đoạn cuối đảo ngược"
          why={<p>Khi cùng chuỗi, đỉnh nông hơn có pos nhỏ hơn; hỏi [pos[v], pos[u]] với pos[v] &gt; pos[u] là đoạn rỗng.</p>}
          wrong={'res = max(res, query(pos[u], pos[v]));'}
          right={'if (dep[u] > dep[v]) swap(u, v);\nres = max(res, query(pos[u], pos[v]));'}
        />
        <Mistake
          title="3. Cập nhật ô v thay vì ô pos[v]"
          why={<p>Cây phân đoạn dựng trên mảng theo pos.</p>}
          wrong={'update(u, x);'}
          right={'update(pos[u], x);'}
        />
        <Mistake
          title="4. Giá trị trên cạnh mà vẫn lấy cả LCA"
          why={<p>Nếu đề gán giá trị cho cạnh (đặt ở đỉnh con), đoạn cuối phải bỏ chính LCA: hỏi [pos[u] + 1, pos[v]].</p>}
          wrong={'query(pos[u], pos[v]);  // giá trị cạnh'}
          right={'if (u != v) query(pos[u] + 1, pos[v]);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cập nhật và hỏi (max, tổng, gán) trên đường đi giữa hai đỉnh của cây: HLD + cây phân đoạn.</li>
            <li>Cả đường đi lẫn cây con: HLD vẫn dùng được, vì đánh pos theo DFS ưu tiên con nặng thì cây con cũng là một đoạn (kết hợp H1).</li>
            <li>Chỉ hỏi, không cập nhật: nhảy nhị phân (H2) thường đủ và dễ viết hơn.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Tổng trên đường đi',
              level: 'trung bình',
              statement: <p>Cùng bài nhưng hỏi tổng thay vì max.</p>,
              hints: [<>Chỉ đổi phép gộp của cây phân đoạn (hoặc dùng Fenwick).</>],
              solution: <p>Thay max bằng cộng, giá trị đầu là 0; dùng long long.</p>,
            },
            {
              title: 'Tô đường',
              level: 'khó',
              statement: <p>Lệnh "tô màu c cho mọi đỉnh trên đường u–v", hỏi màu của một đỉnh.</p>,
              hints: [<>Gán đoạn trên cây phân đoạn có lười.</>],
              solution: <p>HLD tách đường thành O(log n) đoạn, mỗi đoạn gán lười (F16). Hỏi điểm ở pos[v].</p>,
            },
            {
              title: 'Cạnh nặng nhất',
              level: 'khó',
              statement: <p>Mỗi cạnh có trọng số, cập nhật trọng số cạnh, hỏi cạnh nặng nhất trên đường u–v.</p>,
              hints: [<>Đặt trọng số cạnh (p, v) vào đỉnh con v.</>],
              solution: <p>Như bài chính nhưng đoạn cuối bỏ đỉnh nông hơn (LCA): hỏi [pos[u] + 1, pos[v]].</p>,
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
