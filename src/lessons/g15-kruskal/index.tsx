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
        <Problem name="Kéo điện" file={meta.problemFile}>
          <p>
            Huyện có n làng. Có m phương án kéo dây điện, phương án "u v w" nối hai làng u, v với chi phí w. Cần chọn một số phương án để mọi làng đều có điện (điện truyền qua các làng trung gian được), với
            tổng chi phí nhỏ nhất. In tổng chi phí đó, hoặc −1 nếu không thể nối mọi làng.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>, 0 ≤ m ≤ 2·10<sup>5</sup>, 1 ≤ w ≤ 10<sup>9</sup>; u ≠ v, không có hai phương án cho cùng một cặp làng.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Tập cạnh tốt nhất không có chu trình (bỏ một cạnh của vòng vẫn liên thông mà rẻ hơn), nên nó là một <b>cây khung</b>: n − 1 cạnh nối mọi đỉnh. Ta cần <b>cây khung nhỏ nhất</b>.
          </p>
          <p>
            <b>Kruskal</b> tham lam: xét cạnh từ rẻ tới đắt, chọn cạnh nếu nó nối hai nhóm chưa liên thông, bỏ nếu hai đầu đã cùng nhóm. Việc "đã cùng nhóm chưa" và "gộp hai nhóm" chính là hai thao tác của
            DSU.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6 9\n1 2 4\n1 3 1\n2 3 2\n2 4 5\n3 4 8\n3 5 10\n4 5 2\n4 6 6\n5 6 3'} anchors={['chon', 'loai', 'in']} cols={['u', 'v', 'w', 'gốc u', 'gốc v', 'tổng']} caption="Ví dụ 1: chọn 5 cạnh, bỏ 4 cạnh" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Tính chất lát cắt:</b> chia đỉnh thành hai phần S và phần còn lại. Cạnh rẻ nhất e nối hai phần thuộc một cây khung nhỏ nhất nào đó. Thật vậy, lấy một cây khung nhỏ nhất T không chứa e. Thêm e
            vào T tạo một vòng; vòng này phải cắt qua lát cắt ở một cạnh khác f với w(f) ≥ w(e). Thay f bằng e được cây khung không đắt hơn.
          </p>
          <p>
            Khi Kruskal chọn cạnh u – v, lấy S là nhóm hiện tại chứa u. Mọi cạnh xét trước u – v đều không đắt hơn. Nếu một cạnh như vậy có một đầu trong S và một đầu ngoài S, thì lúc xét nó hai đầu thuộc
            hai nhóm khác nhau nên nó đã được chọn và S đã bị gộp với nhóm bên ngoài, mâu thuẫn. Vậy u – v là cạnh rẻ nhất qua lát cắt, và chọn nó là an toàn.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Sắp xếp O(m log m), mỗi cạnh hai lần tìm gốc gần O(1) (α(n)). Tổng O(m log m), bộ nhớ O(n + m).</p>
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
            Sắp chỉ số cạnh thay vì sắp cả bộ (u, v, w) giúp giữ thứ tự gốc khi cần in ra cạnh nào được chọn. Tổng chi phí phải là <code>long long</code>.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Không kiểm tra liên thông"
          why={<p>Đồ thị rời rạc vẫn in ra tổng của một rừng, trong khi đáp án đúng là −1.</p>}
          wrong={'cout << total;'}
          right={'if (chosen < n - 1) cout << -1;\nelse cout << total;'}
        />
        <Mistake
          title="2. Gộp hai đỉnh thay vì hai gốc"
          why={<p>par[v] = u chỉ đổi cha của v, không gộp cả nhóm của v; DSU sai dần.</p>}
          wrong={'par[ev[i]] = eu[i];'}
          right={'int a = findRoot(eu[i]), b = findRoot(ev[i]);\npar[b] = a;'}
        />
        <Mistake
          title="3. Tổng bằng int"
          why={<p>2·10<sup>5</sup> cạnh × 10<sup>9</sup> vượt xa giới hạn int.</p>}
          wrong={'int total = 0;'}
          right={'long long total = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Nối tất cả với chi phí nhỏ nhất", truyền qua trung gian được (điện, mạng, đường).</li>
            <li>"Cạnh lớn nhất trên đường đi nhỏ nhất có thể" (minimax): đường trên cây khung nhỏ nhất.</li>
            <li>Chia n điểm thành k cụm cho khoảng cách giữa các cụm lớn nhất: Kruskal dừng khi còn k nhóm.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chia cụm',
              level: 'trung bình',
              statement: <p>Chia n điểm thành đúng k nhóm sao cho khoảng cách nhỏ nhất giữa hai điểm khác nhóm là lớn nhất.</p>,
              hints: [<>Chạy Kruskal tới khi còn k nhóm.</>],
              solution: <p>Đáp án là chi phí của cạnh tiếp theo nối hai nhóm khác nhau. O(m log m).</p>,
            },
            {
              title: 'Có sẵn một số dây',
              level: 'dễ',
              statement: <p>Một số cặp làng đã có dây (chi phí 0). Tính chi phí thêm nhỏ nhất.</p>,
              hints: [<>Gộp sẵn các cặp có dây trong DSU trước khi chạy Kruskal.</>],
              solution: <p>Hoặc coi các dây có sẵn là cạnh chi phí 0; sắp xếp sẽ đưa chúng lên đầu.</p>,
            },
            {
              title: 'Cây khung lớn thứ nhì',
              level: 'khó',
              statement: <p>Tìm tổng chi phí của cây khung nhỏ thứ hai (khác tập cạnh với cây nhỏ nhất).</p>,
              hints: [<>Thử thêm từng cạnh ngoài cây, bỏ cạnh lớn nhất trên đường nối hai đầu trong cây.</>],
              solution: <p>Cạnh lớn nhất trên đường đi trong cây: nhảy nhị phân (LCA) hoặc DFS từ mỗi đỉnh khi n nhỏ. O(m log n).</p>,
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
