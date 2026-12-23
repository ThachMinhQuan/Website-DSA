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
        <Problem name="Đi phát báo" file={meta.problemFile}>
          <p>
            Thị trấn có n ngã tư và m con phố hai chiều. Bạn Nam muốn đi phát báo qua <b>mỗi con phố đúng một lần</b>, xuất phát và kết thúc ở đâu cũng được. Nếu làm được, in <code>YES</code> rồi m + 1
            ngã tư theo thứ tự đi qua; nếu không, in <code>NO</code>. Có nhiều cách thì in cách nào cũng được.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 10<sup>5</sup>, 1 ≤ m ≤ 10<sup>5</sup>; không có phố nối một ngã tư với chính nó, không có hai phố nối cùng một cặp. Có thể có ngã tư không có phố nào.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Đây là <b>đường đi Euler</b>. Mỗi lần đi ngang qua một ngã tư ở giữa đường, ta dùng hai phố của nó (một vào, một ra). Nên trừ hai đầu mút, mọi ngã tư phải có <b>bậc chẵn</b>. Điều kiện cần và
            đủ: các phố liên thông với nhau, và số đỉnh bậc lẻ là 0 (đường khép kín, chu trình Euler) hoặc 2 (đường đi từ đỉnh lẻ này tới đỉnh lẻ kia).
          </p>
          <p>
            <b>Hierholzer</b> dựng đường: cứ đi theo phố chưa đi. Khi kẹt ở một đỉnh (hết phố), đỉnh đó là điểm cuối của phần còn lại: ghi nó lại rồi lùi một bước. Lùi tới đỉnh còn phố thì đi tiếp một "vòng
            nhánh". Đọc ngược danh sách đã ghi là hành trình hoàn chỉnh, các vòng nhánh tự nằm đúng chỗ.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'5 6\n1 2\n2 3\n3 1\n3 4\n4 5\n5 3'} anchors={['goc', 'di', 'lui', 'in']} cols={['u', 'v', 'độ dài đường']} caption="Ví dụ 1: kẹt ở 1 sau vòng 1 → 2 → 3 → 1, lùi về 3 rồi đi vòng nhánh 3 → 4 → 5 → 3" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Kẹt chỉ ở đúng chỗ:</b> khi các đỉnh chẵn (hoặc chỉ hai đỉnh lẻ và ta xuất phát ở một đỉnh lẻ), đi tham lam chỉ có thể kẹt ở điểm kết thúc hợp lệ: vào một đỉnh chẵn ở giữa đường luôn còn
            cạnh để ra.
          </p>
          <p>
            <b>Khâu vòng:</b> mỗi đỉnh được ghi vào danh sách khi mọi cạnh của nó đã dùng. Đọc ngược, giữa hai đỉnh liên tiếp luôn có đúng cạnh đã đi giữa chúng (cạnh đẩy đỉnh sau vào ngăn xếp). Các vòng
            nhánh đi từ một đỉnh x giữa đường sẽ được ghi trước x, nên khi đọc ngược chúng nằm ngay sau x.
          </p>
          <p>
            <b>Liên thông:</b> nếu danh sách cuối cùng có ít hơn m + 1 đỉnh thì có phố không đi tới được từ điểm xuất phát: không có đường Euler.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Mỗi cạnh được đánh dấu một lần, con trỏ ptr[u] chỉ tiến: O(n + m).</p>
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
            Cạnh vô hướng xuất hiện ở cả hai danh sách kề, nên đánh dấu theo <b>chỉ số cạnh</b> (used[id]) chứ không xoá khỏi danh sách. Con trỏ ptr[u] bỏ qua các cạnh đã dùng, mỗi cạnh chỉ bị bỏ qua tối đa
            hai lần.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Ghi đỉnh khi đi tới"
          why={<p>Gặp đỉnh kẹt giữa chừng thì vòng nhánh bị nối vào cuối, hành trình có bước nhảy giữa hai đỉnh không kề nhau.</p>}
          wrong={'used[id] = 1;\npath.push_back(v);\nst.push_back(v);'}
          right={'// chỉ ghi khi u không còn cạnh:\npath.push_back(u);\nst.pop_back();'}
        />
        <Mistake
          title="2. Quên kiểm tra liên thông"
          why={<p>Hai vòng rời nhau: mọi đỉnh chẵn nhưng không có đường Euler.</p>}
          wrong={'if (odd <= 2) { /* in path luôn */ }'}
          right={'if ((int)path.size() != m + 1) { cout << "NO"; return 0; }'}
        />
        <Mistake
          title="3. Xuất phát sai chỗ khi có hai đỉnh lẻ"
          why={<p>Xuất phát ở đỉnh chẵn thì sẽ kẹt sớm ở một đỉnh lẻ, đường ghi được thiếu cạnh.</p>}
          wrong={'int start = 1;'}
          right={'int start = (odd == 2) ? dinhLeNhoNhat : dinhCoCanhNhoNhat;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Đi qua mỗi đường / mỗi cầu / mỗi nét đúng một lần", vẽ hình một nét.</li>
            <li>Ghép các mảnh domino, các từ nối đuôi (chữ cuối từ trước = chữ đầu từ sau): mỗi mảnh là một cạnh.</li>
            <li>Dãy de Bruijn: mỗi xâu độ dài k là một cạnh trên đồ thị các xâu độ dài k − 1.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Nối từ',
              level: 'trung bình',
              statement: <p>Cho n từ. Xếp tất cả thành chuỗi sao cho chữ cuối của từ trước trùng chữ đầu của từ sau.</p>,
              hints: [<>Đỉnh là 26 chữ cái, mỗi từ là cạnh có hướng từ chữ đầu tới chữ cuối.</>],
              solution: <p>Đường Euler có hướng: kiểm tra bậc vào/ra, chạy Hierholzer trên đồ thị có hướng. O(n).</p>,
            },
            {
              title: 'Thêm ít phố nhất',
              level: 'trung bình',
              statement: <p>Đồ thị liên thông. Phải đi lặp lại ít nhất bao nhiêu phố (độ dài mỗi phố là 1) để có hành trình khép kín qua mọi phố?</p>,
              hints: [<>Ghép cặp các đỉnh lẻ bằng đường ngắn nhất.</>],
              solution: <p>Bài người đưa thư Trung Hoa: số đỉnh lẻ ít thì QHĐ bitmask ghép cặp trên khoảng cách BFS.</p>,
            },
            {
              title: 'Bao nhiêu nét vẽ',
              level: 'dễ',
              statement: <p>Hình (đồ thị liên thông) cần ít nhất bao nhiêu nét bút liền để vẽ, mỗi cạnh vẽ một lần?</p>,
              hints: [<>Mỗi nét có hai đầu mút; đỉnh lẻ phải là đầu mút của một nét.</>],
              solution: <p>max(1, số đỉnh lẻ / 2).</p>,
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
