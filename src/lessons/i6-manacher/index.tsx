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
        <Problem name="Gương" file={meta.problemFile}>
          <p>
            Cho xâu s. Một đoạn con là đối xứng nếu đọc xuôi và ngược như nhau. Hãy in độ dài đoạn con đối xứng dài nhất cùng vị trí bắt đầu của nó (đánh số từ 1; nếu có nhiều đoạn dài nhất, chọn đoạn bắt đầu
            sớm nhất), rồi in tổng số đoạn con đối xứng (các đoạn ở vị trí khác nhau tính là khác nhau, kể cả khi giống nhau).
          </p>
          <p>
            <b>Dữ liệu vào:</b> một dòng chứa s (chữ thường). <b>Kết quả ra:</b> dòng 1 là độ dài và vị trí; dòng 2 là số đoạn đối xứng.
          </p>
          <p>
            <b>Ràng buộc:</b> 1 ≤ |s| ≤ 10<sup>5</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>Mỗi đoạn đối xứng có một tâm. Nở từ mỗi tâm ra hai bên cho đến khi lệch mất O(n) mỗi tâm, O(n²) cả xâu. Manacher dùng lại kết quả đã có, giống hàm Z (I5):</p>
          <ul>
            <li>
              <b>Chèn #:</b> t = #s₀#s₁#…#. Mọi đoạn đối xứng của s, chẵn hay lẻ, thành đoạn đối xứng lẻ của t có tâm là một ô. Bán kính p[i] trong t đúng bằng độ dài đoạn trong s.
            </li>
            <li>
              <b>Hộp [l, r]:</b> đoạn đối xứng có r lớn nhất đã biết. Trong hộp, mọi thứ đối xứng qua tâm hộp.
            </li>
            <li>
              <b>Soi gương:</b> tâm i trong hộp có ảnh j = l + r − i đã tính. Quanh i giống quanh j trong phạm vi hộp: p[i] ≥ min(p[j], r − i). Chỉ so thêm phần vượt r.
            </li>
          </ul>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={meta.examples[0].input} anchors={['guong', 'mo-rong']} cols={['i', 'j', 'p[j]', 'r − i', 'p[i]', 'góp', 'tổng']} caption="Ví dụ 1 trên t = #a#b#a#a#b#a#" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Hộp [l, r] đối xứng qua tâm c = (l + r)/2, nên t[c − d] = t[c + d] với mọi d ≤ r − c. Với l &lt; i ≤ r và j = 2c − i: mỗi cặp (i − d, i + d) nằm trong hộp là ảnh của cặp (j + d, j − d). Vậy trong
            phạm vi d ≤ r − i, quanh i khớp đúng như quanh j. Nếu p[j] &lt; r − i, cặp lệch quanh j cũng nằm trong hộp nên p[i] = p[j]. Ngược lại p[i] ≥ r − i và vòng while so tiếp từ đó. Cả hai trường hợp,
            vòng while bắt đầu từ bán kính chắc chắn đúng nên kết quả bằng cách nở từ đầu.
          </p>
          <p>Mỗi tâm có bán kính p góp các đoạn dài p, p − 2, … nên ⌊(p + 1)/2⌋ đoạn; cộng lại là số đoạn đối xứng của s.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Mỗi cặp khớp trong vòng while đẩy i + k vượt r, rồi r được dời theo; r chỉ tăng và ≤ 2n, nên tổng số lần khớp ≤ 2n. Mỗi tâm thêm tối đa một lần lệch. Tổng O(n) thời gian, O(n) bộ nhớ cho t và p.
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
            Đổi chỉ số giữa t và s: ô 2k + 1 của t là ký tự s[k]; đoạn [i − p, i + p] của t ứng với đoạn s bắt đầu ở (i − p)/2, dài p. Không muốn chèn # thì dùng hai mảng d1 (tâm lẻ) và d2 (tâm chẵn) với
            cùng ý tưởng.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Chỉ xét đoạn lẻ"
          why={<p>Nở quanh từng ký tự bỏ sót các đoạn chẵn như "abba". Phải chèn # hoặc làm thêm mảng d2.</p>}
          wrong={'for (int i = 0; i < n; i++) { /* nở quanh s[i] */ }'}
          right={'string t = "#";\nfor (char c : s) { t += c; t += \'#\'; }'}
        />
        <Mistake
          title="2. Chép p[j] không cắt ở r"
          why={<p>Phần quanh j vượt mép trái hộp không được soi sang i; p[i] có thể quá lớn.</p>}
          wrong={'if (i <= r) k = p[l + r - i];'}
          right={'if (i <= r) k = min(p[l + r - i], r - i);'}
        />
        <Mistake
          title="3. Quên kiểm tra mép xâu khi nở"
          why={<p>i − k − 1 âm hoặc i + k + 1 ≥ m: đọc ngoài xâu.</p>}
          wrong={'while (t[i - k - 1] == t[i + k + 1]) k++;'}
          right={'while (i - k - 1 >= 0 && i + k + 1 < m\n       && t[i - k - 1] == t[i + k + 1]) k++;'}
        />
        <Mistake
          title="4. Đếm bằng int"
          why={<p>Xâu toàn chữ a dài 10^5 có n(n + 1)/2 ≈ 5·10^9 đoạn đối xứng.</p>}
          wrong={'int cnt = 0;'}
          right={'long long cnt = 0;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>Đoạn con đối xứng dài nhất, đếm đoạn con đối xứng, với n từ 10<sup>4</sup> trở lên: Manacher.</li>
            <li>Cần biết nhanh "đoạn [a, b] có đối xứng không" cho nhiều câu hỏi: tính p một lần, đoạn đối xứng khi bán kính tại tâm của nó ≥ độ dài.</li>
            <li>n ≤ 5000: nở từ mỗi tâm O(n²) là đủ và ít lỗi hơn.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Hỏi đoạn đối xứng',
              level: 'trung bình',
              statement: <p>q câu hỏi: đoạn s[a..b] có đối xứng không?</p>,
              hints: [<>Tâm của đoạn trên t là ô a + b − 1 (khi a, b đánh số từ 1).</>],
              solution: <p>Trả lời YES khi p[a + b − 1] ≥ b − a + 1. Mỗi câu O(1).</p>,
            },
            {
              title: 'Thêm ít ký tự nhất',
              level: 'khó',
              statement: <p>Thêm ít ký tự nhất vào cuối s để được xâu đối xứng.</p>,
              hints: [<>Giữ lại hậu tố đối xứng dài nhất của s.</>],
              solution: <p>Hậu tố đối xứng là đoạn có tâm i với i + p[i] = m − 1 (chạm mép phải của t). Lấy p lớn nhất trong các tâm đó; đáp án n − p, thêm vào cuối các ký tự đầu của s theo thứ tự ngược.</p>,
            },
            {
              title: 'Hai đoạn đối xứng không giao nhau',
              level: 'khó',
              statement: <p>Tìm tổng độ dài lớn nhất của hai đoạn đối xứng không giao nhau.</p>,
              hints: [<>Với mỗi vị trí, tính đoạn đối xứng dài nhất kết thúc tại hoặc trước nó, và bắt đầu tại hoặc sau nó.</>],
              solution: <p>Từ p, đánh dấu đoạn dài nhất kết thúc ở mỗi vị trí (lan truyền giảm 2 khi lùi tâm), lấy max tiền tố và max hậu tố, rồi ghép. O(n).</p>,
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
