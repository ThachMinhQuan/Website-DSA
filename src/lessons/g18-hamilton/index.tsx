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
        <Problem name="Hành trình tham quan" file={meta.problemFile}>
          <p>
            Khu di tích có n điểm tham quan và m lối đi thẳng hai chiều giữa các cặp điểm. Đoàn khách muốn đi qua <b>mỗi điểm đúng một lần</b> (xuất phát và kết thúc ở đâu cũng được), mỗi bước đi theo một
            lối đi thẳng. Nếu được, in <code>YES</code> và hành trình <b>nhỏ nhất theo thứ tự từ điển</b>; nếu không, in <code>NO</code>.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 16; không có lối đi từ một điểm vào chính nó, không có hai lối đi cùng một cặp.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Đây là <b>đường đi Hamilton</b>. Khác hẳn đường Euler: không có điều kiện đơn giản nào để kiểm tra, bài toán là NP-khó. Với n nhỏ ta <b>quay lui</b>: thử điểm xuất phát rồi thử từng láng giềng
            chưa thăm, đi sâu tới khi qua đủ n điểm hoặc kẹt thì lùi lại. Thử theo thứ tự tăng dần thì hành trình tìm thấy đầu tiên là nhỏ nhất theo từ điển.
          </p>
          <p>
            Quay lui thuần có thể tốn cỡ n! bước. Nhận xét: phần đường còn lại chỉ phụ thuộc vào <b>tập đã thăm</b> (mask) và <b>đỉnh đang đứng</b>. Nếu trạng thái (mask, v) đã từng thất bại thì lần sau
            gặp lại cũng thất bại. Ghi nhớ các trạng thái hỏng, số trạng thái tối đa chỉ 2ⁿ · n: đây là cầu nối sang QHĐ bitmask của bài E12 (người du lịch).
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'6 7\n1 2\n1 3\n2 3\n3 4\n2 5\n4 6\n5 6'} anchors={['vao', 'nho', 'that-bai', 'du']} cols={['đường', 'mask']} caption="Bộ “Cần lùi nhiều”: mask viết bit của điểm 1 ở bên phải" />
        <Callout>
          <p>Trong khung mô phỏng, chọn "Quay lui thuần" ở ô tuỳ chọn rồi chạy bộ "Khối đầy đủ và điểm lẻ loi" để so số lời gọi với bản có nhớ.</p>
        </Callout>
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Thứ tự từ điển:</b> quay lui liệt kê các đường theo thứ tự từ điển (điểm xuất phát tăng dần, ở mỗi bước láng giềng tăng dần). Đường hợp lệ gặp đầu tiên vì vậy nhỏ nhất.
          </p>
          <p>
            <b>Nhớ không làm mất lời giải:</b> ta chỉ bỏ qua (mask, w) khi trước đó đã thử toàn bộ cách đi tiếp từ đúng trạng thái này mà thất bại. Cách đi tiếp chỉ phụ thuộc vào đỉnh đang đứng và các đỉnh
            chưa thăm, nên lần này cũng không có lời giải.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi trạng thái (mask, v) được mở rộng nhiều nhất một lần, mỗi lần duyệt tối đa n láng giềng: O(2ⁿ · n²) thời gian, O(2ⁿ · n) bộ nhớ. Với n = 16: khoảng 1,6·10<sup>7</sup> phép thử ở trường hợp
            xấu nhất.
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
            Đánh số đỉnh từ 0 để bit thứ v của mask ứng với đỉnh v. Đệ quy ở đây sâu tối đa n = 16 tầng nên không lo tràn ngăn xếp. Chỉ nhớ trạng thái <b>thất bại</b>: trạng thái thành công thì đã dừng
            ngay.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Quên bỏ đỉnh khỏi đường khi lùi"
          why={<p>Đường in ra chứa cả các đỉnh của nhánh đã thất bại.</p>}
          wrong={'dead[mask][v] = 1;\nreturn false;'}
          right={'dead[mask][v] = 1;\npath.pop_back();\nreturn false;'}
        />
        <Mistake
          title="2. Chỉ nhớ đỉnh, không nhớ tập đã thăm"
          why={<p>"Từ v thất bại" chỉ đúng với một tập đã thăm cụ thể; tập khác có thể thành công. Nhớ theo v đơn lẻ làm mất lời giải.</p>}
          wrong={'bool deadAt[16];  // dead[v]'}
          right={'vector<vector<char>> dead(1 << n, vector<char>(n));  // dead[mask][v]'}
        />
        <Mistake
          title="3. Dừng ở lời giải đầu tiên của một điểm xuất phát lớn"
          why={<p>Thử điểm xuất phát không theo thứ tự tăng thì đường tìm được không nhỏ nhất theo từ điển.</p>}
          wrong={'for (int s = n - 1; s >= 0; s--) if (dfs(s, 1 << s)) ...'}
          right={'for (int s = 0; s < n; s++) if (dfs(s, 1 << s)) ...'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Qua mỗi điểm đúng một lần", n rất nhỏ (≤ 16–20): quay lui có nhớ hoặc QHĐ bitmask.</li>
            <li>Có chi phí và cần nhỏ nhất: bài người du lịch (E12), dp[mask][v] = chi phí nhỏ nhất.</li>
            <li>n lớn mà đề vẫn hỏi Hamilton: thường có cấu trúc đặc biệt (lưới, giải đấu vòng tròn, đồ thị đầy đủ).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm số đường Hamilton',
              level: 'trung bình',
              statement: <p>Đếm số đường Hamilton bắt đầu ở 1 và kết thúc ở n (n ≤ 18), theo modulo 10⁹ + 7.</p>,
              hints: [<>cnt[mask][v] = số cách đi từ 1, thăm đúng mask, đang ở v.</>],
              solution: <p>QHĐ bitmask: cnt[mask | w][w] += cnt[mask][v] với w kề v, w ∉ mask. O(2ⁿ · n²).</p>,
            },
            {
              title: 'Chu trình Hamilton',
              level: 'trung bình',
              statement: <p>Kiểm tra có chu trình đi qua mọi đỉnh một lần rồi về chỗ cũ.</p>,
              hints: [<>Cố định đỉnh xuất phát 1 (chu trình đi qua mọi đỉnh nên đi qua 1).</>],
              solution: <p>Tìm đường Hamilton bắt đầu ở 1, kết thúc ở một đỉnh kề 1.</p>,
            },
            {
              title: 'Giải đấu vòng tròn',
              level: 'khó',
              statement: <p>n đội thi đấu vòng tròn, mỗi trận có thắng thua. Luôn xếp được dãy đội mà đội trước thắng đội sau. Hãy xếp với n ≤ 1000.</p>,
              hints: [<>Chèn từng đội vào dãy đang có bằng tìm kiếm nhị phân.</>],
              solution: <p>Đồ thị giải đấu luôn có đường Hamilton. Chèn đội mới vào vị trí i đầu tiên mà nó thắng đội thứ i: O(n log n) phép so.</p>,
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
