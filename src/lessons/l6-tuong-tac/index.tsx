import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

const REAL = `// Bản nộp cho trình chấm tương tác thật (C++)
int n;
cin >> n;                                   // trình chấm cho biết n
auto ask = [&](int i) {
    cout << "? " << i << endl;              // endl: đẩy câu hỏi đi ngay
    long long v;
    cin >> v;                               // chờ trình chấm trả lời
    return v;
};
int lo = 1, hi = n;
while (lo < hi) {
    int mid = (lo + hi) / 2;
    if (ask(mid) < ask(mid + 1)) lo = mid + 1;
    else hi = mid;
}
cout << "! " << lo << endl;`;

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Đỉnh núi" file={meta.problemFile}>
          <p>
            Dọc một con đường có n cột mốc, độ cao tại mốc i là a<sub>i</sub>: tăng ngặt tới đỉnh rồi giảm ngặt (đỉnh có thể là mốc đầu hoặc mốc cuối). Em không thấy dãy độ cao. Mỗi lần gửi câu hỏi <code>? i</code>, trình chấm
            trả lời a<sub>i</sub>. Hãy tìm đỉnh và gửi <code>! p</code>, dùng không quá 2·⌈log<sub>2</sub> n⌉ câu hỏi.
          </p>
          <p>
            <b>Để chấm tự động trên trang này</b>, bài được đổi thành dạng có trình chấm giả lập: dữ liệu vào là n và cả dãy a; chương trình chỉ được dùng dãy qua hàm ask, và in ra đúng các dòng nó sẽ gửi cho trình chấm
            (các câu hỏi theo thứ tự, rồi câu trả lời). Hỏi theo chiến thuật: khi đỉnh nằm trong [lo, hi] với lo &lt; hi, đặt mid = ⌊(lo + hi)/2⌋, hỏi mid rồi mid + 1.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 2·10<sup>5</sup>; 1 ≤ a<sub>i</sub> ≤ 10<sup>9</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <ul>
            <li>
              <b>Bài tương tác:</b> dữ liệu không đưa hết từ đầu. Chương trình và trình chấm nói chuyện qua lại: hỏi, nhận trả lời, hỏi tiếp. Số câu hỏi bị giới hạn, nên thuật toán phải khai thác tối đa mỗi câu trả lời.
              Sau mỗi câu hỏi phải đẩy bộ đệm (flush).
            </li>
            <li>
              <b>Chặt nhị phân trên sườn dốc:</b> so a<sub>mid</sub> với a<sub>mid+1</sub> cho biết mid ở sườn lên hay sườn xuống, từ đó bỏ được một nửa. Giống tìm kiếm tam phân (B8) nhưng chỉ cần hai điểm kề nhau.
            </li>
            <li>
              <b>Bài nộp kết quả (output-only):</b> đề cho sẵn vài tệp dữ liệu, chỉ nộp tệp kết quả. Không giới hạn thời gian chạy trên máy mình: được vét cạn lâu, chạy heuristic nhiều lần lấy kết quả tốt nhất, thậm
              chí giải tay tệp nhỏ. Hãy xem từng tệp: thường mỗi tệp có cấu trúc riêng.
            </li>
          </ul>
          <p>Bản nộp thật cho trình chấm tương tác (so với hàm ask giả lập trong phần cài đặt):</p>
          <pre className="overflow-x-auto rounded border p-3 text-xs">{REAL}</pre>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['hoi', 'thu-hep']} cols={['lo', 'hi', 'mid', 'a[mid]', 'a[mid+1]', 'số câu hỏi']} caption="Ví dụ 1: đoạn [lo, hi] sau mỗi cặp câu hỏi" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Bất biến:</b> đỉnh p luôn nằm trong [lo, hi]. Nếu a<sub>mid</sub> &lt; a<sub>mid+1</sub> thì mid &lt; p (trên sườn giảm không có cặp kề nào đi lên), nên p ∈ [mid + 1, hi]. Ngược lại a<sub>mid</sub> &gt;
            a<sub>mid+1</sub> thì mid + 1 &gt; p, tức p ∈ [lo, mid]. Hai độ cao kề nhau không bao giờ bằng nhau vì dãy tăng ngặt rồi giảm ngặt.
          </p>
          <p>
            <b>Số câu hỏi:</b> độ dài đoạn giảm từ L xuống tối đa ⌈L/2⌉ mỗi vòng, nên có không quá ⌈log<sub>2</sub> n⌉ vòng, mỗi vòng 2 câu hỏi. Luôn có mid + 1 ≤ hi nên câu hỏi không vượt ra ngoài [1, n].
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            O(log n) câu hỏi và thời gian xử lý O(log n). Phần đọc dữ liệu O(n) chỉ có ở trình chấm giả lập; với trình chấm thật, chương trình không bao giờ thấy cả dãy.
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
          maxHeight="40rem"
        />
        <Callout>
          <p>
            Tách hết giao tiếp vào một hàm ask: giả lập hay thật chỉ khác thân hàm này. Trình chấm giả lập nên kiểm tra thêm định dạng câu hỏi, chỉ số hợp lệ và đếm số câu hỏi, đúng như trình chấm thật sẽ làm.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên đẩy bộ đệm"
          why={<p>Câu hỏi còn trong bộ đệm, trình chấm chưa nhận được nên không trả lời, chương trình chờ đọc: cả hai đứng im tới khi quá giờ (Idleness limit / TLE).</p>}
          wrong={'cout << "? " << i << \'\\n\';\ncin >> v;'}
          right={'cout << "? " << i << endl;   // hoặc cout.flush()\ncin >> v;'}
        />
        <Mistake
          title="2. In thêm dòng gỡ lỗi"
          why={<p>Mọi thứ in ra đều được trình chấm đọc như câu hỏi. Một dòng "mid = 5" làm sai định dạng ngay lập tức.</p>}
          wrong={'cout << "mid = " << mid << endl;'}
          right={'cerr << "mid = " << mid << endl;  // cerr không gửi cho trình chấm'}
        />
        <Mistake
          title="3. Hỏi vượt ra ngoài [1, n]"
          why={<p>Chọn mid = ⌈(lo + hi)/2⌉ rồi hỏi mid + 1 có thể hỏi n + 1. Trình chấm thường trả −1 và kết thúc với kết quả sai.</p>}
          wrong={'int mid = (lo + hi + 1) / 2;\nask(mid + 1);'}
          right={'int mid = (lo + hi) / 2;   // lo < hi nên mid + 1 ≤ hi\nask(mid + 1);'}
        />
        <Mistake
          title="4. Bài nộp kết quả: chỉ chạy một thuật toán cho mọi tệp"
          why={<p>Tệp nhỏ có thể vét cạn ra đáp án tối ưu; tệp lớn cần heuristic. Dùng một cách cho tất cả thường mất điểm ở cả hai loại.</p>}
          wrong={'// chạy tham lam cho cả 10 tệp, nộp'}
          right={'// xem từng tệp: nhỏ thì vét cạn, lớn thì heuristic chạy lâu, giữ kết quả tốt nhất'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đề nói "chương trình của bạn sẽ tương tác với trình chấm", có định dạng "? …" và "! …", có giới hạn số câu hỏi: bài tương tác.</li>
            <li>Giới hạn câu hỏi cỡ log n: chặt nhị phân; cỡ √n: chia khối; cỡ n: hỏi mỗi phần tử một lần, tận dụng thông tin.</li>
            <li>Đề phát kèm các tệp input và yêu cầu nộp output: bài nộp kết quả, đọc kỹ cách tính điểm từng tệp.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Bớt câu hỏi trùng',
              level: 'trung bình',
              statement: <p>Ví dụ 1 hỏi vị trí 4 và 5 hai lần. Sửa chương trình để không bao giờ hỏi lại một vị trí, đếm số câu hỏi tiết kiệm được trên nhiều dãy.</p>,
              hints: [<>Lưu câu trả lời vào map (hoặc mảng) trong hàm ask.</>],
              solution: <p>Hàm ask kiểm tra bộ nhớ đệm trước khi gửi. Số câu hỏi vẫn O(log n), nhưng ít hơn rõ rệt khi đoạn nhỏ.</p>,
            },
            {
              title: 'Đoán số',
              level: 'dễ',
              statement: <p>Trình chấm giấu x ∈ [1, 10<sup>9</sup>]. Hỏi "? y" được trả lời "&lt;", "&gt;" hoặc "=". Tìm x với tối đa 30 câu hỏi; viết cả trình chấm giả lập.</p>,
              hints: [<>Chặt nhị phân, 2<sup>30</sup> &gt; 10<sup>9</sup>.</>],
              solution: <p>Mỗi câu hỏi loại một nửa đoạn. Trình chấm giả lập đọc x từ tệp, so y với x và đếm câu hỏi.</p>,
            },
            {
              title: 'Tìm phần tử lớn nhất trong ma trận',
              level: 'khó',
              statement: <p>Ma trận n × n ẩn, mỗi hàng và mỗi cột đều "tăng rồi giảm" (đơn đỉnh). Tìm ô lớn nhất với O(n log n) câu hỏi.</p>,
              hints: [<>Với cột giữa, tìm ô lớn nhất của cột (n câu hỏi), so với hai ô hai bên để chọn nửa trái hay phải.</>],
              solution: <p>Mỗi bước tốn O(n) câu hỏi và bỏ một nửa số cột: O(n log n). Lập luận giống bài một chiều: đi theo hướng tăng thì không bỏ lỡ đỉnh.</p>,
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
