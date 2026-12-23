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
        <Problem name="Hậu tố" file={meta.problemFile}>
          <p>
            Cho xâu s dài n. Hậu tố thứ i là s[i..n] (đánh số từ 1). Hãy in mảng hậu tố: thứ tự các vị trí bắt đầu khi xếp các hậu tố theo thứ tự từ điển. Sau đó in số xâu con khác nhau của s, rồi mảng LCP:
            với mỗi hai hậu tố đứng liền nhau trong mảng hậu tố, độ dài phần đầu chung dài nhất của chúng.
          </p>
          <p>
            <b>Dữ liệu vào:</b> một dòng chứa s (chữ thường). <b>Kết quả ra:</b> dòng 1 là n vị trí; dòng 2 là số xâu con khác nhau; dòng 3 (khi n &gt; 1) là n − 1 giá trị LCP.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 5·10<sup>4</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Sắp n hậu tố bằng so xâu trực tiếp tốn tới O(n² log n). Ta sắp dần theo độ dài phần đầu tăng gấp đôi:</p>
          <ul>
            <li>
              <b>Vòng k = 1:</b> hạng là ký tự đầu.
            </li>
            <li>
              <b>Từ k lên 2k:</b> 2k ký tự đầu của hậu tố i gồm k ký tự đầu của i và k ký tự đầu của i + k. Cả hai đã có hạng, nên chỉ cần sắp theo cặp số (rank[i], rank[i + k]) rồi đánh hạng lại.
            </li>
            <li>
              <b>Dừng</b> khi mọi hạng khác nhau: thứ tự đã đúng hẳn. Tối đa ⌈log₂ n⌉ + 1 vòng.
            </li>
            <li>
              <b>LCP (Kasai):</b> xét hậu tố theo vị trí 1, 2, …, n. Nếu hậu tố i có LCP = h với hậu tố đứng trước nó, thì hậu tố i + 1 có LCP ≥ h − 1. Không bao giờ phải so lại từ đầu.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['lcp']} cols={['vị trí', 'bắt đầu từ', 'LCP']} caption="Ví dụ 1, pha Kasai: 'bắt đầu từ' là số ký tự đã biết chắc là chung" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Nhân đôi: giả sử sau vòng k, rank so sánh đúng k ký tự đầu (hậu tố ngắn hơn k thì coi như kết thúc sớm, nhỏ hơn). So 2k ký tự đầu của hai hậu tố là so nửa đầu, bằng thì so nửa sau; đó đúng là so cặp
            (rank[i], rank[i + k]), với −1 cho phần đã hết xâu. Khi mọi hạng khác nhau, không còn hai hậu tố nào có phần đầu bằng nhau, nên thứ tự là thứ tự đầy đủ.
          </p>
          <p>
            Kasai: gọi j là hậu tố đứng trước i, có LCP h &gt; 0. Bỏ ký tự đầu: hậu tố j + 1 đứng trước i + 1 (cùng thứ tự vì ký tự đầu bằng nhau) và chung h − 1 ký tự. Hậu tố đứng ngay trước i + 1 nằm giữa
            chúng nên chung với i + 1 ít nhất h − 1 ký tự.
          </p>
          <p>Mỗi xâu con là tiền tố của đúng một số hậu tố. Đi theo mảng hậu tố, hậu tố thứ r góp (độ dài − LCP[r]) tiền tố mới; tổng là n(n + 1)/2 − ΣLCP.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Tối đa log n vòng, mỗi vòng một lần sắp O(n log n): O(n log² n). Dùng sắp xếp đếm theo cặp (B5) thì mỗi vòng O(n), tổng O(n log n). Kasai O(n). Bộ nhớ O(n).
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
            Bản Python gộp cặp khoá thành một số rank[i]·base + rank[i + k] + 1 để sort nhanh hơn sort theo tuple. LCP giữa hai hậu tố bất kỳ là min của LCP trên đoạn dòng giữa chúng: kết hợp bảng thưa (RMQ) để
            trả lời O(1).
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Coi phần đã hết xâu là 0"
          why={<p>Hạng có thể bằng 0, nên hậu tố ngắn bị coi như có thêm ký tự nhỏ nhất, xếp sai với hậu tố dài hơn có cùng phần đầu. Phải dùng −1 (nhỏ hơn mọi hạng).</p>}
          wrong={'int second = i + k < n ? rnk[i + k] : 0;'}
          right={'int second = i + k < n ? rnk[i + k] : -1;'}
        />
        <Mistake
          title="2. Đánh hạng lại theo vị trí sau khi sắp"
          why={<p>Hai hậu tố có cặp khoá bằng nhau phải cùng hạng; dùng luôn chỉ số dòng làm hạng sẽ tách sai và kết thúc sớm.</p>}
          wrong={'for (int i = 0; i < n; i++) rnk[sa[i]] = i;'}
          right={'tmp[sa[0]] = 0;\nfor (int i = 1; i < n; i++)\n    tmp[sa[i]] = tmp[sa[i-1]] + (key(sa[i]) != key(sa[i-1]));'}
        />
        <Mistake
          title="3. Kasai theo thứ tự dòng"
          why={<p>Tính LCP theo thứ tự mảng hậu tố thì không còn tính chất "giảm tối đa 1": phải so lại từ 0, O(n²).</p>}
          wrong={'for (int r = 1; r < n; r++) { h = 0; /* so sa[r] với sa[r-1] */ }'}
          right={'for (int i = 0, h = 0; i < n; i++) { /* so i với sa[rnk[i]-1] */ }'}
        />
        <Mistake
          title="4. n(n + 1)/2 bằng int"
          why={<p>n = 5·10^4 thì n(n + 1)/2 ≈ 1,25·10^9, n·(n + 1) ≈ 2,5·10^9 vượt int trước khi chia.</p>}
          wrong={'long long distinct = n * (n + 1) / 2 - sum;'}
          right={'long long distinct = 1LL * n * (n + 1) / 2 - sum;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đếm xâu con khác nhau, xâu con lặp dài nhất (max LCP), xâu con thứ k theo thứ tự từ điển.</li>
            <li>Xâu con chung dài nhất của hai xâu: mảng hậu tố của A + '#' + B, lấy max LCP giữa hai dòng kề nhau thuộc hai xâu khác nhau.</li>
            <li>Nhiều truy vấn tìm mẫu trên cùng văn bản: các hậu tố bắt đầu bằng P nằm liền một đoạn trong mảng hậu tố, chặt nhị phân.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Xâu con lặp dài nhất',
              level: 'trung bình',
              statement: <p>Tìm xâu con dài nhất xuất hiện ít nhất hai lần.</p>,
              hints: [<>Hai lần xuất hiện là tiền tố chung của hai hậu tố.</>],
              solution: <p>Đáp án là max LCP; xâu là s[sa[r]..] lấy max LCP ký tự đầu tại dòng r đạt max.</p>,
            },
            {
              title: 'Xâu con chung dài nhất',
              level: 'khó',
              statement: <p>Cho hai xâu A, B (tổng ≤ 10^5). Tìm xâu con chung dài nhất.</p>,
              hints: [<>Ghép A + '#' + B.</>],
              solution: <p>Dựng mảng hậu tố và LCP của xâu ghép; đáp án là max LCP[r] với hai dòng r − 1, r thuộc hai phía khác nhau của '#'.</p>,
            },
            {
              title: 'Xâu con thứ k',
              level: 'khó',
              statement: <p>Liệt kê các xâu con khác nhau theo thứ tự từ điển; in xâu thứ k.</p>,
              hints: [<>Dòng r đóng góp các xâu dài LCP[r] + 1 .. n − sa[r], theo thứ tự tăng dần.</>],
              solution: <p>Duyệt dòng, trừ dần k cho số đóng góp của từng dòng; dừng ở dòng chứa xâu thứ k và cắt độ dài tương ứng. O(n).</p>,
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
