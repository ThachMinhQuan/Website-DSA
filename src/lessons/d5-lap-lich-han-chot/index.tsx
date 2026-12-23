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
        <Problem name="Hạn chót" file={meta.problemFile}>
          <p>
            Có n việc, mỗi việc làm mất đúng 1 đơn vị thời gian. Việc i có hạn chót <M>{'d_i'}</M> và tiền thưởng <M>{'p_i'}</M>: nếu làm xong không muộn hơn thời điểm <M>{'d_i'}</M>{' '}
            thì được thưởng. Bắt đầu từ thời điểm 0, mỗi lúc chỉ làm một việc. Chọn các việc để tổng thưởng lớn nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>, <M>{'1 \\le d_i, p_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Một tập việc làm kịp được khi và chỉ khi xếp chúng theo hạn tăng dần thì việc thứ i có hạn ≥ i. Vậy nếu xét việc theo hạn tăng dần, tới việc hạn d thì điều kiện chỉ còn là:{' '}
            <b>số việc đã chọn không quá d</b>.
          </p>
          <p>
            Ý tưởng "nhận trước, sửa sau": luôn nhận việc mới. Nếu số việc vượt d, phải bỏ đúng một việc, và bỏ việc thưởng ít nhất là tốt nhất. Để tìm nhanh việc thưởng ít nhất, giữ các việc đang
            chọn trong một <b>heap nhỏ nhất</b> theo tiền thưởng.
          </p>
          <p>Cách "đã đủ chỗ thì từ chối việc mới" là sai: việc đến sau có thể quý hơn nhiều việc đã nhận (bộ "Việc quý đến muộn" trong mô phỏng).</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Hàng lịch cho thấy các việc đang chọn được làm theo hạn tăng dần; ô số dưới là thời điểm. Đổi "Khi hết chỗ" để so với cách không thay việc.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['chon', 'bo-kem']} cols={['số việc chọn', 'tổng thưởng']} caption="Ví dụ 1: sáu việc" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi H là tập trong heap sau khi xét xong các việc có hạn ≤ d. Ta chứng minh (quy nạp theo số việc đã xét): H là tập có tổng thưởng lớn nhất trong số các tập hợp lệ chỉ dùng các việc đã
            xét.
          </p>
          <p>
            Thêm việc mới x (hạn d). Nếu |H| + 1 ≤ d thì H ∪ {'{x}'} hợp lệ và hiển nhiên tốt nhất. Ngược lại, mọi tập hợp lệ chỉ chứa được tối đa d việc trong số này. Một tập tối ưu mới hoặc không
            dùng x (khi đó không tốt hơn H), hoặc dùng x cùng tối đa d − 1 việc khác; mà d − 1 việc tốt nhất trong H ∪ {'{x}'} trừ x đã có trong H. Vậy giữ d việc thưởng cao nhất của H ∪{' '}
            {'{x}'}, tức bỏ việc nhỏ nhất, là tối ưu.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Sắp xếp O(n log n); mỗi việc vào heap một lần và ra tối đa một lần. Tổng O(n log n), bộ nhớ O(n). Cách cổ điển "xếp mỗi việc vào ô trống muộn nhất ≤ hạn" duyệt ô thì O(n²).</p>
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
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Hạn chót có thể tới 10^9, lớn hơn n rất nhiều: cách này không cần mảng theo thời gian nên không sợ. Kích thước heap không bao giờ vượt quá n.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Hết chỗ thì từ chối việc mới"
          why={<p>Việc mới có thể quý hơn việc đã nhận. Bộ "Việc quý đến muộn": từ chối được 5, đúng phải là 190.</p>}
          wrong={'if ((long long)chosen.size() < d) chosen.push(p);'}
          right={'chosen.push(p);\nif ((long long)chosen.size() > d) chosen.pop();'}
        />
        <Mistake
          title="2. Dùng heap lớn nhất"
          why={<p>Đỉnh heap lớn nhất là việc quý nhất: pop sẽ bỏ nhầm nó.</p>}
          wrong={'priority_queue<long long> chosen;'}
          right={'priority_queue<long long, vector<long long>, greater<long long>> chosen;'}
        />
        <Mistake
          title="3. Sắp theo tiền thưởng thay vì theo hạn"
          why={<p>Điều kiện "số việc ≤ d" chỉ đủ khi mọi việc đã chọn có hạn ≤ d, tức phải xét theo hạn tăng dần.</p>}
          wrong={'sort(jobs.begin(), jobs.end(), [](auto& a, auto& b) { return a.second > b.second; });'}
          right={'sort(jobs.begin(), jobs.end());  // theo hạn chót'}
        />
        <Mistake
          title="4. Tổng thưởng kiểu int"
          why={<p>2·10^5 việc, mỗi việc 10^9: tổng tới 2·10^14, tràn int.</p>}
          wrong={'int total = 0;'}
          right={'long long total = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Mỗi việc chiếm cùng một lượng tài nguyên, có hạn chót, muốn tối đa lợi ích: xét theo hạn, heap giữ các việc đang chọn.</li>
            <li>Mô hình "nhận trước, nếu vi phạm thì bỏ thứ kém nhất" dùng được ở nhiều bài (D9 tham lam có hoàn tác).</li>
            <li>Việc có thời lượng khác nhau thì bài khó hơn hẳn (cần thêm điều kiện hoặc quy hoạch động).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nhiều việc nhất',
              level: 'dễ',
              statement: <p>Mọi việc thưởng như nhau. Làm được nhiều việc nhất là bao nhiêu?</p>,
              hints: [<>Vẫn dùng đúng code, mọi p bằng 1.</>],
              solution: <p>Hoặc đếm: xét theo hạn, nhận việc nếu số việc đã nhận &lt; d. Khi p bằng nhau, bỏ việc nào cũng như nhau.</p>,
            },
            {
              title: 'Việc có thời lượng',
              level: 'khó',
              statement: <p>Việc i mất <M>{'t_i'}</M> đơn vị thời gian, phải xong trước <M>{'d_i'}</M>. Làm được nhiều việc nhất?</p>,
              hints: [<>Xét theo hạn; heap lớn nhất theo t. Tổng thời gian vượt d thì bỏ việc dài nhất.</>],
              solution: <p>Thuật toán Moore–Hodgson, O(n log n). Bỏ việc dài nhất giảm tổng thời gian nhiều nhất mà chỉ mất một việc.</p>,
            },
            {
              title: 'In lịch',
              level: 'trung bình',
              statement: <p>In thêm các việc được chọn và thời điểm bắt đầu của từng việc.</p>,
              hints: [<>Heap lưu cặp (thưởng, chỉ số). Cuối cùng lấy các việc còn lại, sắp theo hạn.</>],
              solution: <p>Việc thứ k (đếm từ 0) theo hạn tăng dần bắt đầu lúc k.</p>,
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
