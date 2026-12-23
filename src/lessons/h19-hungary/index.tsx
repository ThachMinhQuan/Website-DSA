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
        <Problem name="Phân công" file={meta.problemFile}>
          <p>
            Xưởng có n thợ và n việc. Thợ i làm việc j tốn a[i][j]. Mỗi thợ nhận đúng một việc, mỗi việc giao cho đúng một thợ. Tìm cách giao có tổng chi phí nhỏ nhất.
          </p>
          <p>Dòng 1 in tổng nhỏ nhất. Dòng 2 in n số: việc giao cho thợ 1, 2, …, n. Nhiều cách thì in cách nào cũng được.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 150; 0 ≤ a[i][j] ≤ 10<sup>6</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Thử n! cách là không thể, tham lam thì sai (ví dụ 2). Hungary giữ hai dãy <b>thế vị</b>: u[i] cho thợ, v[j] cho việc, sao cho mọi ô có <b>chi phí rút gọn</b> a[i][j] − u[i] − v[j] ≥ 0.
          </p>
          <ul>
            <li>
              Ô rút gọn bằng 0 là <b>cạnh chặt</b>. Nếu giao được toàn bộ bằng cạnh chặt thì tổng = Σu + Σv, mà không cách nào rẻ hơn được: xong.
            </li>
            <li>Thêm lần lượt từng thợ. Như Kuhn (H13), tìm đường luân phiên tới một việc trống, nhưng chỉ đi trên cạnh chặt.</li>
            <li>
              Kẹt (không còn cạnh chặt ra khỏi cây) thì đổi thế vị: thợ trong cây cộng delta, việc trong cây trừ delta, với delta = rút gọn nhỏ nhất từ cây ra ngoài. Cạnh trong cây giữ nguyên, xuất hiện cạnh
              chặt mới, không ô nào âm.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[1].input} anchors={['hang', 'the', 'mo-rong', 'dao']} cols={['thợ', 'delta', 'việc mới', 'người giữ', 'tổng hiện tại']} caption="Ví dụ 2: thợ 2 lấy việc 1, thợ 1 chuyển sang việc 2" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Chặn dưới:</b> với cách giao σ bất kỳ, Σ a[i][σ(i)] = Σ (rút gọn) + Σu + Σv ≥ Σu + Σv, vì rút gọn ≥ 0.
          </p>
          <p>
            <b>Đạt được:</b> thuật toán chỉ ghép bằng cạnh chặt, và đổi thế vị không làm cạnh đã ghép (cả hai đầu trong cây, hoặc cả hai ngoài cây) mất tính chặt. Khi đủ n cặp, tổng đúng bằng Σu + Σv: bằng chặn
            dưới, nên tối ưu. Trong cài đặt, cột ảo 0 gom toàn bộ phần dịch chuyển nên tổng chính là −v[0].
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi thợ mới cần tối đa n lần mở rộng (mỗi lần thêm một cột vào cây), mỗi lần O(n) nhờ minv. Tổng O(n³), bộ nhớ O(n²) cho ma trận.</p>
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
            p[j] là thợ đang giữ việc j; cột 0 là cột ảo giữ thợ đang được thêm. minv[j] là rút gọn nhỏ nhất từ cây tới cột j, way[j] là cột đứng trước j trên đường, dùng để đảo khi gặp việc trống.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Không giảm minv của cột ngoài cây"
          why={<p>Sau khi đổi thế vị, rút gọn từ cây tới cột ngoài giảm đúng delta; quên thì lần sau chọn sai cột.</p>}
          wrong={'if (used[j]) u[p[j]] += delta, v[j] -= delta;'}
          right={'if (used[j]) u[p[j]] += delta, v[j] -= delta;\nelse minv[j] -= delta;'}
        />
        <Mistake
          title="2. Lấy tổng bằng Σ a theo cách giao rồi quên long long"
          why={<p>150 × 10<sup>6</sup> vẫn vừa int, nhưng thế vị trung gian có thể lớn hơn; dùng long long cho chắc.</p>}
          wrong={'vector<int> u(n + 1), v(n + 1);'}
          right={'vector<long long> u(n + 1), v(n + 1);'}
        />
        <Mistake
          title="3. Không đặt lại minv, used cho mỗi thợ"
          why={<p>Cây đường luân phiên là riêng cho từng lần thêm thợ.</p>}
          wrong={'// khởi tạo minv, used một lần trước vòng for i'}
          right={'for (i ...) { fill(minv, INF); fill(used, 0); ... }'}
        />
        <Mistake
          title="4. Bài tìm lớn nhất"
          why={<p>Hungary tìm nhỏ nhất. Muốn lớn nhất thì đổi dấu chi phí (hoặc lấy M − a[i][j]).</p>}
          wrong={'// chạy nguyên với ma trận lợi nhuận'}
          right={'a[i][j] = -profit[i][j];   // đáp án = −(tổng nhỏ nhất)'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Ghép hoàn hảo n – n có trọng số, n tới vài trăm: Hungary O(n³).</li>
            <li>Số thợ và số việc khác nhau: thêm hàng hoặc cột giả chi phí 0 cho vuông.</li>
            <li>Nếu đồ thị thưa hoặc có sức chứa khác 1: dùng luồng chi phí nhỏ nhất (H18).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Ít thợ hơn việc',
              level: 'dễ',
              statement: <p>n thợ, k &gt; n việc, mỗi thợ làm một việc, không cần làm hết việc.</p>,
              hints: [<>Làm cho vuông.</>],
              solution: <p>Thêm k − n thợ giả, chi phí 0 với mọi việc. Hungary trên ma trận k × k.</p>,
            },
            {
              title: 'Lợi nhuận lớn nhất',
              level: 'dễ',
              statement: <p>Thợ i làm việc j mang lại lợi nhuận b[i][j]. Giao để tổng lợi nhuận lớn nhất.</p>,
              hints: [<>Đổi sang chi phí.</>],
              solution: <p>a[i][j] = M − b[i][j] với M = max b; đáp án = n · M − tổng nhỏ nhất.</p>,
            },
            {
              title: 'Ghép điểm',
              level: 'trung bình',
              statement: <p>n điểm đỏ, n điểm xanh trên mặt phẳng. Ghép mỗi đỏ với một xanh để tổng khoảng cách Manhattan nhỏ nhất.</p>,
              hints: [<>Ma trận chi phí là khoảng cách.</>],
              solution: <p>a[i][j] = |x_i − x_j| + |y_i − y_j|, chạy Hungary.</p>,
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
