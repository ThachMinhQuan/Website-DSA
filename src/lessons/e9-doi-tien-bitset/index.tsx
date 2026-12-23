import { CodePanel } from '../../components/CodePanel';
import { Callout, Examples, HandTrace, M, Mistake, Practice, Problem, Quiz, Sec, Timing } from '../../components/lesson/Blocks';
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
        <Problem name="Đổi tiền hai câu hỏi" file={meta.problemFile}>
          <p>Cho n mệnh giá a<sub>1</sub>, ..., a<sub>n</sub> (có thể trùng nhau) và số tiền S. Trả lời hai câu hỏi:</p>
          <ol>
            <li>Ngân hàng có đủ tờ mỗi mệnh giá. Có bao nhiêu cách trả đúng S? Hai cách chỉ khác thứ tự các tờ coi là một. In theo modulo 10<sup>9</sup> + 7.</li>
            <li>Trong ví có đúng n tờ, tờ thứ i mệnh giá a<sub>i</sub>. Có bao nhiêu số tiền dương khác nhau trả được đúng bằng một số tờ trong ví?</li>
          </ol>
          <p>
            <b>Ràng buộc:</b> 1 ≤ n ≤ 100, 1 ≤ S ≤ 5·10<sup>4</sup>, 1 ≤ a<sub>i</sub> ≤ 10<sup>4</sup>.
          </p>
          <Examples examples={meta.examples} file={meta.problemFile} />
        </Problem>
      </Sec>

      <Sec id="y-tuong">
        <div className="prose-ctq">
          <p>
            <b>Câu 1.</b> cnt[j] là số cách trả j. Xét lần lượt từng mệnh giá x ở <b>vòng ngoài</b>, với j tăng dần: <M>{'cnt[j] \\mathrel{+}= cnt[j-x]'}</M>. Vì các mệnh giá được thêm vào theo
            một thứ tự cố định, mỗi cách trả chỉ được tạo ra một lần, theo đúng thứ tự đó. j tăng dần cho phép dùng x nhiều lần (như cái túi không giới hạn ở E8).
          </p>
          <p>
            <b>Câu 2.</b> Đây là tổng tập con: ok[t] = trả được t. Thêm tờ x thì ok mới = ok cũ OR (ok cũ dịch sang x). Lưu ok thành một dãy bit, cả phép cập nhật là một dòng{' '}
            <code>can |= can &lt;&lt; x</code>, máy làm 64 bit một lúc.
          </p>
        </div>
      </Sec>

      <Sec id="mo-phong">
        <p className="prose-ctq mb-3">Pha đầu điền cnt, pha sau dịch dãy bit. Chọn "Vòng ngoài: j (sai)" để thấy đếm hoán vị cho kết quả lớn hơn.</p>
        <Simulator def={sim} />
      </Sec>

      <Sec id="chay-tay">
        <HandTrace def={sim} input={'2 4\n1 2'} anchors={['dem', 'dich']} cols={['mệnh giá', 'j', 'cnt[j]']} caption="Mệnh giá 1, 2 và S = 4" />
      </Sec>

      <Sec id="vi-sao-dung">
        <div className="prose-ctq">
          <p>
            Câu 1: sau khi xét k mệnh giá đầu, cnt[j] là số bộ (s<sub>1</sub>, ..., s<sub>k</sub>) với s<sub>i</sub> ≥ 0 và Σ s<sub>i</sub>·a<sub>i</sub> = j. Thêm mệnh giá k + 1: bộ có s<sub>k+1</sub> = 0 là cnt
            cũ, bộ có s<sub>k+1</sub> ≥ 1 bỏ đi một tờ thì thành bộ cho j − a<sub>k+1</sub> (của bảng mới). Đó đúng là công thức với j tăng dần. Mỗi bộ số lượng ứng với đúng một cách trả không kể thứ
            tự.
          </p>
          <p>Câu 2: phép dịch đọc toàn bộ can cũ trước khi OR, nên tờ x chỉ được cộng vào các tổng chưa dùng nó.</p>
        </div>
      </Sec>

      <Sec id="do-phuc-tap">
        <div className="prose-ctq">
          <p>
            Câu 1: O(n·S) = 5·10<sup>6</sup>. Câu 2: n phép dịch trên dãy Σa ≤ 10<sup>6</sup> bit, tức n·Σa / 64 ≈ 1,6·10<sup>6</sup> phép trên từ 64 bit. Mảng bool thường sẽ là 10<sup>8</sup> phép.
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
            Python không có <code>bitset</code>, nhưng số nguyên Python dài tùy ý và phép dịch, OR trên nó cũng làm theo từng khối bit, nên <code>can |= can &lt;&lt; x</code> nhanh tương tự. Kích thước{' '}
            <code>bitset&lt;N&gt;</code> trong C++ phải là hằng số lúc biên dịch.
          </p>
        </Callout>
      </Sec>

      <Sec id="loi-hay-gap">
        <Mistake
          title="1. Đảo hai vòng lặp"
          why={<p>j ở ngoài thì 1 + 2 và 2 + 1 là hai cách: đó là đếm dãy có thứ tự, không phải đếm cách đổi tiền.</p>}
          wrong={'for (int j = 1; j <= S; j++)\n    for (int x : a)\n        if (j >= x) cnt[j] += cnt[j - x];'}
          right={'for (int x : a)\n    for (int j = x; j <= S; j++)\n        cnt[j] += cnt[j - x];'}
        />
        <Mistake
          title="2. Dùng modulo để hỏi có trả được không"
          why={<p>cnt[S] có thể chia hết cho 10^9 + 7 dù có rất nhiều cách. Câu hỏi có hay không phải dùng mảng bool hoặc bitset.</p>}
          wrong={'if (cnt[S] % MOD > 0) cout << "YES";'}
          right={'bool ok = can[S];'}
        />
        <Mistake
          title="3. Bitset quá nhỏ"
          why={<p>Tổng lớn nhất là Σa, không phải S. Bit vượt kích thước bị mất âm thầm khi dịch.</p>}
          wrong={'bitset<50001> can;  // S tối đa'}
          right={'bitset<1000001> can;  // tổng các a_i tối đa'}
        />
        <Mistake
          title="4. Đếm cả bit 0"
          why={<p>Bit 0 (không lấy tờ nào) luôn bật, nhưng đề hỏi số tiền dương.</p>}
          wrong={'cout << can.count();'}
          right={'cout << can.count() - 1;'}
        />
      </Sec>

      <Sec id="dau-hieu">
        <div className="prose-ctq">
          <ul>
            <li>"Bao nhiêu cách, không kể thứ tự": vật phẩm ở vòng ngoài. "Kể thứ tự" (dãy các bước): tổng ở vòng ngoài.</li>
            <li>"Có chia được thành hai phần bằng nhau / tổng nào tạo được": tổng tập con, thử bitset khi tổng tới 10^6.</li>
            <li>Chỉ cần đúng/sai trên mảng lớn: nghĩ tới bitset để chia 64.</li>
          </ul>
        </div>
      </Sec>

      <Sec id="luyen-tap">
        <Practice
          items={[
            {
              title: 'Leo thang có thứ tự',
              level: 'dễ',
              statement: <p>Mỗi bước đi được a<sub>1</sub>, ..., a<sub>n</sub> bậc. Số cách lên đúng S bậc (thứ tự bước có ý nghĩa)?</p>,
              hints: [<>Đây chính là cách "sai" ở trên, nhưng đúng cho bài này.</>],
              solution: <p>for j = 1..S: for x in a: if j ≥ x: f[j] += f[j − x]. f[0] = 1.</p>,
            },
            {
              title: 'Chia đôi',
              level: 'trung bình',
              statement: <p>Chia n tờ thành hai phần sao cho chênh lệch tổng nhỏ nhất.</p>,
              hints: [<>Tìm tổng t tạo được gần Σ/2 nhất.</>],
              solution: <p>Tính can bằng bitset, tìm t ≤ Σ/2 lớn nhất có can[t] = 1, đáp án Σ − 2t.</p>,
            },
            {
              title: 'Đếm tập con có tổng S',
              level: 'trung bình',
              statement: <p>Mỗi tờ dùng tối đa một lần. Số tập con có tổng đúng S (modulo 10^9 + 7)?</p>,
              hints: [<>Như câu 1 nhưng mỗi tờ một lần.</>],
              solution: <p>for x in a: for j = S xuống x: cnt[j] += cnt[j − x]. j giảm dần.</p>,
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
