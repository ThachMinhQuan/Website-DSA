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
        <Problem name="Sổ khoá" file={meta.problemFile}>
          <p>Bắt đầu với một cây tìm kiếm nhị phân rỗng. Thực hiện lần lượt q thao tác:</p>
          <ul>
            <li>
              <code>1 x</code>: thêm khoá x (nếu x đã có thì bỏ qua);
            </li>
            <li>
              <code>2 x</code>: xoá khoá x (nếu không có thì bỏ qua). Nút có hai con được thay bằng khoá nhỏ nhất của cây con phải;
            </li>
            <li>
              <code>3 x</code>: in độ sâu của x (gốc có độ sâu 0), hoặc -1 nếu không có.
            </li>
          </ul>
          <p>Sau cùng in thứ tự trước của cây trên một dòng, hoặc EMPTY nếu cây rỗng.</p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ q ≤ 5·10<sup>4</sup>, 1 ≤ x ≤ 10<sup>9</sup>. Dữ liệu bảo đảm cây luôn cao không quá 100.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cây tìm kiếm nhị phân giữ một luật duy nhất: <b>mọi khoá bên trái nhỏ hơn nút, mọi khoá bên phải lớn hơn nút</b>. Giống tra từ điển giấy: mở giữa, thấy từ cần tìm đứng trước thì lật sang nửa
            đầu. Mỗi bước so sánh loại cả một cây con.
          </p>
          <p>
            <b>Tìm</b> và <b>thêm</b> đi cùng một đường: so x với nút, nhỏ hơn sang trái, lớn hơn sang phải. Gặp x là tìm thấy; gặp chỗ trống thì đó là nơi duy nhất x được phép nằm.
          </p>
          <p>
            <b>Xoá</b> có ba trường hợp. Lá: cắt đi. Một con: nối con đó lên thế chỗ. Hai con: chép lên khoá <i>kế tiếp</i> (nhỏ nhất cây con phải, sang phải một bước rồi đi trái hết cỡ), sau đó xoá nút kế
            tiếp. Nút kế tiếp không có con trái nên rơi vào một trong hai trường hợp đầu.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'9\n1 5\n1 3\n1 8\n1 7\n1 9\n3 7\n2 5\n3 7\n3 4'} anchors={['them', 'thay', 'xoa', 'do-sau']} cols={['x', 'd']} caption="Ví dụ 1: các bước thay đổi cây và các lần in" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Tìm:</b> nếu x &lt; khoá nút thì x không thể ở cây con phải (toàn khoá lớn hơn), nên chỉ cần tìm bên trái; tương tự bên phải. Đi tới chỗ trống nghĩa là x không có.
          </p>
          <p>
            <b>Thêm:</b> chỗ trống vừa gặp nằm đúng phía của mọi tổ tiên trên đường đi, nên gắn x vào đó giữ nguyên luật.
          </p>
          <p>
            <b>Xoá hai con:</b> gọi s là khoá kế tiếp của x. Mọi khoá bên trái nhỏ hơn x nên nhỏ hơn s; mọi khoá còn lại bên phải lớn hơn x và khác s nên lớn hơn s (s nhỏ nhất bên phải). Vậy đặt s vào chỗ
            x vẫn đúng luật. Nút s cũ không có con trái (nếu có thì con đó nhỏ hơn s), nên xoá nó chỉ là nối con phải của nó lên.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi thao tác đi một đường từ gốc xuống: O(h), h là chiều cao. Tổng O(q·h). Khoá ngẫu nhiên cho h cỡ O(log q), nhưng khoá tăng dần biến cây thành dây và h = q: cả bài thành O(q²). Đó là lý
            do đề hứa h ≤ 100, và là lý do cần cây cân bằng (F9) hoặc <code>std::set</code> (F10).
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
          maxHeight="34rem"
        />
        <Callout>
          <p>
            Hai mẹo giúp mã ngắn: <code>ch[u][x &gt; key[u]]</code> chọn con trái hay phải bằng một phép so sánh, và nút giả 0 có khoá âm vô cùng làm "cha" của gốc. Nhờ vậy thêm vào cây rỗng hay xoá
            gốc không cần câu <code>if</code> riêng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Xoá nút hai con bằng cách nối con phải lên"
          why={<p>Con phải có thể đã có con trái của riêng nó; gắn cả cây con trái của x vào đó sẽ đè mất dữ liệu hoặc phá thứ tự.</p>}
          wrong={'if (lc[u] && rc[u])\n    relink(p, u, rc[u]);'}
          right={'if (lc[u] && rc[u]) {\n    int s = rc[u];\n    while (lc[s]) s = lc[s];\n    // chép key[s] lên u, rồi xoá s\n}'}
        />
        <Mistake
          title="2. Quên cập nhật cha của nút kế tiếp"
          why={<p>Nút kế tiếp có thể chính là con phải của u (khi con phải không có con trái). Khi đó cha của nó là u, không phải nút cuối cùng đi trái.</p>}
          wrong={'int s = rc[u], sp = 0;\nwhile (lc[s]) sp = s, s = lc[s];'}
          right={'int s = rc[u], sp = u;\nwhile (lc[s]) sp = s, s = lc[s];'}
        />
        <Mistake
          title="3. Xoá gốc mà không đổi gốc"
          why={<p>Gốc không có cha; ghi vào lc[0] hay rc[0] mà biến root vẫn trỏ nút cũ thì cây "sống lại" nút đã xoá.</p>}
          wrong={'if (lc[p] == u) lc[p] = v;\nelse rc[p] = v;'}
          right={'if (!p) root = v;\nelse if (lc[p] == u) lc[p] = v;\nelse rc[p] = v;'}
        />
        <Mistake
          title="4. Chèn trùng khoá"
          why={<p>Đề bỏ qua khoá đã có. Đi tiếp sang phải khi bằng sẽ tạo bản sao, xoá một lần vẫn còn khoá trong cây.</p>}
          wrong={'while (u) p = u, u = (x < key[u] ? lc[u] : rc[u]);'}
          right={'while (u && key[u] != x) p = u, u = (x < key[u] ? lc[u] : rc[u]);\nif (u) continue;  // đã có'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tập hợp thay đổi liên tục (thêm, xoá) và cần hỏi theo thứ tự: lớn nhất, kế tiếp, nhỏ nhất ≥ x.</li>
            <li>Trong thi đấu thường dùng <code>set/map</code> (F10) thay cho tự cài; tự cài khi cần sửa cây (đếm cỡ cây con, cây cân bằng).</li>
            <li>Dữ liệu có thể sắp sẵn hoặc đối thủ cố tình chọn: BST thường sẽ suy biến, cần cây cân bằng.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Kiểm tra BST',
              level: 'dễ',
              statement: <p>Cho cây nhị phân có khoá ở mỗi nút. Kiểm tra nó có phải BST không.</p>,
              hints: [<>So với cha là chưa đủ: mỗi nút phải nằm trong một khoảng (lo, hi) do tổ tiên quy định.</>],
              solution: <p>Đệ quy kèm khoảng; hoặc duyệt giữa và kiểm tra dãy tăng ngặt.</p>,
            },
            {
              title: 'Khoá nhỏ nhất ≥ x',
              level: 'dễ',
              statement: <p>Thêm vào bài trên thao tác 4 x: in khoá nhỏ nhất ≥ x, hoặc -1.</p>,
              hints: [<>Đi xuống như tìm x; mỗi lần sang trái thì nút hiện tại là ứng viên.</>],
              solution: <p>Ứng viên cuối cùng khi đi tới chỗ trống là đáp án. O(h).</p>,
            },
            {
              title: 'Khoá thứ k',
              level: 'trung bình',
              statement: <p>Thêm thao tác 5 k: in khoá nhỏ thứ k trong cây.</p>,
              hints: [<>Lưu cỡ cây con ở mỗi nút, cập nhật trên đường thêm/xoá.</>],
              solution: <p>Ở nút u, cỡ trái là s: k ≤ s sang trái; k = s + 1 là u; còn lại sang phải với k − s − 1.</p>,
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
