import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Snapshot, Timing } from '../../components/lesson/Blocks';
import { Simulator } from '../../components/Simulator';
import type { LessonDef } from '../types';
import { lineNotes, sim } from './sim';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import cppNaive from './code_naive.cpp?raw';
import pyNaive from './code_naive.py?raw';
import { meta } from './meta';
import { quiz } from './quiz';

const ROWS: [string, string, string][] = [
  ['n \\le 10', 'O(n!)', 'Thử mọi hoán vị'],
  ['n \\le 20', 'O(2^n \\cdot n)', 'Thử mọi tập con'],
  ['n \\le 500', 'O(n^3)', 'Ba vòng lặp lồng nhau'],
  ['n \\le 5000', 'O(n^2)', 'Hai vòng lặp lồng nhau'],
  ['n \\le 10^6', 'O(n \\log n)', 'Sắp xếp, tìm kiếm nhị phân'],
  ['n \\le 10^8', 'O(n)', 'Một lượt qua dữ liệu'],
  ['n \\le 10^{18}', 'O(\\log n)\\text{ hoặc } O(1)', 'Chia đôi, công thức'],
];

function Content() {
  return (
    <>
      <Sec id="bai-toan">
        <Problem name="Đếm cặp có tổng cho trước" file={meta.problemFile}>
          <p>
            Cho dãy <M>{'n'}</M> số nguyên không âm <M>{'a_1, a_2, \\dots, a_n'}</M> và số <M>{'S'}</M>. Đếm số cặp chỉ số <M>{'(i, j)'}</M> với <M>{'i < j'}</M> và{' '}
            <M>{'a_i + a_j = S'}</M>.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 gồm <M>{'n, S'}</M>; dòng 2 gồm <M>{'a_1, \\dots, a_n'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> một số nguyên là số cặp.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 2 \\cdot 10^5'}</M>; <M>{'0 \\le a_i \\le 10^6'}</M>; <M>{'0 \\le S \\le 2 \\cdot 10^6'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>
            Ví dụ 1: các cặp (chỉ số từ 1) là (1, 2), (1, 5) ghép 1 với hai số 6, và (3, 4), (4, 6) ghép 4 với hai số 3. Ví dụ 2: chọn 2 trong 5 số 2 bất kỳ đều được, có{' '}
            <M>{'\\binom{5}{2} = 10'}</M> cặp.
          </p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cách nghĩ ra đầu tiên: thử mọi cặp. Với mỗi <M>{'i'}</M>, duyệt mọi <M>{'j > i'}</M> và kiểm tra tổng. Cách này chắc chắn đúng, nhưng chạy bao lâu? Thay vì đo bằng giây
            (phụ thuộc máy), ta <b>đếm số phép tính cơ bản</b> theo cỡ dữ liệu <M>{'n'}</M>:
          </p>
          <MB>{'(n-1) + (n-2) + \\dots + 1 + 0 = \\frac{n(n-1)}{2} \\approx \\frac{n^2}{2}'}</MB>
          <p>
            Với <M>{'n = 2 \\cdot 10^5'}</M>, con số này là <M>{'2 \\cdot 10^{10}'}</M>. Máy chấm làm được khoảng <M>{'10^8'}</M> phép tính đơn giản mỗi giây, nên cần cỡ 200 giây.
          </p>
          <p>
            Ý tưởng tốt hơn: khi đứng ở <M>{'a_j'}</M>, phần tử ghép cặp với nó <b>bị xác định duy nhất</b>, đó là <M>{'S - a_j'}</M>. Ta chỉ cần biết bên trái{' '}
            <M>{'j'}</M> có bao nhiêu số bằng <M>{'S - a_j'}</M>. Giữ một mảng đếm <code>cnt[v]</code> là số lần giá trị <M>{'v'}</M> đã xuất hiện, thì câu hỏi đó trả lời được bằng một
            lần tra bảng. Cả bài chỉ cần một lượt qua dãy: khoảng <M>{'n'}</M> phép tính.
          </p>
          <p>
            Hai cách cho cùng đáp án nhưng một cách tăng theo <M>{'n^2'}</M>, cách kia theo <M>{'n'}</M>. Ngôn ngữ để nói về sự khác nhau đó là <b>độ phức tạp thời gian</b> và ký hiệu{' '}
            <b>O lớn</b> (big O).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Chọn cách làm ở ô bên trái rồi chạy. Đồ thị bên phải là số lần kiểm tra theo <M>{'n'}</M>, trục dọc chia theo lũy thừa của 10. Chấm tròn leo dần lên khi thuật toán chạy. Với
          bộ "n = 30", cách thử mọi cặp dừng ở 435, gần đường <M>{'n^2'}</M>; cách mảng đếm dừng ở 30, nằm trên đường <M>{'n'}</M>.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Dãy 1 6 3 4 6 3, S = 7, chạy cách mảng đếm. Bảng sinh từ chính mô phỏng.</p>
        <HandTrace
          def={sim}
          input={'1 6 3 4 6 3\n7'}
          opts={{ mode: 'fast' }}
          anchors={['f-can', 'f-cong', 'f-tra']}
          cols={['j', 'a[j]', 'need', 'ans']}
          caption="Mỗi dòng là một lần tra cnt[need]"
        />
        <p className="prose-ctq">Đến j = 4, cnt[1] = 1 vì số 1 đã gặp ở j = 0: thêm một cặp. Đến j = 5, cnt[4] = 1: thêm cặp thứ tư.</p>
        <Snapshot def={sim} input={'1 6 3 4 6 3\n7'} opts={{ mode: 'naive' }} caption="Cách thử mọi cặp với cùng dữ liệu: 15 lần kiểm tra thay vì 6" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Cách mảng đếm đúng vì</b> mỗi cặp <M>{'(i, j)'}</M>, <M>{'i < j'}</M>, được đếm đúng một lần, đúng vào lúc xét <M>{'j'}</M>. Khi đó <M>{'a_i'}</M> đã được ghi vào{' '}
            <code>cnt</code>, còn <M>{'a_j'}</M> chưa (vì ta tra trước rồi mới thêm). Cặp có tổng <M>{'S'}</M> nghĩa là <M>{'a_i = S - a_j'}</M>, nên nó nằm trong{' '}
            <code>cnt[S - a[j]]</code>. Ngược lại, mỗi phần tử được đếm trong <code>cnt[S - a[j]]</code> ứng với đúng một cặp hợp lệ.
          </p>
          <p>
            <b>Định nghĩa O lớn.</b> Nói thuật toán chạy trong <M>{'O(f(n))'}</M> nghĩa là có hằng số <M>{'c'}</M> và <M>{'n_0'}</M> để số phép tính không vượt quá{' '}
            <M>{'c \\cdot f(n)'}</M> với mọi <M>{'n \\ge n_0'}</M>. Hai quy tắc dùng hằng ngày:
          </p>
          <ul>
            <li>
              Bỏ hằng số nhân: <M>{'n^2 / 2'}</M> và <M>{'5n^2'}</M> đều là <M>{'O(n^2)'}</M>.
            </li>
            <li>
              Chỉ giữ số hạng lớn nhất: <M>{'n^2 + 1000n + 10^6'}</M> là <M>{'O(n^2)'}</M>, vì khi <M>{'n'}</M> đủ lớn số hạng <M>{'n^2'}</M> lấn át phần còn lại.
            </li>
          </ul>
          <p>
            Các bậc thường gặp, từ nhanh đến chậm: <M>{'O(1) < O(\\log n) < O(\\sqrt n) < O(n) < O(n \\log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)'}</M>.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Cách thử mọi cặp: <M>{'O(n^2)'}</M> thời gian, <M>{'O(1)'}</M> bộ nhớ thêm. Cách mảng đếm: <M>{'O(n + V)'}</M> thời gian và <M>{'O(V)'}</M> bộ nhớ, với{' '}
            <M>{'V = 10^6'}</M> là giá trị lớn nhất. Ta đổi bộ nhớ lấy thời gian, một trao đổi rất thường gặp.
          </p>
          <p>Bảng tra nhanh để chọn thuật toán từ giới hạn của đề (C++, 1 giây, khoảng <M>{'10^8'}</M> phép tính đơn giản):</p>
          <div className="overflow-x-auto">
            <table className="text-sm my-3 border-collapse">
              <thead>
                <tr className="text-left border-b border-line">
                  <th className="py-1 pr-6">Giới hạn n</th>
                  <th className="py-1 pr-6">Độ phức tạp chấp nhận được</th>
                  <th className="py-1">Thường là</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([n, o, w]) => (
                  <tr key={n} className="border-b border-line">
                    <td className="py-1 pr-6">
                      <M>{n}</M>
                    </td>
                    <td className="py-1 pr-6">
                      <M>{o}</M>
                    </td>
                    <td className="py-1">{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul>
            <li>C++: cách mảng đếm chạy rất nhanh với <M>{'n = 2 \\cdot 10^5'}</M>; cách thử mọi cặp cần <M>{'2 \\cdot 10^{10}'}</M> lần kiểm tra, quá giờ xa.</li>
            <li>
              Python: chậm hơn C++ cỡ vài chục lần với vòng lặp viết tay, nên chỉ nên tính khoảng <M>{'10^6'}</M> đến <M>{'10^7'}</M> phép tính mỗi giây. Cách mảng đếm vẫn kịp;
              cách thử mọi cặp chỉ dùng được khi <M>{'n'}</M> khoảng vài nghìn.
            </li>
          </ul>
          <Timing />
        </div>
      </Sec>

      <Sec id="cai-dat">
        <p className="prose-ctq mb-3">Tệp chính chứa cả hai cách, chương trình dùng cách nhanh. Tab "ngây thơ" là chương trình chỉ dùng cách thử mọi cặp, dùng để đo thời gian.</p>
        <CodePanel
          files={[
            { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
            { id: 'py', label: 'Python', lang: 'python', src: py },
            { id: 'cpp-naive', label: 'C++ ngây thơ', lang: 'cpp', src: cppNaive },
            { id: 'py-naive', label: 'Python ngây thơ', lang: 'python', src: pyNaive },
          ]}
          lineNotes={lineNotes}
          maxHeight="34rem"
        />
        <Callout>
          <p>
            Cách đếm số phép tính: tìm câu lệnh chạy nhiều lần nhất (thường nằm trong vòng lặp sâu nhất) và đếm số lần nó chạy theo <M>{'n'}</M>. Vòng lặp lồng nhau thì nhân, vòng lặp
            nối tiếp thì cộng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đếm bằng int bị tràn"
          why={<p>Với n = 2·10^5 số bằng nhau và S gấp đôi số đó, số cặp là n(n − 1)/2 ≈ 2·10^10, vượt giới hạn int (khoảng 2,1·10^9).</p>}
          wrong={'int ans = 0;\nfor (int x : a) { ans += cnt[S - x]; cnt[x]++; }'}
          right={'long long ans = 0;\nfor (int x : a) { ans += cnt[S - x]; cnt[x]++; }'}
        />
        <Mistake
          title="2. Đọc ngoài mảng đếm"
          why={<p>S − a[j] có thể âm hoặc lớn hơn 10^6. Truy cập cnt[-3] hay cnt[1500000] là đọc ngoài mảng, kết quả không đoán trước được.</p>}
          wrong={'ans += cnt[S - x];'}
          right={'int need = S - x;\nif (need >= 0 && need <= MAXV) ans += cnt[need];'}
        />
        <Mistake
          title="3. Thêm vào mảng đếm trước khi tra"
          why={<p>Nếu cnt[x]++ trước, khi S = 2x thì a[j] tự ghép với chính nó: đếm thừa các cặp (j, j).</p>}
          wrong={'for (int x : a) { cnt[x]++; ans += cnt[S - x]; }'}
          right={'for (int x : a) { ans += cnt[S - x]; cnt[x]++; }'}
        />
        <Mistake
          title="4. Gọi hàm O(n) bên trong vòng lặp mà không để ý"
          why={<p>Mỗi lần xóa phần tử đầu vector tốn O(n) vì phải dời cả mảng. Một vòng lặp n lần như vậy là O(n²), dù trông chỉ có một vòng.</p>}
          wrong={'while (!v.empty()) {\n    process(v[0]);\n    v.erase(v.begin());   // O(n) mỗi lần\n}'}
          right={'for (int k = 0; k < (int)v.size(); k++)\n    process(v[k]);       // O(1) mỗi lần'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <p>Trước khi code bất kỳ bài nào:</p>
          <ul>
            <li>Đọc giới hạn n rồi tra bảng ở mục 7 để biết độ phức tạp cần đạt. Giới hạn của đề thường là gợi ý mạnh nhất về thuật toán.</li>
            <li>Đề có nhiều subtask (n ≤ 1000, rồi n ≤ 2·10^5): subtask nhỏ thường cho cách O(n²) ăn điểm, subtask lớn đòi cách tốt hơn.</li>
            <li>Viết cách ngây thơ trước, kể cả khi biết cách nhanh: nó dùng làm lời giải trâu để so kết quả.</li>
          </ul>
          <p>
            Dấu hiệu của kỹ thuật "mảng đếm" trong bài này: giá trị phần tử nhỏ (tới khoảng <M>{'10^6'}</M> hoặc <M>{'10^7'}</M>), và khi cố định một phần tử thì phần tử còn lại bị xác
            định. Giá trị lớn tới <M>{'10^9'}</M> thì thay mảng bằng <code>map</code> (bài F9) hoặc sắp xếp rồi dùng hai con trỏ (bài B11).
          </p>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm số lần chạy',
              level: 'dễ',
              statement: (
                <p>
                  Đoạn code: for (i = 1; i &lt;= n; i++) for (j = i; j &lt;= n; j += i) s++; Hỏi s cuối cùng xấp xỉ bao nhiêu theo n? Độ phức tạp là gì?
                </p>
              ),
              hints: [<>Với mỗi i, vòng trong chạy bao nhiêu lần?</>, <>n/1 + n/2 + n/3 + … + n/n = n·(1 + 1/2 + … + 1/n).</>],
              solution: <p>Vòng trong chạy n/i lần. Tổng là n·H(n) với H(n) ≈ ln n. Vậy s ≈ n ln n, độ phức tạp O(n log n). Đây chính là khung của sàng ước (bài A4, A6).</p>,
            },
            {
              title: 'Hiệu bằng K',
              level: 'dễ',
              statement: <p>Cho dãy n ≤ 2·10^5 số trong [0, 10^6] và số K ≥ 0. Đếm số cặp i &lt; j có |a_i − a_j| = K.</p>,
              hints: [<>Cố định a_j, phần tử kia có thể là a_j − K hoặc a_j + K.</>, <>Cẩn thận khi K = 0: hai trường hợp trùng nhau.</>],
              solution: <p>Duyệt j, cộng cnt[a_j − K] và (nếu K &gt; 0) cnt[a_j + K], kiểm tra biên mảng, rồi cnt[a_j]++. O(n + V).</p>,
            },
            {
              title: 'Bộ ba có tổng S',
              level: 'trung bình',
              statement: <p>Cho n ≤ 3000 số trong [0, 10^6] và S. Đếm số bộ i &lt; j &lt; k có a_i + a_j + a_k = S.</p>,
              hints: [<>Thử mọi bộ ba là O(n³) ≈ 4,5·10^9 phép tính với n = 3000: quá chậm.</>, <>Cố định k, đếm số cặp i &lt; j &lt; k có tổng S − a_k bằng mảng đếm.</>],
              solution: (
                <p>
                  Duyệt k từ trái sang phải. Trước khi xét k, mảng pair[v] lưu số cặp i &lt; j &lt; k có tổng v; tổng cặp tới 2·10^6 nên mảng có 2·10^6 + 1 ô, vẫn vừa bộ nhớ. Cộng
                  pair[S − a_k] vào đáp án, rồi thêm các cặp (j, k) với mọi j &lt; k vào pair. Mỗi k tốn O(n), tổng O(n²) dùng long long.
                </p>
              ),
            },
            {
              title: 'Chọn thuật toán theo giới hạn',
              level: 'trung bình',
              statement: (
                <p>
                  Một bài có ba subtask: n ≤ 20, n ≤ 2000, n ≤ 10^6. Em có ba ý tưởng O(2ⁿ·n), O(n²), O(n log n). Ý tưởng nào ăn được subtask nào? Nếu chỉ có thời gian code một ý tưởng thì
                  chọn ý tưởng nào?
                </p>
              ),
              hints: [<>Tính số phép tính cụ thể cho từng cặp (ý tưởng, subtask).</>],
              solution: (
                <p>
                  2^20·20 ≈ 2·10^7: chỉ subtask 1. n² với n = 2000 là 4·10^6: subtask 1 và 2. n log n với 10^6 là 2·10^7: cả ba. Nếu O(n log n) cài đặt được chắc chắn thì chọn nó; nếu không,
                  O(n²) ăn chắc hai subtask.
                </p>
              ),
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
