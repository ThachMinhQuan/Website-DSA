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
        <Problem name="Cáp quang từ trạm 1" file={meta.problemFile}>
          <p>
            Trạm phát cáp quang đặt ở làng 1. Có m phương án nối cáp "u v w" giữa hai làng với chi phí w. Chọn các phương án để mọi làng nhận được tín hiệu (qua làng trung gian được) với tổng chi phí nhỏ
            nhất.
          </p>
          <p>
            Nếu không thể, in −1. Ngược lại dòng 1 in tổng chi phí, dòng 2 in n − 1 số: với mỗi làng 2..n, làng ngay trước nó trên đường cáp đi từ trạm 1 (cha trong cây). Có nhiều cách tối ưu thì in cách nào
            cũng được.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>, 0 ≤ m ≤ 10<sup>5</sup>, 1 ≤ w ≤ 10<sup>9</sup>; u ≠ v, không có hai phương án cho cùng một cặp làng. Khi n = 1 chỉ in dòng 1.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Vẫn là cây khung nhỏ nhất, nhưng lần này cây <b>mọc dần từ một gốc</b>, rất hợp khi cần biết cha của từng đỉnh. <b>Prim</b>: ở mỗi bước, trong mọi cạnh nối một đỉnh trong cây với một đỉnh ngoài
            cây, lấy cạnh rẻ nhất và kéo đỉnh ngoài vào.
          </p>
          <p>
            Để tìm cạnh rẻ nhất nhanh, mỗi đỉnh v ngoài cây giữ best[v] = chi phí cạnh rẻ nhất từ v vào cây và cha[v] = đầu kia của cạnh đó. Khi một đỉnh u vừa vào cây, chỉ các láng giềng của u có thể có
            best tốt hơn. Cách cài đặt giống hệt Dijkstra: heap các cặp (best, đỉnh), chỉ khác ở chỗ dùng <b>w</b> chứ không dùng <b>dist[u] + w</b>.
          </p>
          <p>
            Với đồ thị dày (m gần n²), bỏ heap: mỗi bước quét cả mảng best tìm đỉnh nhỏ nhất ngoài cây, O(n²) tổng cộng, nhanh hơn O(m log m).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 7\n1 2 9\n1 3 8\n1 4 7\n1 5 1\n5 2 2\n5 3 6\n2 3 1'} anchors={['them', 'cap-nhat', 'bo-qua']} cols={['d', 'u', 'v', 'w', 'best[v]', 'tổng']} caption="Bộ “Hình sao”: ứng viên của 2 và 3 bị thay nhiều lần" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi S là tập đỉnh đang trong cây. Cặp nhỏ nhất (còn hiệu lực) lấy ra khỏi heap ứng với cạnh rẻ nhất có một đầu trong S và một đầu ngoài S, vì mỗi đỉnh ngoài có best đúng bằng cạnh rẻ nhất của nó
            vào S. Theo <b>tính chất lát cắt</b> (bài Kruskal), cạnh đó thuộc một cây khung nhỏ nhất chứa các cạnh đã chọn. Lặp lại tới khi S là cả đồ thị.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi lần cập nhật best đẩy một cặp: tối đa 2m cặp, mỗi thao tác heap O(log m). Tổng O(m log m). Bản mảng cho đồ thị dày: O(n²).</p>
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
            Phải kiểm tra <code>!inTree[v]</code> trước khi cập nhật. Nếu không, đỉnh đã trong cây có thể bị đổi cha sang một cạnh rẻ hơn tới sau, làm hỏng mảng cha (dù tổng vẫn đúng).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Dùng best[u] + w như Dijkstra"
          why={<p>Được cây đường đi ngắn nhất từ 1, không phải cây khung nhỏ nhất. Hai cây này thường khác nhau.</p>}
          wrong={'if (best[u] + w < best[v]) best[v] = best[u] + w;'}
          right={'if (!inTree[v] && w < best[v]) best[v] = w;'}
        />
        <Mistake
          title="2. Không bỏ qua bản cũ trong heap"
          why={<p>Một đỉnh được cộng chi phí hai lần, tổng sai.</p>}
          wrong={'auto [d, u] = pq.top(); pq.pop();\ninTree[u] = 1; total += d;'}
          right={'auto [d, u] = pq.top(); pq.pop();\nif (inTree[u]) continue;\ninTree[u] = 1; total += d;'}
        />
        <Mistake
          title="3. Quên đếm số đỉnh vào cây"
          why={<p>Đồ thị không liên thông vẫn in tổng của một phần, đáng lẽ phải in −1.</p>}
          wrong={'cout << total;'}
          right={'if (cnt < n) cout << -1;\nelse cout << total;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cây khung nhỏ nhất mà cần cây có gốc (cha của từng đỉnh), hoặc cây mọc từ một trạm.</li>
            <li>Đồ thị đầy đủ cho bằng toạ độ điểm (khoảng cách tính được): Prim O(n²) không cần dựng danh sách cạnh.</li>
            <li>Cùng khung với Dijkstra: nhớ chỉ thay biểu thức so sánh.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nối các điểm trên mặt phẳng',
              level: 'trung bình',
              statement: <p>n ≤ 3000 điểm, chi phí nối hai điểm là khoảng cách Manhattan. Tổng chi phí nhỏ nhất để nối tất cả?</p>,
              hints: [<>Đồ thị đầy đủ: không lưu cạnh, tính chi phí khi cần.</>],
              solution: <p>Prim O(n²) với mảng best, mỗi bước quét n điểm. Khoảng 9·10⁶ phép tính.</p>,
            },
            {
              title: 'Giếng hoặc ống dẫn',
              level: 'trung bình',
              statement: <p>Mỗi làng hoặc tự đào giếng (chi phí c[i]), hoặc nối ống tới làng có nước. Chi phí nhỏ nhất để làng nào cũng có nước?</p>,
              hints: [<>Thêm đỉnh ảo 0 là "mạch nước", cạnh 0 – i chi phí c[i].</>],
              solution: <p>Cây khung nhỏ nhất trên n + 1 đỉnh, chạy Prim từ đỉnh 0.</p>,
            },
            {
              title: 'Cạnh lớn nhất nhỏ nhất',
              level: 'dễ',
              statement: <p>Chọn cây khung sao cho cạnh đắt nhất trong cây rẻ nhất có thể.</p>,
              hints: [<>Cây khung nhỏ nhất cũng là cây khung có cạnh lớn nhất nhỏ nhất.</>],
              solution: <p>Chạy Prim, ghi nhận max của các cạnh được chọn.</p>,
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
