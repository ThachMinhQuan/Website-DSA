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
        <Problem name="Trạm phát" file={meta.problemFile}>
          <p>
            Có n trạm phát sóng (một số trạm có thể đặt cùng vị trí). Hai trạm quá gần nhau sẽ gây nhiễu. Hãy tìm bình phương khoảng cách nhỏ nhất giữa hai trạm khác nhau.
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là n; n dòng sau là toạ độ x y. <b>Kết quả ra:</b> một số nguyên là bình phương khoảng cách nhỏ nhất.
          </p>
          <p>
            <b>Ràng buộc:</b> 2 ≤ n ≤ 5·10<sup>4</sup>; |toạ độ| ≤ 10<sup>6</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Xét mọi cặp tốn O(n²) = 1,25·10<sup>9</sup>. Chia để trị như merge sort (B2):</p>
          <ul>
            <li>
              <b>Chia:</b> sắp theo x, cắt đôi bằng đường thẳng đứng x = midx. Giải hai nửa, được best (d = √best).
            </li>
            <li>
              <b>Cặp cắt ngang:</b> chỉ cặp có một điểm mỗi bên mới chưa được xét. Muốn gần hơn d thì cả hai phải nằm trong dải |x − midx| &lt; d.
            </li>
            <li>
              <b>Dải giữa:</b> đi qua các điểm trong dải theo y tăng dần; mỗi điểm so ngược lên các điểm trước nó, dừng khi hiệu y ≥ d. Số lần so mỗi điểm bị chặn bởi hằng số.
            </li>
            <li>
              <b>Trộn theo y:</b> mỗi lời gọi trả về dãy đã sắp theo y bằng cách trộn hai nửa, không phải sắp lại.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['chia', 'co-so', 'tron']} cols={['số điểm', 'midx', 'dải', 'best']} caption="Ví dụ 1: các lời gọi đệ quy theo thứ tự chạy" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Đủ:</b> cặp gần nhất hoặc nằm hẳn trong một nửa (đã tính khi giải nửa đó), hoặc cắt ngang. Cặp cắt ngang có khoảng cách &lt; d thì |x − midx| &lt; d với cả hai điểm và |Δy| &lt; d, đúng những gì dải xét.
          </p>
          <p>
            <b>Hằng số lần so:</b> với điểm q trong dải, các điểm cần so nằm trong hình chữ nhật rộng 2d, cao d ngay dưới q. Chia nó thành 8 ô vuông cạnh d/2: hai điểm cùng ô cách nhau &lt; d nên phải ở hai nửa khác nhau,
            nhưng mỗi ô nằm gọn trong một nửa. Vậy mỗi ô có tối đa 1 điểm, q so với tối đa 7 điểm.
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>T(n) = 2T(n/2) + O(n) (trộn và dải đều tuyến tính) nên O(n log n). Bộ nhớ O(n).</p>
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
            Lưu midx <i>trước</i> khi đệ quy: sau lời gọi con, đoạn p[l..r) đã bị sắp lại theo y, p[m] không còn là điểm giữa theo x nữa.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lấy midx sau khi đệ quy"
          why={<p>Hai lời gọi con trộn p[l..r) theo y. Đọc p[m].x lúc này cho một điểm bất kỳ, dải giữa đặt sai chỗ.</p>}
          wrong={'solve(l, m); solve(m, r);\nlong long midx = p[m].first;'}
          right={'long long midx = p[m].first;\nsolve(l, m); solve(m, r);'}
        />
        <Mistake
          title="2. Không dừng sớm theo y"
          why={<p>So mỗi điểm với mọi điểm trước trong dải: khi nhiều điểm dồn gần đường chia, dải có O(n) điểm và tổng thành O(n²).</p>}
          wrong={'for (int j = 0; j < strip.size(); j++) best = min(best, d2(p[i], strip[j]));'}
          right={'for (int j = strip.size() - 1; j >= 0; j--) {\n    if (dy * dy >= best) break;\n    ...\n}'}
        />
        <Mistake
          title="3. So khoảng cách thường với bình phương"
          why={<p>best là bình phương; so dx với best (thay vì dx² với best) làm dải rộng hoặc hẹp sai.</p>}
          wrong={'if (abs(dx) >= best) continue;'}
          right={'if (dx * dx >= best) continue;'}
        />
        <Mistake
          title="4. Sắp lại theo y ở mỗi tầng"
          why={<p>Vẫn đúng nhưng thành O(n log² n). Với n lớn và hằng số cao, có thể quá thời gian.</p>}
          wrong={'sort(strip.begin(), strip.end(), byY);'}
          right={'inplace_merge(p.begin() + l, p.begin() + m, p.begin() + r, byY);'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Hai điểm gần nhau nhất", "khoảng cách nhỏ nhất giữa hai đối tượng" với n tới 10<sup>5</sup>.</li>
            <li>Biến thể: khoảng cách Manhattan, Chebyshev, hai tập điểm khác màu (chỉ tính cặp khác màu).</li>
            <li>Cách khác: đường quét theo x với set sắp theo y (O(n log n)), hoặc chia lưới ngẫu nhiên (kỳ vọng O(n)).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đường quét',
              level: 'trung bình',
              statement: <p>Giải lại bài chính bằng đường quét: duyệt theo x, giữ set các điểm có x trong (x hiện tại − d, x hiện tại], sắp theo y.</p>,
              hints: [<>Với điểm mới, chỉ tìm trong set đoạn y ∈ (y − d, y + d) bằng lower_bound.</>],
              solution: <p>Mỗi điểm vào/ra set một lần, mỗi truy vấn duyệt hằng số điểm. O(n log n).</p>,
            },
            {
              title: 'Hai màu',
              level: 'khó',
              statement: <p>Có n điểm đỏ và m điểm xanh. Tìm khoảng cách nhỏ nhất giữa một điểm đỏ và một điểm xanh.</p>,
              hints: [<>Lập luận "mỗi ô có tối đa 1 điểm" không còn đúng (hai điểm cùng màu có thể rất gần). Cần cấu trúc khác.</>],
              solution: <p>Dùng Voronoi / cây k-d, hoặc chặt nhị phân d và kiểm tra bằng lưới ô cạnh d. Với n, m ≤ 10<sup>5</sup> cách lưới + chặt chạy tốt trong thực tế.</p>,
            },
            {
              title: 'k cặp gần nhất',
              level: 'khó',
              statement: <p>In bình phương khoảng cách của k cặp gần nhất (k ≤ 10).</p>,
              hints: [<>Giữ best là cặp thứ k (heap k phần tử) thay vì cặp tốt nhất.</>],
              solution: <p>Dải dùng d = khoảng cách thứ k hiện tại. Lập luận đếm ô vẫn đúng với hằng số lớn hơn (phụ thuộc k). O(n log n · k).</p>,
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
