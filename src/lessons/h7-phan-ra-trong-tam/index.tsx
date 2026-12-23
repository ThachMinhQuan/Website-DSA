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
        <Problem name="Cặp đèn" file={meta.problemFile}>
          <p>
            Công viên có n cột đèn nối bởi n − 1 dây cáp thành một cây. Hai cột đèn tạo hiệu ứng đẹp khi đường cáp giữa chúng đi qua đúng K dây. Đếm số cặp cột (không tính thứ tự) như vậy.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ K ≤ n ≤ 5·10<sup>4</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>BFS từ mọi đỉnh tốn O(n²). Chia để trị trên cây:</p>
          <ol>
            <li>
              Chọn một đỉnh c. Mọi đường đi hoặc <b>qua c</b>, hoặc nằm trọn trong một mảnh sau khi gỡ c.
            </li>
            <li>
              Đếm đường qua c: duyệt từng mảnh, tính độ sâu (khoảng cách tới c). Đỉnh ở độ sâu d ghép được với cnt[K − d] đỉnh ở các mảnh <b>trước</b> (cnt[0] = 1 là chính c). Đếm xong mới cộng độ sâu
              của mảnh vào cnt.
            </li>
            <li>Gỡ c, làm lại với từng mảnh.</li>
          </ol>
          <p>
            Chọn c là <b>trọng tâm</b> (H4) thì mỗi mảnh có ≤ một nửa số đỉnh, nên chỉ có O(log n) tầng, mỗi tầng tổng cộng O(n) việc. Các trọng tâm xếp theo tầng tạo thành <b>cây trọng tâm</b>.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['tam', 'dem', 'go']} cols={['trọng tâm', 'cỡ', 'mảnh', 'ans']} caption="Ví dụ 1: K = 3" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Mỗi cặp được đếm đúng một lần:</b> xét cặp (x, y), gọi c là trọng tâm đầu tiên bị gỡ trên đường x–y. Trước đó x và y luôn cùng một thành phần; khi xử lý c, chúng ở hai mảnh khác nhau (hoặc
            một trong hai là c), đường giữa chúng qua c dài d(x) + d(y). Cặp được đếm lúc này và không bao giờ nữa, vì sau đó x, y ở hai thành phần khác nhau.
          </p>
          <p>
            <b>Thời gian:</b> trọng tâm làm mỗi mảnh ≤ một nửa, nên mỗi đỉnh nằm trong ≤ log₂ n + 1 thành phần. Ở mỗi thành phần, mỗi đỉnh tốn O(1) (BFS và đếm).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>O(n log n) thời gian, O(n) bộ nhớ (mảng cnt cỡ thành phần, cấp mới cho mỗi trọng tâm).</p>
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
            Không đệ quy: danh sách <code>todo</code> giữ một đỉnh đại diện của mỗi thành phần chờ xử lý. Mảng <code>removed</code> đánh dấu các trọng tâm đã gỡ, mọi lượt BFS đều không đi qua chúng. cnt
            chỉ cần độ dài min(K, cỡ) + 1 vì không có đỉnh nào sâu hơn.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Thêm vào cnt trong lúc đang đếm"
          why={<p>Hai đỉnh cùng mảnh, độ sâu 1 và K − 1, bị ghép nhầm dù đường thật giữa chúng không qua trọng tâm.</p>}
          wrong={'for (int x : part) { ans += cnt[K - dep[x]]; cnt[dep[x]]++; }'}
          right={'for (int x : part) ans += cnt[K - dep[x]];\nfor (int x : part) cnt[dep[x]]++;'}
        />
        <Mistake
          title="2. Quên cnt[0] = 1"
          why={<p>Mất các cặp có một đầu là chính trọng tâm.</p>}
          wrong={'vector<long long> cnt(L, 0);'}
          right={'vector<long long> cnt(L, 0);\ncnt[0] = 1;'}
        />
        <Mistake
          title="3. Tính cỡ theo cả cây thay vì thành phần"
          why={<p>Sau khi gỡ, trọng tâm phải tính trong thành phần hiện tại (bỏ qua đỉnh đã gỡ), nếu không có thể chọn đỉnh đã gỡ hoặc mảnh không giảm nửa.</p>}
          wrong={'if (w != par[x]) big = max(big, sz[w]);'}
          right={'if (!removed[w] && w != par[x]) big = max(big, sz[w]);'}
        />
        <Mistake
          title="4. Đáp án tràn int"
          why={<p>Có tới n(n − 1)/2 ≈ 1,25·10<sup>9</sup> cặp, sát giới hạn int.</p>}
          wrong={'int ans = 0;'}
          right={'long long ans = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đếm hoặc tìm đường đi trên cây thoả điều kiện về độ dài, tổng trọng số: phân rã trọng tâm.</li>
            <li>Câu hỏi "đỉnh tô đỏ gần v nhất" có cập nhật: mỗi đỉnh lưu đáp án cho các tổ tiên trên cây trọng tâm, O(log n) mỗi thao tác.</li>
            <li>Nếu chỉ đường đi từ gốc hay cây con: thường đủ với DFS, trải cây (H1) hoặc gộp nhỏ vào lớn (H5).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Khoảng cách không quá K',
              level: 'khó',
              statement: <p>Đếm số cặp có khoảng cách ≤ K.</p>,
              hints: [<>Đếm cặp trong cả thành phần bằng hai con trỏ, trừ cặp cùng mảnh.</>],
              solution: <p>Gom độ sâu, sắp xếp, đếm cặp có tổng ≤ K bằng hai con trỏ; trừ đi số cặp tính được trong từng mảnh (độ sâu từ c). O(n log² n).</p>,
            },
            {
              title: 'Đèn đỏ gần nhất',
              level: 'rất khó',
              statement: <p>Lệnh "tô đỏ v", hỏi "khoảng cách từ v tới đèn đỏ gần nhất".</p>,
              hints: [<>best[c] = khoảng cách nhỏ nhất từ trọng tâm c tới đèn đỏ trong thành phần của c.</>],
              solution: <p>Tô đỏ v: với mọi tổ tiên c trên cây trọng tâm, best[c] = min(best[c], d(c, v)). Hỏi: min best[c] + d(c, v). Mỗi thao tác O(log n) tổ tiên.</p>,
            },
            {
              title: 'Đường có tổng bằng S',
              level: 'khó',
              statement: <p>Cạnh có trọng số; có đường nào tổng trọng số đúng S với ít cạnh nhất?</p>,
              hints: [<>Thay cnt bằng bảng "tổng → số cạnh ít nhất".</>],
              solution: <p>Tại mỗi trọng tâm giữ best[tổng] = số cạnh ít nhất; mảnh sau tra best[S − tổng]. Nhớ xoá bảng sau mỗi trọng tâm.</p>,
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
