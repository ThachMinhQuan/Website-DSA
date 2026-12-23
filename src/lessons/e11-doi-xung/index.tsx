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
        <Problem name="Đối xứng" file={meta.problemFile}>
          <p>Cho xâu s. In ra:</p>
          <ol>
            <li>xâu con (các ký tự liên tiếp) đối xứng dài nhất; nếu có nhiều thì lấy xâu bắt đầu sớm nhất;</li>
            <li>độ dài dãy con (giữ thứ tự, không cần liên tiếp) đối xứng dài nhất.</li>
          </ol>
          <p>
            <b>Ràng buộc:</b> 1 ≤ |s| ≤ 2000, s gồm chữ cái thường.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Một đoạn s[l..r] được hiểu qua đoạn ngắn hơn bên trong nó, giống QHĐ trên đoạn (E10) nhưng không phải thử điểm cắt:</p>
          <ul>
            <li>
              <b>Xâu con</b>: s[l..r] đối xứng khi s[l] = s[r] và s[l+1..r−1] đối xứng. Đi từ đoạn ngắn ra, mỗi bước bọc thêm hai đầu.
            </li>
            <li>
              <b>Dãy con</b>: nếu s[l] = s[r] thì f[l][r] = f[l+1][r−1] + 2; nếu khác thì f[l][r] = max(f[l+1][r], f[l][r−1]).
            </li>
          </ul>
          <p>Mọi ô cần đều ở hàng l + 1 hoặc bên trái cùng hàng, nên cho l giảm dần và r tăng dần.</p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Hai bảng được điền song song từ hàng dưới lên. Bước cuối tô ô xâu con dài nhất ở bảng pal và đường truy vết dãy con ở bảng f.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'abca'} anchors={['xau-con', 'khop', 'bo']} cols={['l', 'r', 'xâu con dài nhất']} caption="s = abca" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Xâu con: theo định nghĩa, đọc xuôi bằng đọc ngược khi và chỉ khi ký tự đầu bằng ký tự cuối và phần còn lại cũng đối xứng.
          </p>
          <p>
            Dãy con: xét một dãy con đối xứng dài nhất trong s[l..r]. Nếu s[l] = s[r], có thể thay cặp ngoài cùng của nó bằng s[l], s[r] mà không ngắn đi, nên f = f bên trong + 2. Nếu s[l] ≠ s[r], dãy
            con không thể dùng cả hai (cặp ngoài cùng phải bằng nhau, còn nếu chỉ dùng một trong hai làm ký tự giữa thì đầu kia vẫn bị bỏ), nên nó nằm trong s[l+1..r] hoặc s[l..r−1].
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            O(n²) ô, mỗi ô O(1): 2·10<sup>6</sup> với n = 2000. Bộ nhớ O(n²), hoặc O(n) nếu chỉ giữ hai hàng như bản Python. Xâu con đối xứng dài nhất còn giải được trong O(n) bằng thuật toán
            Manacher.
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
            Dấu <code>&gt;=</code> khi cập nhật xâu dài nhất là cố ý: l đang giảm, nên một xâu cùng độ dài tìm thấy sau luôn bắt đầu sớm hơn, đúng yêu cầu "trái nhất".
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Duyệt l tăng dần"
          why={<p>pal[l+1][r−1] thuộc hàng dưới, chưa tính nếu l tăng dần.</p>}
          wrong={'for (int l = 0; l < n; l++)\n    for (int r = l + 1; r < n; r++)'}
          right={'for (int l = n - 1; l >= 0; l--)\n    for (int r = l + 1; r < n; r++)'}
        />
        <Mistake
          title="2. Quên trường hợp hai ký tự"
          why={<p>r = l + 1 thì pal[l+1][r−1] = pal[l+1][l] là ô "đoạn rỗng", chưa từng được gán. Phải coi đoạn rỗng là đối xứng.</p>}
          wrong={'pal[l][r] = s[l] == s[r] && pal[l + 1][r - 1];'}
          right={'pal[l][r] = s[l] == s[r] && (r - l < 2 || pal[l + 1][r - 1]);'}
        />
        <Mistake
          title="3. Nhầm dãy con với xâu con"
          why={<p>Với dãy con, hai đầu khác nhau vẫn có thể có dãy con dài ở bên trong; với xâu con thì đoạn đó chắc chắn không đối xứng.</p>}
          wrong={'if (s[l] != s[r]) f[l][r] = 0;'}
          right={'if (s[l] != s[r]) f[l][r] = max(f[l + 1][r], f[l][r - 1]);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Đối xứng", "đọc xuôi ngược như nhau": nghĩ tới bảng trên đoạn [l, r] hoặc mở rộng từ tâm.</li>
            <li>"Thêm/xóa ít ký tự nhất để thành đối xứng": n − f[0][n−1].</li>
            <li>Cần đếm hoặc hỏi nhiều đoạn có đối xứng không: lưu bảng pal để trả lời O(1).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm xâu con đối xứng',
              level: 'dễ',
              statement: <p>Có bao nhiêu cặp (l, r) mà s[l..r] đối xứng?</p>,
              hints: [<>Đếm số ô pal = 1.</>],
              solution: <p>Cộng mọi pal[l][r]. Hoặc mở rộng từ 2n − 1 tâm, mỗi lần mở rộng được đếm 1.</p>,
            },
            {
              title: 'Chèn ít nhất',
              level: 'trung bình',
              statement: <p>Chèn ít ký tự nhất vào s để được xâu đối xứng.</p>,
              hints: [<>Những ký tự không thuộc dãy con đối xứng dài nhất cần được "nhân đôi".</>],
              solution: <p>Đáp án n − f[0][n−1].</p>,
            },
            {
              title: 'Cắt ít nhất',
              level: 'khó',
              statement: <p>Cắt s thành ít mảnh nhất sao cho mỗi mảnh là xâu đối xứng.</p>,
              hints: [<>Tính pal trước, rồi g[i] = số mảnh ít nhất cho s[0..i].</>],
              solution: <p>g[i] = min(g[j−1] + 1) với pal[j][i] = 1. O(n²).</p>,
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
