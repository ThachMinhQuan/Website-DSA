import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Tưới cây" file={meta.problemFile}>
          <p>
            Một hàng <M>{'n'}</M> cây, cây i cần ít nhất <M>{'k_i'}</M> lít nước. Trong <M>{'m'}</M> ngày, ngày thứ t tưới <M>{'v_t'}</M> lít cho mỗi cây từ <M>{'l_t'}</M> tới{' '}
            <M>{'r_t'}</M>. Với mỗi cây, cho biết ngày sớm nhất mà tổng nước cây nhận được đạt <M>{'k_i'}</M>, hoặc −1 nếu sau m ngày vẫn chưa đủ.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là <M>{'n, m'}</M>; dòng 2 là <M>{'k_1..k_n'}</M>; <M>{'m'}</M> dòng tiếp, mỗi dòng <M>{'l_t\\ r_t\\ v_t'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> một dòng n số.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n, m \\le 10^4'}</M>; <M>{'1 \\le v_t \\le 10^9'}</M>; <M>{'1 \\le k_i \\le 10^{15}'}</M>. (C++ chạy được tới <M>{'2 \\cdot 10^5'}</M>; giới hạn chọn để
            Python cũng kịp.)
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Một cây:</b> nước chỉ tăng theo ngày, nên "đủ sau t ngày" đơn điệu theo t: tìm nhị phân theo đáp án (B7). Mỗi lần kiểm phải biết lượng nước sau mid ngày, tức là áp dụng lại các
            ngày 1..mid: <M>{'O(m)'}</M>. Làm cho từng cây: <M>{'O(n \\cdot m \\log m)'}</M>, chậm.
          </p>
          <p>
            <b>Song song:</b> mọi cây cùng chạy tìm nhị phân, theo từng <b>vòng</b>. Trong một vòng, mỗi cây có một mid. Quét các ngày 1..m <b>một lần</b>, duy trì lượng nước bằng cây Fenwick
            trên mảng hiệu (B10, F13): cộng đoạn và hỏi một điểm đều <M>{'O(\\log n)'}</M>. Khi quét tới ngày t, kiểm mọi cây có mid = t rồi thu hẹp khoảng của chúng.
          </p>
          <p>
            Sau mỗi vòng mọi khoảng co một nửa, nên chỉ cần khoảng <M>{'\\log_2 (m+1)'}</M> vòng.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Lưới trên: mỗi hàng là một cây, các ô viền gạch là khoảng [lo, hi] còn lại, ô "mid" là ngày sẽ kiểm trong vòng này, ô ✓ là đáp án đã chốt. Hàng dưới là lượng nước của từng cây trong
          lần quét hiện tại. Quan sát các khoảng cùng co lại sau mỗi vòng.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ví dụ 1: 5 cây, 4 ngày. Khoảng ban đầu của mọi cây là [1, 5] (5 = "không bao giờ").</p>
        <HandTrace def={sim} input={'5 4\n3 5 4 10 2\n1 3 2\n2 5 3\n1 1 4\n4 5 1'} anchors={['chia-giua', 'dat', 'khong-dat']} cols={['vòng', 'ngày', 'cây']} caption="Các lần chia khoảng và kết quả kiểm" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> với mọi cây i, đáp án (ngày sớm nhất đủ nước, hoặc m + 1 nếu không có) luôn nằm trong <M>{'[lo_i, hi_i]'}</M>. Ban đầu đúng vì đáp án ∈ [1, m + 1].
          </p>
          <p>
            Trong một vòng, khi quét tới ngày t = mid của cây i, Fenwick chứa đúng các ngày 1..t, nên giá trị điểm i là lượng nước sau t ngày. Đủ thì đáp án ≤ t (đặt hi = t); chưa đủ thì, do
            đơn điệu, mọi ngày ≤ t đều chưa đủ, đáp án ≥ t + 1 (đặt lo = t + 1). Cả hai giữ bất biến, và mỗi vòng độ dài khoảng giảm ít nhất một nửa. Khi lo = hi, đó là đáp án.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi vòng: <M>{'O(m \\log n)'}</M> cho các ngày và <M>{'O(n \\log n)'}</M> cho các lần kiểm. Có <M>{'O(\\log m)'}</M> vòng: tổng <M>{'O((n + m) \\log m \\log n)'}</M>. Bộ nhớ{' '}
            <M>{'O(n + m)'}</M>.
          </p>
          <ul>
            <li>C++: lượng nước tới 10^4 · 10^9 = 10^13 (2·10^14 với giới hạn lớn), dùng long long.</li>
            <li>Python: viết vòng Fenwick thẳng trong vòng quét thay vì gọi hàm, và gom cây theo mid bằng danh sách theo ngày (không cần sắp xếp).</li>
          </ul>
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
            Khung chung: <b>nhiều câu hỏi tìm nhị phân trên cùng một dãy sự kiện</b>. Mỗi vòng: gom câu hỏi theo mid, đặt lại cấu trúc, áp dụng sự kiện theo thứ tự và trả lời câu hỏi đúng lúc.
            Cấu trúc có thể là Fenwick, DSU (thời điểm sớm nhất hai đỉnh liên thông), hay bất kỳ thứ gì "thêm dần" được.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên đặt lại cấu trúc giữa các vòng"
          why={<p>Fenwick còn giữ tổng của vòng trước: lượng nước bị cộng gấp đôi, ba…</p>}
          wrong={'while (changed) {\n    ...\n    for (int t = 1; t <= m; t++) { addRange(...); ... }\n}'}
          right={'while (changed) {\n    ...\n    fen.assign(n + 2, 0);\n    for (int t = 1; t <= m; t++) { addRange(...); ... }\n}'}
        />
        <Mistake
          title="2. Kiểm trước khi áp dụng ngày t"
          why={<p>Lúc đó Fenwick mới chứa ngày 1..t − 1: kiểm "sau mid ngày" thành "sau mid − 1 ngày", đáp án lệch một.</p>}
          wrong={'for (int i : atDay[t]) check(i);\naddRange(L[t], R[t], V[t]);'}
          right={'addRange(L[t], R[t], V[t]);\nfor (int i : atDay[t]) check(i);'}
        />
        <Mistake
          title="3. Không có giá trị 'không bao giờ'"
          why={<p>Đặt hi = m thì cây không bao giờ đủ nước cũng bị trả về ngày m.</p>}
          wrong={'vector<int> lo(n + 1, 1), hi(n + 1, m);'}
          right={'vector<int> lo(n + 1, 1), hi(n + 1, m + 1);  // m + 1 = không bao giờ\n... (lo[i] <= m ? lo[i] : -1)'}
        />
        <Mistake
          title="4. Kiểm mọi cây sau khi quét xong"
          why={<p>Cuối lần quét, Fenwick chứa tổng m ngày, không phải trạng thái sau mid ngày của từng cây.</p>}
          wrong={'for (int t = 1; t <= m; t++) addRange(...);\nfor (int i = 1; i <= n; i++) check(i);'}
          right={'for (int t = 1; t <= m; t++) {\n    addRange(...);\n    for (int i : atDay[t]) check(i);\n}'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Nhiều câu hỏi dạng "thời điểm sớm nhất mà điều kiện của tôi đúng", điều kiện đơn điệu theo thời gian.</li>
            <li>Kiểm một câu hỏi tại một thời điểm cần "phát lại" các sự kiện từ đầu, nhưng phát lại một lần có thể phục vụ mọi câu hỏi.</li>
            <li>Hỏi phần tử thứ k trên đoạn, có cập nhật: cũng giải được bằng tìm nhị phân song song trên giá trị.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Thời điểm liên thông',
              level: 'trung bình',
              statement: <p>m cạnh được thêm lần lượt vào đồ thị n đỉnh. q câu hỏi (u, v): sau cạnh thứ mấy thì u và v lần đầu liên thông?</p>,
              hints: [<>Đơn điệu: đã liên thông thì mãi liên thông.</>, <>Mỗi vòng: DSU rỗng, thêm cạnh 1..m, sau cạnh t kiểm các câu hỏi có mid = t.</>],
              solution: <p>Tìm nhị phân song song với DSU (nhóm G): O((m + q) log m · α). (Cũng giải được bằng DSU gộp nhỏ vào lớn, nhưng khung này tổng quát hơn.)</p>,
            },
            {
              title: 'Sao băng',
              level: 'khó',
              statement: <p>n quốc gia sở hữu các trạm trên một vòng tròn m trạm. k trận mưa sao băng, mỗi trận rơi v vào một cung trạm. Mỗi quốc gia cần tổng ≥ p_i. Tìm trận sớm nhất mỗi nước đủ.</p>,
              hints: [<>Cung vòng tròn [l, r] với l &gt; r là hai đoạn [l, m] và [1, r].</>, <>Kiểm một nước: cộng giá trị điểm của mọi trạm nó sở hữu; tổng số trạm là m nên mỗi vòng O(m log m).</>],
              solution: <p>Như bài mẫu, mỗi vòng quét k trận với Fenwick cộng đoạn, kiểm nước theo mid bằng tổng các trạm của nó. Dừng cộng sớm khi đã vượt p_i để tránh tràn.</p>,
            },
            {
              title: 'Phần tử thứ k trên đoạn',
              level: 'khó',
              statement: <p>Dãy n ≤ 10^5 số, q câu hỏi (l, r, k): phần tử nhỏ thứ k của a[l..r].</p>,
              hints: [<>Tìm nhị phân trên giá trị x: có ≥ k phần tử ≤ x trong đoạn?</>, <>Sự kiện là "bật" các phần tử theo giá trị tăng dần; Fenwick theo chỉ số đếm số phần tử đã bật trong [l, r].</>],
              solution: <p>Nén giá trị (B12), sắp phần tử theo giá trị, mỗi vòng bật dần và kiểm câu hỏi theo mid. O((n + q) log n log n).</p>,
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
