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
        <Problem name="Quỹ lớp" file={meta.problemFile}>
          <p>
            Lớp có n tổ, tổ i đang giữ a<sub>i</sub> đồng (có thể âm nếu đang nợ). Có q thao tác:
          </p>
          <ul>
            <li>
              <code>1 i x</code>: tổ i nhận thêm x đồng (x âm là chi ra);
            </li>
            <li>
              <code>2 l r</code>: in tổng tiền của các tổ l, l + 1, ..., r.
            </li>
          </ul>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n, q ≤ 10<sup>5</sup>; |a<sub>i</sub>|, |x| ≤ 10<sup>9</sup>; có ít nhất một thao tác loại 2.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Mảng thường: sửa O(1), hỏi O(n). Mảng cộng dồn (B9): hỏi O(1), sửa O(n). Cần cả hai nhanh thì phải chia mảng thành các đoạn được tính sẵn, sao cho mỗi vị trí nằm trong ít đoạn và mỗi tiền tố
            ghép từ ít đoạn.
          </p>
          <p>
            Cây Fenwick chọn đoạn theo bit: ô <code>bit[i]</code> giữ tổng của <b>lowbit(i)</b> phần tử kết thúc tại i, với lowbit(i) = <code>i &amp; -i</code> là bit 1 thấp nhất. Ví dụ 12 = 1100
            <sub>2</sub> có lowbit 4, nên bit[12] = a[9] + a[10] + a[11] + a[12].
          </p>
          <ul>
            <li>
              <b>Tổng 1..i</b>: lấy bit[i], rồi nhảy sang i − lowbit(i) và lặp. Mỗi bước tắt một bit 1, nên tối đa log<sub>2</sub> n bước.
            </li>
            <li>
              <b>Cộng vào a[u]</b>: các ô có đoạn chứa u là u, u + lowbit(u), ... Mỗi bước lowbit ít nhất gấp đôi.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'8 4\n3 1 4 1 5 9 2 6\n2 2 6\n1 4 10\n2 1 8\n2 4 4'} anchors={['cong', 'tong', 'hoi']} cols={['i', 'lowbit', 'tổng']} caption="Ví dụ 1: các ô được đi qua khi cộng và khi tính tổng" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            <b>Tổng tiền tố:</b> các đoạn (i − lowbit(i), i], (i' − lowbit(i'), i'], ... với i' = i − lowbit(i) nối liền nhau từ i về 0, không chồng, không hở: đúng bằng [1, i].
          </p>
          <p>
            <b>Cập nhật:</b> cần chứng minh ô j chứa u (tức j − lowbit(j) &lt; u ≤ j) khi và chỉ khi j nằm trên dãy u, u + lowbit(u), ... Bước nhảy j → j + lowbit(j) xoá khối bit 1 thấp nhất và đẩy lên bit
            cao hơn; đoạn của ô mới chứa trọn đoạn của ô cũ. Mọi ô ở giữa có lowbit nhỏ hơn nên đoạn của chúng bắt đầu sau u.
          </p>
          <p>
            <b>Dựng O(n):</b> đi i tăng dần, khi tới i thì bit[i] đã nhận đủ các con của nó (đều nhỏ hơn i), cộng nó vào cha i + lowbit(i).
          </p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>Dựng O(n); mỗi thao tác O(log n). Tổng O(n + q log n), bộ nhớ O(n): chỉ một mảng, gọn hơn cây phân đoạn (F15).</p>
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
            Fenwick đánh số từ 1: với i = 0 thì <code>i &amp; -i</code> = 0, vòng cộng sẽ không bao giờ tiến lên. Nếu đề cho chỉ số từ 0, cộng thêm 1 trước khi gọi.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Gọi add với chỉ số 0"
          why={<p>lowbit(0) = 0, vòng lặp đứng yên mãi.</p>}
          wrong={'add(i, x);  // i đánh số từ 0'}
          right={'add(i + 1, x);  // Fenwick đánh số từ 1'}
        />
        <Mistake
          title="2. Hỏi đoạn bằng prefix(r) − prefix(l)"
          why={<p>Trừ prefix(l) là bỏ luôn a[l] khỏi đáp án.</p>}
          wrong={'prefix(r) - prefix(l)'}
          right={'prefix(r) - prefix(l - 1)'}
        />
        <Mistake
          title="3. Gán thay vì cộng chênh lệch"
          why={<p>Đề kiểu "đặt a[i] = x" thì bit chỉ biết cộng: phải cộng phần chênh x − a[i] và nhớ cập nhật a[i].</p>}
          wrong={'add(i, x);  // đề yêu cầu gán'}
          right={'add(i, x - a[i]);\na[i] = x;'}
        />
        <Mistake
          title="4. Dùng int cho tổng"
          why={<p>Tổng tới 2·10^14, vượt xa giới hạn int (khoảng 2,1·10^9).</p>}
          wrong={'vector<int> bit;'}
          right={'vector<long long> bit;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Cập nhật một điểm, hỏi tổng tiền tố hoặc tổng đoạn, xen kẽ nhau.</li>
            <li>Đếm nghịch thế, đếm số phần tử nhỏ hơn x đã xuất hiện: Fenwick trên giá trị (sau khi nén).</li>
            <li>Cộng cả đoạn, hỏi một điểm: Fenwick trên mảng hiệu (B10).</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Đếm nghịch thế',
              level: 'trung bình',
              statement: <p>Đếm số cặp i &lt; j có a[i] &gt; a[j], n ≤ 2·10^5.</p>,
              hints: [<>Duyệt j từ trái, hỏi số phần tử đã gặp lớn hơn a[j]; Fenwick đánh dấu trên giá trị đã nén.</>],
              solution: <p>Mỗi j: đáp án += (j − 1) − prefix(a[j]); rồi add(a[j], 1). O(n log n).</p>,
            },
            {
              title: 'Cộng đoạn, hỏi điểm',
              level: 'dễ',
              statement: <p>Thao tác cộng x vào cả đoạn [l, r]; hỏi giá trị a[i].</p>,
              hints: [<>Lưu mảng hiệu d: cộng đoạn là add(l, x), add(r + 1, −x).</>],
              solution: <p>a[i] = a ban đầu + prefix(i) trên mảng hiệu. O(log n) mỗi thao tác.</p>,
            },
            {
              title: 'Phần tử thứ k',
              level: 'khó',
              statement: <p>Tập hợp số trong [1, 10^5], thêm, xoá, hỏi số nhỏ thứ k.</p>,
              hints: [<>Fenwick đếm số lần xuất hiện; đi xuống theo bit từ cao đến thấp.</>],
              solution: <p>pos = 0; với step = 2^16, 2^15, ...: nếu pos + step ≤ n và bit[pos + step] &lt; k thì pos += step, k −= bit[pos]. Đáp án pos + 1. O(log n).</p>,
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
