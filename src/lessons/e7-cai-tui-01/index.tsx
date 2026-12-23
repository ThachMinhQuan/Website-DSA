import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, MB, Mistake, Practice, Problem, Quiz, Sec, Snapshot, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Xếp ba lô" file={meta.problemFile}>
          <p>
            Có <M>{'n'}</M> đồ vật, vật thứ <M>{'i'}</M> nặng <M>{'w_i'}</M> và có giá trị <M>{'v_i'}</M>. Ba lô chịu được tổng khối lượng không quá <M>{'W'}</M>. Mỗi vật chỉ có một chiếc:
            lấy hoặc không lấy. Hãy chọn các vật để tổng giá trị lớn nhất.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 gồm <M>{'n, W'}</M>; dòng thứ <M>{'i + 1'}</M> gồm <M>{'w_i, v_i'}</M>.
          </p>
          <p>
            <b>Kết quả ra:</b> dòng 1 là tổng giá trị lớn nhất; dòng 2 gồm số <M>{'k'}</M> là số vật được chọn, tiếp theo là <M>{'k'}</M> chỉ số vật theo thứ tự tăng dần. Nếu có nhiều
            cách, in cách nào cũng được.
          </p>
          <p>
            <b>Ràng buộc:</b> <M>{'1 \\le n \\le 100'}</M>; <M>{'1 \\le W \\le 10^5'}</M>; <M>{'1 \\le w_i \\le 10^5'}</M>; <M>{'0 \\le v_i \\le 10^9'}</M>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
          <p>Ví dụ 1: chọn vật 2 và 3, tổng khối lượng 3 + 4 = 7, tổng giá trị 4 + 5 = 9. Ví dụ 2: không vật nào vừa ba lô.</p>
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Vét cạn: thử cả <M>{'2^n'}</M> tập con. Với <M>{'n = 100'}</M> là <M>{'2^{100}'}</M>, không bao giờ chạy xong.
          </p>
          <p>
            Tham lam theo tỉ lệ giá trị trên khối lượng cũng sai. Ví dụ <M>{'W = 10'}</M>, các vật (6, 30), (5, 20), (5, 20). Vật đầu có tỉ lệ cao nhất là 5, lấy nó thì còn 4 chỗ, không
            vừa vật nào nữa: tổng 30. Lấy hai vật sau được 40. Tham lam chỉ đúng với cái túi phân số (bài D4), nơi được cắt vật.
          </p>
          <p>
            Nhận xét: nhìn vào vật cuối cùng <M>{'n'}</M>. Hoặc không lấy nó, và bài toán còn lại là <M>{'n - 1'}</M> vật với sức chứa <M>{'W'}</M>. Hoặc lấy nó, và bài toán còn lại là{' '}
            <M>{'n - 1'}</M> vật với sức chứa <M>{'W - w_n'}</M>. Cả hai bài con có cùng dạng "dùng <M>{'i'}</M> vật đầu, sức chứa <M>{'j'}</M>", và chỉ có <M>{'(n + 1)(W + 1)'}</M> bài con
            như vậy. Lưu đáp án của mọi bài con vào bảng thì mỗi bài con chỉ tính một lần.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Chế độ bảng hai chiều điền từng ô, mũi tên chỉ hai ô mà nó phụ thuộc; cuối cùng tô đường truy vết. Chế độ một chiều cho thấy vì sao phải duyệt j giảm dần: ô được đọc luôn nằm bên trái,
          chưa bị ghi đè.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <p className="prose-ctq">Ví dụ nhỏ: W = 5, ba vật (w, v) = (2, 3), (3, 4), (4, 5). Bảng chỉ giữ các bước so sánh phương án chọn và các bước truy vết.</p>
        <HandTrace def={sim} input={'3 5\n2 3\n3 4\n4 5'} anchors={['thu-chon', 'tv-so-sanh', 'tv-chon']} cols={['i', 'j', 'w[i]', 'v[i]', 'dp[i][j]']} caption="Chạy tay cái túi 0/1, bảng hai chiều" />
        <Snapshot def={sim} input={'3 5\n2 3\n3 4\n4 5'} caption="Bảng dp sau khi điền xong; các ô đỏ có sao là đường truy vết từ (3, 5) về hàng 0. Chọn vật 1 và 2, tổng giá trị 7." />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Trạng thái.</b> <M>{'dp[i][j]'}</M> là tổng giá trị lớn nhất khi chỉ được dùng các vật <M>{'1..i'}</M> và tổng khối lượng không quá <M>{'j'}</M>.
          </p>
          <p>
            <b>Công thức chuyển.</b>
          </p>
          <MB>{'dp[i][j] = \\begin{cases} dp[i-1][j] & j < w_i \\\\ \\max\\big(dp[i-1][j],\\; dp[i-1][j - w_i] + v_i\\big) & j \\ge w_i \\end{cases}'}</MB>
          <p>
            Chứng minh: xét một cách chọn tốt nhất cho bài con <M>{'(i, j)'}</M>. Nếu nó không chứa vật <M>{'i'}</M>, nó là một cách chọn hợp lệ của <M>{'(i-1, j)'}</M>, nên giá trị không quá{' '}
            <M>{'dp[i-1][j]'}</M>. Nếu nó chứa vật <M>{'i'}</M>, bỏ vật <M>{'i'}</M> ra được một cách chọn hợp lệ của <M>{'(i-1, j - w_i)'}</M>, nên giá trị không quá{' '}
            <M>{'dp[i-1][j-w_i] + v_i'}</M>. Ngược lại cả hai giá trị đều đạt được. Vậy <M>{'dp[i][j]'}</M> đúng bằng giá trị lớn hơn.
          </p>
          <p>
            <b>Cơ sở.</b> <M>{'dp[0][j] = 0'}</M> với mọi <M>{'j'}</M>: không có vật nào thì giá trị bằng 0.
          </p>
          <p>
            <b>Thứ tự tính.</b> Hàng <M>{'i'}</M> chỉ cần hàng <M>{'i - 1'}</M>, nên điền theo hàng tăng dần. Trong một hàng, thứ tự cột tùy ý.
          </p>
          <p>
            <b>Truy vết.</b> Đứng ở <M>{'(n, W)'}</M>. Nếu <M>{'dp[i][j] \\ne dp[i-1][j]'}</M> thì giá trị này chỉ đến từ nhánh chọn vật <M>{'i'}</M>: ghi vật <M>{'i'}</M> và đi lên{' '}
            <M>{'(i-1, j - w_i)'}</M>. Nếu bằng nhau thì có một cách tốt nhất không dùng vật <M>{'i'}</M>: đi thẳng lên <M>{'(i-1, j)'}</M>.
          </p>
          <p>
            <b>Bản một chiều.</b> Bất biến: trước lượt vật <M>{'i'}</M>, <M>{'f[j] = dp[i-1][j]'}</M> với mọi <M>{'j'}</M>. Trong lượt, j giảm dần. Khi tính <M>{'f[j]'}</M>, mọi ô{' '}
            <M>{'f[k]'}</M> với <M>{'k < j'}</M> chưa được động tới, nên <M>{'f[j - w_i] = dp[i-1][j - w_i]'}</M>. Vì vậy giá trị mới đúng bằng <M>{'dp[i][j]'}</M>. Cái giá của bản một
            chiều: mất thông tin để truy vết.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Có <M>{'(n + 1)(W + 1)'}</M> ô, mỗi ô tính trong <M>{'O(1)'}</M>: thời gian <M>{'O(nW)'}</M>. Bảng đầy đủ tốn <M>{'O(nW)'}</M> bộ nhớ, khoảng 80 MB với <M>{'n = 100'}</M>,{' '}
            <M>{'W = 10^5'}</M> và kiểu long long. Bản một chiều chỉ tốn <M>{'O(W)'}</M>.
          </p>
          <p>
            Chú ý: <M>{'O(nW)'}</M> phụ thuộc vào <b>giá trị</b> của <M>{'W'}</M>, không chỉ số lượng vật. Nếu <M>{'W = 10^9'}</M> thì không dùng được cách này (xem bài luyện tập 4 và bài
            B14).
          </p>
          <ul>
            <li>
              C++: <M>{'nW'}</M> tới khoảng <M>{'10^8'}</M> phép tính đơn giản vẫn kịp 1 giây; bộ nhớ thường hết trước, khi đó dùng bản một chiều.
            </li>
            <li>
              Python: vòng lặp lồng nhau kịp khoảng <M>{'nW \\le 5 \\cdot 10^6'}</M> trong 1 giây. Với giới hạn của đề (<M>{'10^7'}</M> ô, chạy cả bản hai chiều lẫn một chiều), bản Python
              dưới đây đúng nhưng vượt 1 giây: xem số đo. Nếu đề chỉ hỏi giá trị, bỏ bảng hai chiều đi.
            </li>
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
            Chương trình tính giá trị lớn nhất bằng cả hai cách để em đối chiếu. Khi đi thi, nếu đề chỉ hỏi giá trị thì chỉ cần hàm <code>best1D</code>.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Duyệt j tăng dần ở bản một chiều"
          why={
            <p>
              Một vật (w = 2, v = 3), W = 4. Duyệt tăng: f[2] = 3, rồi f[4] = f[2] + 3 = 6, tức vật bị lấy hai lần. Đáp án đúng là 3. Duyệt tăng chính là lời giải của cái túi không giới hạn (bài
              E8).
            </p>
          }
          wrong={'for (int j = w[i]; j <= W; j++)\n    f[j] = max(f[j], f[j - w[i]] + v[i]);'}
          right={'for (int j = W; j >= w[i]; j--)\n    f[j] = max(f[j], f[j - w[i]] + v[i]);'}
        />
        <Mistake
          title="2. Tràn số khi cộng giá trị"
          why={<p>100 vật, mỗi vật giá trị tới 10^9, tổng tới 10^11, vượt giới hạn int (khoảng 2,1·10^9).</p>}
          wrong={'vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));'}
          right={'vector<vector<long long>> dp(n + 1, vector<long long>(W + 1, 0));'}
        />
        <Mistake
          title="3. Lấy ô cùng hàng ở bảng hai chiều"
          why={<p>dp[i][j − w[i]] đã có thể chứa vật i, nên vật i bị lấy nhiều lần. Phải lấy ở hàng i − 1.</p>}
          wrong={'dp[i][j] = max(dp[i - 1][j], dp[i][j - w[i]] + v[i]);'}
          right={'dp[i][j] = max(dp[i - 1][j], dp[i - 1][j - w[i]] + v[i]);'}
        />
        <Mistake
          title="4. Quên điều kiện j ≥ w[i]"
          why={<p>Khi j &lt; w[i], chỉ số j − w[i] âm: đọc ngoài mảng trong C++, còn trong Python thì lặng lẽ đọc từ cuối danh sách và cho kết quả sai.</p>}
          wrong={'dp[i][j] = max(dp[i - 1][j], dp[i - 1][j - w[i]] + v[i]);'}
          right={'dp[i][j] = dp[i - 1][j];\nif (j >= w[i])\n    dp[i][j] = max(dp[i][j], dp[i - 1][j - w[i]] + v[i]);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <p>Nghĩ đến cái túi 0/1 khi:</p>
          <ul>
            <li>Mỗi đối tượng được chọn hoặc không, có một "chi phí" cộng dồn bị giới hạn và một "lợi ích" cần tối ưu.</li>
            <li>Giới hạn chi phí W nhỏ (tới khoảng 10^5 đến 10^6) để bảng theo W vừa thời gian.</li>
            <li>Các biến thể: có chia được thành hai phần bằng nhau không, đếm số tập con có tổng bằng S, chọn đề thi đủ thời gian.</li>
          </ul>
          <p>Không dùng được, hoặc dùng biến thể khác, khi:</p>
          <ul>
            <li>W rất lớn nhưng tổng giá trị nhỏ: đổi vai, quy hoạch động theo giá trị (bài luyện tập 4).</li>
            <li>W rất lớn và n ≤ 40: chia đôi tập (bài B14).</li>
            <li>Mỗi vật có nhiều chiếc hoặc không giới hạn: bài E8. Được cắt vật: tham lam (bài D4).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chia kẹo công bằng',
              level: 'dễ',
              statement: <p>Có n túi kẹo, túi i có a_i viên (n ≤ 100, a_i ≤ 100). Có chia được các túi cho hai bạn sao cho số kẹo hai bạn bằng nhau không? Không được mở túi.</p>,
              hints: [<>Tổng S phải chẵn. Câu hỏi trở thành: có tập con nào tổng đúng bằng S / 2?</>, <>Đây là cái túi với giá trị kiểu đúng/sai.</>],
              solution: <p>can[0] = true; với mỗi túi, duyệt j từ S/2 giảm về a_i: can[j] = can[j] || can[j − a_i]. Trả lời can[S/2]. O(n · S).</p>,
            },
            {
              title: 'Đếm số cách đủ khối lượng',
              level: 'trung bình',
              statement: <p>Có n vật (n ≤ 100), vật i nặng w_i. Đếm số tập con có tổng khối lượng đúng bằng W (W ≤ 10^5), lấy dư cho 10^9 + 7.</p>,
              hints: [<>Thay max bằng phép cộng.</>, <>Cơ sở: cách chọn rỗng có tổng 0.</>],
              solution: <p>cnt[0] = 1; với mỗi vật, duyệt j giảm dần: cnt[j] = (cnt[j] + cnt[j − w_i]) mod (10^9 + 7). Đáp án cnt[W].</p>,
            },
            {
              title: 'Ba lô hai giới hạn',
              level: 'trung bình',
              statement: <p>Mỗi vật có khối lượng, thể tích và giá trị. Ba lô giới hạn khối lượng W ≤ 200 và thể tích V ≤ 200; n ≤ 100. Tìm tổng giá trị lớn nhất.</p>,
              hints: [<>Trạng thái cần thêm một chiều cho thể tích.</>],
              solution: <p>f[j][k] với j là khối lượng, k là thể tích. Với mỗi vật, duyệt cả j và k giảm dần. O(n · W · V) = 4 · 10^6.</p>,
            },
            {
              title: 'Ba lô rất lớn, giá trị nhỏ',
              level: 'khó',
              statement: <p>n ≤ 100, W ≤ 10^9, w_i ≤ 10^9, v_i ≤ 1000. Tìm tổng giá trị lớn nhất.</p>,
              hints: [<>Bảng theo W có 10^9 cột, không được. Tổng giá trị tối đa chỉ 10^5.</>, <>Đổi vai: với mỗi tổng giá trị, khối lượng nhỏ nhất cần dùng là bao nhiêu?</>],
              solution: (
                <p>
                  g[s] = khối lượng nhỏ nhất để đạt đúng tổng giá trị s; g[0] = 0, còn lại vô cùng. Với mỗi vật, duyệt s giảm dần: g[s] = min(g[s], g[s − v_i] + w_i). Đáp án là s lớn nhất có
                  g[s] ≤ W. O(n · tổng v) = 10^7.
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
