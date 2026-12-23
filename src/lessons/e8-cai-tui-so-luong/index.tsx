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
        <Problem name="Túi có số lượng" file={meta.problemFile}>
          <p>
            Có n loại đồ vật. Loại i nặng w<sub>i</sub>, giá trị v<sub>i</sub> và trong kho còn c<sub>i</sub> món. Chọn số món mỗi loại (từ 0 đến c<sub>i</sub>) sao cho tổng khối lượng không quá W và tổng giá trị lớn nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 50, 1 ≤ W ≤ 5000, 1 ≤ w<sub>i</sub> ≤ 5000, 1 ≤ v<sub>i</sub> ≤ 10<sup>4</sup>, 1 ≤ c<sub>i</sub> ≤ 1000.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Bài này nằm giữa hai bài đã biết. Cái túi 0/1 (E7): mỗi món lấy tối đa một lần, duyệt j <b>giảm dần</b>. Cái túi không giới hạn: lấy bao nhiêu cũng được, duyệt j <b>tăng dần</b>.
          </p>
          <ul>
            <li>
              Nếu <M>{'c_i \\cdot w_i \\ge W'}</M> thì túi không chứa nổi quá c<sub>i</sub> món loại này, coi như không giới hạn.
            </li>
            <li>
              Ngược lại, tách c<sub>i</sub> món thành các gói 1, 2, 4, ..., 2<sup>k−1</sup> và phần dư. Mỗi gói thành một món của cái túi 0/1. Ví dụ c = 13 thành 1, 2, 4, 6.
            </li>
          </ul>
          <p>
            Chọn một tập con các gói cho ra đúng mọi số món từ 0 đến c<sub>i</sub>, nên không mất phương án nào. Số món cần xét giảm từ c<sub>i</sub> xuống khoảng log₂ c<sub>i</sub>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">
          Theo dõi hướng duyệt j. Đổi "Cách tách" sang "Sai chiều" để thấy duyệt xuôi các gói làm một gói bị lấy nhiều lần, cho kết quả vượt quá thực tế.
        </p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'1 7\n2 3 3'} anchors={['tach', 'nguoc']} cols={['j', 'dp[j]']} caption="Một loại: w = 2, v = 3, c = 3 → gói 1 món và gói 2 món" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Gọi các gói là 1, 2, ..., 2<sup>k−1</sup> và r (r = c − (2<sup>k</sup> − 1), 0 &lt; r ≤ 2<sup>k</sup>). Các gói lũy thừa hai ghép được mọi số từ 0 đến 2<sup>k</sup> − 1 (biểu diễn nhị phân). Thêm r thì
            được mọi số từ r đến c; hai khoảng này nối liền vì r ≤ 2<sup>k</sup>. Ngược lại, tổng các gói là đúng c nên không bao giờ vượt số lượng.
          </p>
          <p>
            Với loại có <M>{'c \\cdot w \\ge W'}</M>: bất kỳ phương án nào cũng chỉ chứa tối đa ⌊W / w⌋ ≤ c món loại đó, nên bỏ giới hạn không làm sinh phương án sai.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi gói tốn O(W), tổng số gói là <M>{'\\sum \\log c_i'}</M>: O(W · Σ log c<sub>i</sub>), khoảng 5000 · 50 · 10 = 2,5·10<sup>6</sup>. Tách từng món thì O(W · Σ c<sub>i</sub>) = 2,5·10<sup>8</sup>, quá chậm. Bộ nhớ
            O(W).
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
            Bản Python thay vòng j giảm dần bằng phép tính trên cả lát cắt: chụp lại <code>dp[: W − pw + 1]</code> trước, nên mọi dp[j − pw] đều là giá trị cũ. Kết quả giống hệt duyệt ngược nhưng nhanh hơn nhiều lần.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Duyệt gói theo chiều tăng"
          why={<p>dp[j − pw] có thể đã chứa gói này, gói bị lấy nhiều lần và vượt c.</p>}
          wrong={'for (int j = pw; j <= W; j++) dp[j] = max(dp[j], dp[j - pw] + pv);'}
          right={'for (int j = W; j >= pw; j--) dp[j] = max(dp[j], dp[j - pw] + pv);'}
        />
        <Mistake
          title="2. Quên phần dư khi tách"
          why={<p>c = 13 mà chỉ tách 1, 2, 4, 8 thì có thể lấy 15 món; chỉ tách 1, 2, 4 thì tối đa 7 món.</p>}
          wrong={'for (int k = 1; k <= c; k *= 2) packs.push_back(k);'}
          right={'for (int k = 1; c > 0; k *= 2) {\n    int take = min(k, c);\n    c -= take;\n    packs.push_back(take);\n}'}
        />
        <Mistake
          title="3. Tràn số khi nhân c · w"
          why={<p>c, w đến vài nghìn thì tích còn nhỏ, nhưng ở bài lớn hơn (c, w đến 10^9) tích int bị tràn.</p>}
          wrong={'int c, w;\nif (c * w >= W) ...'}
          right={'long long c, w;\nif (c * w >= W) ...'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Mỗi loại có tối đa c món" cùng một giới hạn tổng: cái túi có số lượng, tách nhị phân.</li>
            <li>"Lấy bao nhiêu cũng được": cái túi không giới hạn, một vòng j tăng dần.</li>
            <li>c rất lớn và W lớn (10^5 trở lên): cần hàng đợi đơn điệu theo lớp đồng dư (E22).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Không giới hạn thuần',
              level: 'dễ',
              statement: <p>Mọi loại đều lấy bao nhiêu cũng được. Giá trị lớn nhất?</p>,
              hints: [<>Một vòng j tăng dần cho từng loại.</>],
              solution: <p>for mỗi loại: for j = w..W: dp[j] = max(dp[j], dp[j − w] + v). O(n·W).</p>,
            },
            {
              title: 'Đủ đúng W',
              level: 'trung bình',
              statement: <p>Phải lấp đầy đúng W. Không lấp được thì in −1.</p>,
              hints: [<>Khởi tạo dp[0] = 0, các ô khác âm vô cực.</>],
              solution: <p>Giữ nguyên công thức, bỏ qua dp[j − pw] âm vô cực. Đáp án dp[W], âm vô cực thì in −1.</p>,
            },
            {
              title: 'Đổi ít đồng nhất',
              level: 'trung bình',
              statement: <p>Có c<sub>i</sub> đồng mệnh giá a<sub>i</sub>. Trả đúng S với ít đồng nhất.</p>,
              hints: [<>Gói k đồng có "giá trị" k, cần min thay vì max.</>],
              solution: <p>Tách nhị phân, dp[j] = min(dp[j], dp[j − k·a] + k), duyệt j giảm dần, dp ban đầu là vô cực trừ dp[0] = 0.</p>,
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
