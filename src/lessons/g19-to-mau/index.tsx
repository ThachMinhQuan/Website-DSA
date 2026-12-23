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
        <Problem name="Phân tần số" file={meta.problemFile}>
          <p>
            Có n trạm phát sóng. m cặp trạm ở gần nhau: hai trạm trong một cặp phải dùng <b>hai tần số khác nhau</b> để không nhiễu. Tần số đánh số 1, 2, 3, ... Hãy dùng <b>ít tần số nhất</b>; trong các
            cách ít tần số nhất, in cách có dãy (tần số trạm 1, trạm 2, ..., trạm n) <b>nhỏ nhất theo thứ tự từ điển</b>.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 13; không có cặp nào lặp lại hay gồm một trạm với chính nó. Dòng 1 in số tần số k, dòng 2 in n số là tần số của từng trạm.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Coi trạm là đỉnh, cặp gần nhau là cạnh, tần số là <b>màu</b>: cần tô màu đỉnh sao cho hai đỉnh kề nhau khác màu, dùng ít màu nhất. Số màu ít nhất gọi là <b>sắc số</b>. Với đồ thị tổng quát chưa
            ai biết cách tính nhanh (bài toán NP-khó), nên với n nhỏ ta làm hai bước:
          </p>
          <ol>
            <li>
              <b>Tô tham lam</b> theo thứ tự 1..n: mỗi đỉnh lấy màu nhỏ nhất mà các láng giềng đã tô chưa dùng. Rất nhanh, cho một cách tô hợp lệ với ub màu, nhưng <b>không chắc ít nhất</b>: ở ví dụ 1,
              vòng 6 đỉnh chỉ cần 2 màu mà tham lam dùng 3.
            </li>
            <li>
              <b>Quay lui</b> thử k = 1, 2, ..., ub − 1: tô lần lượt đỉnh 1..n, mỗi đỉnh thử màu từ nhỏ đến lớn. k đầu tiên tô được là sắc số, và cách tô tìm thấy đầu tiên là nhỏ nhất theo từ điển. Nếu
              không k nào nhỏ hơn ub được thì giữ cách tô tham lam.
            </li>
          </ol>
          <p>
            <b>Đồ thị phẳng</b> (vẽ được trên mặt phẳng mà các cạnh không cắt nhau) có tính chất đặc biệt. Công thức Euler: đồ thị phẳng liên thông có V đỉnh, E cạnh, chia mặt phẳng thành F miền thì{' '}
            <b>V − E + F = 2</b>. Mỗi miền được bao bởi ít nhất 3 cạnh, mỗi cạnh giáp nhiều nhất 2 miền, nên 3F ≤ 2E, suy ra <b>E ≤ 3V − 6</b> (V ≥ 3). Vì thế luôn có một đỉnh bậc ≤ 5: gỡ nó ra, tô phần
            còn lại, rồi gắn lại với màu chưa bị 5 láng giềng dùng, chứng minh đồ thị phẳng tô được bằng 6 màu. Định lý bốn màu (chứng minh bằng máy tính năm 1976) nói 4 màu là đủ.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['tham-lam', 'thu-k', 'to', 'trung', 'xong']} cols={['k', 'màu']} caption="Ví dụ 1: tham lam dùng 3 màu, quay lui tìm được cách tô 2 màu" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Sắc số đúng:</b> k được thử tăng dần; với mỗi k quay lui xét mọi cách tô (trừ các bản sao chỉ khác tên màu), nên k đầu tiên thành công là nhỏ nhất. Cách tô tham lam dùng ub màu nên sắc số ≤
            ub.
          </p>
          <p>
            <b>Cắt bản sao không mất lời giải:</b> lấy một cách tô bất kỳ, đổi tên màu theo thứ tự xuất hiện (màu của đỉnh 1 thành 1, màu mới đầu tiên gặp sau đó thành 2, ...). Ta được cách tô vẫn hợp lệ,
            cùng số màu, thoả điều kiện "màu ≤ màu lớn nhất trước đó + 1" và không lớn hơn cách cũ theo từ điển.
          </p>
          <p>
            <b>Nhỏ nhất theo từ điển:</b> quay lui tô đỉnh theo thứ tự 1..n, màu từ nhỏ đến lớn, nên lời giải gặp đầu tiên nhỏ nhất. Khi k = ub, cách tô tham lam cũng là nhỏ nhất: mỗi đỉnh nhận màu nhỏ nhất
            có thể, và không bao giờ phải quay lui vì luôn có màu dư.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Tham lam: O(n²) (hoặc O(n + m) với danh sách kề). Quay lui: mỗi tầng thử tối đa k màu, kiểm tra một màu chỉ mất một phép AND trên bit, nên tệ nhất cỡ kⁿ nút; cắt bản sao làm số nút giảm mạnh
            (số cách chia n đỉnh thành ≤ k nhóm). Bộ xấu nhất là các đỉnh "dễ" đứng trước một khối khó ở cuối: quay lui phải thử hết cách tô các đỉnh đầu.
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
            used[c] là tập bit các đỉnh đang mang màu c, adj[v] là tập bit láng giềng của v. Màu c dùng được cho v khi <code>used[c] &amp; adj[v]</code> bằng 0: kiểm tra mọi láng giềng chỉ trong một phép
            tính.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Tin rằng tô tham lam là tối ưu"
          why={<p>Ví dụ 1 là vòng 6 đỉnh, cần 2 màu, nhưng tham lam theo thứ tự 1..6 dùng 3 màu. Tham lam chỉ cho cận trên.</p>}
          wrong={'cout << ub << "\\n";  // in luôn số màu của tham lam'}
          right={'for (k = 1; k < ub; k++) {\n    used.assign(k + 1, 0);\n    if (paint(0, 0)) break;\n}'}
        />
        <Mistake
          title="2. Quên gỡ màu khi quay lui"
          why={<p>Đỉnh v vẫn nằm trong used[c] khi chuyển sang màu khác, làm các đỉnh sau tưởng có xung đột không có thật.</p>}
          wrong={'used[c] |= 1 << v;\nif (paint(v + 1, max(top, c))) return true;'}
          right={'used[c] |= 1 << v;\nif (paint(v + 1, max(top, c))) return true;\nused[c] ^= 1 << v;'}
        />
        <Mistake
          title="3. Không xoá mảng used khi chuyển sang k mới"
          why={<p>Lần thử k trước thất bại vẫn có thể để lại bit (nếu cài đặt khác đi), và mảng cần đủ k + 1 phần tử cho màu 1..k.</p>}
          wrong={'for (k = 1; k < ub; k++)\n    if (paint(0, 0)) break;'}
          right={'for (k = 1; k < ub; k++) {\n    used.assign(k + 1, 0);\n    if (paint(0, 0)) break;\n}'}
        />
        <Mistake
          title="4. Viết 1 << greedy[u] khi màu có thể vượt 31"
          why={<p>Ở bài này n ≤ 13 nên màu ≤ 13, an toàn. Với n lớn hơn, tập màu bị cấm phải dùng mảng đánh dấu thay vì bit.</p>}
          wrong={'int ban = 0;\nban |= 1 << greedy[u];  // n tới 100'}
          right={'vector<char> ban(n + 2, 0);\nban[greedy[u]] = 1;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Hai đối tượng liên quan phải khác nhóm/khác ca/khác tần số, dùng ít nhóm nhất": tô màu đồ thị.</li>
            <li>Hỏi 2 nhóm có đủ không: kiểm tra hai phía bằng BFS (G6), không cần quay lui.</li>
            <li>n nhỏ (≤ 15–20), cần đúng sắc số: quay lui có cắt bản sao, hoặc QHĐ trên tập con.</li>
            <li>Chỉ cần "một cách tô không quá Δ + 1 màu" (Δ là bậc lớn nhất): tham lam là đủ, chạy với n lớn.</li>
            <li>Đề nói đồ thị phẳng (bản đồ, mạch in): luôn có đỉnh bậc ≤ 5, E ≤ 3V − 6.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Xếp lịch thi',
              level: 'dễ',
              statement: <p>n môn thi, một số cặp môn có chung thí sinh nên không thi cùng buổi. Xếp lịch bằng tham lam với không quá (bậc lớn nhất + 1) buổi, n ≤ 10⁵.</p>,
              hints: [<>Mỗi môn lấy buổi nhỏ nhất mà các môn xung đột đã xếp chưa dùng.</>],
              solution: <p>Tham lam với mảng đánh dấu màu bị cấm, xoá lại sau mỗi đỉnh: O(n + m). Mỗi đỉnh có tối đa Δ láng giềng nên luôn có màu trong 1..Δ + 1.</p>,
            },
            {
              title: 'Kiểm tra đồ thị phẳng nhanh',
              level: 'trung bình',
              statement: <p>Cho V và E của một đồ thị đơn. Nếu V ≥ 3 và E &gt; 3V − 6, kết luận gì? Đồ thị K5 (5 đỉnh nối đủ) có phẳng không?</p>,
              hints: [<>K5 có 10 cạnh, 3 · 5 − 6 = 9.</>],
              solution: <p>E &gt; 3V − 6 thì chắc chắn không phẳng. K5 có 10 &gt; 9 nên không phẳng. Điều ngược lại không đúng: E ≤ 3V − 6 chưa chắc phẳng (ví dụ K3,3).</p>,
            },
            {
              title: 'Sắc số bằng QHĐ tập con',
              level: 'khó',
              statement: <p>Tính sắc số với n ≤ 16 trong O(3ⁿ).</p>,
              hints: [<>Một nhóm cùng màu là một tập độc lập. dp[S] = số màu ít nhất để tô tập S.</>],
              solution: <p>Đánh dấu ind[T] khi T là tập độc lập. dp[S] = 1 + min dp[S \ T] với T ⊆ S, T độc lập, T chứa bit thấp nhất của S. Duyệt mọi tập con của mọi S: O(3ⁿ).</p>,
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
