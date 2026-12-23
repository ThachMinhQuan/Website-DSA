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
        <Problem name="Gộp đá" file={meta.problemFile}>
          <p>
            Có n đống đá xếp thành một hàng, đống thứ i có a<sub>i</sub> viên. Mỗi lần chọn hai đống <b>kề nhau</b> gộp thành một, chi phí bằng tổng số đá của hai đống đó. Gộp đến khi còn một đống.
            Tổng chi phí nhỏ nhất là bao nhiêu?
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 300, 1 ≤ a<sub>i</sub> ≤ 10<sup>6</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Nhìn từ cuối: lần gộp cuối cùng ghép hai đống, một đống là kết quả gộp đoạn l..k, đống kia là đoạn k+1..r. Hai nửa đó được gộp độc lập với nhau. Vậy với mỗi đoạn:
          </p>
          <p>
            <M>{'dp[l][r] = \\min_{l \\le k < r} \\big(dp[l][k] + dp[k+1][r]\\big) + \\text{tổng}(l..r)'}</M>
          </p>
          <p>
            với dp[i][i] = 0. Tổng đoạn lấy từ mảng cộng dồn trong O(1). Đây là mẫu chung của <b>QHĐ trên đoạn</b>: trạng thái là một đoạn, chuyển trạng thái là chọn điểm cắt. Nhân dãy ma trận
            có cùng khung, chỉ thay phần chi phí lần cuối thành p<sub>l−1</sub>·p<sub>k</sub>·p<sub>r</sub>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Bảng chỉ dùng nửa trên đường chéo. Hai mũi tên chỉ hai đoạn con ứng với điểm cắt k. Bước cuối tô các đoạn trong cách gộp tối ưu.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'3\n1 2 3'} anchors={['cat', 'cong']} cols={['l', 'r', 'k', 'tốt nhất']} caption="Ba đống 1, 2, 3" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Trong mọi cách gộp đoạn l..r, đống cuối cùng được ghép từ hai đống, và mỗi đống là một đoạn liên tiếp (chỉ gộp đống kề nhau) nên có dạng l..k và k+1..r với k nào đó. Chi phí bằng chi phí
            gộp hai đoạn con cộng tổng đoạn. Hai đoạn con không ảnh hưởng nhau, nên mỗi đoạn con phải được gộp tối ưu. Thử mọi k là xét đủ mọi khả năng.
          </p>
          <p>
            Tham lam "gộp cặp kề nhỏ nhất trước" thì sai: với 3 2 2 3 nó gộp 2 + 2 trước và tốn 21, còn tối ưu là (3 2)(2 3) tốn 20.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            O(n²) đoạn, mỗi đoạn O(n) điểm cắt: O(n³) ≈ n³/6 = 4,5·10<sup>6</sup> với n = 300. Bộ nhớ O(n²). Bài gộp đá còn tăng tốc được lên O(n²) bằng tối ưu Knuth (E25).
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
          maxHeight="30rem"
        />
        <Callout>
          <p>
            Bản Python giữ thêm bảng <code>col</code> (dp theo cột) để lấy cả dãy dp[k+1][r] bằng một lát cắt, rồi tính min của tổng từng cặp bằng <code>map(add, ...)</code> thay vì vòng k viết tay.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Duyệt l, r theo thứ tự thường"
          why={<p>Với l tăng dần, dp[k+1][r] (k + 1 &gt; l) chưa được tính.</p>}
          wrong={'for (int l = 1; l <= n; l++)\n    for (int r = l + 1; r <= n; r++) ...'}
          right={'for (int len = 2; len <= n; len++)\n    for (int l = 1; l + len - 1 <= n; l++) { int r = l + len - 1; ... }'}
        />
        <Mistake
          title="2. Cho k chạy tới r"
          why={<p>k = r làm đoạn phải k+1..r rỗng, dp[r+1][r] là giá trị rác (thường 0) và kết quả nhỏ sai.</p>}
          wrong={'for (int k = l; k <= r; k++)'}
          right={'for (int k = l; k < r; k++)'}
        />
        <Mistake
          title="3. Tràn int"
          why={<p>Chi phí tới khoảng n · tổng = 300 · 3·10^8, vượt 2^31.</p>}
          wrong={'vector<vector<int>> dp(n + 2, vector<int>(n + 2));'}
          right={'vector<vector<long long>> dp(n + 2, vector<long long>(n + 2));'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Gộp, nhân, cắt các phần tử kề nhau và thứ tự thao tác ảnh hưởng chi phí: QHĐ trên đoạn.</li>
            <li>Đề có n ≤ 300 đến 500: thường là O(n³).</li>
            <li>Bài trên vòng tròn: nhân đôi dãy, chạy trên 2n, lấy min các đoạn dài n.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nhân dãy ma trận',
              level: 'dễ',
              statement: <p>n ma trận, ma trận i cỡ p<sub>i−1</sub>×p<sub>i</sub>. Số phép nhân ít nhất?</p>,
              hints: [<>Chi phí lần nhân cuối phụ thuộc k.</>],
              solution: <p>dp[l][r] = min_k dp[l][k] + dp[k+1][r] + p[l−1]·p[k]·p[r].</p>,
            },
            {
              title: 'Gộp đá vòng tròn',
              level: 'trung bình',
              statement: <p>Các đống xếp thành vòng tròn, đống n kề đống 1.</p>,
              hints: [<>Nhân đôi dãy.</>],
              solution: <p>Chạy QHĐ trên dãy a₁..aₙa₁..aₙ, đáp án min dp[i][i+n−1] với i = 1..n.</p>,
            },
            {
              title: 'Xóa xâu',
              level: 'khó',
              statement: <p>Mỗi lần xóa một đoạn ký tự giống nhau liên tiếp. Ít nhất bao nhiêu lần để xóa hết xâu?</p>,
              hints: [<>Xét s[l]: xóa riêng, hoặc xóa chung với một s[k] = s[l] sau khi đã xóa hết l+1..k−1.</>],
              solution: <p>dp[l][r] = min(1 + dp[l+1][r], min_(s[k]=s[l]) dp[l+1][k−1] + dp[k][r]).</p>,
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
