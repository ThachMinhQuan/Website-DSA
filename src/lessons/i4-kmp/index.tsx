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
        <Problem name="Khẩu hiệu" file={meta.problemFile}>
          <p>
            Một băng rôn dài ghi văn bản T, đội cổ động cần biết khẩu hiệu P xuất hiện ở những chỗ nào trên băng rôn. Hãy in hàm tiền tố của P (π[i] là độ dài lớn nhất của một xâu vừa là tiền tố thật, vừa là
            hậu tố của P[0..i]), rồi số lần P xuất hiện trong T và các vị trí bắt đầu (đánh số từ 1, các lần được phép chồng nhau).
          </p>
          <p>
            <b>Dữ liệu vào:</b> dòng 1 là T, dòng 2 là P, chỉ gồm chữ thường. <b>Kết quả ra:</b> dòng 1 là π[0..|P|−1]; dòng 2 là số lần k; nếu k &gt; 0, dòng 3 là k vị trí tăng dần.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ |T|, |P| ≤ 2·10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            Cách trực tiếp (I2) lệch ở đâu thì vứt hết phần đã khớp, dịch mẫu 1 ô rồi so lại từ đầu. Nhưng phần đã khớp chính là P[0..j−1], ta biết nó rồi. Câu hỏi là: dịch mẫu ít nhất bao nhiêu thì đầu mẫu
            còn có thể khớp với phần cuối của đoạn vừa khớp?
          </p>
          <ul>
            <li>
              <b>Biên</b> của một xâu là xâu vừa là tiền tố thật vừa là hậu tố. "abab" có biên "ab". Biên dài nhất của P[0..j−1] có độ dài π[j−1].
            </li>
            <li>
              <b>Nhảy:</b> khi lệch, giữ lại π[j−1] ký tự đã khớp (j = π[j−1]), tức đẩy mẫu sang phải j − π[j−1] ô. Không lùi i trên T.
            </li>
            <li>
              <b>Dựng π</b> cũng dùng chính ý đó: biên của P[0..i] là một biên của P[0..i−1] nối thêm P[i]. Thử biên dài nhất k = π[i−1], không được thì k = π[k−1], …
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['lui', 'khop', 'tim-thay']} cols={['i', 'j', 'j mới', 'vị trí']} caption="Ví dụ 1, pha 2: j là số ký tự đang khớp sau bước" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Bất biến: sau khi xử lý T[i], j là độ dài lớn nhất sao cho P[0..j−1] là hậu tố của T[0..i]. Khi T[i+1] lệch với P[j], các ứng viên tiếp theo cho "tiền tố của P là hậu tố của T[0..i]" chính là các
            biên của P[0..j−1], theo thứ tự dài dần ngắn: π[j−1], π[π[j−1]−1], … Không có độ dài nào ở giữa bị bỏ qua, nên không lần xuất hiện nào bị lỡ.
          </p>
          <p>Lập luận tương tự cho pha dựng π: mọi biên của P[0..i] bỏ ký tự cuối là một biên của P[0..i−1], nên chỉ cần thử các biên đó từ dài đến ngắn.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi bước i, j tăng tối đa 1; mỗi lần lùi j giảm ít nhất 1 và j không âm. Tổng số lần lùi ≤ tổng số lần tăng ≤ n. Pha dựng π tương tự với k: O(m). Tổng O(n + m) thời gian, O(m) bộ nhớ cho π (T
            có thể đọc từng ký tự).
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
            Cách gọn khác: dựng π của xâu P + '#' + T. Ở phần T, ô nào có π = |P| là nơi kết thúc một lần xuất hiện. Đổi lại tốn O(n + m) bộ nhớ.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Lùi một bước rồi thôi"
          why={<p>Sau một lần nhảy, ký tự vẫn có thể lệch với P[j] mới; phải lùi tiếp cho đến khi khớp hoặc j = 0.</p>}
          wrong={'if (j > 0 && t[i] != p[j]) j = pi[j - 1];'}
          right={'while (j > 0 && t[i] != p[j]) j = pi[j - 1];'}
        />
        <Mistake
          title="2. Đặt j = 0 sau khi tìm thấy"
          why={<p>Mất các lần xuất hiện chồng nhau: T = "aaa", P = "aa" chỉ còn 1 thay vì 2.</p>}
          wrong={'if (j == m) { pos.push_back(i - m + 2); j = 0; }'}
          right={'if (j == m) { pos.push_back(i - m + 2); j = pi[j - 1]; }'}
        />
        <Mistake
          title="3. Không đưa j về sau khi j = m"
          why={<p>Bước sau so t[i] với p[m]: đọc ra ngoài xâu.</p>}
          wrong={'if (j == m) pos.push_back(i - m + 2);'}
          right={'if (j == m) {\n    pos.push_back(i - m + 2);\n    j = pi[j - 1];\n}'}
        />
        <Mistake
          title="4. Bắt đầu dựng π từ i = 0"
          why={<p>π[0] luôn là 0 (biên phải là tiền tố thật). Vòng bắt đầu từ i = 0 thì k = pi[−1]: đọc ngoài mảng.</p>}
          wrong={'for (int i = 0; i < m; i++) { int k = pi[i - 1]; ...'}
          right={'for (int i = 1; i < m; i++) { int k = pi[i - 1]; ...'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Tìm một mẫu trong văn bản dài, cần chắc chắn đúng (không chấp nhận xác suất như băm): KMP.</li>
            <li>Hỏi về chu kỳ của xâu: chu kỳ ngắn nhất là m − π[m − 1]; xâu là lặp của một xâu ngắn hơn khi m chia hết cho số đó.</li>
            <li>Đếm số lần mỗi tiền tố xuất hiện, hay xâu vừa là tiền tố vừa là hậu tố: đi theo chuỗi π[m−1], π[π[m−1]−1], …</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Chu kỳ ngắn nhất',
              level: 'dễ',
              statement: <p>Tìm xâu ngắn nhất u sao cho P là tiền tố của uuu…u (lặp đủ dài).</p>,
              hints: [<>Độ dài u là m − π[m − 1].</>],
              solution: <p>Dịch P đi d = m − π[m−1] ô vẫn khớp chính nó, và d là số nhỏ nhất như vậy. In P[0..d−1].</p>,
            },
            {
              title: 'Tiền tố cũng là hậu tố',
              level: 'trung bình',
              statement: <p>Liệt kê mọi độ dài L sao cho tiền tố dài L của P cũng là hậu tố của P.</p>,
              hints: [<>Đi dọc chuỗi π[m−1], π[π[m−1]−1], … đến 0.</>],
              solution: <p>Mọi biên của P chính là các phần tử của chuỗi đó, kèm thêm L = m. O(m).</p>,
            },
            {
              title: 'Số lần xuất hiện của mỗi tiền tố',
              level: 'khó',
              statement: <p>Với mỗi L = 1..m, đếm số lần tiền tố dài L của P xuất hiện trong chính P.</p>,
              hints: [<>Mỗi vị trí i góp vào π[i], π[π[i]−1], … Cộng dồn từ dài về ngắn.</>],
              solution: <p>cnt[π[i]]++ cho mọi i; duyệt L từ m xuống 1: cnt[π[L−1]] += cnt[L]; cuối cùng cộng 1 cho mỗi L (chính tiền tố). O(m).</p>,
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
