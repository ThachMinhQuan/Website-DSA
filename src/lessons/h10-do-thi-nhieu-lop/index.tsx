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
        <Problem name="Vé xe" file={meta.problemFile}>
          <p>
            Có n thành phố và m con đường hai chiều, đi đường u–v phải mua vé giá w. Bạn có K phiếu miễn phí, mỗi phiếu dùng cho một lần đi qua một con đường. Tính số tiền ít nhất để đi từ thành phố 1 tới
            thành phố n, hoặc in −1 nếu không tới được.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>4</sup>; 0 ≤ m ≤ 2·10<sup>4</sup>; 0 ≤ K ≤ 10; 1 ≤ w ≤ 10<sup>6</sup>; không có đường lặp hay đường từ một thành phố vào chính nó.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Chỉ biết "đang ở thành phố nào" thì chưa đủ để quyết định tiếp: còn phải biết <b>đã dùng bao nhiêu phiếu</b>. Gộp hai thông tin thành một <b>trạng thái</b> (k, v), rồi tìm đường ngắn nhất trên
            đồ thị các trạng thái.
          </p>
          <ul>
            <li>
              Sao chép đồ thị thành K + 1 <b>lớp</b>; lớp k là "đã dùng k phiếu".
            </li>
            <li>Đường u–v giá w: trong mỗi lớp có cạnh (k, u) → (k, v) giá w (trả tiền).</li>
            <li>Dùng phiếu: cạnh (k, u) → (k + 1, v) giá 0, đi qua lớp sau.</li>
          </ul>
          <p>Mọi trọng số không âm nên chạy Dijkstra (G11) từ (0, 1). Đáp án là nhỏ nhất của dist[k][n] trên mọi lớp.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['lay', 'tra', 've', 'in']} cols={['d', 'k', 'u', 'v', 'dist mới', 'kết quả']} caption="Ví dụ 2: một phiếu dành cho con đường giá 20" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Mỗi hành trình thật (đi qua các đường, dùng phiếu ở một số đường, không quá K phiếu) tương ứng đúng một đường đi trên đồ thị trạng thái từ (0, 1) tới (k, n), với k là số phiếu đã dùng, và chi
            phí bằng nhau. Ngược lại mỗi đường trên đồ thị trạng thái là một hành trình hợp lệ (lớp chỉ tăng, tối đa K). Vậy đường ngắn nhất trên đồ thị trạng thái là đáp án; Dijkstra tìm nó vì không có
            trọng số âm.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>(K + 1) · n trạng thái, khoảng 4(K + 1) · m cạnh: O(K · m log(K · n)) thời gian, O(K · n) bộ nhớ. Không cần xây đồ thị trạng thái thật, chỉ sinh cạnh khi duyệt.</p>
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
            Heap chứa bộ ba (chi phí, lớp, đỉnh). Cạnh của đồ thị trạng thái được sinh ngay khi duyệt danh sách kề của đồ thị gốc: không tốn bộ nhớ cho (K + 1) bản sao.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ nhớ dist[v]"
          why={<p>Tới v bằng 0 phiếu với chi phí 10 và bằng 1 phiếu với chi phí 3 là hai tình huống khác nhau; giữ một giá trị sẽ mất một trong hai.</p>}
          wrong={'vector<long long> dist(n + 1, INF);'}
          right={'vector<vector<long long>> dist(K + 1, vector<long long>(n + 1, INF));'}
        />
        <Mistake
          title="2. Chỉ lấy dist[K][n]"
          why={<p>Không bắt buộc dùng hết K phiếu (ví dụ đường chỉ có 1 cạnh mà K = 3).</p>}
          wrong={'cout << dist[K][n];'}
          right={'for (k = 0..K) best = min(best, dist[k][n]);'}
        />
        <Mistake
          title="3. Quên kiểm tra k < K"
          why={<p>Đi ra ngoài mảng ở lớp K + 1, hoặc dùng nhiều phiếu hơn cho phép.</p>}
          wrong={'if (d < dist[k + 1][v]) ...'}
          right={'if (k < K && d < dist[k + 1][v]) ...'}
        />
        <Mistake
          title="4. Chi phí tràn int"
          why={<p>Đường dài 10<sup>4</sup> cạnh, mỗi cạnh 10<sup>6</sup>: 10<sup>10</sup>.</p>}
          wrong={'int dist[11][10005];'}
          right={'long long dist[11][10005];'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đường đi ngắn nhất kèm "được dùng tối đa K lần một đặc quyền" (miễn phí, giảm nửa giá, đi xuyên tường): thêm số lần đã dùng vào trạng thái.</li>
            <li>Kèm thời gian theo modulo, nhiên liệu còn lại, hướng đang đi, chìa khoá đang có (bitmask): cũng là đồ thị trạng thái.</li>
            <li>Số trạng thái (tích các thành phần) phải đủ nhỏ để duyệt hết.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nửa giá',
              level: 'dễ',
              statement: <p>Thay phiếu miễn phí bằng phiếu giảm nửa giá (làm tròn xuống).</p>,
              hints: [<>Chỉ đổi trọng số cạnh sang lớp sau.</>],
              solution: <p>Cạnh (k, u) → (k + 1, v) giá ⌊w/2⌋.</p>,
            },
            {
              title: 'Đổ xăng',
              level: 'khó',
              statement: <p>Bình xăng chứa tối đa C lít, mỗi đường tốn một số lít, mỗi thành phố bán xăng giá khác nhau. Tìm chi phí ít nhất.</p>,
              hints: [<>Trạng thái (thành phố, lít xăng còn).</>],
              solution: <p>Cạnh "mua 1 lít" (v, c) → (v, c + 1) giá p[v], cạnh đi đường (u, c) → (v, c − l). Dijkstra trên n · (C + 1) trạng thái.</p>,
            },
            {
              title: 'Chìa khoá',
              level: 'khó',
              statement: <p>Mê cung có tối đa 6 loại cửa và chìa; cần chìa đúng loại mới qua cửa. Đi ngắn nhất tới lối ra.</p>,
              hints: [<>Trạng thái (ô, tập chìa đang có) với tập là bitmask.</>],
              solution: <p>BFS trên số ô × 2^6 trạng thái; nhặt chìa thì OR thêm bit.</p>,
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
