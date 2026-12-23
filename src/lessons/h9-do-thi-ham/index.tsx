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
        <Problem name="Cổng trời" file={meta.problemFile}>
          <p>
            Quần đảo có n đảo, mỗi đảo i có đúng một cổng dịch chuyển đưa tới đảo f(i) (có thể là chính nó). Một du khách xuất phát ở đảo s và liên tục đi qua cổng của đảo đang đứng. Với mỗi s = 1..n,
            hãy cho biết du khách ghé được bao nhiêu đảo khác nhau (kể cả s).
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>; 1 ≤ f(i) ≤ n.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Đồ thị mà mỗi đỉnh có đúng một cạnh ra gọi là <b>đồ thị hàm</b>. Đi mãi từ s, vì chỉ có n đảo nên sớm muộn sẽ lặp lại: đường đi gồm một <b>đuôi</b> rồi tới một <b>chu trình</b>. Đáp án là độ
            dài đuôi + độ dài chu trình.
          </p>
          <ul>
            <li>Đỉnh nằm trên chu trình độ dài L: đáp án L.</li>
            <li>Đỉnh ở đuôi: đáp án = đáp án của f(x) + 1.</li>
          </ul>
          <p>
            Làm cho mọi đỉnh trong O(n): đi từ một đỉnh chưa xử lý, ghi lại đường. Gặp đỉnh <b>đang trên đường</b> là thấy chu trình mới; gặp đỉnh <b>đã xử lý</b> thì dừng. Sau đó gán đáp án cho chu trình
            và lùi ngược phần đuôi.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['di', 'vong', 'gan-vong', 'lui']} cols={['x', 'đường', 'độ dài', 'ans[x]']} caption="Ví dụ 1: chu trình 2 → 3 → 4 → 2 và chu trình 7 ↔ 8" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Ba trạng thái 0 (chưa đi), 1 (đang trên đường), 2 (đã có đáp án). Khi dừng ở x: nếu state[x] = 1 thì đường đi chứa ... → x → ... → (về) x, tức x khép một chu trình, và chu trình này chưa
            từng được xử lý (các đỉnh của nó đều có state 1). Nếu state[x] = 2 thì ans[x] đã đúng. Phần đuôi còn lại xử lý từ gần x ra xa, nên khi tính ans[v] thì ans[f(v)] đã có.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi đỉnh vào đường đúng một lần và được gán đáp án đúng một lần: O(n) thời gian, O(n) bộ nhớ.</p>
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
          <p>Không cần đệ quy: đuôi có thể dài 10<sup>5</sup> đỉnh. Danh sách path vừa là ngăn xếp để lùi, vừa cho biết vị trí của đỉnh trên đường (idx) để cắt ra chu trình.</p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ dùng hai trạng thái"
          why={<p>Gặp đỉnh "đã thăm" mà không phân biệt đang trên đường hay đã xong, ta sẽ coi nhầm một đỉnh của lượt trước là chu trình mới.</p>}
          wrong={'if (visited[x]) { /* coi là chu trình */ }'}
          right={'if (state[x] == 1) { /* chu trình mới */ }\n// state[x] == 2: đã có đáp án'}
        />
        <Mistake
          title="2. Mô phỏng riêng từng đỉnh"
          why={<p>Mỗi đỉnh đi lại cả đuôi và chu trình: O(n²) với đuôi dài 10<sup>5</sup>.</p>}
          wrong={'for (s...) { set seen; while (!seen.count(x)) ... }'}
          right={'// dừng ngay khi gặp đỉnh đã xử lý, dùng lại ans của nó'}
        />
        <Mistake
          title="3. Quên đỉnh tự trỏ"
          why={<p>f(i) = i là chu trình độ dài 1; code đúng tự xử lý được, nhưng code đặt điều kiện "x != s" sẽ bỏ sót.</p>}
          wrong={'while (x != s && !state[x]) ...'}
          right={'while (state[x] == 0) ...'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Mỗi phần tử chỉ tới đúng một phần tử khác" (hoán vị, hàm next, cổng dịch chuyển): đồ thị hàm.</li>
            <li>Hỏi vị trí sau k bước với k rất lớn: nhảy nhị phân, hoặc tách đuôi rồi lấy k theo modulo độ dài chu trình.</li>
            <li>Hoán vị là trường hợp đặc biệt: chỉ có chu trình, không có đuôi.</li>
            <li>Tìm chu trình với bộ nhớ O(1): thuật toán rùa và thỏ (Floyd).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Sau k bước',
              level: 'trung bình',
              statement: <p>q câu hỏi: từ đảo x đi đúng k bước (k ≤ 10<sup>9</sup>) thì tới đâu.</p>,
              hints: [<>up[j][x] = đảo sau 2^j bước.</>],
              solution: <p>Lập 30 hàng up, tách k theo bit. O((n + q) log k).</p>,
            },
            {
              title: 'Gặp nhau',
              level: 'khó',
              statement: <p>Hai du khách xuất phát ở a và b. Có đảo nào cả hai cùng ghé không? Nếu có, tổng số bước ít nhất để cùng đứng ở một đảo.</p>,
              hints: [<>Hai đỉnh phải cùng thành phần; nếu gặp nhau trước khi vào chu trình thì là LCA trên cây ngược.</>],
              solution: <p>Đảo cạnh, xây rừng cây treo vào chu trình; xét LCA trên cây, hoặc khoảng cách vòng trên chu trình nếu ở hai cây khác nhau.</p>,
            },
            {
              title: 'Sắp hoán vị',
              level: 'dễ',
              statement: <p>Cho hoán vị p, đổi chỗ ít nhất bao nhiêu cặp phần tử để được dãy tăng?</p>,
              hints: [<>Xem i → p[i] là đồ thị hàm.</>],
              solution: <p>n − số chu trình: mỗi chu trình độ dài L cần L − 1 lần đổi.</p>,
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
