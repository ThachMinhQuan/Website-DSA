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
        <Problem name="Cây thăng bằng" file={meta.problemFile}>
          <p>Bắt đầu với cây AVL rỗng. Thực hiện q thao tác:</p>
          <ul>
            <li>
              <code>1 x</code>: thêm khoá x (bỏ qua nếu đã có), rồi cân bằng lại theo quy tắc AVL;
            </li>
            <li>
              <code>2 x</code>: in độ sâu của x (gốc có độ sâu 0), hoặc -1 nếu không có.
            </li>
          </ul>
          <p>
            Quy tắc cân bằng: đi từ nút mới ngược lên gốc; nút đầu tiên có hai cây con cao chênh nhau 2 được xoay. Nếu con cao hơn lại có cây con <i>phía trong</i> cao hơn cây con phía ngoài thì xoay con
            đó trước (xoay kép). Cuối cùng in chiều cao cây (số nút trên đường dài nhất từ gốc, cây rỗng cao 0) và thứ tự trước (hoặc EMPTY).
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 5·10<sup>4</sup>, 1 ≤ x ≤ 10<sup>9</sup>. Khoá có thể được thêm theo thứ tự tăng dần.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Ở bài F8, thêm 1, 2, 3, ... biến cây thành một dây và mỗi thao tác tốn O(n). AVL đặt thêm một luật: <b>ở mọi nút, hai cây con cao chênh nhau không quá 1</b>. Hiệu hai chiều cao gọi là{' '}
            <i>hệ số cân bằng</i>, chỉ được là −1, 0 hoặc +1.
          </p>
          <p>
            Thêm một lá chỉ làm cao thêm các nút trên đường vừa đi, nên chỉ cần đi ngược đường đó, cập nhật chiều cao. Gặp nút lệch ±2 thì <b>xoay</b>: kéo con cao lên làm cha, nút lệch xuống làm con.
            Giống chiếc cân đòn bị nghiêng: dời điểm treo sang phía nặng.
          </p>
          <p>
            Lệch <i>thẳng</i> (trái của trái, phải của phải) cần một lần xoay. Lệch <i>gấp khúc</i> (phải của trái, trái của phải) thì xoay một lần chỉ đổi gấp khúc sang phía kia; phải xoay ở con trước
            cho thẳng, rồi xoay ở nút lệch.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'7\n1 1\n1 2\n1 3\n2 1\n1 5\n1 4\n2 5'} anchors={['gan', 'xoay-kep', 'xoay-don', 'do-sau']} cols={['x', 'gốc mới', 'd']} caption="Ví dụ 1: thêm 3 cần xoay đơn, thêm 4 cần xoay kép" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Xoay giữ tính chất BST.</b> Xoay phải tại u có con trái v: các nhóm A (trái của v) &lt; v &lt; B (phải của v) &lt; u &lt; C (phải của u). Sau xoay v làm gốc, A bên trái, u bên phải với B
            và C. Từ trái sang phải vẫn là A, v, B, u, C.
          </p>
          <p>
            <b>Xoay sửa được độ lệch.</b> Lệch thẳng: gọi chiều cao C là h, thì v cao h + 2, A cao h + 1, B cao h. Sau xoay u có hai con cao h nên u cao h + 1, ngang A: v cân bằng và cao h + 2, đúng như
            trước khi thêm. Lệch gấp khúc thì B cao h + 1; xoay ở v trước đưa về trường hợp thẳng.
          </p>
          <p>
            <b>Chiều cao O(log n).</b> Gọi N(h) là số nút ít nhất của AVL cao h: N(h) = N(h−1) + N(h−2) + 1, tăng như Fibonacci, nên h ≤ khoảng 1,44·log<sub>2</sub> n.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi thao tác đi xuống rồi đi ngược lên một đường dài O(log q), mỗi nút O(1) việc: tổng O(q log q). Bộ nhớ O(q).</p>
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
            Viết một hàm <code>rotate(u, d)</code> dùng cho cả hai chiều nhờ <code>ch[u][d]</code> và <code>ch[u][!d]</code>; khỏi phải viết xoay trái và xoay phải riêng. Hàm trả về gốc mới, và vòng đi
            ngược lên gắn gốc đó vào cha ở bước kế tiếp.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Cập nhật chiều cao sai thứ tự sau khi xoay"
          why={<p>v trở thành cha của u, nên chiều cao của v phụ thuộc u. Tính v trước thì dùng chiều cao cũ của u.</p>}
          wrong={'pull(v), pull(u);'}
          right={'pull(u), pull(v);  // con trước, cha sau'}
        />
        <Mistake
          title="2. Chỉ xoay đơn cho mọi trường hợp"
          why={<p>Với lệch gấp khúc (10, 30, 20), xoay đơn ở 10 cho 30 làm gốc với 10 bên trái và 20 thành con phải của 10: vẫn lệch, chỉ đổi chiều.</p>}
          wrong={'if (abs(bf) == 2) return rotate(u, d);'}
          right={'if (ht[ch[v][!d]] > ht[ch[v][d]])\n    ch[u][d] = rotate(v, !d);\nreturn rotate(u, d);'}
        />
        <Mistake
          title="3. Quên gắn gốc mới của cây con vào cha"
          why={<p>Sau khi xoay, gốc cây con đổi. Cha vẫn trỏ vào nút cũ (giờ đã xuống dưới) thì cây mất một phần.</p>}
          wrong={'balance(p);'}
          right={'ch[path[i - 1]][x > key[path[i - 1]]] = balance(p);\n// hoặc: u = balance(p), rồi gắn u ở vòng sau'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tập hợp động, đề có thể cố tình đưa dữ liệu đã sắp: cây tìm kiếm thường sẽ suy biến.</li>
            <li>
              Trong thi đấu, <code>set</code>/<code>map</code> (F10) đã là cây cân bằng (đỏ đen). Tự cài AVL hay Treap (F23) khi cần thêm thông tin vào nút: cỡ cây con để tìm khoá thứ k, tổng cây con,
              ...
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm số khoá nhỏ hơn x',
              level: 'trung bình',
              statement: <p>Thêm thao tác 3 x: in số khoá trong cây nhỏ hơn x.</p>,
              hints: [<>Lưu thêm cỡ cây con sz[u], cập nhật trong pull. Phép xoay chỉ cần pull lại hai nút.</>],
              solution: <p>Đi xuống như tìm x; mỗi lần sang phải tại u thì cộng sz[trái của u] + 1. O(log n).</p>,
            },
            {
              title: 'Chiều cao lớn nhất',
              level: 'dễ',
              statement: <p>Với n cho trước, AVL n nút cao nhất là bao nhiêu?</p>,
              hints: [<>Tính N(h) = N(h−1) + N(h−2) + 1 với N(0) = 0, N(1) = 1.</>],
              solution: <p>Đáp án là h lớn nhất có N(h) ≤ n.</p>,
            },
            {
              title: 'Xoá trong AVL',
              level: 'khó',
              statement: <p>Thêm thao tác xoá khoá, giữ cây là AVL.</p>,
              hints: [<>Xoá như F8, rồi đi ngược từ cha của nút bị bỏ lên gốc và gọi balance ở mọi nút.</>],
              solution: <p>Khác với thêm, xoá có thể cần xoay ở nhiều tầng, nhưng vẫn O(log n) vì mỗi tầng O(1).</p>,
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
