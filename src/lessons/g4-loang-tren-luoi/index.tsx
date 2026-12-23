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
        <Problem name="Ảnh vệ tinh" file={meta.problemFile}>
          <p>
            Một ảnh vệ tinh vùng biển được chia thành lưới r × c ô; ô <code>#</code> là đất, ô <code>.</code> là nước. Một <b>đảo</b> là một nhóm ô đất liền nhau lớn nhất có thể. Có hai cách hiểu "liền
            nhau":
          </p>
          <ul>
            <li>nối 4 hướng: hai ô chung một cạnh;</li>
            <li>nối 8 hướng: hai ô chung một cạnh hoặc chỉ chung một góc.</li>
          </ul>
          <p>In hai dòng: dòng 1 là số đảo và diện tích (số ô) của đảo lớn nhất khi nối 4 hướng; dòng 2 là hai số đó khi nối 8 hướng. Nếu không có đất, diện tích lớn nhất là 0.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ r, c ≤ 700.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Lưới chính là một đồ thị: mỗi ô đất là một đỉnh, hai ô liền nhau có một cạnh. Không cần dựng danh sách kề, vì hàng xóm của ô (i, j) tính được ngay: (i ± 1, j), (i, j ± 1) và với 8 hướng thêm (i ±
            1, j ± 1).
          </p>
          <p>
            Đảo là một thành phần liên thông. Duyệt từng ô; gặp ô đất chưa đánh dấu thì đó là một đảo mới, ta <b>loang</b> (BFS như G3) từ ô đó để đánh dấu cả đảo, giống như đổ một thùng sơn vào ô ấy và
            sơn lan khắp vùng đất liền kề. Số ô đã đưa vào hàng đợi chính là diện tích đảo.
          </p>
          <p>Mẹo cài đặt: bọc thêm một viền nước quanh lưới và trải lưới thành mảng một chiều, khi đó hàng xóm chỉ là chỉ số cộng một độ lệch cố định.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'4 5\n##..#\n#..#.\n..##.\n#...#'} anchors={['vung-moi', 'dien-tich']} cols={['đảo', 'diện tích', 'lớn nhất']} caption="Ví dụ 1, nối 4 hướng: các đảo được phát hiện theo thứ tự duyệt" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mỗi lần gọi loang từ ô s đánh dấu đúng các ô tới được từ s qua các ô đất liền nhau, tức đúng đảo chứa s (như BFS tới đúng các đỉnh cùng thành phần). Ô đã đánh dấu không bao giờ mở đảo mới, nên
            mỗi đảo được đếm đúng một lần.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi ô được đưa vào hàng đợi tối đa một lần và xét 4 (hoặc 8) hàng xóm: O(r · c) cho mỗi cách nối. Bộ nhớ O(r · c). Lưới 700 × 700 ≈ 5·10<sup>5</sup> ô.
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
          maxHeight="36rem"
        />
        <Callout>
          <p>
            Bốn hướng đầu của mảng <code>off</code> là trên, dưới, trái, phải; bốn hướng sau là các góc. Cùng một hàm phục vụ cả hai cách nối, chỉ khác số hướng được dùng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Không kiểm tra biên"
          why={<p>Ô ở hàng đầu xét (i − 1, j) là đọc ra ngoài mảng.</p>}
          wrong={'int a = i + dx[d], b = j + dy[d];\nif (g[a][b] == \'#\') ...'}
          right={'if (a >= 0 && a < r && b >= 0 && b < c && g[a][b] == \'#\') ...\n// hoặc bọc lưới bằng viền nước'}
        />
        <Mistake
          title="2. Đánh dấu khi lấy ra"
          why={<p>Một ô bị nhiều hàng xóm đưa vào hàng đợi, diện tích đếm trùng.</p>}
          wrong={'u = q.front(); q.pop(); seen[u] = 1; area++;'}
          right={'if (land[v] && !seen[v]) { seen[v] = 1; q.push(v); }'}
        />
        <Mistake
          title="3. Nhầm hàng và cột khi trải phẳng"
          why={<p>Chỉ số i · c + j chỉ đúng khi mỗi hàng có c ô; đã bọc viền thì độ rộng là c + 2.</p>}
          wrong={'int id = i * c + j;  // lưới đã bọc viền'}
          right={'int W = c + 2;\nint id = i * W + j;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Bảng/ảnh/bản đồ ô vuông, hỏi số vùng, diện tích vùng, vùng lớn nhất.</li>
            <li>Đường đi ngắn nhất trên mê cung ô vuông: cùng khung BFS, lưu thêm khoảng cách.</li>
            <li>Tô màu vùng (công cụ "thùng sơn" trong phần mềm vẽ).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Hồ trong đảo',
              level: 'trung bình',
              statement: <p>Đếm số vùng nước không thông ra biên lưới (hồ nằm trong đất).</p>,
              hints: [<>Loang nước từ mọi ô nước ở biên trước; nước còn lại chưa đánh dấu là hồ.</>],
              solution: <p>BFS nhiều nguồn từ các ô nước biên, rồi đếm thành phần nước chưa đánh dấu. O(r · c).</p>,
            },
            {
              title: 'Mê cung',
              level: 'dễ',
              statement: <p>Lưới có tường; tìm số bước ít nhất từ S tới T, đi 4 hướng.</p>,
              hints: [<>BFS từ S trên các ô không phải tường, lưu khoảng cách.</>],
              solution: <p>dist[S] = 0; ô mới nhận dist của ô đang xét + 1. Đáp án dist[T] hoặc −1.</p>,
            },
            {
              title: 'Nước dâng',
              level: 'khó',
              statement: <p>Mỗi ô có độ cao; nước dâng dần. Sau mỗi mức nước, đếm số đảo (ô cao hơn mực nước).</p>,
              hints: [<>Làm ngược: hạ mực nước dần, thêm ô vào và gộp bằng DSU (F11).</>],
              solution: <p>Sắp các ô giảm dần theo độ cao; thêm từng ô, nối với hàng xóm đã có. Số đảo = số thành phần. O(rc log(rc)).</p>,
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
